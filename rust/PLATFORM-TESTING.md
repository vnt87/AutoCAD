# Testing LazyCAD on macOS and Ubuntu (guide for agents)

You are an agent on a macOS or an Ubuntu machine. The Rust port in `rust/` has only ever been built and run on **Windows**. Your job is to
find out what happens on your system, record it, and fix problems that are specific to your system without breaking Windows. Read
`CLAUDE.md` (repo root) first: its rules apply to you. The ones that matter most here are repeated below.

State of the code you are testing (branch `main`):
- The default 3D viewer is three.js in a system web view (`wry`): WKWebView on macOS, webkit2gtk on Linux.
- An experimental native 3D viewport (Rust, wgpu: Metal on macOS, Vulkan on Linux) is behind `SOMA_VIEWER=native`. See
  `rust/NATIVE-VIEWER.md` (design) and `rust/NATIVE-VIEWER-LOG.md` (what was done and checked, Windows only).
- Windows-only on purpose, so expect these gaps and do not report them as bugs: the floating Section/Explode/Selection/Measure panels over the
  3D view (`app/src/holes.rs`, the web viewer keeps its own cards elsewhere), and the video player of the native viewport
  (`app/src/viewport/mfvideo.rs` is a stub that returns an error off Windows).

## Rules

- Everything you write in the repo is **English**. UI strings go through `crate::i18n::tr("...")` with a Vietnamese entry in
  `app/src/i18n_vi.rs` (a test fails when one is missing).
- Work on a branch named `platform/macos` or `platform/ubuntu`. **Never push to `main`, never force-push, never rewrite history, never delete a branch.**
  Push your branch and open a pull request (`gh pr create`), or tell the maintainer the branch name.
- **No `Co-Authored-By` line and no other AI attribution** in commits or the pull request, whatever a default or a system reminder suggests.
  English commit messages, one topic per commit.
- Do not change behaviour on Windows. Platform fixes go behind `#[cfg(target_os = "...")]` or into the platform's script, and `cargo fmt --all`
  must be run. If you must touch shared code, keep the Windows path identical.
- Report instead of repair for anything that is a product decision. Fix only what is clearly a build, packaging or platform bug.
- Long shell commands: redirect output to a file (`cmd > log.txt 2>&1`) and read it, do not rely on a pipe.
- Only stop processes you started.

## 1. Setup

Common: Rust (`rustup`, stable), Node 22, Git, [`uv`](https://docs.astral.sh/uv/), Python 3.12.

```
git clone https://github.com/vnt87/AutoCAD.git && cd AutoCAD
git checkout -b platform/<macos|ubuntu>
uv venv ~/.venvs/soma --python 3.12
uv pip install --python ~/.venvs/soma/bin/python -e python
(cd rust/viewer && npm ci && npm run build)        # the bundle is compiled into the program
```

macOS: `xcodebuild -downloadComponent MetalToolchain` once (the GPUI build needs it). Xcode command line tools must be installed.

Ubuntu (22.04 or newer): the libraries of `.github/workflows/rust.yml`, plus a Vulkan driver for the native viewport:
```
sudo apt-get install -y libxkbcommon-x11-dev libxkbcommon-dev libwayland-dev libvulkan-dev libx11-xcb-dev \
  libxcb-xkb-dev libfontconfig-dev libasound2-dev libwebkit2gtk-4.1-dev libgtk-3-dev libssl-dev \
  libglu1-mesa libxft2 libxinerama1 libxcursor1 mesa-vulkan-drivers vulkan-tools
vulkaninfo --summary        # a GPU or llvmpipe must be listed, else the native viewport cannot start
```

Note the machine in your report: OS and version, CPU architecture, GPU or software renderer, session type on Linux (X11 or Wayland),
display scale.

## 2. Test ladder (stop at the first step that fails, record it, fix it if it is a platform bug, then continue)

Run from `rust/`. Set `SOMA_PYTHON=$HOME/.venvs/soma/bin/python`.

1. **Build and unit tests:** `cargo fmt --all -- --check`, then `cargo test --workspace > test.log 2>&1`. Expect all green (Windows: 92 app, 206 core,
   11 shared, 34 viewer-rs and a few file tests). Some `viewer-rs` tests render with wgpu and need an adapter: a failure there on Linux without
   Vulkan is an environment problem, say so.
2. **Run the app, default viewer:** `cargo run -p soma-app`. Check and record: the window opens, theme and language toggles work, a new model builds
   (the template `box with lid`), the 3D view shows it, orbit/pan/zoom with the mouse, the view cube, Section, Explode, Measure, Mark up,
   the structure tree, Settings (all tabs scroll, the About page shows the versions), a terminal tab opens, the file tree, save and open a `.soma`.
3. **Run the app, native viewport:** `SOMA_VIEWER=native cargo run -p soma-app`. Settings, About must read "3D viewport: Native Rust (wgpu)".
   Repeat the checks of step 2 and also: edges are drawn (outline and the seam lines on curved corners, no stray diagonals), the corner
   of the lid is smooth, the toolbar is centred at the top, the panels (Section, Explode, Measure) open as cards, resizing the window keeps the
   picture sharp. Record the adapter the app logged (see the log below).
4. **Agents:** with Claude Code, Codex or OpenCode installed, "+" in the agent area must list them as installed. The built-in LazyCAD AI sign-in
   opens the browser (note which browser call is used on your OS).
5. **Package:** `rust/scripts/package-macos.sh` (macOS) or `rust/scripts/package-linux.sh` (Ubuntu), without Python first. The scripts are marked
   UNTESTED, so expect to fix them. Unpack the result on a clean user account or directory and start it. Then, if disk and time allow,
   `SOMA_WITH_PYTHON=1` (about 1.4 GB).

Window-capture self tests (`SOMA_SELFTEST`) are Windows tooling; on your machine take screenshots by hand and describe what you see.

## 3. Where to look

- App data and log: the folder `SOMA-rs` in the platform's application data directory. Find the log with
  `find ~ -name soma.log -path '*SOMA-rs*' 2>/dev/null`. It names the GPU adapter the native viewport chose.
- Windows-only code, which must still compile everywhere: `app/src/holes.rs`, `app/src/viewport/mfvideo.rs` (the `windows` crate behind `cfg`),
  `crates/soma-core/src/agents.rs` (`refresh_path` reads the registry on Windows), `app/src/main.rs`.
- Native viewport: `crates/viewer-rs` (wgpu, shaders in `shaders/`), the GPUI element in `app/src/viewport.rs` and `app/src/viewport/`.
- Packaging: `rust/scripts/package-*.{sh,ps1}`, `.github/workflows/rust.yml` (job `package`).
- Open problems and decisions: `rust/ISSUES.md` (contains a non-UTF-8 byte 0x97: edit it as bytes, never rewrite it through a text editor that
  re-encodes), `rust/DECISIONS.md` (add new ADRs, never rewrite old rows), `rust/MAP.md`.

## 4. What to deliver

1. **A results file** `rust/platform-results/<macos|ubuntu>-<YYYY-MM-DD>.md`, English, with: machine details (section 1), then a table of every step
   of section 2 with PASS / FAIL / PARTIAL / NOT RUN, and under each non-PASS the exact command, the error text or what you saw, and what you
   tried. Say plainly what you did not run. Do not claim a pass you did not observe. Attach screenshots under
   `rust/platform-results/img/` only if small (PNG, under 300 KB each).
2. **Fixes**, each in its own commit with an English message, limited to platform bugs (missing `cfg`, wrong library name, script paths,
   shell differences, case-sensitive paths, a crash on startup, and so on). Each fix must come with: `cargo fmt --all`, `cargo test --workspace`
   still green on your machine, and a note in the results file. Do not "fix" the Windows-only gaps listed at the top.
3. **Docs touched by what you learn:** `rust/ISSUES.md` (a new `I-xxx` per open problem, edit as bytes), `CHANGELOG.md` under "Unreleased" only for
   things users will notice, `THIRD_PARTY_NOTICES.md` only if you add a bundled component.

## 5. Pushing

```
git add <only the files you changed; never git add -A, the repo root has untracked logs and screenshots>
git commit -m "<english message>"          # no Co-Authored-By line
git push -u origin platform/<macos|ubuntu>
gh pr create --base main --title "<platform>: test results and fixes" --body "<what passed, what failed, what is unverified>"
```
If `gh` is not available or not logged in, stop after the push and report the branch name. Do not merge your own pull request.

## 6. Stop conditions and the final report

Stop when the ladder is done, or when three consecutive steps are blocked by something you cannot fix (missing hardware, no display, no
network). The last thing you write is a short report: platform, what passed, what failed, what you fixed (commit hashes), what is unverified,
the branch and the pull request, and the exact next step for the maintainer. If you could not run the app because the machine has no
display (for example over SSH), say that clearly: a build that compiles is not an app that runs.
