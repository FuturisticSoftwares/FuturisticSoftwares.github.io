/**
 * FuturisticSoftwares.dev — Niche 2: TerminalDeck Defensive Quest Walkthroughs (7 Original 750+ Word Field Guides)
 * Authored by WhiteHatDev (Cabin Castle) — Team White Hat
 * Note: Strictly educational defensive methodology — never spoils raw CTF answer keys!
 */
export const GUIDES_NICHE_2 = [
  {
    slug: 'terminaldeck-defensive-jwt-auditing-guide',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #01',
    title: 'TerminalDeck Walkthrough: Auditing Unsigned & Weakly Signed JWTs Defensively Without Exploiting Live Apps',
    excerpt: 'Learn how JSON Web Tokens are structured (Header.Payload.Signature), why alg:none and weak HS256 secrets cause catastrophic privilege escalation, and how to audit tokens offline safely inside TerminalDeck.',
    coverImage: 'assets/img/guides/terminaldeck-defensive-jwt-auditing-guide-original.webp',
    publishedAt: '2027-01-02T08:05:00Z',
    readMinutes: 8,
    tags: ['JWT Security', 'TerminalDeck CTF', 'AppSec Auditing', 'OWASP API'],
    content: `## Why Every Defender Must Know How to Read a JWT Offline

JSON Web Tokens (JWTs) power authentication across modern SaaS dashboards, mobile APIs, and single-page web applications. Yet many developers treat a JWT like an opaque encrypted secret — forgetting a fundamental fact: **standard JWS tokens are Base64URL-encoded, NOT encrypted**. Anyone who intercepts a token in browser DevTools or a server access log can decode its header and claims offline in milliseconds.

Inside **TerminalDeck**, our JWT auditing challenges teach blue-team engineers how to inspect real token anatomy offline using the built-in \`jwtdec <token>\` command (never pasting production tokens into random third-party websites!).

## Anatomy of a Three-Part JWT

Every compact JWT consists of three dot-separated Base64URL segments:

\`\`\`text
<Base64URL(Header)>.<Base64URL(Payload)>.<Base64URL(Signature)>
\`\`\`

1. **Header:** Declares the cryptographic signing algorithm (\`"alg": "RS256"\` or \`"HS256"\`) and token type (\`"typ": "JWT"\`).
2. **Payload (Claims):** Contains identity fields (\`sub\`, \`role\`, \`scope\`), issuer (\`iss\`), audience (\`aud\`), and expiration timestamp (\`exp\`).
3. **Signature:** Cryptographic MAC or asymmetric signature computed over \`Header + "." + Payload\`.

## The 4 Real-World JWT Vulnerabilities You Catch in Audits

When inspecting a captured token inside TerminalDeck (\`jwtdec <token>\`) or during a code review, systematically check these four high-severity failure modes:

1. **The Infamous \`"alg": "none"\` Bypass:** Some poorly configured legacy JWT libraries respect the header's \`alg\` field blindly. If a backend fails to pin an explicit allowlist of algorithms (e.g. \`algorithms: ['RS256']\`), an attacker can change \`"role": "user"\` to \`"role": "admin"\`, set \`"alg": "none"\`, strip the signature, and walk straight into admin routes.
2. **Algorithm Confusion (RS256 → HS256):** When an API signs tokens with an asymmetric RSA private key (\`RS256\`) and verifies them with its public key, an unpinned verification function might accept a forged \`HS256\` token signed using the publicly available RSA public key as an HMAC shared secret!
3. **Missing \`exp\`, \`iss\`, or \`aud\` Validation:** Tokens without a short \`exp\` claim (15–30 minutes for access tokens) stay valid forever if leaked in a log file. Missing \`aud\` checks allow a token issued for a low-privilege microservice to be replayed against a billing API.
4. **Sensitive Secrets Inside Claims:** Never put passwords, database credentials, or personal government ID numbers inside JWT payloads — every proxy and browser extension can read Base64URL plaintext immediately.

## Production Hardening Blueprint (Node.js & Python)

Always hardcode the expected signing algorithm on the server and validate every standard claim strictly:

\`\`\`javascript
// Secure server-side verification (explicit algorithm allowlist + iss/aud check)
const verified = jwt.verify(token, PUBLIC_SIGNING_KEY, {
  algorithms: ['RS256'], // NEVER allow 'none' or mixed symmetric/asymmetric algs!
  issuer: 'https://auth.futuristicsoftwares.dev',
  audience: 'api-v1',
  clockTolerance: 5
});
\`\`\`

Open TerminalDeck (\`Ctrl+K\`), run \`ls\`, inspect \`auth_jwt.tok\` with \`cat auth_jwt.tok\`, and run \`jwtdec\` on the token to practice safe offline claim inspection yourself.`
  },
  {
    slug: 'terminaldeck-cidr-subnet-firewall-rules',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #02',
    title: 'TerminalDeck Walkthrough: Mastering CIDR Subnet Math to Write Zero-Mistake Linux Firewall Blocklists',
    excerpt: 'One wrong subnet prefix in ufw or nftables can accidentally lock out your entire country or company office. Master CIDR bitmasks, usable host ranges, broadcast boundaries, and RFC 1918 private blocks with TerminalDeck.',
    coverImage: 'assets/img/guides/terminaldeck-cidr-subnet-firewall-rules-original.webp',
    publishedAt: '2027-01-02T08:15:00Z',
    readMinutes: 7,
    tags: ['CIDR Math', 'Subnetting', 'Firewall Rules', 'Network Forensics'],
    content: `## Why Every SOC Analyst Must Compute CIDR Ranges Without Guessing

Imagine an automated credential-stuffing botnet hammering your login endpoint from \`198.51.100.14\`, \`198.51.100.27\`, and \`198.51.100.49\`. You decide to drop their subnet in \`nftables\` — but if you mistakenly type \`/16\` instead of \`/26\`, you just banned **65,536 IP addresses**, potentially cutting off thousands of legitimate paying customers on the same ISP. Conversely, typing \`/30\` misses half the attacking cluster.

Mastering **Classless Inter-Domain Routing (CIDR)** math takes ten minutes and pays dividends every single day in firewall engineering, cloud VPC design, and TerminalDeck's Network Forensics tier.

## The Simple Mental Formula Behind Every IPv4 CIDR Prefix

An IPv4 address contains **32 bits** split into four 8-bit octets (\`0–255\`). A prefix like \`/26\` tells you that the leftmost **26 bits** identify the network, leaving \`32 - 26 = 6\` bits for hosts:

- **Total addresses in block:** \`2^(32 - prefix)\` → for \`/26\`, \`2^6 = 64\` total addresses.
- **Usable host addresses:** \`Total - 2\` (subtracting the first **Network ID** and the last **Broadcast** address) → \`64 - 2 = 62\` usable hosts.
- **Subnet mask last octet:** \`256 - block_size\` → \`256 - 64 = 192\`, yielding \`255.255.255.192\`.

| CIDR Prefix | Total IPs | Usable Hosts | Subnet Mask | Common Blue-Team Use Case |
| --- | --- | --- | --- | --- |
| \`/32\` | 1 | 1 | \`255.255.255.255\` | Pinning a single attacker IP or admin jump host |
| \`/30\` | 4 | 2 | \`255.255.255.252\` | Point-to-point router or WireGuard transit link |
| \`/28\` | 16 | 14 | \`255.255.255.240\` | Small DMZ or isolated database VLAN |
| \`/26\` | 64 | 62 | \`255.255.255.192\` | Small office LAN or targeted scanner block |
| \`/24\` | 256 | 254 | \`255.255.255.0\` | Standard Class-C subnet / hosting rack block |

## Memorize the Non-Routable Private & Special Ranges (SSRF Defense!)

When auditing firewall rules or server-side URL fetchers, always recognize addresses that must NEVER be reachable from public web inputs:

- \`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\` — **RFC 1918 Private LANs**
- \`127.0.0.0/8\` and \`::1/128\` — **Loopback / Localhost**
- \`169.254.0.0/16\` — **Link-Local & Cloud Metadata (\`169.254.169.254\`)**
- \`100.64.0.0/10\` — **Carrier-Grade NAT (RFC 6598)**

## Practice Live Inside TerminalDeck

Press \`Ctrl+K\` on FuturisticSoftwares, run \`cidr 198.51.100.0/26\` or \`cidr 10.20.30.128/25\`, and watch TerminalDeck calculate exact network IDs, netmasks, usable first/last hosts, and broadcast addresses instantaneously offline.`
  },
  {
    slug: 'terminaldeck-http-security-headers-csp-blueprint',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #03',
    title: 'TerminalDeck Walkthrough: Achieving 100% Zero-XSS Protection with Strict CSP, HSTS & Frame Guards',
    excerpt: 'How Content-Security-Policy (script-src self, object-src none), HSTS preload, X-Content-Type-Options, and Cross-Origin isolation stop Cross-Site Scripting and clickjacking completely — the exact pattern powering FuturisticSoftwares.',
    coverImage: 'assets/img/guides/terminaldeck-http-security-headers-csp-blueprint-original.webp',
    publishedAt: '2027-01-02T08:25:00Z',
    readMinutes: 7,
    tags: ['CSP', 'Zero-XSS', 'HTTP Security Headers', 'Web Defense'],
    content: `## Why HTTP Security Headers Are Your Browser-Enforced Bodyguard

Even clean codebases occasionally integrate third-party markdown renderers, CMS editors, or analytics scripts where a single forgotten HTML escape can introduce Cross-Site Scripting (XSS). **HTTP Security Headers** instruct the visitor's own web browser to enforce strict sandbox rules that neutralize XSS, clickjacking, MIME-sniffing, and protocol-downgrade attacks automatically.

## The 6 Non-Negotiable Production Headers

Inspect any modern hardened web server (Nginx, Cloudflare Workers, or our own FuturisticSoftwares backend) and verify these six headers are present on every HTML response:

\`\`\`nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self';" always;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
\`\`\`

## Understanding the Three Most Misconfigured Directives

1. **Why \`'unsafe-inline'\` Destroys CSP Script Protection:** Many developers slap \`script-src 'self' 'unsafe-inline'\` into a header to quiet console errors — completely defeating XSS defense! If an attacker injects \`<img src=x onerror=fetch(...)>\`, \`'unsafe-inline'\` lets it execute freely. Instead, move all JavaScript into external \`.js\` files, eliminate inline \`onclick="..."\` attributes, and avoid \`innerHTML\` in favor of \`textContent\` and \`document.createElement()\`.
2. **Never Forget \`object-src 'none'\` and \`base-uri 'self'\`:** Omitting \`base-uri 'self'\` lets an HTML injection insert \`<base href="https://attacker.tld/">\`, hijacking every relative script tag on the page!
3. **Clickjacking Defense (\`frame-ancestors 'none'\`):** Prevents phishing sites from embedding your admin panel or checkout form inside an invisible transparent \`<iframe>\` to trick users into clicking hidden buttons.

## 4. Rolling Out Strict CSP Safely With Report-Only Mode

Deploying a strict Content-Security-Policy on an existing website without testing can accidentally block fonts, analytics, or widget scripts. The safest production rollout follows a two-week staged workflow:

1. **Week 1 — Deploy \`Content-Security-Policy-Report-Only\`:** Mirror your target policy in report-only mode first so browsers log every blocked inline script or unexpected third-party host in DevTools without breaking visitor functionality.
2. **Eliminate Legacy Inline Handlers:** Replace \`onclick="..."\` attributes with \`addEventListener()\` inside external \`.js\` bundles, replace raw \`innerHTML\` assignments with \`textContent\` or safe DOM builders, and move inline \`style="..."\` rules into clean CSS classes.
3. **Week 2 — Switch to Enforcing Mode + HSTS:** Promote the header to enforcing \`Content-Security-Policy\`, verify zero console CSP errors across desktop and mobile viewports, and lock HTTPS with \`Strict-Transport-Security\`.

## Auditing Any Authorized Domain in 3 Seconds

Run \`curl -sI https://your-site.dev | grep -iE 'content-security|strict-transport|x-frame|x-content-type|referrer|permissions'\` from Linux or CyberDeckOS to inspect every response header in seconds, and practice real CSP header hardening and Zero-XSS verification safely inside TerminalDeck's Web & OWASP sandbox labs.`
  },
  {
    slug: 'terminaldeck-email-spf-dkim-dmarc-anti-spoofing',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #04',
    title: 'TerminalDeck Walkthrough: Stopping Brand Phishing & Domain Spoofing with SPF, DKIM & DMARC Reject',
    excerpt: 'Without SPF, DKIM, and DMARC p=reject in DNS, any scammer on earth can send fake invoice emails pretending to come from your brand domain. Learn how all three DNS records lock together and how to audit them with dig.',
    coverImage: 'assets/img/guides/terminaldeck-email-spf-dkim-dmarc-anti-spoofing-original.webp',
    publishedAt: '2027-01-02T08:35:00Z',
    readMinutes: 7,
    tags: ['DMARC', 'SPF', 'DKIM', 'Anti-Phishing'],
    content: `## How Scammers Forge Emails From Your Domain (Even If You Never Send Email!)

By design, the original SMTP email protocol lets anyone write \`From: billing@yourcompany.dev\` in an email envelope without proving ownership. Scammers exploit unprotected domains — especially **parked or static portfolio domains that never even send email** — to fire convincing fake invoices and phishing lures directly at customers and partners.

Protecting your brand takes three tiny DNS \`TXT\` records: **SPF**, **DKIM**, and **DMARC**.

## 1. SPF (Sender Policy Framework) — Who Is Allowed to Send?

SPF publishes a DNS \`TXT\` record at your root domain listing the exact mail servers permitted to send email on your behalf. If your domain sends mail via Google Workspace or Hostinger Mail, authorize only those providers and end with **\`-all\` (Hard Fail)** — NOT \`+all\` (which allows the entire planet!) and avoid staying forever on \`?all\` (Neutral):

\`\`\`text
# Example for a domain sending via Google Workspace only:
@  TXT  "v=spf1 include:_spf.google.com -all"

# CRITICAL: For a static website domain that NEVER sends email (Null SPF!):
@  TXT  "v=spf1 -all"
\`\`\`

## 2. DKIM (DomainKeys Identified Mail) — Cryptographic Tamper Proofing

DKIM signs outgoing email headers and body hashes with a private RSA-2048 or Ed25519 key managed by your mail server, while publishing the corresponding public key at \`<selector>._domainkey.yourdomain.dev\`. Receiving servers (Gmail, Outlook, Proton) verify the signature mathematically, proving the email was genuinely authored by your server and never altered in transit.

## 3. DMARC — Enforcing Alignment & Blocking Spoofs Globally

SPF and DKIM alone do not tell Gmail what to do when an email fails checks — **DMARC** (\`_dmarc.yourdomain.dev\`) enforces policy and alignment between the visible \`From:\` header and verified SPF/DKIM domains:

\`\`\`text
# Stage 1 (First 14 days — monitor reports without breaking legitimate mail):
_dmarc  TXT  "v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.dev; fo=1"

# Stage 2 (Production Lockdown — reject all forged email on sight!):
_dmarc  TXT  "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; pct=100; rua=mailto:dmarc-reports@yourdomain.dev"
\`\`\`

Notice \`sp=reject\`: it prevents scammers from bypassing your root policy by spoofing an unused subdomain like \`payments.yourdomain.dev\`!

## Verify Any Domain Immediately with dig

\`\`\`bash
dig +short TXT yourdomain.dev | grep spf1
dig +short TXT _dmarc.yourdomain.dev
\`\`\`

Master real DNS SPF/DMARC forensics by inspecting \`dns_zone.txt\` inside TerminalDeck's Lab Evidence panel (\`cat dns_zone.txt\`).`
  },
  {
    slug: 'terminaldeck-suid-cron-linux-persistence-audit',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #05',
    title: 'TerminalDeck Walkthrough: Spotting Dangerous SUID Binaries & Cron Persistence in 5 Minutes on Linux',
    excerpt: 'After gaining initial foothold on a Linux box, attackers plant hidden root SUID copies or subtle cron jobs to survive reboots. Run this 5-minute blue-team sweep and master octal special permissions (4755, 2755, 1777) in TerminalDeck.',
    coverImage: 'assets/img/guides/terminaldeck-suid-cron-linux-persistence-audit-original.webp',
    publishedAt: '2027-01-02T08:45:00Z',
    readMinutes: 7,
    tags: ['Linux DFIR', 'SUID Audit', 'Cron Persistence', 'Privilege Escalation Defense'],
    content: `## Understanding Linux Special Permission Bits (4000, 2000, 1000)

Every Linux administrator knows standard three-digit octal modes like \`755\` (\`rwxr-xr-x\`) and \`600\` (\`rw-------\`). The fourth leading octal digit, however, controls three high-stakes special flags that frequently decide whether a low-privilege compromise escalates to full \`root\`:

- **\`4\` — SUID (Set User ID, e.g. \`4755\` → \`rwsr-xr-x\`):** Executes the binary with the **file owner's** privileges (usually \`root\`). Legitimate tools like \`/usr/bin/passwd\` or \`/usr/bin/sudo\` need SUID — but an unexpected SUID bit on \`python3\`, \`vim\`, \`find\`, or \`/tmp/.helper\` gives any user instant root!
- **\`2\` — SGID (Set Group ID, e.g. \`2755\` → \`rwxr-sr-x\`):** Runs with the file's group ID or causes newly created files inside a shared directory to inherit the directory's group.
- **\`1\` — Sticky Bit (e.g. \`1777\` → \`rwxrwxrwt\`):** Essential on \`/tmp\` and \`/var/tmp\` so users can only delete or rename their own temporary files, blocking symlink/file-swap attacks.

## The 5-Minute Blue-Team Persistence Sweep

Run these five read-only commands during any routine server audit or suspected intrusion triage:

\`\`\`bash
# 1. List EVERY SUID & SGID executable on the filesystem and compare against baseline
sudo find / -xdev \( -perm -4000 -o -perm -2000 \) -type f -ls 2>/dev/null

# 2. Audit ALL system and per-user scheduled cron jobs
cat /etc/crontab
ls -la /etc/cron.d /etc/cron.daily /etc/cron.hourly /var/spool/cron/crontabs

# 3. Inspect recently modified or non-standard systemd services & timers
systemctl list-timers --all
find /etc/systemd/system -maxdepth 2 -type f -name '*.service' -ls

# 4. Hunt unauthorized SSH authorized_keys across all user home directories
sudo find /home /root -name 'authorized_keys' -exec head -n 50 {} + 2>/dev/null

# 5. Check for world-writable directories missing the Sticky Bit
sudo find / -xdev -type d \( -perm -0002 -a ! -perm -1000 \) 2>/dev/null
\`\`\`

## Red Flags That Demand Immediate Containment

- A cron job running as \`root\` that pipes \`curl\` or \`wget\` straight into \`sh\`, or executes a writable script stored inside \`/tmp\`, \`/dev/shm\`, or \`/var/www/\`.
- Any SUID binary located outside \`/usr/bin\`, \`/usr/sbin\`, or \`/usr/lib\`, or a standard scripting runtime (\`bash\`, \`python3\`, \`perl\`, \`node\`) wearing SUID.
- A cron script referenced with a relative command name while \`PATH\` includes a writable directory.

Practice decoding octal SUID/SGID/Sticky modes and inspecting realistic forensic cron artifacts right inside TerminalDeck (\`chmod 4755\` and \`cat crontab.bak\`).`
  },
  {
    slug: 'terminaldeck-cvss-v31-bug-bounty-triage-scoring',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #06',
    title: 'TerminalDeck Walkthrough: Scoring Real Vulnerabilities Accurately with CVSS v3.1 Base Metrics',
    excerpt: 'Stop guessing whether a bug is Medium or Critical. Master every CVSS v3.1 vector component (AV, AC, PR, UI, S, C, I, A), understand Scope Changed jumps, and test real vectors offline with TerminalDeck cvss calculator.',
    coverImage: 'assets/img/guides/terminaldeck-cvss-v31-bug-bounty-triage-scoring-original.webp',
    publishedAt: '2027-01-02T08:50:00Z',
    readMinutes: 8,
    tags: ['CVSS v3.1', 'Bug Bounty Triage', 'Vulnerability Management', 'TerminalDeck'],
    content: `## Why Accurate CVSS v3.1 Scoring Matters for Bug Bounty & Blue Teams

Whether you are submitting a responsible disclosure report to a bug bounty program or prioritizing Monday morning patches for an engineering team, **severity inflation destroys credibility** while **under-scoring a critical bug leaves your company exposed**. The **Common Vulnerability Scoring System (CVSS v3.1)** provides a standardized, transparent mathematical language across security teams worldwide.

## Decoding the 8 CVSS v3.1 Base Vector Metrics

A CVSS v3.1 Base Vector string looks like \`AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\` (which evaluates to **9.8 CRITICAL**). Every single pair encodes an objective technical question:

- **AV (Attack Vector):** \`N\` Network (remote internet), \`A\` Adjacent (same Wi-Fi/LAN), \`L\` Local shell, \`P\` Physical hardware access.
- **AC (Attack Complexity):** \`L\` Low (reliable anytime) vs \`H\` High (requires rare race conditions or MitM positioning).
- **PR (Privileges Required):** \`N\` None (unauthenticated!), \`L\` Low (standard user account), \`H\` High (requires existing admin).
- **UI (User Interaction):** \`N\` None (zero-click) vs \`R\` Required (victim must click a malicious link or open a file).
- **S (Scope):** \`U\` Unchanged vs \`C\` Changed — **the most misunderstood metric!** Scope is \`Changed\` when a vulnerability in one security authority impacts a *separate* authority (for example: stored XSS executes inside a victim's browser authority, or a VM escape breaks out to the host hypervisor).
- **C / I / A (Confidentiality, Integrity, Availability):** \`N\` None, \`L\` Low (partial/limited), \`H\` High (full data disclosure, arbitrary write, or total service outage).

## Three Real-World Triage Examples Compared

1. **Unauthenticated SQL Injection Dumping Entire Database:**
   \`AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\` → **9.8 CRITICAL** (patch within 24 hours!).
2. **Reflected XSS Requiring Victim Click (Steals Session Cookies):**
   \`AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N\` → **6.1 MEDIUM** (note \`UI:R\` and \`S:C\` because JavaScript executes inside the victim browser's origin!).
3. **Authenticated Horizontal IDOR Exposing Other Users' Invoices:**
   \`AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N\` → **6.5 MEDIUM** (increases to **8.1 HIGH** if the endpoint also allows modifying/deleting other users' records: \`I:H\`).

## Practice Live with TerminalDeck's Exact Offline CVSS v3.1 Engine

Open TerminalDeck (\`Ctrl+K\`), run \`bounties\` to review real-world triage scenarios, and test any vector offline with \`cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\` — complete with exact ISS, Impact, Exploitability, and Base Score math!`
  },
  {
    slug: 'terminaldeck-owasp-ssrf-imds-cloud-defense',
    niche: 'TerminalDeck Defensive Walkthroughs',
    nicheKey: 'walkthrough',
    code: 'QUEST GUIDE #07',
    title: 'TerminalDeck Walkthrough: Blocking Cloud SSRF & Metadata Credential Theft (IMDSv2) on Modern Web Apps',
    excerpt: 'Server-Side Request Forgery turns innocent URL previewers and webhook testers into keys to your entire cloud account. Implement DNS-resolution CIDR guards, redirect checks, and mandatory IMDSv2 hop limits.',
    coverImage: 'assets/img/guides/terminaldeck-owasp-ssrf-imds-cloud-defense-original.webp',
    publishedAt: '2027-01-02T08:55:00Z',
    readMinutes: 7,
    tags: ['OWASP SSRF', 'Cloud Security', 'IMDSv2', 'AppSec Defense'],
    content: `## How One Innocent "Import From URL" Feature Compromises an Entire Cloud Account

Whenever a backend server fetches a user-supplied URL — to generate link previews, fetch profile avatars, render PDFs, or test webhooks — an attacker can replace \`https://example.com/logo.png\` with \`http://169.254.169.254/latest/meta-data/iam/security-credentials/\` or \`http://127.0.0.1:6379/\`. Because the request originates **from inside your trusted server**, cloud metadata endpoints and internal localhost Redis/Admin APIs happily respond with temporary IAM access keys!

## Defense Layer 1: Enforce Cloud IMDSv2 Strictly on Every Instance

On AWS EC2 (and equivalent header-protected metadata services on GCP \`Metadata-Flavor: Google\` and Azure \`Metadata: true\`), **IMDSv2** defeats simple GET-based SSRF completely by requiring a two-step \`PUT\` session token with a strict TTL and hop limit of \`1\`:

\`\`\`bash
# Require IMDSv2 and drop legacy IMDSv1 immediately on EC2 instances
aws ec2 modify-instance-metadata-options \
  --instance-id i-0123456789abcdef0 \
  --http-tokens required \
  --http-put-response-hop-limit 1 \
  --http-endpoint enabled
\`\`\`

## Defense Layer 2: Resolve DNS First & Block Every Private/Reserved IP Range

Never rely on simple string checks like \`url.includes("localhost")\`! Attackers effortlessly bypass naive regex checks using decimal IP notation (\`http://2130706433/\`), IPv6-mapped IPv4 (\`http://[::ffff:127.0.0.1]/\`), HTTP 302 redirects pointing from a public domain to \`169.254.169.254\`, or **DNS rebinding**.

Instead, follow the exact defense-in-depth pattern we enforce inside FuturisticSoftwares' own backend:

1. **Allow ONLY \`https:\` (or \`http:\` when strictly necessary)** — reject \`file://\`, \`gopher://\`, \`dict://\`, and \`ftp://\`.
2. **Resolve ALL A and AAAA DNS records BEFORE opening the socket** and reject the request if **any** resolved IP falls inside \`127.0.0.0/8\`, \`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\`, \`169.254.0.0/16\`, \`100.64.0.0/10\`, \`0.0.0.0/8\`, \`::1\`, \`fc00::/7\`, or \`fe80::/10\`.
3. **Disable automatic redirects (\`redirect: 'manual'\`)** and re-run the full DNS + CIDR validation check on every \`Location\` hop!
4. **Enforce strict timeouts & response-byte caps** so slowloris or 10 GB tar-bomb URLs cannot exhaust server RAM.

Test your SSRF & cloud IAM defense instincts inside TerminalDeck's **Virtual Cyber-Range (\`scan lab-cloud-03\`)** and Bug Bounty Triage challenges!`
  }
];
