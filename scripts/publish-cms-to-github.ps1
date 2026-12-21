<#
.SYNOPSIS
  1-Click Zero-Leak CMS Publisher for FuturisticSoftwares.github.io
.DESCRIPTION
  Runs the local Zero-Leak Security Auditor, stages ONLY clean published CMS
  outputs (cms-published.js, cms-encrypted.json, assets/uploads/) — plus
  optional website HTML/CSS/JS edits with -IncludeWebsiteFiles — commits, and
  pushes live to https://futuristicsoftwares.github.io/ (GitHub Pages main).
#>
param(
  [string]$Message = "Publish CMS content updates to FuturisticSoftwares.github.io",
  [switch]$IncludeWebsiteFiles
)

$ErrorActionPreference = 'Continue'
$root = 'C:\Project-PinoyUnknown\FuturisticSoftwares.github.io'
Set-Location $root

Write-Host "==============================================================" -ForegroundColor Cyan
Write-Host "  FUTURISTICSOFTWARES // 1-CLICK CMS -> GITHUB PAGES PUBLISHER" -ForegroundColor Cyan
Write-Host "==============================================================" -ForegroundColor Cyan

Write-Host "[1/3] Running Zero-Leak Security Audit..." -ForegroundColor Yellow
powershell -ExecutionPolicy Bypass -File "$root\scripts\security-audit.ps1"
if ($LASTEXITCODE -ne 0) {
  throw "Security audit failed — publish aborted to protect your repository!"
}

Write-Host "[2/3] Staging published CMS files & verified uploads..." -ForegroundColor Yellow
$targets = @('assets/data/cms-published.js', 'assets/data/cms-encrypted.json')
if (Test-Path "$root\assets\uploads") { $targets += 'assets/uploads' }

foreach ($t in $targets) {
  if (Test-Path (Join-Path $root $t)) {
    & git add $t
  }
}

if ($IncludeWebsiteFiles) {
  & git add *.html sitemap.xml manifest.webmanifest assets/css assets/js assets/data assets/img assets/image-assets
}

$staged = & git diff --cached --name-only
if (-not $staged) {
  Write-Host "[INFO] No new published CMS changes to push — https://futuristicsoftwares.github.io/ is already up to date!" -ForegroundColor Green
  exit 0
}

Write-Host "Files staged for live publish:" -ForegroundColor Cyan
$staged | ForEach-Object { Write-Host "  + $_" -ForegroundColor Gray }

Write-Host "[3/3] Committing & pushing live to GitHub Pages (main)..." -ForegroundColor Yellow
& git commit -m $Message
if ($LASTEXITCODE -ne 0) { throw "git commit failed with exit code $LASTEXITCODE" }

& git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "git push failed with exit code $LASTEXITCODE" }

$head = & git rev-parse --short HEAD
Write-Host ""
Write-Host "[SUCCESS] Published commit $head to https://futuristicsoftwares.github.io/ !" -ForegroundColor Green
Write-Host "Wait 30-60 seconds, then hard-refresh (Ctrl+F5) your live website." -ForegroundColor Cyan
