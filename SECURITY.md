# Security Policy — FuturisticSoftwares

**Owner:** Cabin Castle  
**Security & Engineering Team:** Team White Hat x PinoyUnknown  
**Canonical Policy:** `https://futuristicsoftwares.github.io/.well-known/security.txt`

---

## Supported Scope

| Property | Status | Architecture |
| :--- | :--- | :--- |
| `https://futuristicsoftwares.github.io` | Actively Maintained (`v1.0.x`) | Zero-Secret Static Web App |
| `WEB-DOMAIN-HOSTING-PACKAGE` deployments | Actively Maintained (`v1.0.x`) | Apache / Nginx / Edge Static |

---

## Active Security Controls

1. **Zero-Secret Static Posture:** No API keys, private credentials, license keys, serial databases, account passwords, or backend connection strings exist anywhere in this codebase or live web bundle.
2. **Strict Content Security Policy (CSP):** Enforces `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, zero inline JavaScript, and zero `eval()`.
3. **XSS & Injection Prevention:** All dynamic DOM nodes are rendered via `textContent` and `createElement` (`assets/js/security-core.js`), with strict URL protocol filtering and active MutationObserver script/iframe quarantine.
4. **Edge & Hosting Hardening:** Ships ready with HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `COOP/CORP`, and dotfile/backup blocking.
5. **Automated CI & Local Secret Scanning:** Every commit is verified by `.github/workflows/security-shield.yml` and `scripts/security-audit.ps1`.

---

## Reporting a Vulnerability

If you discover a security vulnerability, misconfiguration, or broken defense control, **do not open a public issue**. Please report it privately via:

1. **GitHub Private Vulnerability Reporting:**  
   `https://github.com/FuturisticSoftwares/FuturisticSoftwares.github.io/security/advisories/new`
2. **Contact Portal:**  
   `https://futuristicsoftwares.github.io/contact.html` (select *Security Vulnerability Report*)

We acknowledge verified reports within **48 hours** and coordinate responsible remediation before any public advisory.
