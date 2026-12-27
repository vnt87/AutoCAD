import java.time.ZoneId
import java.time.ZonedDateTime
import java.time.format.DateTimeFormatter
import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
    id("com.chaquo.python")
}

// The servers of this personal build (their addresses, the build server's token, the language model's name and key)
// come from android/local.properties, which Git ignores, and are compiled into the app: nothing to type after
// installing it, and no address of a private network in the public repository.
val localProps = Properties().apply {
    rootProject.file("local.properties").takeIf { it.exists() }?.inputStream()?.use { load(it) }
}
fun secret(key: String): String {
    // -P<key>=... wins over local.properties: an emulator build can point at a server on this PC (http://10.0.2.2:<port>)
    val v = (findProperty(key)?.toString() ?: localProps.getProperty(key, "")).trim()
    if (v.isEmpty()) logger.warn("android/local.properties has no $key: the app will start unconfigured")
    return v.replace("\\", "\\\\").replace("\"", "\\\"")
}

// A number that is unique to each build (the time it was made, Hanoi time), shown in Settings and on the server's /dl page, so
// it is clear whether the installed app is the newest one. The same value goes into BuildConfig and into assets/buildinfo.txt.
val buildId: String = ZonedDateTime.now(ZoneId.of("Asia/Ho_Chi_Minh")).format(DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss"))

abstract class BuildInfoTask : DefaultTask() {
    @get:Input abstract val id: Property<String>
    @get:OutputDirectory abstract val outDir: DirectoryProperty
    @TaskAction fun write() { outDir.get().file("buildinfo.txt").asFile.writeText(id.get()) }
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
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        // Spike: the interpreter only ships for these ABIs (emulator + phones)
        ndk { abiFilters += (findProperty("lazycad.abis") as String? ?: "arm64-v8a,x86_64").split(",") } // -Plazycad.abis=arm64-v8a: a phone-only APK, about half the size
        buildConfigField("String", "BUILD_ID", "\"$buildId\"")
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
    // Spike: libc++_shared.so for the OCP module, copied from the NDK into android/native/work/jnilibs
    sourceSets { getByName("main") { jniLibs.srcDir("../native/work/jnilibs") } }
}

androidComponents {
    onVariants { variant ->
        val task = tasks.register("generate${variant.name.replaceFirstChar { it.uppercase() }}BuildInfo", BuildInfoTask::class.java) { id.set(buildId) }
        variant.sources.assets?.addGeneratedSourceDirectory(task, BuildInfoTask::outDir)
    }
}

// Spike (on-device builds): CPython 3.13 on the phone. numpy is the first real dependency of `soma build`
// (mesher.py); OCP/cadquery come in later steps and need a self-built OCCT.
chaquopy {
    defaultConfig {
        version = "3.13"
        // The wheels come from android/native (build-*.sh, make_*wheel.py), are git-ignored and exist only on a machine that
        // built them. Without them (a fresh clone, CI) the app builds as before and just has no Python packages: the
        // on-device build test in Settings then reports what is missing.
        val wheels = file("../native/work/wheels")
        if (wheels.isDirectory && wheels.listFiles().orEmpty().any { it.name.startsWith("cadquery-") }) {
            pip {
                // the OCP bindings, nlopt and casadi built with the NDK (one wheel per ABI) and CadQuery repacked without the
                // dependencies that have no Android build (their stand-ins are in lazycad_shim.py), all in one folder
                options("--find-links", wheels.path)
                install("cadquery==2.8.0+android.3")
                install("multimethod==1.12") // as in python/requirements-base.txt: cadquery 2.8.0 needs multimethod<2
                install("runtype==0.5.3")
            }
        } else {
            logger.warn("android/native/work/wheels has no CadQuery wheel: building without the on-device Python packages")
        }
    }
    // The soma library is reused unchanged: python/ holds the `soma` package (python/tests and scripts come along, spike only)
    sourceSets { getByName("main") { srcDir("../../python") } }
}

// The viewer page is the three.js bundle of rust/viewer (`npm run build:mobile` there). It is copied into the assets at
// build time, so the repository keeps one copy only.
val viewerBundle = layout.projectDirectory.file("../../rust/viewer/dist/mobile.js")
val copyViewer by tasks.registering(Copy::class) {
    from(viewerBundle)
    // the physics of "Try it". Not as .gz: the asset merger would unpack such a file and drop the ending
    from(layout.projectDirectory.file("../../rust/viewer/dist/mujoco.wasm.gz")) { rename { "mujoco.wasm.bin" } }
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
    androidTestImplementation(composeBom)
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
    androidTestImplementation("androidx.test.ext:junit:1.2.1")
    androidTestImplementation("androidx.test:runner:1.6.2")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20250107")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.10.2")
}
