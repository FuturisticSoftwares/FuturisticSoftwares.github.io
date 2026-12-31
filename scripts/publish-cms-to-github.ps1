<#
.SYNOPSIS
  1-Click Zero-Leak & Zero-Admin-Exposure CMS Publisher for FuturisticSoftwares.github.io
.DESCRIPTION
  Runs the local Zero-Leak Security Auditor, rebuilds WEB-DOMAIN-HOSTING-PACKAGE,
  stages ONLY clean published public website files (strictly NEVER backend/,
  admin portal, vaults, or private docs), commits, and pushes live to GitHub Pages.
#>
param(
  [string]$Message = "Publish CMS content updates to FuturisticSoftwares.github.io",
  [switch]$IncludeWebsiteFiles
)

$ErrorActionPreference = 'Continue'
$root = 'C:\Project-PinoyUnknown\FuturisticSoftwares.github.io'
Set-Location $root

Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "  FUTURISTICSOFTWARES // 1-CLICK ZERO-ADMIN LIVE PUBLISHER" -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan

Write-Host "[1/4] Running Zero-Leak Security Audit..." -ForegroundColor Yellow
powershell -ExecutionPolicy Bypass -File "$root\scripts\security-audit.ps1"
if ($LASTEXITCODE -ne 0) {
  throw "Security audit failed — publish aborted to protect your repository!"
}

Write-Host "[2/4] Rebuilding Standalone Web-Domain Hosting Package..." -ForegroundColor Yellow
powershell -ExecutionPolicy Bypass -File "$root\scripts\build-hosting-package.ps1"
if ($LASTEXITCODE -ne 0) {
  throw "Hosting package rebuild failed!"
}

Write-Host "[3/4] Staging ONLY clean public website & CMS outputs..." -ForegroundColor Yellow
$targets = @('assets/data/cms-published.js', 'assets/data/cms-public.json', 'assets/data/cms-encrypted.json', 'assets/data/cms-theme.json', 'assets/data/news-auto-feed.js', 'assets/data/news-auto-feed.json')
if (Test-Path "$root\assets\uploads") { $targets += 'assets/uploads' }

foreach ($t in $targets) {
  if (Test-Path (Join-Path $root $t)) {
    & git add $t
  }
}

if ($IncludeWebsiteFiles) {
  $siteTargets = @(
    'index.html', 'gallery.html', 'store.html', 'news.html', 'cyberdeckos.html', 'cyberdeckos-guide.html', 'cyberdeckos-release.html',
    'about.html', 'contact.html', 'security.html', 'privacy-policy.html',
    'terms.html', '404.html', 'robots.txt', 'sitemap.xml', 'ads.txt',
    'manifest.webmanifest', '.htaccess', '_headers', 'vercel.json',
    '.gitignore', 'assets/css', 'assets/js', 'assets/data', 'assets/img', 'assets/image-assets'
  )
  if (Test-Path "$root\CNAME") { $siteTargets += 'CNAME' }
  foreach ($st in $siteTargets) {
    if (Test-Path (Join-Path $root $st)) {
      & git add $st
    }
  }
}

# Hard Zero-Admin-Exposure & Zero-Private-Docs Safety Gate
$staged = & git diff --cached --name-only
$forbiddenStaged = $staged | Where-Object { $_ -match '^(backend/|docs/|backups/|WEB-DOMAIN-HOSTING-PACKAGE/|WEBSITES-READY/)' -or $_ -match '(GUIDE|HOW-TO|MANUAL|USAGE)\.md$' -or $_ -match '\.(env|key|pem|db|sqlite|sql)$' }
if ($forbiddenStaged) {
  Write-Host "[BLOCKED] Forbidden admin/backend/doc files detected in staging:" -ForegroundColor Red
  $forbiddenStaged | ForEach-Object { Write-Host "  X $_" -ForegroundColor Red }
  & git reset HEAD -- backend/ docs/ 2>$null
  throw "Publish aborted: backend/admin/doc files must NEVER be pushed to public GitHub!"
}

if (-not $staged) {
  Write-Host "[INFO] No new published public changes to push — https://futuristicsoftwares.github.io/ is already up to date!" -ForegroundColor Green
  exit 0
}

Write-Host "Clean public files staged for live publish:" -ForegroundColor Cyan
$staged | ForEach-Object { Write-Host "  + $_" -ForegroundColor Gray }

Write-Host "[4/4] Committing & pushing live to GitHub Pages (main)..." -ForegroundColor Yellow
& git commit -m $Message
if ($LASTEXITCODE -ne 0) { throw "git commit failed with exit code $LASTEXITCODE" }

& git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "git push failed with exit code $LASTEXITCODE" }

$head = & git rev-parse --short HEAD
Write-Host ""
Write-Host "[SUCCESS] Published commit $head to https://futuristicsoftwares.github.io/ (ZERO admin/backend exposed)!" -ForegroundColor Green
Write-Host "Wait 30-60 seconds, then hard-refresh (Ctrl+F5) your live website." -ForegroundColor Cyan
