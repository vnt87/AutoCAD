package app.soma.mobile.data

import app.soma.mobile.BuildConfig

/**
 * The servers of this personal build, fixed on purpose: nothing to set up after installing the app. All of it comes
 * from android/local.properties at build time (see app/build.gradle.kts and android/README.md), which Git ignores:
 * the addresses (Tailscale addresses, so the phone has to be on the tailnet), the build server's token, the model's
 * name and its key. An empty value means the app was built without that file and starts unconfigured.
 */
object Endpoints {
    /** `soma serve-http` in a container (python/Dockerfile). */
    val BUILD_SERVER_URL: String get() = BuildConfig.BUILD_SERVER_URL
    val BUILD_TOKEN: String get() = BuildConfig.BUILD_TOKEN

    /** The OpenAI-compatible server (llama.cpp, vLLM ...) on the PC. */
    val LLM_BASE_URL: String get() = BuildConfig.LLM_BASE_URL
    val LLM_MODEL: String get() = BuildConfig.LLM_MODEL
    val LLM_API_KEY: String get() = BuildConfig.LLM_API_KEY
}
