# Separated Backup & Version Tracking Guide

**Directory:** `C:\Project-PinoyUnknown\FuturisticSoftwares.github.io\backups\`

Every version or milestone of **FuturisticSoftwares.github.io** is archived inside its own cleanly separated, dated folder so you can easily inspect historical changes, verify SHA-256 file integrity, or roll back any edit instantaneously.

---

## 1. How Separated Backups Are Organized

```text
backups/
├── BACKUP-MANIFEST.md                        # Chronological table of every snapshot
├── v0.0.0_initial-repo_2026-12-08/           # Original repo baseline before v1.0.0
│   ├── BACKUP-INFO.json
│   └── README.md
└── v1.0.0_year3000-launch_2026-12-08/        # Full verified v1.0.0 release snapshot
    ├── BACKUP-INFO.json                      # Metadata + SHA-256 hashes of every file
    ├── index.html, gallery.html, store.html ...
    └── assets/...
```

---

## 2. Creating a New Separated Backup Before Any Update

Run this 1-line command in PowerShell inside `C:\Project-PinoyUnknown\FuturisticSoftwares.github.io`:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\create-backup.ps1 `
  -Version "v1.1.0" `
  -Label "new-software-release" `
  -Notes "Added 2 new desktop apps and updated Chrome Web Store link."
```

The script automatically:
1. Creates a brand-new isolated folder (`backups/v1.1.0_new-software-release_YYYY-MM-DD/`).
2. Copies all current source files cleanly without recursively duplicating older backups or `.git`.
3. Computes cryptographic **SHA-256 checksums** for every file and writes `BACKUP-INFO.json`.
4. Appends a new tracking row to `backups/BACKUP-MANIFEST.md`.

---

## 3. Why `backups/` Is Excluded from Public GitHub Pages

By design, `backups/` is listed in `.gitignore` and blocked in `robots.txt` and `.htaccess`. This ensures:
- Older code versions stay 100% preserved locally on your workstation (`C:\Project-PinoyUnknown\FuturisticSoftwares.github.io\backups\`).
- Public visitors, crawlers, and hackers can **never** browse `https://futuristicsoftwares.github.io/backups/` (preventing CWE-530 backup exposure and preventing Google AdSense duplicate-content penalties).
- For off-site redundancy, periodically copy your local `backups/` folder to an encrypted external drive or private cloud vault (never to a public repo).
