<#
.SYNOPSIS
  FuturisticSoftwares Universal Zero-Leak Security Auditor (All Local Projects & GitHub Repos)
.DESCRIPTION
  Audits EVERY project directory inside C:\Project-PinoyUnknown\FuturisticSoftwares.github.io
  for accidental exposure of API keys, AES keys, passwords, passphrases, serial keys,
  private certificates, databases (.db/.sqlite/.sql), .env files, and sensitive logs (.log/.txt).
  Also installs a local Git pre-commit guard so secrets can never be committed.
#>
$ErrorActionPreference = 'Stop'
$Root = 'C:\Project-PinoyUnknown\FuturisticSoftwares.github.io'
$Failures = 0

Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host "  FUTURISTICSOFTWARES // UNIVERSAL MULTI-PROJECT ZERO-LEAK AUDITOR" -ForegroundColor Cyan
Write-Host "=====================================================================" -ForegroundColor Cyan

$ForbiddenExts = @('.env', '.pem', '.key', '.p12', '.pfx', '.jks', '.db', '.sqlite', '.sqlite3', '.sql', '.aes', '.kdbx', '.ovpn', '.ppk')
$SecretPatterns = @(
  @{ Name='AWS Access Key';       Regex='AKIA[0-9A-Z]{16}' },
  @{ Name='GitHub PAT';           Regex='(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})' },
  @{ Name='OpenAI/API Secret';    Regex='sk-(proj-)?[A-Za-z0-9]{24,}' },
  @{ Name='Stripe Live Key';      Regex='sk_live_[A-Za-z0-9]{16,}' },
  @{ Name='Google API Key';       Regex='AIza[0-9A-Za-z\-_]{35}' },
  @{ Name='Private Key Block';    Regex='-----BEGIN (RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----' },
  @{ Name='Live DB URI';          Regex='(mongodb(\+srv)?|postgres(ql)?|mysql)://[^/\s]+:[^@\s]+@' },
  @{ Name='Raw AES/Serial Leak';  Regex='(?i)(AES_SECRET_KEY|MASTER_PASSPHRASE|LICENSE_SERIAL_KEY)\s*=\s*["'']?[A-Za-z0-9+/=_-]{16,}' }
)

$IgnoreDirRegex = '\\(\.git|node_modules|__pycache__|wsl|backups|OldVersion|backend\\\.vault|backend\\data|live-build\\work|live-build\\out|dist|assets\\vendor|WEB-DOMAIN-HOSTING-PACKAGE|WEBSITES-READY)\\'
$TextExts = @('.html','.css','.js','.mjs','.py','.sh','.ps1','.json','.yml','.yaml','.md','.txt','.conf','.cfg','.conkyrc','.desktop','.qml','.colors')

$Files = Get-ChildItem -Path $Root -Recurse -File -Force -ErrorAction SilentlyContinue | Where-Object {
  $_.FullName -notmatch $IgnoreDirRegex
}

$Scanned = 0
foreach ($f in $Files) {
  $ext = $f.Extension.ToLowerInvariant()
  if (($f.Name -like '.env*' -and $f.Name -ne '.env.example') -or ($ForbiddenExts -contains $ext)) {
    Write-Host "[FAIL] Forbidden secret/database file: $($f.FullName)" -ForegroundColor Red
    $Failures++
    continue
  }
  if ($f.Name -match '(?i)(passwords|credentials|secrets|apikeys|serial_keys|private_keys)\.txt$') {
    Write-Host "[FAIL] Sensitive credentials .txt file detected: $($f.FullName)" -ForegroundColor Red
    $Failures++
    continue
  }
  if ($TextExts -contains $ext -and $f.Name -notin @('security-audit.ps1','audit-all-workspace-projects.ps1','audit-cyberdeckos-repo.ps1','security-shield.yml')) {
    $Scanned++
    $raw = Get-Content -Raw -LiteralPath $f.FullName -ErrorAction SilentlyContinue
    if (-not $raw) { continue }
    foreach ($pat in $SecretPatterns) {
      if ($raw -match $pat.Regex) {
        Write-Host "[FAIL] $($pat.Name) pattern matched in $($f.FullName) (value redacted)" -ForegroundColor Red
        $Failures++
      }
    }
  }
}

# Install local Git pre-commit guard if .git exists
$hookPath = Join-Path $Root '.git\hooks\pre-commit'
if (Test-Path (Join-Path $Root '.git\hooks')) {
  $hookBody = @'
#!/usr/bin/env sh
powershell -ExecutionPolicy Bypass -File "./scripts/security-audit.ps1"
exit $?
'@
  [System.IO.File]::WriteAllText($hookPath, $hookBody.Replace("`r`n","`n"), (New-Object System.Text.UTF8Encoding($false)))
  Write-Host "[OK] Local Git pre-commit Zero-Leak Guard installed at .git/hooks/pre-commit" -ForegroundColor Green
}

if ($Failures -eq 0) {
  Write-Host "[PASS] Audited $Scanned text files across ALL FuturisticSoftwares projects: 0 leaks, 0 exposures!" -ForegroundColor Green
  exit 0
} else {
  Write-Host "[BLOCKED] Detected $Failures security exposure(s) — fix before committing/pushing!" -ForegroundColor Red
  exit 1
}
