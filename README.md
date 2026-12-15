# FuturisticSoftwares — White Hat Developer Portfolio, Gallery & Secured CMS

> **Brand:** `FuturisticSoftwares` (`White Hat Developer`)  
> **Developer Collective:** `Team White Hat x PinoyUnknown`  
> **Owner:** `Cabin Castle`  
> **Repository:** `https://github.com/FuturisticSoftwares/FuturisticSoftwares.github.io`  
> **Live Target:** `https://futuristicsoftwares.github.io`

A zero-dependency, next-generation holographic HUD developer portfolio, interactive software & crafts gallery, official multi-channel storefront hub, and zero-trust Admin CMS built for instant publishing to **GitHub Pages** and effortless 1-folder deployment to **any custom web domain hosting**.

---

## Core Highlights

- **Full-Viewport Background Geodesic Hologram Core**
  - Real-time 60fps Canvas2D 3D geodesic wireframe sphere, counter-rotating orbital telemetry arcs, and pointer-reactive spatial lattice running directly in the background across every page.
  - Pure HUD-style monochrome optical insignia (`assets/img/logo-mark.svg`) with `FUTURISTICSOFTWARES` / `WHITE HAT DEVELOPER` branding.
  - Loud, rich cybernetic HUD sound effects engine (Web Audio multi-oscillator + filtered noise burst) — managed exclusively inside the Admin CMS (zero public theme, FX, or sound toggles on the main site).
- **Zero-Trust Secured Admin CMS Backend (`backend/server.mjs`)**
  - Hidden non-discoverable Admin Vault (`/fs-command-vault`, customizable via `FS_ADMIN_PATH`).
  - Locked cryptographically via **SHA-256 identity hash** (zero plaintext admin email in source code), **salted `scrypt` Master Passphrase**, optional **RFC 6238 Authenticator 2FA**, `HttpOnly; SameSite=Strict` HMAC sessions, CSRF tokens, and IP brute-force lockout.
  - Full Content Niche lifecycle: **Publish New**, **Modify**, **Hide / Unhide**, **Save Draft**, **Delete / Remove**, plus **Magic-Byte Verified Image & Video Uploads** (PNG, JPG, WebP, GIF, MP4, WebM).
  - Admin-only **Theme Engine** including **Future-Lab Light Theme**, **Cryo Ice Dark**, **Solar Amber**, and **Phantom Emerald**, plus Background FX and Loud Sound FX controls.
  - Auto-syncs strictly published + visible items to `assets/data/cms-published.js` (zero drafts, zero hidden items, zero credentials!).
- **Multi-Page SEO & Google AdSense Readiness**
  - `index.html`, `gallery.html`, `store.html`, `about.html`, `security.html`, `privacy-policy.html`, `terms.html`, `contact.html`, `404.html`, `robots.txt`, `sitemap.xml`, `ads.txt`, `.well-known/security.txt`.
- **Separated Versioned Backups + Single Web-Hosting Deploy Folder**
  - Versioned snapshots with SHA-256 manifests under `backups/`.
  - Standalone upload-ready `WEB-DOMAIN-HOSTING-PACKAGE/` folder with `.htaccess`, `_headers`, `vercel.json`, and `nginx-security.conf`.

---

## Quick Start: Localhost Live Website + Admin CMS

```powershell
cd C:\Project-PinoyUnknown\FuturisticSoftwares.github.io
powershell -ExecutionPolicy Bypass -File .\scripts\start-local-preview.ps1
```

- **Public Website Preview:** `http://127.0.0.1:8765/` (`http://localhost:8765/`)
- **Secured Admin CMS Vault:** `http://127.0.0.1:8765/fs-command-vault`

---

## Maintenance Scripts

| Task | PowerShell Command |
| :--- | :--- |
| Run Localhost Website + Admin CMS (`http://127.0.0.1:8765/`) | `powershell -ExecutionPolicy Bypass -File .\scripts\start-local-preview.ps1` |
| Run Security & Secret-Leak Audit | `powershell -ExecutionPolicy Bypass -File .\scripts\security-audit.ps1` |
| Create Separated Versioned Backup | `powershell -ExecutionPolicy Bypass -File .\scripts\create-backup.ps1 -Version "v2.1.0" -Label "update" -Notes "Describe change"` |
| Rebuild 1-Folder Web Hosting Bundle | `powershell -ExecutionPolicy Bypass -File .\scripts\build-hosting-package.ps1` |

---

## Documentation Guides

- [Secured Admin CMS & Web Domain Hosting Guide](docs/ADMIN-CMS-HOSTING-GUIDE.md)
- [Deployment Guide (GitHub Pages & Custom Web Domain Hosting)](docs/DEPLOYMENT-GUIDE.md)
- [Customization Guide (Projects, Store Links & Branding)](docs/CUSTOMIZATION-GUIDE.md)
- [Security Architecture & Zero-Secret Backend Blueprint](docs/SECURITY-ARCHITECTURE.md)
- [Google AdSense & Monetization Readiness Guide](docs/MONETIZATION-ADSENSE-GUIDE.md)
- [Backup & Versioning Guide](docs/BACKUP-AND-VERSIONING-GUIDE.md)
- [Changelog](CHANGELOG.md) · [Security Policy](SECURITY.md)
