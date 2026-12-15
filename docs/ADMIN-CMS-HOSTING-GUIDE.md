# Secured Admin CMS & Web Domain Hosting Guide

**Brand:** FuturisticSoftwares (`White Hat Developer`)  
**Owner:** Cabin Castle | **Engineering Collective:** Team White Hat x PinoyUnknown

---

## 1. Security Architecture of the Admin CMS Vault

Your Content Management System (`backend/server.mjs`) is engineered with zero external dependencies and layered defense-in-depth so unauthorized attackers and automated AI exploit scanners cannot compromise your admin panel or data:

1. **Cryptographic Single-Admin Identity Lock (Zero Plaintext Email Exposure):**
   - Only your authorized Developer/Admin email can ever initialize or authenticate to the Admin Vault.
   - Its identity is verified server-side via an irreversible **SHA-256 digest** using constant-time `crypto.timingSafeEqual` — **no plaintext admin email is ever exposed** in public HTML, frontend JS, or Git commits.
2. **Salted `scrypt` Passphrase Hashing & Local Vault Isolation:**
   - Your Master Passphrase is salted (32-byte CSPRNG) and hashed with Node's `crypto.scryptSync (N=16384, r=8, p=1)` inside `backend/.vault/admin-auth.json`, which is blocked by `.gitignore`, `.htaccess`, Nginx, and the server router.
3. **Built-In RFC 6238 Authenticator App 2FA (TOTP):**
   - Enable 2FA directly inside **Tab 03 (`Security Vault, 2FA & Hosting Sync`)** using Google Authenticator, Authy, or Bitwarden.
4. **Session, CSRF & Brute-Force Protection:**
   - Sessions use `HMAC-SHA256` signed **`HttpOnly; SameSite=Strict`** cookies (`Secure` enforced over HTTPS), bound to User-Agent hash with 30-minute rolling expiry.
   - Every write request requires matching `X-FS-CSRF` header + same-origin validation.
   - 5 failed login attempts trigger an automatic **15-minute IP security lockout** logged in `backend/.vault/audit.log`.
5. **Binary Magic-Byte Image & Video Verification:**
   - Uploads are verified by inspecting real binary headers (`PNG`, `JPG`, `WebP`, `GIF`, `MP4`, `WebM`). Disguised SVGs, HTML scripts, PHP files, or polyglot shells are immediately rejected and logged.
   - Files receive random cryptographic UUID names and are served with sandboxed `Content-Security-Policy: default-src 'none'`.
6. **Public/Private Content Isolation:**
   - **Drafts** and **Hidden** content niches stay strictly inside `backend/data/cms-database.json` and NEVER appear inside `assets/data/cms-published.js`.

---

## 2. Running Locally Right Now (Windows PowerShell)

```powershell
cd C:\Project-PinoyUnknown\FuturisticSoftwares.github.io
powershell -ExecutionPolicy Bypass -File .\scripts\start-local-preview.ps1
```

- **Public Website:** `http://127.0.0.1:8765/`
- **Hidden Admin CMS Vault:** `http://127.0.0.1:8765/fs-command-vault`
  - On first visit, enter your sole authorized Developer/Admin email and choose a strong **Master Passphrase (10+ characters)**.
  - Save the one-time **Emergency Recovery Key** offline. Setup locks permanently once initialized!

---

## 3. Managing Content Niches, Media, Light Theme & Loud Sound FX

Inside `/fs-command-vault`:
- **Tab 01 (`Content Niches & Media`):**
  - **Publish New Content Niche** or **Save as Draft**
  - **Modify** any existing niche (title, category, summary, architecture, links, featured status)
  - **Hide / Unhide** any content niche from the live website in 1 click
  - **Upload Images & Videos** directly onto any niche (automatically shown inside Gallery cards & Blueprint Inspector)
  - **Delete / Remove** any content niche (automatic DB recovery snapshot saved in `backend/.vault/db-history/`)
- **Tab 02 (`Theme, FX & Sound Engine` — Admin Only):**
  - Switch the live website globally between **Cryo Ice Dark**, **Future-Lab Light**, **Solar Amber**, and **Phantom Emerald**
  - Configure Background Geodesic Core FX (`Full` / `Calm`)
  - Control **Loud & Noisy Cybernetic Sound FX** gain & profile (visitors cannot toggle or hide these from the main website)
- **Tab 03 (`Security Vault, 2FA & Hosting Sync`):**
  - Activate RFC 6238 Authenticator App 2FA
  - Inspect live security/intrusion logs
  - Click **Rebuild Hosting Package Now** to sync all published content, uploaded images/videos, and theme settings into `WEB-DOMAIN-HOSTING-PACKAGE/`!

---

## 4. Deploying the Backend CMS Securely on Web Domain Hosting

### Mode A — Hybrid Static Hosting (Safest & Free / Shared Hosting)
- Edit all content, upload images/videos, and switch themes locally on your workstation using `start-local-preview.ps1`.
- Click **Rebuild Hosting Package Now** (or run `scripts/build-hosting-package.ps1`).
- Upload ONLY `WEB-DOMAIN-HOSTING-PACKAGE/` (or push to `FuturisticSoftwares.github.io`).
- **Advantage:** Your Admin Vault NEVER even exists on the public internet — 0% remote admin attack surface while your live website displays every published niche, image, video, and Light/Dark theme!

### Mode B — Live Online Node.js Hosting (VPS / cPanel Node.js / Cloud Run)
If you want to log into your Admin CMS online from your custom domain host:
1. Run `backend/server.mjs` behind **Nginx / Apache HTTPS reverse proxy** (or **Cloudflare Proxy + WAF**).
2. Set mandatory production environment variables on your host:
   ```bash
   NODE_ENV=production
   HOST=127.0.0.1
   PORT=8765
   FS_ADMIN_PATH=/your-secret-unguessable-vault-path-9f2a
   FS_SESSION_SECRET=replace-with-64-byte-random-hex
   FS_BOOTSTRAP_TOKEN=one-time-setup-token-then-remove
   ```
3. Enable **RFC 6238 Authenticator 2FA** immediately after your first login.
4. Optionally restrict `/your-secret-unguessable-vault-path-9f2a` using **Cloudflare Access (Zero Trust Email OTP)** or IP allowlisting in Nginx for double perimeter protection!
