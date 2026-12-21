import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

// The servers of this personal build (their addresses, the build server's token, the language model's name and key)
// come from android/local.properties, which Git ignores, and are compiled into the app: nothing to type after
// installing it, and no address of a private network in the public repository.
val localProps = Properties().apply {
    rootProject.file("local.properties").takeIf { it.exists() }?.inputStream()?.use { load(it) }
}
fun secret(key: String): String {
    val v = localProps.getProperty(key, "").trim()
    if (v.isEmpty()) logger.warn("android/local.properties has no $key: the app will start unconfigured")
    return v.replace("\\", "\\\\").replace("\"", "\\\"")
}

android {
    namespace = "app.soma.mobile"
    compileSdk = 36

    defaultConfig {
        applicationId = "app.soma.mobile"
        minSdk = 29
        targetSdk = 36
        versionCode = 1
        versionName = "0.1.0"
        buildConfigField("String", "BUILD_SERVER_URL", "\"${secret("lazycad.buildServerUrl")}\"")
        buildConfigField("String", "BUILD_TOKEN", "\"${secret("lazycad.buildToken")}\"")
        buildConfigField("String", "LLM_BASE_URL", "\"${secret("lazycad.llmBaseUrl")}\"")
        buildConfigField("String", "LLM_MODEL", "\"${secret("lazycad.llmModel")}\"")
        buildConfigField("String", "LLM_API_KEY", "\"${secret("lazycad.llmKey")}\"")
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures {
        compose = true
        buildConfig = true
    }
}

// The viewer page is the three.js bundle of rust/viewer (`npm run build:mobile` there). It is copied into the assets at
// build time, so the repository keeps one copy only.
val viewerBundle = layout.projectDirectory.file("../../rust/viewer/dist/mobile.js")
val copyViewer by tasks.registering(Copy::class) {
    from(viewerBundle)
    into(layout.projectDirectory.dir("src/main/assets/viewer")) // git-ignored copy
    doFirst {
        if (!viewerBundle.asFile.exists()) {
            throw GradleException("rust/viewer/dist/mobile.js is missing: run `npm install && npm run build:mobile` in rust/viewer first.")
        }
    }
}
tasks.named("preBuild") { dependsOn(copyViewer) }

dependencies {
    val composeBom = platform("androidx.compose:compose-bom:2025.09.00")
    implementation(composeBom)
    implementation("androidx.core:core-ktx:1.16.0")
    implementation("androidx.camera:camera-core:1.4.2")
    implementation("androidx.camera:camera-camera2:1.4.2")
    implementation("androidx.camera:camera-lifecycle:1.4.2")
    implementation("androidx.camera:camera-view:1.4.2")
    implementation("androidx.activity:activity-compose:1.10.1")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.9.2")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.9.2")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.webkit:webkit:1.14.0")
    implementation("androidx.browser:browser:1.8.0")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.work:work-runtime-ktx:2.10.1")
    implementation("com.squareup.okhttp3:okhttp:4.12.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    debugImplementation("androidx.compose.ui:ui-tooling")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20250107")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.10.2")
}
