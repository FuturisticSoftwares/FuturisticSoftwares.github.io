# Customization Guide — Projects, Store Links & Branding

All website content is cleanly centralized inside **`assets/data/`** so you rarely need to edit HTML or CSS when publishing new software or store links.

---

## 1. Adding or Editing Projects in the Gallery (`assets/data/projects.js`)

Open `assets/data/projects.js` and add a new object inside the `PROJECTS_CATALOG` array:

```javascript
{
  id: 'my-new-software',
  code: 'CRAFT-09',
  title: 'My New Software Name',
  subtitle: 'Short 1-line technical tagline',
  category: 'webapp',           // Options: security | webapp | desktop | hud | extension | embedded
  categoryLabel: 'Web Application',
  platform: 'Web / Cross-Platform',
  status: 'STABLE v1.0',
  year: '2026',
  featured: true,               // true = also shows on index.html Landing Page!
  blueprintType: 'hud',         // Options: radar | hud | network | prism | globe | chip | pipeline | vault
  accent: 'cyan',               // Options: cyan | emerald | amber
  summary: 'Clear concise description of what this software solves.',
  architecture: 'How it was engineered, security model, and core design.',
  highlights: [
    'Highlight bullet 1',
    'Highlight bullet 2',
    'Highlight bullet 3'
  ],
  stack: ['HTML5', 'CSS3', 'JavaScript'],
  metrics: { speed: '99%', security: '100%', stability: '98%' },
  links: {
    repo: 'https://github.com/FuturisticSoftwares/your-repo',
    demo: 'https://your-demo-url.com',
    store: 'store.html#my-new-product'
  }
}
```

---

## 2. Updating All Your Official Store Links (`assets/data/store.js`)

Open `assets/data/store.js`:
- Edit **`STORE_DATA.storefronts`** to update your exact live storefront URLs (Chrome Web Store developer page, Gumroad shop, Payhip vault, itch.io page, Ko-fi page, GitHub org, or custom store domain).
- Edit **`STORE_DATA.products`** to add or update individual software releases, UI kits, pricing labels, SKUs, and direct checkout URLs.
- **Security Note:** Always use `https://` URLs. If you add a brand-new external store domain, also add its origin (e.g. `'https://yourstore.com'`) to `trustedExternalOrigins` in `assets/data/site-config.js`.

---

## 3. Updating Public Contact Email & Brand Metadata (`assets/data/site-config.js`)

Open `assets/data/site-config.js`:
- Update `contact.publicEmail` and `contact.securityEmail` to your official public business mailbox (never use a private personal login email!).
- Update `brand.domain` when moving to a custom domain.

---

## 4. After Every Edit — Standard Safe Workflow

Run these three commands in PowerShell to verify security, save a separated backup, and sync your web-hosting upload folder:

```powershell
# 1. Verify zero secret leaks or broken headers
powershell -ExecutionPolicy Bypass -File .\scripts\security-audit.ps1

# 2. Save a separated dated backup folder in .\backups\
powershell -ExecutionPolicy Bypass -File .\scripts\create-backup.ps1 -Version "v1.0.1" -Label "updated-store-links" -Notes "Updated live storefront URLs."

# 3. Rebuild the standalone 1-folder WEB-DOMAIN-HOSTING-PACKAGE\
powershell -ExecutionPolicy Bypass -File .\scripts\build-hosting-package.ps1
```
