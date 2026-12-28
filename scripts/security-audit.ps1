<#
.SYNOPSIS
  FuturisticSoftwares Local Zero-Leak & Security Hardening Auditor
.DESCRIPTION
  Run this script before every git commit or web-hosting upload to guarantee
  zero leaked API keys, tokens, passwords, private keys, database strings,
  or unsafe XSS sinks exist in your public website files.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\security-audit.ps1
#>

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Failures = 0

Write-Host "`n============================================================" -ForegroundColor Cyan
Write-Host "  FUTURISTICSOFTWARES // LOCAL ZERO-LEAK SECURITY AUDITOR" -ForegroundColor Cyan
Write-Host "============================================================`n" -ForegroundColor Cyan

# 1. Check for forbidden secret/database files outside backups/git
$ForbiddenExts = @('.env', '.pem', '.key', '.p12', '.pfx', '.db', '.sqlite', '.sqlite3', '.sql', '.jks')
$AllPublicFiles = Get-ChildItem -Path $Root -Recurse -File | Where-Object {
  $_.FullName -notmatch '\\\.git\\' -and
  $_.FullName -notmatch '\\backups\\' -and
  $_.FullName -notmatch '\\backend\\\.vault\\' -and
  $_.FullName -notmatch '\\backend\\data\\' -and
  $_.FullName -notmatch '\\assets\\vendor\\' -and
  $_.FullName -notmatch '\\WEB-DOMAIN-HOSTING-PACKAGE\\' -and
  $_.FullName -notmatch '\\WEBSITES-READY\\' -and
  $_.FullName -notmatch '\\(CyberDeckOS|CyberBrowser|CyberCloud9|CyberConky|CyberDeckOS-PlasmaStyle|CyberDeckOS-ColorScheme|CyberDeckOS-SplashScreen|CyberDeck-PUBLIC-CCTV|TerminalDeck|TerminalDeck-WebUI|TerminalDeck-Python|VirtualDisplay|CyberKeyboard|CyberKeyboard-FloatingUI)\\'
}

foreach ($file in $AllPublicFiles) {
  if ($ForbiddenExts -contains $file.Extension.ToLower() -or $file.Name -like '.env*') {
    Write-Host "[FAIL] Forbidden secret/database file detected: $($file.FullName)" -ForegroundColor Red
    $Failures++
  }
}

# 2. Scan public text files for high-risk secret patterns
$SecretPatterns = @(
  @{ Name = 'AWS Access Key';      Regex = 'AKIA[0-9A-Z]{16}' },
  @{ Name = 'GitHub Classic PAT';  Regex = 'ghp_[A-Za-z0-9]{36}' },
  @{ Name = 'GitHub Fine PAT';     Regex = 'github_pat_[A-Za-z0-9_]{20,}' },
  @{ Name = 'OpenAI/Secret Key';   Regex = 'sk-[A-Za-z0-9]{20,}' },
  @{ Name = 'Stripe Live Key';     Regex = 'sk_live_[A-Za-z0-9]{16,}' },
  @{ Name = 'Google API Key';      Regex = 'AIza[0-9A-Za-z\-_]{35}' },
  @{ Name = 'Private Key Header';  Regex = '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----' },
  @{ Name = 'Database URI';        Regex = '(mongodb(\+srv)?|postgres(ql)?|mysql)://[^\s]+' }
)

$ScanTargets = $AllPublicFiles | Where-Object {
  $_.Extension.ToLower() -in @('.html', '.css', '.js', '.json', '.txt', '.xml', '.webmanifest', '.yml', '.yaml', '.md') -and
  $_.Name -ne 'security-audit.ps1' -and
  $_.Name -ne 'security-shield.yml'
}

foreach ($file in $ScanTargets) {
  $content = Get-Content -Path $file.FullName -Raw -ErrorAction SilentlyContinue
  if (-not $content) { continue }
  foreach ($pat in $SecretPatterns) {
    if ($content -cmatch $pat.Regex) {
      Write-Host "[FAIL] Potential $($pat.Name) found in $($file.FullName)" -ForegroundColor Red
      $Failures++
    }
  }
}

# 3. Audit JS files for dangerous XSS/code-execution sinks
$JsFiles = Get-ChildItem -Path (Join-Path $Root 'assets\js') -Filter '*.js' -File -ErrorAction SilentlyContinue
$UnsafeJsRegex = '(\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(|\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML\s*\()'
foreach ($js in $JsFiles) {
  $raw = Get-Content -Path $js.FullName -Raw
  if ($raw -match $UnsafeJsRegex) {
    Write-Host "[FAIL] Dangerous JS sink detected in $($js.Name)" -ForegroundColor Red
    $Failures++
  }
}

# 4. Verify CSP & Referrer Meta on every root HTML page
$HtmlFiles = Get-ChildItem -Path $Root -Filter '*.html' -File
foreach ($html in $HtmlFiles) {
  $raw = Get-Content -Path $html.FullName -Raw
  if ($raw -notmatch 'http-equiv="Content-Security-Policy"') {
    Write-Host "[FAIL] Missing Content-Security-Policy meta tag in $($html.Name)" -ForegroundColor Red
    $Failures++
  }
  if ($raw -notmatch 'name="referrer"') {
    Write-Host "[FAIL] Missing Referrer policy meta tag in $($html.Name)" -ForegroundColor Red
    $Failures++
  }
  if ($raw -match '\son(click|load|error|mouseover|submit)\s*=') {
    Write-Host "[FAIL] Inline event handler detected in $($html.Name)" -ForegroundColor Red
    $Failures++
  }
}

# 5. Verify .gitignore protects secrets & local backups
$GitIgnorePath = Join-Path $Root '.gitignore'
if (Test-Path $GitIgnorePath) {
  $gi = Get-Content -Path $GitIgnorePath -Raw
  foreach ($mustIgnore in @('.env', '*.key', 'backend/.vault/', 'backend/data/', 'backups/', 'WEB-DOMAIN-HOSTING-PACKAGE/')) {
    if ($gi -notmatch [regex]::Escape($mustIgnore)) {
      Write-Host "[FAIL] .gitignore missing rule: $mustIgnore" -ForegroundColor Red
      $Failures++
    }
  }
} else {
  Write-Host "[FAIL] .gitignore file is missing!" -ForegroundColor Red
  $Failures++
}

if ($Failures -eq 0) {
  Write-Host "[PASS] Zero leaked credentials, zero unsafe JS sinks, all HTML CSP guards verified." -ForegroundColor Green
  Write-Host "[PASS] Website passed all FuturisticSoftwares Zero-Leak security checks!`n" -ForegroundColor Green
  exit 0
} else {
  Write-Host "`n[BLOCKED] Security audit detected $Failures issue(s). Resolve before publishing.`n" -ForegroundColor Red
  exit 1
}
