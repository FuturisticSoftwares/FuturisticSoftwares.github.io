# Deployment Guide — GitHub Pages & Custom Web Domain Hosting

**Brand:** FuturisticSoftwares | **Owner:** Cabin Castle | **Developer:** Team White Hat x PinoyUnknown

This project is engineered for **zero-build, 1-time installation**. You can publish immediately to GitHub Pages and also migrate smoothly whenever you purchase custom web domain hosting.

---

## Option A: 1-Time Deployment to GitHub Pages (`FuturisticSoftwares.github.io`)

### Step 1 — Run Pre-Publish Security Verification
```powershell
cd C:\Project-PinoyUnknown\FuturisticSoftwares.github.io
powershell -ExecutionPolicy Bypass -File .\scripts\security-audit.ps1
```
Ensure you see `[PASS] Website passed all FuturisticSoftwares Zero-Leak security checks!`.

### Step 2 — Commit & Push to `main`
```powershell
git status
git add .
git commit -m "Deploy FuturisticSoftwares v1.0.0 Year-3000 HUD Website"
git push -u origin main
```
> **Note:** `backups/` and `WEB-DOMAIN-HOSTING-PACKAGE/` are automatically ignored by `.gitignore` so they stay safe on your PC without causing duplicate content or backup exposure on the live internet.

### Step 3 — Verify GitHub Pages Settings
1. Go to `https://github.com/FuturisticSoftwares/FuturisticSoftwares.github.io/settings/pages`.
2. Under **Build and deployment -> Source**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Check **Enforce HTTPS** once the SSL certificate provisions (usually 1–5 minutes).
5. Visit `https://futuristicsoftwares.github.io/`.

---

## Option B: Deploying to Custom Web Domain Hosting (1-Folder Upload)

Whenever you buy a custom domain + web hosting plan, use the dedicated self-contained folder:
```text
C:\Project-PinoyUnknown\FuturisticSoftwares.github.io\WEB-DOMAIN-HOSTING-PACKAGE\
```

### Before Uploading (Update Domain References)
1. Update `brand.domain` inside `assets/data/site-config.js` to `https://yourdomain.com`.
2. Update URLs in `sitemap.xml`, `robots.txt`, `.well-known/security.txt`, and canonical `<link rel="canonical">` tags to your new domain.
3. Rebuild the standalone upload bundle:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\build-hosting-package.ps1
   ```

### Publishing by Host Type

#### 1. Shared Apache / cPanel Hosting (Hostinger, Namecheap, Bluehost, SiteGround, etc.)
1. Log into **cPanel -> File Manager -> `public_html/`**.
2. Enable **"Show Hidden Files (dotfiles)"** in File Manager Settings.
3. Upload everything inside `WEB-DOMAIN-HOSTING-PACKAGE/` directly into `public_html/`.
4. Verify `.htaccess` and `.well-known/security.txt` are present inside `public_html/`.
5. Enable Free Let's Encrypt / AutoSSL in cPanel SSL settings.
6. Done! `.htaccess` automatically enforces HTTPS, HSTS, strict CSP, compression, and blocks sensitive extensions.

#### 2. Cloudflare Pages / Netlify (Free Global CDN + Edge Security)
- Drag-and-drop the entire `WEB-DOMAIN-HOSTING-PACKAGE/` folder into Cloudflare Pages or Netlify Drop (or connect your GitHub repository directly).
- The included `_headers` file automatically activates HSTS, CSP, `X-Frame-Options: DENY`, and Permissions-Policy across the global CDN.

#### 3. Vercel
- Import the repository or deploy `WEB-DOMAIN-HOSTING-PACKAGE/`.
- `vercel.json` automatically configures all edge security headers and static asset caching.

#### 4. VPS / Dedicated Nginx Server
1. Copy the contents of `WEB-DOMAIN-HOSTING-PACKAGE/` to `/var/www/futuristicsoftwares/`.
2. Copy `nginx-security.conf` to `/etc/nginx/sites-available/futuristicsoftwares` and replace `yourdomain.com` with your live domain.
3. Obtain TLS certificates via Certbot (`sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`).
4. Verify & reload: `sudo nginx -t && sudo systemctl reload nginx`.

---

## Option C: Connecting a Custom Domain Directly to GitHub Pages

If you buy ONLY a domain name (without separate paid web hosting), you can point it to GitHub Pages for free:
1. At your domain registrar DNS panel, add 4 `A` records for `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. Add a `CNAME` record for `www` pointing to `futuristicsoftwares.github.io`.
3. In GitHub Repository Settings -> **Pages -> Custom domain**, enter your domain and enable **Enforce HTTPS**.
