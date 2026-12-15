<#
.SYNOPSIS
  FuturisticSoftwares Standalone Web Domain Hosting Packager
.DESCRIPTION
  Builds the clean, self-contained single upload folder .\WEB-DOMAIN-HOSTING-PACKAGE\
  containing ONLY production website assets + Apache/Nginx/Cloudflare/Vercel security
  configs so you can drag-and-drop publish to any web domain host immediately.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\build-hosting-package.ps1
#>

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$OutDir = Join-Path $Root 'WEB-DOMAIN-HOSTING-PACKAGE'

if (Test-Path $OutDir) {
  Remove-Item -Path $OutDir -Recurse -Force
}
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null

# Exact production public files & folders (excludes git, docs, scripts, backups!)
$PublicRootFiles = @(
  'index.html',
  'gallery.html',
  'store.html',
  'about.html',
  'security.html',
  'privacy-policy.html',
  'terms.html',
  'contact.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'ads.txt',
  'manifest.webmanifest',
  '.htaccess',
  '_headers',
  'vercel.json',
  '.nojekyll'
)

$CopiedCount = 0
foreach ($name in $PublicRootFiles) {
  $src = Join-Path $Root $name
  if (Test-Path $src) {
    Copy-Item -Path $src -Destination (Join-Path $OutDir $name) -Force
    $CopiedCount++
  }
}

foreach ($dirName in @('assets', '.well-known')) {
  $srcDir = Join-Path $Root $dirName
  if (Test-Path $srcDir) {
    Copy-Item -Path $srcDir -Destination (Join-Path $OutDir $dirName) -Recurse -Force
    $CopiedCount += (Get-ChildItem -Path (Join-Path $OutDir $dirName) -Recurse -File).Count
  }
}

# Include optional hardened Nginx template inside hosting package
$NginxSrc = Join-Path $PSScriptRoot 'nginx-security.conf'
if (Test-Path $NginxSrc) {
  Copy-Item -Path $NginxSrc -Destination (Join-Path $OutDir 'nginx-security.conf') -Force
  $CopiedCount++
}

# Generate quick-start upload instructions inside the folder
@"
================================================================================
  FUTURISTICSOFTWARES — STANDALONE WEB DOMAIN HOSTING DEPLOYMENT PACKAGE
  Owner: Cabin Castle | Developer: Team White Hat x PinoyUnknown
================================================================================

HOW TO PUBLISH WHEN YOU BUY WEB DOMAIN HOSTING:

1. cPanel / Shared Apache Hosting (Hostinger, Namecheap, Bluehost, SiteGround, etc.):
   - Open File Manager -> navigate to `public_html/` (or `www/`).
   - Upload ALL files and folders INSIDE this `WEB-DOMAIN-HOSTING-PACKAGE` directory
     (be sure hidden files like `.htaccess` and `.well-known/security.txt` are included!).
   - Enable Free AutoSSL / Let's Encrypt HTTPS in your hosting panel.
   - `.htaccess` automatically enforces HTTPS, HSTS, strict CSP, and blocks dotfiles.

2. Cloudflare Pages / Netlify / Vercel:
   - Drag-and-drop this entire `WEB-DOMAIN-HOSTING-PACKAGE` folder into your dashboard
     (or connect your GitHub repository directly).
   - `_headers` (Cloudflare/Netlify) and `vercel.json` (Vercel) activate full security headers.

3. VPS / Dedicated Nginx Server:
   - Copy all site files to `/var/www/futuristicsoftwares/`.
   - Apply the included `nginx-security.conf` template (replace `yourdomain.com` and SSL cert paths).
   - Reload Nginx: `sudo nginx -t && sudo systemctl reload nginx`.

4. Custom Domain Checklist (After Connecting Your Domain):
   - Update canonical URLs in `sitemap.xml`, `robots.txt`, `.well-known/security.txt`,
     and `assets/data/site-config.js` from `futuristicsoftwares.github.io` to your custom domain.
   - Re-run `scripts/build-hosting-package.ps1` to refresh this upload folder anytime!
"@ | Set-Content -Path (Join-Path $OutDir 'DEPLOY-HERE-README.txt') -Encoding UTF8

Write-Host "[OK] Standalone hosting package built at: $OutDir ($CopiedCount production files ready)" -ForegroundColor Green
