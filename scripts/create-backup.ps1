<#
.SYNOPSIS
  FuturisticSoftwares Separated Versioned Backup Generator
.DESCRIPTION
  Creates a cleanly separated, dated backup folder inside .\backups\ with full
  SHA-256 checksums for every snapshotted file and appends an entry to
  .\backups\BACKUP-MANIFEST.md so you can track every update over time.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\create-backup.ps1 -Version "v1.1.0" -Label "added-new-projects" -Notes "Added 2 new apps to gallery."
#>

param(
  [string]$Version = 'v1.0.0',
  [string]$Label = 'snapshot',
  [string]$Notes = 'Manual versioned backup snapshot.'
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$BackupsRoot = Join-Path $Root 'backups'
$DateStamp = Get-Date -Format 'yyyy-MM-dd'
$SafeVersion = ($Version -replace '[^a-zA-Z0-9._-]', '')
$SafeLabel = ($Label -replace '[^a-zA-Z0-9_-]', '-').ToLower()
$FolderName = "${SafeVersion}_${SafeLabel}_${DateStamp}"
$TargetDir = Join-Path $BackupsRoot $FolderName

if (Test-Path $TargetDir) {
  $TimeSuffix = Get-Date -Format 'HHmmss'
  $FolderName = "${SafeVersion}_${SafeLabel}_${DateStamp}_${TimeSuffix}"
  $TargetDir = Join-Path $BackupsRoot $FolderName
}

New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null

$ExcludeDirs = @('.git', 'backups', 'WEB-DOMAIN-HOSTING-PACKAGE', 'node_modules')
$SourceFiles = Get-ChildItem -Path $Root -Recurse -File -Force | Where-Object {
  $rel = $_.FullName.Substring($Root.Length + 1)
  $topDir = ($rel -split '\\')[0]
  -not ($ExcludeDirs -contains $topDir) -and
  ($rel -notmatch '^backend\\\.vault\\')
}

$FileManifest = @()
foreach ($file in $SourceFiles) {
  $relPath = $file.FullName.Substring($Root.Length + 1)
  $destPath = Join-Path $TargetDir $relPath
  $destParent = Split-Path -Parent $destPath
  if (-not (Test-Path $destParent)) {
    New-Item -ItemType Directory -Path $destParent -Force | Out-Null
  }
  Copy-Item -Path $file.FullName -Destination $destPath -Force
  $hash = (Get-FileHash -Path $destPath -Algorithm SHA256).Hash
  $FileManifest += [PSCustomObject]@{
    path   = $relPath -replace '\\', '/'
    bytes  = $file.Length
    sha256 = $hash
  }
}

$Meta = [PSCustomObject]@{
  backupVersion = $SafeVersion
  label         = $SafeLabel
  folderName    = $FolderName
  createdAt     = (Get-Date -Format 'o')
  fileCount     = $FileManifest.Count
  notes         = $Notes
  files         = $FileManifest
}

$Meta | ConvertTo-Json -Depth 5 | Set-Content -Path (Join-Path $TargetDir 'BACKUP-INFO.json') -Encoding UTF8

# Update BACKUP-MANIFEST.md ledger
$LedgerPath = Join-Path $BackupsRoot 'BACKUP-MANIFEST.md'
if (-not (Test-Path $LedgerPath)) {
  @"
# FuturisticSoftwares — Separated Backup & Version Tracking Ledger

Every release or edit snapshot is preserved in its own isolated folder under `backups/`
with cryptographic SHA-256 hashes inside `BACKUP-INFO.json`.

> **Security Note:** The `backups/` directory is excluded from public GitHub deployment via `.gitignore`
> so older versions are preserved safely on your machine without causing SEO duplicate content or CWE-530 backup exposure.

| Version | Backup Folder | Date | Files | Summary Notes |
| --- | --- | --- | --- | --- |
| v0.0.0 | `v0.0.0_initial-repo_2026-12-08/` | 2026-12-08 | 1 | Original baseline `README.md` from initial GitHub repository |
"@ | Set-Content -Path $LedgerPath -Encoding UTF8
}

$Row = "| $SafeVersion | ``$FolderName/`` | $DateStamp | $($FileManifest.Count) | $Notes |"
Add-Content -Path $LedgerPath -Value $Row -Encoding UTF8

Write-Host "[OK] Separated backup created: $TargetDir ($($FileManifest.Count) files hashed)" -ForegroundColor Green
