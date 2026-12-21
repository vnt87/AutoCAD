package app.soma.mobile.data

import android.content.SharedPreferences
import app.soma.mobile.ai.Cloud
import app.soma.mobile.ai.CloudException
import app.soma.mobile.ai.PutResult
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import org.json.JSONObject
import java.util.UUID

/** Designs deleted on the phone whose deletion the server has not heard yet (it was out of reach). */
interface PendingDeletes {
    fun all(): Set<String>
    fun add(id: String)
    fun remove(id: String)
}

class PrefsPendingDeletes(private val prefs: SharedPreferences) : PendingDeletes {
    override fun all(): Set<String> = prefs.getStringSet("pendingDeletes", emptySet()).orEmpty().toSet()
    override fun add(id: String) { prefs.edit().putStringSet("pendingDeletes", all() + id).apply() }
    override fun remove(id: String) { prefs.edit().putStringSet("pendingDeletes", all() - id).apply() }
}

/**
 * Keeps the designs of the phone and the server in step. The phone is the editor, the server the safe copy and the second
 * device's source. Rules: nothing is ever dropped silently. When both sides changed the same design, the server's copy is kept
 * as its own design "(other device)" and the phone's copy goes up as the current one. Network trouble is not an error here:
 * the design stays `dirty` and the next sync sends it. Everything runs one after the other under one lock.
 */
class SyncManager(private val store: DesignStore, private val cloud: Cloud, private val pending: PendingDeletes) {
    private val lock = Mutex()

    /** Sends one design (and its photos, and the finished build to keep) to the server. Throws IOException when it is unreachable. */
    suspend fun push(id: String) = lock.withLock { pushLocked(id) }

    /** Retries what is waiting (deletes, dirty designs), then fetches what changed on the server. Returns the designs that are only on the server. */
    suspend fun syncAll(): List<CloudDesign> = lock.withLock {
        flushDeletes()
        for (d in store.list()) if (d.dirty || d.pendingBuild != null || d.rev == 0) pushLocked(d.id)
        pullLocked()
    }

    /** Only the list of the server's designs, with new revisions applied. */
    suspend fun pull(): List<CloudDesign> = lock.withLock { pullLocked() }

    /** Fetches a design that is only on the server (or replaces an older local copy), with its photos and model. */
    suspend fun download(id: String): Design = lock.withLock { downloadLocked(id, id) }

    /** Removes the design on the server; when that fails now it is retried by [syncAll]. */
    suspend fun deleteRemote(id: String) = lock.withLock {
        pending.add(id)
        try { cloud.delete(id); pending.remove(id) } catch (_: java.io.IOException) { /* later */ }
    }

    private suspend fun flushDeletes() {
        for (id in pending.all()) { cloud.delete(id); pending.remove(id) }
    }

    private suspend fun pushLocked(id: String) {
        val sent = store.get(id) ?: return
        if (!sent.dirty && sent.pendingBuild == null && sent.rev > 0) return
        val sentJson = DesignJson.toJson(sent, local = false)
        var res = cloud.put(id, sent.rev, sentJson)
        // A lost reply makes the client send the same write again, and the server answers that one with a conflict: when its
        // copy is what we sent, the first one went through and nothing changed on another device
        if (res is PutResult.Conflict && canon(res.design) == canon(sentJson)) res = PutResult.Ok(res.rev, emptySet())
        if (res is PutResult.Conflict) {
            keepServerCopy(id, res.design)
            res = cloud.put(id, res.rev, sentJson)
            if (res is PutResult.Conflict) throw CloudException("The design keeps changing on the server. Try again.")
        }
        res as PutResult.Ok
        for (name in sent.turns.flatMap { it.photos }) {
            val f = store.photoFile(id, name)
            if (name !in res.photos && f.isFile) cloud.putPhoto(id, name, f.readBytes())
        }
        // A build that the server no longer has (older than its 30 minutes) cannot be kept: other devices rebuild from the code
        if (sent.pendingBuild != null) cloud.commit(id, sent.pendingBuild)
        // The design may have changed while this was on its way: only what was sent counts as saved
        val now = store.get(id) ?: return
        val same = DesignJson.toJson(now, local = false).toString() == sentJson.toString()
        store.save(now.copy(rev = res.rev, dirty = !same, pendingBuild = if (now.pendingBuild == sent.pendingBuild) null else now.pendingBuild))
    }

    /** The design's own fields as one string, keys sorted: the server adds `rev`, `photos` and `hasModel`, and orders keys its own way. */
    private fun canon(o: JSONObject): String = canonValue(JSONObject(o.toString()).apply { remove("rev"); remove("photos"); remove("hasModel") })

    private fun canonValue(v: Any?): String = when (v) {
        is JSONObject -> v.keys().asSequence().sorted().joinToString(",", "{", "}") { "\"$it\":" + canonValue(v.get(it)) }
        is org.json.JSONArray -> (0 until v.length()).joinToString(",", "[", "]") { canonValue(v.get(it)) }
        JSONObject.NULL, null -> "null"
        is String -> JSONObject.quote(v)
        else -> v.toString()
    }

    private suspend fun pullLocked(): List<CloudDesign> {
        val remote = cloud.list()
        val local = store.list().associateBy { it.id }
        val onlyRemote = mutableListOf<CloudDesign>()
        for (r in remote) {
            val l = local[r.id]
            when {
                l == null -> onlyRemote += r
                r.rev <= l.rev -> Unit
                !l.dirty && l.pendingBuild == null -> downloadLocked(r.id, r.id)
                else -> { // both changed: keep the other copy, and let this one go up over it
                    keepServerCopy(r.id, cloud.get(r.id))
                    store.save((store.get(r.id) ?: l).copy(rev = r.rev))
                }
            }
        }
        // Gone from the server (deleted on another device): do not delete here, send it up again as a new design
        val remoteIds = remote.map { it.id }.toSet()
        for (l in local.values) if (l.id !in remoteIds && l.rev > 0 && l.id !in pending.all()) store.save(l.copy(rev = 0, dirty = true))
        return onlyRemote
    }

    /** The server's copy of [serverId] as a new local design (own id, to be uploaded as a new design). */
    private suspend fun keepServerCopy(serverId: String, serverJson: JSONObject) {
        val copy = UUID.randomUUID().toString()
        val d = DesignJson.parse(serverJson.put("id", copy))
        val glb = fetchFiles(serverId, copy, d, hasModel = true) // a missing model is just a 404
        store.save(d.copy(title = d.title + " (other device)", rev = 0, dirty = true, pendingBuild = null, glb = glb))
    }

    private suspend fun downloadLocked(serverId: String, localId: String): Design {
        val json = cloud.get(serverId)
        val d = DesignJson.parse(json.put("id", localId))
        val old = store.get(localId)?.glb
        val glb = fetchFiles(serverId, localId, d, json.optBoolean("hasModel"))
        if (old != null && old != glb) store.glbFile(old).delete()
        val saved = d.copy(rev = json.optInt("rev"), dirty = false, pendingBuild = null, glb = glb)
        store.save(saved)
        return saved
    }

    /** Photos and model of a server design into this phone's folders. Returns the GLB file name, or null when there is none. */
    private suspend fun fetchFiles(serverId: String, localId: String, d: Design, hasModel: Boolean): String? {
        for (name in d.turns.flatMap { it.photos }) {
            val f = store.photoFile(localId, name)
            if (!f.isFile) cloud.download(serverId, name, f)
        }
        if (!hasModel) return null
        val glb = store.newGlbName(localId)
        return if (cloud.download(serverId, "model.glb", store.glbFile(glb))) glb else null
    }
}
