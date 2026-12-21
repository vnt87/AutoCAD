package app.soma.mobile.ai

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.util.Log
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.work.BackoffPolicy
import androidx.work.CoroutineWorker
import androidx.work.Constraints
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import app.soma.mobile.MainActivity
import app.soma.mobile.R
import app.soma.mobile.data.SettingsStore
import kotlinx.coroutines.delay
import java.io.IOException
import java.util.concurrent.TimeUnit

/** Whether the app is on screen: a finished job only needs a notification when it is not. */
object AppVisibility {
    @Volatile var foreground = false
}

/**
 * Tells the person when a design job finished while the app was away. The job itself runs on the server: this only looks at it
 * now and then (WorkManager survives the app being closed) and posts a notification. The app picks the result up itself when
 * it opens (AppViewModel.resumeActive).
 */
object JobWatcher {
    private const val CHANNEL = "jobs"
    private const val MAX_RUNS = 8 // each run watches for up to 8 minutes, about an hour in all

    fun watch(context: Context, jobId: String, designId: String) {
        val work = OneTimeWorkRequestBuilder<JobWatchWorker>()
            .setInputData(workDataOf("jobId" to jobId, "designId" to designId))
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
            .setBackoffCriteria(BackoffPolicy.LINEAR, 20, TimeUnit.SECONDS)
            .build()
        WorkManager.getInstance(context).enqueueUniqueWork("job-$jobId", ExistingWorkPolicy.KEEP, work)
    }

    internal fun maxRuns() = MAX_RUNS

    fun notify(context: Context, title: String, text: String) {
        if (AppVisibility.foreground) return
        if (android.os.Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.createNotificationChannel(NotificationChannel(CHANNEL, "Design jobs", NotificationManager.IMPORTANCE_DEFAULT))
        val open = PendingIntent.getActivity(context, 0, Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val n = NotificationCompat.Builder(context, CHANNEL).setSmallIcon(R.mipmap.ic_launcher).setContentTitle(title).setContentText(text)
            .setContentIntent(open).setAutoCancel(true).build()
        nm.notify(1, n)
    }
}

class JobWatchWorker(private val context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val jobId = inputData.getString("jobId") ?: return Result.success()
        val s = SettingsStore(context).load()
        if (!s.serverReady) return Result.success()
        val jobs = JobClient(s.serverUrl, s.serverToken)
        val end = System.currentTimeMillis() + 8 * 60_000
        while (System.currentTimeMillis() < end) {
            val st = try { jobs.status(jobId) } catch (e: IOException) { delay(10_000); continue }
            catch (e: JobException) { return Result.success() } // gone or refused: nothing to tell
            if (st.finished) {
                if (st.state != "cancelled") JobWatcher.notify(context, titleFor(st), textFor(st))
                return Result.success()
            }
            delay(5_000)
        }
        return if (runAttemptCount + 1 < JobWatcher.maxRuns()) Result.retry().also { Log.d("LazyCad", "job $jobId still running, watching again") } else Result.success()
    }

    private fun titleFor(st: JobStatus) = when {
        st.state == "failed" -> "Your design did not work"
        st.outcome is JobOutcome.Asked -> "A few questions about your design"
        else -> "Your design is ready"
    }

    private fun textFor(st: JobStatus) = when {
        st.state == "failed" -> st.error ?: "Open LazyCAD to try again."
        st.outcome is JobOutcome.Asked -> "Open LazyCAD to answer them."
        else -> "Open LazyCAD to see it in 3D."
    }
}
