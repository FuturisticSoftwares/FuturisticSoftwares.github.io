<#
.SYNOPSIS
  Zero-Leak Multi-Repo Publisher for FuturisticSoftwares GitHub Repositories
.DESCRIPTION
  PowerShell 5.1 & 7 compatible publisher that:
  1) Optionally clears stale/suspended cached GitHub credentials (-ResetGitHubLogin)
  2) Runs the Zero-Leak Security Audit
  3) Pushes ONLY clean website files to FuturisticSoftwares/FuturisticSoftwares.github.io
  4) Pushes each separated sub-project to its dedicated FuturisticSoftwares repo
     without creating nested .git folders inside your workspace.
#>
param(
  [switch]$ResetGitHubLogin,
  [string]$GitUserName = ""
)

$ErrorActionPreference = 'Continue'
$root = 'C:\Project-PinoyUnknown\FuturisticSoftwares.github.io'
Set-Location $root

function Invoke-GitChecked {
  param([string[]]$GitArgs)
  & git @GitArgs
  if ($LASTEXITCODE -ne 0) {
    throw "git $($GitArgs -join ' ') failed with exit code $LASTEXITCODE"
  }
}

if ($ResetGitHubLogin) {
  Write-Host "[0/3] Clearing old cached GitHub credentials from Windows Credential Manager..." -ForegroundColor Yellow
  cmdkey /delete:git:https://github.com 2>$null | Out-Null
  Write-Host "      Cleared old GitHub tokens. Git will prompt you to sign in with your active GitHub account." -ForegroundColor Green
}

if ($GitUserName) {
  & git config --global user.name $GitUserName
  Write-Host "[OK] Updated global git user.name -> $GitUserName" -ForegroundColor Green
}

Write-Host "[1/3] Running Universal Zero-Leak Security Audits..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File "$root\scripts\security-audit.ps1"
if ($LASTEXITCODE -ne 0) { throw "Website security audit failed — push aborted!" }
if (Test-Path "$root\scripts\audit-all-workspace-projects.ps1") {
  powershell -ExecutionPolicy Bypass -File "$root\scripts\audit-all-workspace-projects.ps1"
  if ($LASTEXITCODE -ne 0) { throw "Workspace-wide zero-leak audit failed — push aborted!" }
}

Write-Host "[2/3] Pushing clean website to FuturisticSoftwares/FuturisticSoftwares.github.io..." -ForegroundColor Cyan
Invoke-GitChecked @('push', '-u', 'origin', 'main')
Write-Host "[PUSHED] FuturisticSoftwares/FuturisticSoftwares.github.io (main)" -ForegroundColor Green

Write-Host "[3/3] Pushing separated ecosystem repositories..." -ForegroundColor Cyan
$pushMap = @(
  @{ Name='CyberBrowser';             Src="$root\CyberBrowser";             Url='https://github.com/FuturisticSoftwares/CyberBrowser.git';             Msg='Release CyberBrowser v2.2.0 — Clean HUD Rail, CyberBrowser SVG Icon & Auto-Start CyberWorld 3D' },
  @{ Name='CyberConky';               Src="$root\CyberConky";               Url='https://github.com/FuturisticSoftwares/CyberConky.git';               Msg='Release CyberConky v2.3.0 — Always-Transparent HUD, Top-Bar Mini Buttons & 6 SmartWatch OS Clock Faces' },
  @{ Name='CyberDeckOS-PlasmaStyle';  Src="$root\CyberDeckOS-PlasmaStyle";  Url='https://github.com/FuturisticSoftwares/CyberDeckOS-PlasmaStyle.git';  Msg='Sync CyberDeckOS-PlasmaStyle — Custom HUD Plasma Desktop Theme' },
  @{ Name='CyberDeckOS-ColorScheme';  Src="$root\CyberDeckOS-ColorScheme";  Url='https://github.com/FuturisticSoftwares/CyberDeckOS-ColorScheme.git';  Msg='Release CyberDeckOS-ColorScheme v2.1.0 — 15 Tactical CyberDeckOS KDE Color Schemes' },
  @{ Name='CyberDeckOS-SplashScreen'; Src="$root\CyberDeckOS-SplashScreen"; Url='https://github.com/FuturisticSoftwares/CyberDeckOS-SplashScreen.git'; Msg='Sync CyberDeckOS-SplashScreen — Animated QML Boot SplashScreen' },
  @{ Name='CyberDeck-PUBLIC-CCTV';    Src="$root\CyberDeck-PUBLIC-CCTV";    Url='https://github.com/FuturisticSoftwares/CyberDeck-PUBLIC-CCTV.git';    Msg='Sync CyberDeck-PUBLIC-CCTV — Open Legal Municipal Traffic & Weather Camera Viewer' },
  @{ Name='TerminalDeck-WebUI';       Src="$root\TerminalDeck-WebUI";       Url='https://github.com/FuturisticSoftwares/TerminalDeck-WebUI.git';       Msg='Update TerminalDeck-WebUI v2.0.0 — WHITEHATDEV HUD & GitHub Sync' },
  @{ Name='TerminalDeck';             Src="$root\TerminalDeck";             Url='https://github.com/FuturisticSoftwares/TerminalDeck.git';             Msg='Release TerminalDeck Core CLI & Store Assets' },
  @{ Name='TerminalDeck-Python';      Src="$root\TerminalDeck-Python";      Url='https://github.com/FuturisticSoftwares/TerminalDeck-Python.git';      Msg='Release TerminalDeck-Python CLI & Telemetry Suite' },
  @{ Name='CyberKeyboard';            Src="$root\CyberKeyboard";            Url='https://github.com/FuturisticSoftwares/CyberKeyboard.git';            Msg='Release CyberKeyboard v2.0.0 — Standalone Native PyQt6 Desktop Floating RGB Keyboard (xdotool)' },
  @{ Name='CyberKeyboard-FloatingUI'; Src="$root\CyberKeyboard-FloatingUI"; Url='https://github.com/FuturisticSoftwares/CyberKeyboard-FloatingUI.git'; Msg='Release CyberKeyboard-FloatingUI v2.0.0 — Standalone Native PyQt6 Floating RGB Touch Deck' },
  @{ Name='VirtualDisplay';           Src="$root\VirtualDisplay";           Url='https://github.com/FuturisticSoftwares/VirtualDisplay.git';           Msg='Sync VirtualDisplay v1.1.0 — FS-OS Virtual Screen Display HUD' }
)

$stageBase = Join-Path $env:TEMP 'fs-gh-sync-stage'
if (Test-Path $stageBase) { Remove-Item -Recurse -Force $stageBase }
New-Item -ItemType Directory -Force -Path $stageBase | Out-Null

foreach ($repo in $pushMap) {
  $dir = Join-Path $stageBase $repo.Name
  Write-Host "--- Syncing $($repo.Name) -> $($repo.Url) ---" -ForegroundColor Yellow
  & git clone $repo.Url $dir
  if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARN] Could not clone $($repo.Name) — check repo permissions & continue." -ForegroundColor Red
    continue
  }
  Push-Location $dir
  try {
    # Mirror cleanly while STRICTLY excluding docs/, guides, manuals, ISOs, and secrets!
    robocopy $repo.Src $dir /MIR /XD .git dist node_modules __pycache__ docs wsl live-build /XF *.iso *.iso.new *.iso.sha256.new *.vhdx *.vdi *.pyc *.log *GUIDE*.md *HOW-TO*.md *MANUAL*.md *USAGE*.md *ROADMAP*.md | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "Robocopy failed for $($repo.Name) ($LASTEXITCODE)" }
    # Explicitly purge any pre-existing docs/ or guide files from remote clone so they are removed from GitHub!
    Remove-Item -Recurse -Force (Join-Path $dir "docs") -ErrorAction SilentlyContinue
    Get-ChildItem -Path $dir -Recurse -File -Include "*GUIDE*.md","*HOW-TO*.md","*MANUAL*.md","*USAGE*.md","*ROADMAP*.md" -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
    & git checkout -B main
    & git add -A
    $changes = & git status --porcelain
    if ($changes) {
      Invoke-GitChecked @('commit', '-m', $repo.Msg)
      Invoke-GitChecked @('push', '-u', 'origin', 'main')
      Write-Host "[PUSHED] $($repo.Name)" -ForegroundColor Green
    } else {
      Write-Host "[UP-TO-DATE] $($repo.Name)" -ForegroundColor DarkGray
    }
  } finally {
    Pop-Location
  }
}

Remove-Item -Recurse -Force $stageBase -ErrorAction SilentlyContinue
Write-Host "[DONE] All FuturisticSoftwares repositories synced!" -ForegroundColor Green
