# Builds a zip of SOMA for Windows: soma.exe and resources\ side by side (the program finds resources\ next to itself).
# UNTESTED: written on macOS. Needs the WebView2 runtime on the target computer. Run from PowerShell.
$ErrorActionPreference = 'Stop'
$here = Resolve-Path (Join-Path $PSScriptRoot '..')
$repo = Resolve-Path (Join-Path $here '..')
$out = Join-Path $here 'target\package\soma-windows'
Push-Location $here; cargo build --release -p soma-app; Pop-Location
if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force (Join-Path $out 'resources') | Out-Null
Copy-Item (Join-Path $here 'target\release\soma-app.exe') (Join-Path $out 'soma.exe')
foreach ($d in 'template','skills','somaai','help') { Copy-Item -Recurse (Join-Path $repo "app\resources\$d") (Join-Path $out "resources\$d") }
Copy-Item (Join-Path $repo 'app\resources\skill-history.br'), (Join-Path $repo 'app\resources\icon.ico') (Join-Path $out 'resources')
Compress-Archive -Force -Path $out -DestinationPath (Join-Path $here 'target\package\soma-windows.zip')
Write-Host "Built target\package\soma-windows.zip"
