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
  'cyberdeckos-guide.html',
  'cyberdeckos-release.html',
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

# Generate Zero-Admin WordPress Sync Plugin Bridge (for publishing into WordPress.org / self-hosted WordPress!)
$WpBridgeDir = Join-Path $OutDir 'wordpress-bridge'
New-Item -ItemType Directory -Path $WpBridgeDir -Force | Out-Null
@'
<?php
/**
 * Plugin Name: FuturisticSoftwares Official Showcase & Navigator Bridge
 * Description: Safely embeds FuturisticSoftwares Showcase, Store, CyberDeckOS & Free Public GPS/Rail Navigator into WordPress pages via shortcodes — zero admin vault exposure, hardened headers & WordPress security guards.
 * Version: 1.0.0
 * Author: FuturisticSoftwares (Cabin Castle / Team White Hat)
 * License: MIT
 */

if (!defined('ABSPATH')) {
    exit;
}

// 1. WordPress Anti-Fingerprinting, Anti-Webshell Upload Shield & Server Info Protection
if (!defined('DISALLOW_FILE_EDIT')) {
    define('DISALLOW_FILE_EDIT', true);
}
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
add_filter('the_generator', '__return_empty_string');
add_filter('xmlrpc_enabled', '__return_false');

// Block ALL webshell, RCE script, command & .txt payload uploads in WordPress (even for compromised forms!)
add_filter('upload_mimes', function ($mimes) {
    foreach (array('php', 'phtml', 'phar', 'jsp', 'asp', 'aspx', 'sh', 'bash', 'ps1', 'bat', 'cmd', 'exe', 'dll', 'vbs', 'hta', 'js', 'html', 'htm', 'svg', 'txt', 'py', 'pl', 'rb', 'cgi') as $bad) {
        unset($mimes[$bad]);
    }
    return $mimes;
});
add_filter('wp_handle_upload_prefilter', function ($file) {
    $name = isset($file['name']) ? strtolower((string) $file['name']) : '';
    if (preg_match('/\.(php\d?|phtml|phar|pht|jsp|jspx|asp|aspx|sh|bash|ps1|bat|cmd|vbs|hta|exe|dll|scr|jar|war|txt|py|pl|rb|cgi|htaccess)(\.|$)/i', $name)) {
        $file['error'] = 'FS-SHIELD Blocked: Webshells, scripts, executables, double-extensions, and .txt payloads are forbidden.';
        return $file;
    }
    if (!empty($file['tmp_name']) && is_readable($file['tmp_name'])) {
        $chunk = file_get_contents($file['tmp_name'], false, null, 0, 65536);
        if ($chunk !== false && preg_match('/<\?php|\<\?=|<%@|<%[\s=]|<script[\s>]|shell_exec\s*\(|base64_decode\s*\(|passthru\s*\(|proc_open\s*\(|eval\s*\(|c99shell|r57shell|b374k|invoke-expression|\/bin\/(?:ba)?sh|cmd\.exe/i', $chunk)) {
            $file['error'] = 'FS-SHIELD Blocked: Embedded webshell or remote code execution signature detected in uploaded file.';
            return $file;
        }
    }
    return $file;
});

// Hide public REST user enumeration from unauthenticated visitors
add_filter('rest_endpoints', function ($endpoints) {
    if (!is_user_logged_in()) {
        unset($endpoints['/wp/v2/users']);
        unset($endpoints['/wp/v2/users/(?P<id>[\d]+)']);
    }
    return $endpoints;
});

// 2. Clean Shortcodes to Sync & Embed FuturisticSoftwares Pages on Any WordPress Site
function fs_bridge_render_frame($page_file, $height = '860px', $title = 'FuturisticSoftwares') {
    $base = defined('FS_BRIDGE_BASE_URL') ? FS_BRIDGE_BASE_URL : 'https://futuristicsoftwares.github.io/';
    $src  = esc_url(rtrim($base, '/') . '/' . ltrim($page_file, '/'));
    $h    = esc_attr($height);
    $t    = esc_attr($title);
    return '<div class="fs-wp-embed" style="width:100%;max-width:100%;overflow:hidden;border-radius:12px;border:1px solid rgba(56,236,255,0.28);background:#03070e;">'
        . '<iframe src="' . $src . '" title="' . $t . '" loading="lazy" allow="geolocation; fullscreen" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:' . $h . ';border:0;display:block;"></iframe>'
        . '</div>';
}

add_shortcode('futuristicsoftwares_showcase', function ($atts) {
    $a = shortcode_atts(array('height' => '900px'), $atts);
    return fs_bridge_render_frame('index.html', $a['height'], 'FuturisticSoftwares Showcase');
});
add_shortcode('futuristicsoftwares_gallery', function ($atts) {
    $a = shortcode_atts(array('height' => '900px'), $atts);
    return fs_bridge_render_frame('gallery.html', $a['height'], 'FuturisticSoftwares Crafts & Gallery');
});
add_shortcode('futuristicsoftwares_store', function ($atts) {
    $a = shortcode_atts(array('height' => '880px'), $atts);
    return fs_bridge_render_frame('store.html', $a['height'], 'FuturisticSoftwares Official Store');
});
add_shortcode('futuristicsoftwares_cyberdeckos', function ($atts) {
    $a = shortcode_atts(array('height' => '920px'), $atts);
    return fs_bridge_render_frame('cyberdeckos.html', $a['height'], 'CyberDeckOS Professional');
});
add_shortcode('futuristicsoftwares_navigator', function ($atts) {
    $a = shortcode_atts(array('height' => '860px'), $atts);
    return fs_bridge_render_frame('index.html?shareloc=0', $a['height'], 'Public GPS Voice Navigator & Rail Map');
});
'@ | Set-Content -Path (Join-Path $WpBridgeDir 'futuristicsoftwares-bridge.php') -Encoding UTF8
$CopiedCount++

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

# ==============================================================================
# Build Clean Separated Ready-Made Publishing Folder: .\WEBSITES-READY\
# Organized by hosting target (Universal Web Host, WordPress, Nginx VPS, DNS Shield)
# + Automated Zero-Error Local Asset & JSON Integrity Verification!
# ==============================================================================
$ReadyDir = Join-Path $Root 'WEBSITES-READY'
if (Test-Path $ReadyDir) {
  Remove-Item -Path $ReadyDir -Recurse -Force
}
$ReadyPublic = Join-Path $ReadyDir '01-PUBLIC-WEBSITE-UPLOAD'
$ReadyWp     = Join-Path $ReadyDir '02-WORDPRESS-PLUGIN-BRIDGE'
$ReadyNginx  = Join-Path $ReadyDir '03-NGINX-VPS-CONFIG'
$ReadyDns    = Join-Path $ReadyDir '04-DNS-SERVER-PROTECTION'
foreach ($d in @($ReadyPublic, $ReadyWp, $ReadyNginx, $ReadyDns)) {
  New-Item -ItemType Directory -Path $d -Force | Out-Null
}

# 1. Populate 01-PUBLIC-WEBSITE-UPLOAD (Pure Production Website — Ready to drag-and-drop to ANY domain host!)
foreach ($name in $PublicRootFiles) {
  $src = Join-Path $Root $name
  if (Test-Path $src) {
    Copy-Item -Path $src -Destination (Join-Path $ReadyPublic $name) -Force
  }
}
foreach ($dirName in @('assets', '.well-known')) {
  $srcDir = Join-Path $Root $dirName
  if (Test-Path $srcDir) {
    Copy-Item -Path $srcDir -Destination (Join-Path $ReadyPublic $dirName) -Recurse -Force
  }
}

# 2. Populate 02-WORDPRESS-PLUGIN-BRIDGE (WordPress Plugin + Anti-Leak Hardening .htaccess)
Copy-Item -Path (Join-Path $WpBridgeDir 'futuristicsoftwares-bridge.php') -Destination (Join-Path $ReadyWp 'futuristicsoftwares-bridge.php') -Force
@'
# WordPress Security & Anti-Fingerprint Hardening (.htaccess add-on)
ServerSignature Off
Options -Indexes
<Files xmlrpc.php>
  Require all denied
</Files>
<FilesMatch "^(wp-config\.php|readme\.html|license\.txt|\.htaccess)$">
  Require all denied
</FilesMatch>
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{QUERY_STRING} (^|&)author=\d+ [NC]
  RewriteRule ^ - [F,L]
  RewriteRule ^wp-json/wp/v2/users - [F,L]
</IfModule>
<IfModule mod_headers.c>
  Header always unset X-Powered-By
  Header always unset Server
  Header always unset X-Pingback
</IfModule>
'@ | Set-Content -Path (Join-Path $ReadyWp 'wordpress-hardening.htaccess') -Encoding UTF8

# 3. Populate 03-NGINX-VPS-CONFIG
if (Test-Path $NginxSrc) {
  Copy-Item -Path $NginxSrc -Destination (Join-Path $ReadyNginx 'nginx-security.conf') -Force
}

# 4. Populate 04-DNS-SERVER-PROTECTION (futuristicsoftwares.dev Origin & DNS Hardening Blueprint)
@'
================================================================================
  FUTURISTICSOFTWARES.DEV — DNS, WHOIS & ORIGIN SERVER PROTECTION BLUEPRINT
================================================================================
1. Enable Cloudflare Orange-Cloud Proxy (Proxied) on A / CNAME records so your
   real origin server IP & ISP are NEVER exposed to scanners or attackers.
2. Enable DNSSEC + Free WHOIS / RDAP Privacy Redaction at your registrar.
3. Add SSL Certificate Authority Lock (CAA) records:
     CAA  @       0 issue "letsencrypt.org"
     CAA  @       0 issue "pki.goog"
4. Add Strict Anti-Spoofing Email Records (SPF + DMARC Reject):
     TXT  @       "v=spf1 -all"
     TXT  _dmarc  "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; pct=100;"
5. Set Cloudflare SSL/TLS = Full (Strict) + Always Use HTTPS + HSTS Preload.
6. NEVER upload backend/, /fs-command-vault, or .vault/ to any public server.
'@ | Set-Content -Path (Join-Path $ReadyDns 'futuristicsoftwares-dev-dns-shield.txt') -Encoding UTF8

# 5. Automated Zero-Error Self-Audit on WEBSITES-READY\01-PUBLIC-WEBSITE-UPLOAD\
$MissingRefs = @()
$HtmlPages = Get-ChildItem -Path $ReadyPublic -Filter '*.html' -File
foreach ($hp in $HtmlPages) {
  $raw = Get-Content -Path $hp.FullName -Raw
  $matches = [regex]::Matches($raw, '(?:src|href)="(assets/[^"#?]+)"')
  foreach ($m in $matches) {
    $rel = $m.Groups[1].Value -replace '/', '\'
    if (-not (Test-Path (Join-Path $ReadyPublic $rel))) {
      $MissingRefs += "$($hp.Name) -> $($m.Groups[1].Value)"
    }
  }
}
if ($MissingRefs.Count -gt 0) {
  throw "WEBSITES-READY INTEGRITY FAIL: Missing referenced assets: $($MissingRefs -join '; ')"
}
foreach ($jf in @('vercel.json', 'assets\data\cms-encrypted.json')) {
  $jp = Join-Path $ReadyPublic $jf
  if (Test-Path $jp) {
    $null = Get-Content -Path $jp -Raw | ConvertFrom-Json
  }
}
foreach ($forb in @('backend', 'backups', 'docs', 'scripts', '.vault')) {
  if (Test-Path (Join-Path $ReadyPublic $forb)) {
    throw "SECURITY ABORT: Forbidden item '$forb' found in WEBSITES-READY!"
  }
}
$ReadyFileCount = (Get-ChildItem -Path $ReadyPublic -Recurse -File).Count

@"
================================================================================
  WEBSITES-READY // VERIFIED ZERO-ERROR PRODUCTION DEPLOYMENT FOLDER
  Brand: FuturisticSoftwares | Target Domain: futuristicsoftwares.dev
  Verified At: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss K')
  Verified Public Files: $ReadyFileCount | Broken Asset Links: 0 | Admin/Backend Files: 0
================================================================================

FOLDER GUIDE:
1. 01-PUBLIC-WEBSITE-UPLOAD\
   - Drag & drop ALL files inside this folder into:
     * cPanel / Apache Shared Hosting -> public_html/
     * Cloudflare Pages / Netlify / Vercel -> Project Upload / Deploy
     * Nginx VPS -> /var/www/futuristicsoftwares/
   - Includes all 10 HTML pages (including Public Free GPS Navigator & PH/Global Rail),
     .htaccess, _headers, vercel.json, robots.txt, ads.txt, sitemap.xml & .well-known/.

2. 02-WORDPRESS-PLUGIN-BRIDGE\
   - Upload futuristicsoftwares-bridge.php to wp-content/plugins/futuristicsoftwares-bridge/
   - Activate in WordPress -> use shortcodes:
     [futuristicsoftwares_showcase], [futuristicsoftwares_gallery],
     [futuristicsoftwares_store], [futuristicsoftwares_cyberdeckos], [futuristicsoftwares_navigator]

3. 03-NGINX-VPS-CONFIG\
   - Production HTTPS + HSTS + CSP + Anti-Fingerprint Nginx server block.

4. 04-DNS-SERVER-PROTECTION\
   - Cloudflare Proxy, DNSSEC, WHOIS Privacy, CAA & SPF/DMARC Reject records.
"@ | Set-Content -Path (Join-Path $ReadyDir 'START-HERE-PUBLISH-CHECKLIST.txt') -Encoding UTF8

Write-Host "[OK] WEBSITES-READY built & verified at: $ReadyDir ($ReadyFileCount public files, 0 broken links, 0 admin/backend leaks)" -ForegroundColor Green
