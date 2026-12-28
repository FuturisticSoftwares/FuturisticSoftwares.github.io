<#
.SYNOPSIS
  FuturisticSoftwares Standalone Web Domain Hosting Packager (futuristicsoftwares.dev Ready)
.DESCRIPTION
  Builds the clean, self-contained single upload folder .\WEB-DOMAIN-HOSTING-PACKAGE\
  containing ONLY production public website assets + Apache/Nginx/Cloudflare/Vercel
  security & monetization configs. STRICTLY EXCLUDES backend/, admin CMS portals,
  vaults, docs, scripts, and backups so zero admin surfaces ever reach public hosting.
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

# Exact production public files & folders (ZERO backend, ZERO admin portal, ZERO docs/scripts/backups!)
$PublicRootFiles = @(
  'index.html',
  'gallery.html',
  'store.html',
  'cyberdeckos.html',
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
  '.nojekyll',
  'CNAME'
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

# Include hardened Nginx template for VPS / futuristicsoftwares.dev hosting
$NginxSrc = Join-Path $PSScriptRoot 'nginx-security.conf'
if (Test-Path $NginxSrc) {
  Copy-Item -Path $NginxSrc -Destination (Join-Path $OutDir 'nginx-security.conf') -Force
  $CopiedCount++
}

# Hard Zero-Admin-Exposure Verification Guard
foreach ($forbidden in @('backend', 'backups', 'docs', 'scripts')) {
  if (Test-Path (Join-Path $OutDir $forbidden)) {
    throw "SECURITY ABORT: Forbidden directory '$forbidden' detected in WEB-DOMAIN-HOSTING-PACKAGE!"
  }
}

# Generate quick-start upload instructions inside the local-only hosting package
@"
================================================================================
  FUTURISTICSOFTWARES — STANDALONE WEB DOMAIN HOSTING DEPLOYMENT PACKAGE
  Owner: Cabin Castle | Developer: Team White Hat x PinoyUnknown
  Primary Target Custom Domain: futuristicsoftwares.dev
================================================================================

SECURITY GUARANTEE:
- Contains 100% PUBLIC STATIC PRODUCTION FILES ONLY.
- ZERO backend/ code, ZERO /fs-command-vault admin portal, ZERO vaults or secrets.
- Pre-hardened for Google AdSense (Consent Mode v2), Cloudflare, Vercel, Apache & Nginx.

HOW TO DEPLOY WHEN YOU BUY futuristicsoftwares.dev:

1. Cloudflare Pages / Netlify / Vercel (Fastest Free Global Edge + Free SSL):
   - Connect your GitHub repo OR drag-and-drop this `WEB-DOMAIN-HOSTING-PACKAGE` folder.
   - Add Custom Domain: `futuristicsoftwares.dev` and `www.futuristicsoftwares.dev`.
   - `_headers` (Cloudflare/Netlify) and `vercel.json` (Vercel) apply full security & AdSense CSP automatically.
   - Optional: Paste your exported Cloudflare WAF IP-ban expression from local FS-VAULT Studio.

2. cPanel / Shared Apache Hosting (Hostinger, Namecheap, SiteGround, etc.):
   - Upload ALL files & folders inside `WEB-DOMAIN-HOSTING-PACKAGE` into `public_html/`.
   - Ensure hidden files (`.htaccess` and `.well-known/security.txt`) are uploaded.
   - Enable Free AutoSSL / Let's Encrypt HTTPS. `.htaccess` enforces HTTPS + CSP + JSON payload allowlists.

3. GitHub Pages with Custom Domain (`futuristicsoftwares.dev`):
   - In your domain registrar DNS for `futuristicsoftwares.dev`:
       A     @    185.199.108.153
       A     @    185.199.109.153
       A     @    185.199.110.153
       A     @    185.199.111.153
       CNAME www  futuristicsoftwares.github.io
   - In local FS-VAULT Studio -> Publish, Domain & Ads -> enable `Activate Custom Domain CNAME` and click `Publish Live`.

4. Monetization Activation (Google AdSense):
   - In local FS-VAULT Studio -> Publish, Domain & Ads:
     enter your real `ca-pub-XXXXXXXXXXXXXXXX`, enable Google AdSense, save, and click `Publish Live`.
"@ | Set-Content -Path (Join-Path $OutDir 'DEPLOY-HERE-README.txt') -Encoding UTF8

Write-Host "[OK] Standalone hosting package built at: $OutDir ($CopiedCount production files, 0 admin/backend files)" -ForegroundColor Green
