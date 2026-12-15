<#
.SYNOPSIS
  Launch FuturisticSoftwares Localhost Website + Secured Admin CMS Server
.DESCRIPTION
  Starts the hardened full-stack Node.js server serving:
    - Public Website  : http://127.0.0.1:8765/
    - Admin CMS Vault : http://127.0.0.1:8765/fs-command-vault
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\start-local-preview.ps1
#>

param(
  [int]$Port = 8765
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location -Path $Root

if (Get-Command node -ErrorAction SilentlyContinue) {
  Write-Host "[FS-OS] Starting FuturisticSoftwares Website + Secured Admin CMS on http://127.0.0.1:$Port/ ..." -ForegroundColor Cyan
  node ".\backend\server.mjs" $Port
} else {
  Write-Host "[ERROR] Node.js is required to run the Secured Admin CMS backend." -ForegroundColor Red
  exit 1
}
