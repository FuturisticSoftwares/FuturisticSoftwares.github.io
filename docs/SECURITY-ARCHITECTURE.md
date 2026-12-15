# Security Architecture & Zero-Secret Defense Blueprint

**Brand:** FuturisticSoftwares | **Security Collective:** Team White Hat x PinoyUnknown | **Owner:** Cabin Castle

---

## 1. Fundamental Truth of Web Security (Against Both Hackers & Advanced AI)

No obfuscation, client-side encryption, or JavaScript trick can hide a secret placed inside a public website. Any human attacker or advanced AI agent can read every byte delivered to a web browser.

Therefore, the **only mathematically unbreakable defense** for protecting API keys, tokens, license keys, serial keys, passwords, emails, accounts, and databases is **Zero-Secret Static Isolation**:

1. **Zero secrets ever enter this frontend repository or HTML/JS bundle.**
2. **Zero direct database connections exist on this public website.**
3. **Every external payment or account transaction runs exclusively on audited external platforms** (or a strictly isolated backend API in the future).

Because no sensitive database or credential exists on `FuturisticSoftwares.github.io`, even the most advanced exploit framework or autonomous AI scanner finds **zero credentials to leak, zero SQL tables to dump, and zero admin panels to escalate**.

---

## 2. Layered Active Protections Implemented in This Platform

| Security Layer | Active Controls |
| :--- | :--- |
| **Repository & CI Shield** | Hardened `.gitignore` blocking `.env`, `*.key`, `*.pem`, `*.db`, `*.sql`, `backups/`. Automated GitHub Actions workflow (`.github/workflows/security-shield.yml`) + local auditor (`scripts/security-audit.ps1`) scanning for leaked keys, tokens, DB strings, and XSS sinks. |
| **Strict Browser CSP** | Every HTML page enforces `default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:` with zero inline JavaScript, zero `eval()`, and zero inline event handlers. |
| **Client Runtime Hardening** | `assets/js/security-core.js` deep-freezes runtime configs (`Object.freeze`), sanitizes all URLs against `javascript:`/`data:` injection, builds DOM solely via `textContent`/`createElement`, enforces `rel="noopener noreferrer"` on external links, applies frame-busting, and runs an active `MutationObserver` DOM injection sentinel. |
| **Transport & Server Headers** | `.htaccess` (Apache), `_headers` (Cloudflare/Netlify), `vercel.json` (Vercel), and `scripts/nginx-security.conf` (Nginx) enforce HTTPS redirect, HSTS Preload, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `COOP`, `CORP`, read-only HTTP methods (`GET/HEAD/OPTIONS`), and block hidden dotfiles and backup directories. |
| **Disclosure & Integrity** | Standard RFC 9116 `.well-known/security.txt`, root `SECURITY.md`, offline Web Crypto API SHA-256 checksum verifier on `security.html`, and SHA-256 backup manifests in `backups/`. |

---

## 3. Blueprint for Future Backend Services (License Keys, Accounts & Databases)

When **FuturisticSoftwares** expands in the future to add private customer dashboards, license-key verification, or SaaS APIs, **NEVER** connect directly from client-side JavaScript or store secrets in this repo. Follow this isolated architecture instead:

1. **Dedicated Backend API Host** (e.g., Cloudflare Workers, isolated VPS, or managed Cloud Run) on a separate subdomain like `api.yourdomain.com`.
2. **Secret Storage**: Store all API keys, DB credentials, and signing keys strictly inside your cloud provider's encrypted **Secret Vault / Environment Secrets** — never in Git.
3. **Cryptographic License Keys**: Sign software license payloads offline using **Ed25519 asymmetric cryptography**. Your desktop software ships ONLY the **public verification key**; the **private signing key** stays offline/in an HSM vault so forged keys are mathematically impossible.
4. **Database Security**:
   - Use parameterized prepared statements / ORM query builders (eliminates SQL injection).
   - Apply least-privilege DB users, private VPC networking (no public DB port on the internet), TLS-only DB connections, and encrypted daily off-site backups.
   - Hash any user passwords exclusively with **Argon2id** (never MD5/SHA1/SHA256) and enforce phishing-resistant MFA (WebAuthn / Passkeys) for all Owner/Admin accounts.
5. **Perimeter & Anti-AI Abuse Controls**:
   - Place **Cloudflare WAF + Bot Management + strict Rate Limiting** in front of all API endpoints.
   - Enable GitHub Branch Protection + Required Signed Commits + Hardware 2FA (FIDO2/YubiKey or TOTP) on the `FuturisticSoftwares` GitHub organization account!
