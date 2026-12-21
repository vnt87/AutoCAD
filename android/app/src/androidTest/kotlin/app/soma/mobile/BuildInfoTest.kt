package app.soma.mobile

import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** The number Settings shows (BuildConfig) is the one the server's /dl page reads out of the APK (assets/buildinfo.txt). */
class BuildInfoTest {
    @Test fun buildNumberMatchesTheAsset() {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        val asset = ctx.assets.open("buildinfo.txt").bufferedReader().readText().trim()
        assertEquals(BuildConfig.BUILD_ID, asset)
        assertTrue(BuildConfig.BUILD_ID.matches(Regex("\\d{8}-\\d{6}")))
    }
}
