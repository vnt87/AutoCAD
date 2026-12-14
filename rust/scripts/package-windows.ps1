# Builds a zip of LazyCAD for Windows: soma.exe and resources\ side by side (the program finds resources\ next to itself).
# UNTESTED: written on macOS; CI runs it (.github/workflows/rust.yml, job package). Needs the WebView2 runtime on the
# target computer. Run from PowerShell.
#   -WithPython   also bundles the standalone Python runtime in resources\python (needs uv)
param([switch]$WithPython)
$ErrorActionPreference = 'Stop'
$here = Resolve-Path (Join-Path $PSScriptRoot '..')
$repo = Resolve-Path (Join-Path $here '..')
$base = Join-Path $here 'target\package'
$out = Join-Path $base 'soma-windows'
if (Test-Path (Join-Path $here 'viewer\node_modules')) { Push-Location (Join-Path $here 'viewer'); npm run build | Out-Null; Pop-Location }
try { python (Join-Path $here 'scripts\gen-third-party.py') | Out-Null } catch { Write-Host 'THIRD_PARTY_RUST.md not regenerated' }
Push-Location $here; cargo build --release -p soma-app; if ($LASTEXITCODE) { throw 'cargo build failed' }; Pop-Location
if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force (Join-Path $out 'resources') | Out-Null
Copy-Item (Join-Path $here 'target\release\soma-app.exe') (Join-Path $out 'soma.exe')
foreach ($d in 'template','skills','somaai','help') { Copy-Item -Recurse (Join-Path $repo "app\resources\$d") (Join-Path $out "resources\$d") }
Copy-Item (Join-Path $repo 'app\resources\skill-history.br'), (Join-Path $repo 'app\resources\icon.ico') (Join-Path $out 'resources')
Copy-Item (Join-Path $repo 'THIRD_PARTY_NOTICES.md'), (Join-Path $repo 'LICENSE') $out
if (Test-Path (Join-Path $repo 'app\resources\fonts')) { Copy-Item -Recurse (Join-Path $repo 'app\resources\fonts') (Join-Path $out 'resources\fonts') }
if (Test-Path (Join-Path $here 'THIRD_PARTY_RUST.md')) { Copy-Item (Join-Path $here 'THIRD_PARTY_RUST.md') $out }
if ($WithPython) {
  uv run --no-project --python 3.12 python (Join-Path $repo 'python\scripts\build_runtime.py') --target (Join-Path $out 'resources\python')
  if ($LASTEXITCODE) { throw 'build_runtime.py failed' }
}
$zip = Join-Path $base 'soma-windows-x86_64.zip'
Compress-Archive -Force -Path $out -DestinationPath $zip
Write-Host "Built $zip"
