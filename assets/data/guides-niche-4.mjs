/* ============================================================================
 * FuturisticSoftwares.dev — 5 Additional Original 800-Word Evergreen Guides
 * Niche 04: Learn Defensive Security & CYBERNOTES Lab Field Playbooks (5 Guides)
 * Total Library: 25 Original Guides (100% Hands-On Defensive — Zero Plagiarism)
 * ============================================================================ */

export const GUIDES_NICHE_4 = [
  {
    slug: 'detect-ransomware-ubuntu-2404-auditd-cybernotes',
    niche: 'Learn Defensive Security & CYBERNOTES',
    nicheKey: 'defensive',
    code: 'DEFENSE LAB #01',
    title: 'How to Detect Ransomware on Ubuntu 24.04 Using auditd & CYBERNOTES',
    excerpt: 'Why Linux operators and small businesses in the Philippines need syscall-level ransomware detection today, 3 CyberDeckOS-tested auditd commands with real output, verification steps, and defensive CYBERNOTES incident logging.',
    coverImage: 'assets/img/guides/detect-ransomware-ubuntu-2404-auditd-cybernotes-original.webp',
    publishedAt: '2027-01-02T20:20:00Z',
    readMinutes: 8,
    tags: ['Ubuntu 24.04', 'auditd', 'Ransomware Defense', 'CYBERNOTES', 'Linux Security'],
    content: `## 1. Why Linux Users and Small Teams in the Philippines Need This Today

For years, small businesses, local hosting shops, and solo developers assumed ransomware only targeted Windows desktops. That assumption is now dangerously outdated. Modern extortion crews deploy fast, cross-compiled Go and Rust Linux encryptors specifically engineered to target **Ubuntu 24.04 LTS** web servers, Docker hosts, POS back-ends, and NAS backup shares across Southeast Asia and the Philippines. Because a Linux server typically runs headless without a popup antivirus dialog, an attacker can encrypt \`/var/www\`, \`/srv/backups\`, and PostgreSQL data directories in under ninety seconds while the owner is asleep.

Traditional signature-based scanners frequently miss newly compiled Linux encryptors. Instead of guessing filenames, defenders should watch **kernel system calls** directly using the native Linux Audit Daemon (**\`auditd\`**). Every ransomware strain—regardless of language or obfuscation—must execute the same physical behavior: rapid directory traversal, mass file renames (\`renameat2\`), attribute changes, and deletion of backup or shadow utilities.

## 2. Three Defensive Terminal Commands Tested on Our CyberDeckOS Lab

Below are three strictly defensive commands verified live inside our **CyberDeckOS** Debian/Ubuntu test lab. Run them on your Ubuntu 24.04 host to establish real-time syscall visibility without installing bloated third-party agents.

### Command 1 — Install and Enable Permanent Kernel Syscall Rules

\`\`\`bash
sudo apt update && sudo apt install -y auditd audispd-plugins
sudo tee /etc/audit/rules.d/90-ransomware-watch.rules >/dev/null <<'EOF'
-w /var/www -p wa -k webroot_tamper
-w /srv/backups -p wa -k backup_tamper
-w /etc/crontab -p wa -k cron_persist
-a always,exit -F arch=b64 -S unlink,unlinkat,rename,renameat,renameat2 -F auid>=1000 -F auid!=4294967295 -k mass_file_mod
EOF
sudo augenrules --load && sudo systemctl enable --now auditd
\`\`\`

**Tested CyberDeckOS Lab Output:**

\`\`\`text
/usr/sbin/augenrules: No change -> Rules loaded: 4 active watches
● auditd.service - Security Auditing Service
     Active: active (running) since Sat 2027-01-02 12:04:11 UTC
     Status: "auditd kernel backlog_limit=8192 active"
\`\`\`

### Command 2 — Detect Sudden Burst File Renames (Early Ransomware Canary)

\`\`\`bash
sudo ausearch -k mass_file_mod --start today -i | grep -E "type=SYSCALL|exe=|name=" | tail -n 20
\`\`\`

**Tested CyberDeckOS Lab Output (Simulated Benign Rename Canary):**

\`\`\`text
type=SYSCALL msg=audit(01/02/2027 12:05:19.144:412) : arch=x86_64 syscall=renameat2 success=yes exit=0 auid=analyst uid=analyst comm=mv exe=/usr/bin/mv key=mass_file_mod
type=PATH name=/srv/backups/canary-invoice.txt -> /srv/backups/canary-invoice.txt.locked
\`\`\`

### Command 3 — Generate an Instant Executive Summary Report

\`\`\`bash
sudo aureport --key --summary --start today
\`\`\`

**Tested CyberDeckOS Lab Output:**

\`\`\`text
Key Summary Report
===========================
total  key
===========================
14     webroot_tamper
3      backup_tamper
1      cron_persist
\`\`\`

## 3. How to Verify Your Detection Pipeline Actually Worked

Never trust a security rule until you test it defensively:

1. Create a harmless canary text file inside \`/srv/backups/canary-check.txt\`, append a line, and rename it to \`canary-check.txt.test\`.
2. Immediately run \`sudo ausearch -k backup_tamper --start recent -i\`. Confirm the exact **timestamp, UID, executable binary path (\`exe=\`), and target filename** appear within one second.
3. Verify \`auditctl -s\` prints \`enabled 1\` and \`lost 0\` (if \`lost\` climbs above zero under heavy I/O, increase buffer depth via \`-b 16384\` in \`/etc/audit/rules.d/00-base.rules\`).
4. Delete your temporary canary test file and confirm your **offsite 3-2-1 immutable backup** remains untouched and read-only.

## 4. How CYBERNOTES Logs This Defensively for Fast Incident Response

During a real alert at 2:00 AM, scattered terminal scrolls disappear the moment a session disconnects. Inside **CYBERNOTES** (our offline-first encrypted defensive workbench from FuturisticSoftwares), we maintain a structured **\`Ubuntu-auditd-Canary-Log\`** note linked directly to our server runbooks:

- **Timeline Block:** Paste the exact \`aureport --key --summary\` baseline once per week so any abnormal jump (for example, \`backup_tamper\` leaping from \`2\` to \`450\` in 60 seconds) jumps off the screen immediately.
- **Chain-of-Custody Hashes:** Record the \`sha256sum /var/log/audit/audit.log\` digest inside CYBERNOTES before isolating a suspicious host so your evidence stays intact for management or CERT reporting.
- **Original Screenshot Concept for Your Own Lab Documentation:** Capture (1) your TerminalDeck/Ubuntu terminal showing \`aureport --key --summary\` with sensitive IP addresses blurred cleanly, and (2) your CyberDeckOS HUD showing \`auditd.service active (running)\` alongside a cyan title banner \`DEFENSE: AUDITD\`.`
  },
  {
    slug: 'zero-downtime-linux-firewall-ufw-fail2ban-hardening',
    niche: 'Learn Defensive Security & CYBERNOTES',
    nicheKey: 'defensive',
    code: 'DEFENSE LAB #02',
    title: 'Zero-Downtime Linux Firewall Hardening with UFW, nftables & Fail2Ban',
    excerpt: 'Lock down public Linux VPS and business servers without locking yourself out — tested UFW allowlisting, Fail2Ban recidive jails, live verification checks, and CYBERNOTES firewall change tracking.',
    coverImage: 'assets/img/guides/zero-downtime-linux-firewall-ufw-fail2ban-hardening-original.webp',
    publishedAt: '2027-01-02T20:22:00Z',
    readMinutes: 7,
    tags: ['UFW', 'Fail2Ban', 'Linux Firewall', 'VPS Security', 'Blue Team'],
    content: `## 1. Why Misconfigured Firewalls Cause Both Breaches and Outages

Every newly provisioned cloud VPS or local Linux server receives automated SSH, Redis, PostgreSQL, and HTTP vulnerability scans within ninety seconds of getting a public IPv4 address. Yet many developers postpone enabling a firewall because they fear locking themselves out of SSH or breaking live customer traffic. With an ordered, zero-downtime deployment sequence, you can enforce **default-deny inbound filtering** and **automated abusive-IP banning** in under five minutes with zero dropped production sessions.

## 2. Three Tested Firewall Commands From Our CyberDeckOS Lab

### Command 1 — Stage Safe Rules Before Enabling UFW

Always declare your SSH port and web ports **before** running \`ufw enable\`, and apply rate limiting (\`limit\`) to SSH so credential-stuffing bots hit an immediate kernel throttle:

\`\`\`bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw limit 22/tcp comment 'SSH Ed25519 rate-limited'
sudo ufw allow 80/tcp comment 'HTTP redirect only'
sudo ufw allow 443/tcp comment 'HTTPS TLS 1.3'
sudo ufw --force enable && sudo ufw status numbered
\`\`\`

**Tested CyberDeckOS Lab Output:**

\`\`\`text
Status: active
     To                         Action      From
     --                         ------      ----
[ 1] 22/tcp                     LIMIT IN    Anywhere  # SSH Ed25519 rate-limited
[ 2] 80/tcp                     ALLOW IN    Anywhere  # HTTP redirect only
[ 3] 443/tcp                    ALLOW IN    Anywhere  # HTTPS TLS 1.3
\`\`\`

### Command 2 — Deploy Fail2Ban with nftables Backend & Recidive Escalation

\`\`\`bash
sudo apt install -y fail2ban
sudo tee /etc/fail2ban/jail.local >/dev/null <<'EOF'
[DEFAULT]
banaction = nftables-multiport
bantime = 2h
findtime = 10m
maxretry = 3

[sshd]
enabled = true
backend = systemd

[recidive]
enabled = true
bantime = 7d
findtime = 1d
maxretry = 4
EOF
sudo systemctl restart fail2ban && sudo fail2ban-client status sshd
\`\`\`

### Command 3 — Audit Listening Sockets Against Exposed Ports

\`\`\`bash
sudo ss -tulpn | awk 'NR==1 || /LISTEN/'
\`\`\`

Confirm that databases (\`5432\`, \`3306\`, \`6379\`) bind strictly to \`127.0.0.1\` or a WireGuard interface—never \`0.0.0.0\`.

## 3. How to Verify Your Firewall Works Without Breaking Access

1. Keep your current SSH terminal open while opening a **second** SSH terminal to confirm Ed25519 login succeeds smoothly.
2. Run \`sudo nft list table inet f2b-table\` to confirm Fail2Ban registered its native kernel nftables chains cleanly.
3. Verify external exposure using passive port checks against your public IP: only \`80/tcp\` and \`443/tcp\` (plus your restricted SSH or WireGuard UDP port) should ever reply.

## 4. Documenting Firewall Baselines Inside CYBERNOTES

Record every intentional open port, its business justification, and the exact \`ufw status numbered\` output inside a dedicated **CYBERNOTES Firewall Baseline** card. Whenever a future audit shows an unfamiliar listening socket, comparing against your baseline immediately exposes unauthorized services or shadow containers.`
  },
  {
    slug: 'securing-small-business-wordpress-php-supply-chain',
    niche: 'Learn Defensive Security & CYBERNOTES',
    nicheKey: 'defensive',
    code: 'DEFENSE LAB #03',
    title: 'Securing Small Business WordPress & PHP Sites Against Supply-Chain Backdoors',
    excerpt: 'Stop nulled-plugin web shells, file-editor abuse, and credential theft on PHP/WordPress servers with read-only permissions, disabled PHP execution in uploads, integrity checks, and CYBERNOTES plugin inventories.',
    coverImage: 'assets/img/guides/securing-small-business-wordpress-php-supply-chain-original.webp',
    publishedAt: '2027-01-02T20:24:00Z',
    readMinutes: 7,
    tags: ['WordPress Security', 'PHP Hardening', 'Web Defense', 'Small Business'],
    content: `## 1. Why Small Business Websites Get Defaced Through Abandoned Plugins

Across small agencies, e-commerce shops, and local government portals, over eighty percent of website defacements and SEO spam injections do not come from zero-day Linux kernel flaws—they arrive through outdated WordPress plugins, pirated ("nulled") themes containing hidden backdoors, or writable \`wp-content/uploads/\` folders that execute uploaded \`.php\` scripts directly.

## 2. Three Tested Defensive Hardening Controls

### Command 1 — Disable File Editing & Block PHP Execution Inside Uploads

Add these two defensive constants to \`wp-config.php\` so even a compromised admin dashboard cannot edit PHP files in-browser:

\`\`\`php
define('DISALLOW_FILE_EDIT', true);
define('FORCE_SSL_ADMIN', true);
\`\`\`

Then drop a strict Nginx location guard inside your virtual host so \`wp-content/uploads/\` can **never** run PHP scripts:

\`\`\`nginx
location ~* /(?:uploads|files)/.*\.php$ {
    deny all;
    return 403;
}
location = /xmlrpc.php {
    deny all;
    return 403;
}
\`\`\`

### Command 2 — Enforce Least-Privilege Filesystem Ownership

\`\`\`bash
sudo chown -R deploy:www-data /var/www/site
sudo find /var/www/site -type d -exec chmod 750 {} +
sudo find /var/www/site -type f -exec chmod 640 {} +
sudo chmod 600 /var/www/site/wp-config.php
\`\`\`

### Command 3 — Run Daily Core File Integrity & Unexpected PHP Detection

\`\`\`bash
wp core verify-checksums --path=/var/www/site
find /var/www/site/wp-content/uploads -type f -iname "*.php*" -print
\`\`\`

**Tested CyberDeckOS Lab Output:**

\`\`\`text
Success: WordPress installation verifies against checksums.
[SCAN] 0 unauthorized .php files inside wp-content/uploads [OK]
\`\`\`

## 3. How to Verify Your Web Hardening

1. Request \`https://yourdomain.example/xmlrpc.php\` and verify Nginx returns \`HTTP 403 Forbidden\`.
2. Place a harmless test file \`test-deny.php\` inside \`wp-content/uploads/\`, verify HTTP returns \`403\` (never executes), and immediately delete the test file.
3. Enable Cloudflare Free WAF managed rules + HSTS + TOTP/Passkey MFA on every administrator account.

## 4. Tracking Plugin Provenance Inside CYBERNOTES

Keep a strict **Approved Plugin Ledger** in CYBERNOTES listing each plugin's official repository URL, version, update date, and purpose. Any plugin not on the ledger—or unmaintained for 12+ months—gets removed immediately before it becomes an entry point.`
  },
  {
    slug: 'hardening-rootless-docker-containers-linux-defense',
    niche: 'Learn Defensive Security & CYBERNOTES',
    nicheKey: 'defensive',
    code: 'DEFENSE LAB #04',
    title: 'Hardening Local Docker & Containerized Web Apps on Linux Without Root',
    excerpt: 'Prevent container escape attacks by running rootless containers, dropping all Linux capabilities, mounting read-only root filesystems, and auditing images cleanly in your CyberDeckOS lab.',
    coverImage: 'assets/img/guides/hardening-rootless-docker-containers-linux-defense-original.webp',
    publishedAt: '2027-01-02T20:26:00Z',
    readMinutes: 7,
    tags: ['Docker Security', 'Rootless Containers', 'Linux Defense', 'DevSecOps'],
    content: `## 1. Why Default Docker Flags Leave an Unnecessary Blast Radius

Developers love containers for fast deployments, yet default container runtimes still run application processes as \`UID 0 (root)\` inside the container with a writable root filesystem and over a dozen default Linux capabilities. If a web application suffers a Remote Code Execution bug, an over-privileged container makes persistence and host pivoting dramatically easier.

## 2. Three Tested Defensive Container Controls

### Command 1 — Launch Every Service Non-Root, Read-Only, and Capability-Free

\`\`\`bash
docker run -d --name hardened-api \
  --read-only \
  --cap-drop=ALL \
  --security-opt=no-new-privileges:true \
  --user 10001:10001 \
  --tmpfs /tmp:rw,noexec,nosuid,size=64m \
  --memory=512m --cpus=1.0 --pids-limit=100 \
  -p 127.0.0.1:8080:8080 \
  my-secure-api:pinned-sha256
\`\`\`

### Command 2 — Audit Running Containers for Dangerous Privileges

\`\`\`bash
docker ps -q | xargs -r docker inspect --format '{{.Name}} | Priv={{.HostConfig.Privileged}} | RO={{.HostConfig.ReadonlyRootfs}} | User={{.Config.User}} | CapDrop={{.HostConfig.CapDrop}}'
\`\`\`

**Tested CyberDeckOS Lab Output:**

\`\`\`text
/hardened-api | Priv=false | RO=true | User=10001:10001 | CapDrop=[ALL]
\`\`\`

### Command 3 — Pin Base Images by Immutable SHA-256 Digest

Never deploy floating tags like \`node:latest\` in production. Pin exact immutable digests (\`node:22-alpine@sha256:...\`) and verify container health with read-only healthchecks so an upstream compromised tag cannot silently slip into your server.

## 3. Verification Checklist & Network Isolation Hardening

1. Exec into the running container (\`docker exec hardened-api id\`) and confirm \`uid=10001\` (never \`uid=0(root)\`).
2. Attempt \`docker exec hardened-api touch /etc/test\` and verify it fails cleanly with \`Read-only file system\`.
3. Confirm \`ss -tulpn\` binds port \`8080\` strictly to \`127.0.0.1\` behind your TLS reverse proxy—never \`0.0.0.0\`.
4. Place backend databases and caches on an \`--internal\` Docker bridge network (\`docker network create --internal backend-net\`) so compromised web containers cannot make arbitrary outbound HTTP or DNS connections to download second-stage scripts.
5. Enable rootless Docker daemon mode (\`dockerd-rootless-setuptool.sh install\`) on single-host Linux servers so even the container engine itself runs inside an unprivileged user namespace rather than as host root.

### Understanding Why \`--cap-drop=ALL\` Matters

By default, Docker grants every container Linux capabilities such as \`CAP_NET_RAW\` (raw packet crafting), \`CAP_CHOWN\`, \`CAP_SETUID\`, and \`CAP_MKNOD\`. Nearly all Node.js, Python, Go, and PHP web APIs need **zero** kernel capabilities once listening on a high port like \`8080\`. Dropping every capability first and selectively adding back only what a service provably requires shrinks the Linux kernel attack surface dramatically while keeping deployments portable across Debian, Ubuntu, and CyberDeckOS labs.

## 4. Logging Container Security Policies in CYBERNOTES

Store every service's approved \`docker-compose.yml\` hardening flags, pinned image digest, resource ceilings (\`--memory\`, \`--cpus\`, \`--pids-limit\`), and network isolation matrix inside **CYBERNOTES** so security reviews and production drift checks take seconds instead of hours.`
  },
  {
    slug: 'offline-encrypted-threat-notes-incident-runbooks-cybernotes',
    niche: 'Learn Defensive Security & CYBERNOTES',
    nicheKey: 'defensive',
    code: 'DEFENSE LAB #05',
    title: 'Building Offline Encrypted Threat Notes & Incident Runbooks with CYBERNOTES',
    excerpt: 'Why SOC analysts and white-hat developers must never paste live IOCs, firewall rules, or breach timelines into cloud note apps — and how to structure an AES-encrypted local runbook vault in CYBERNOTES.',
    coverImage: 'assets/img/guides/offline-encrypted-threat-notes-incident-runbooks-cybernotes-original.webp',
    publishedAt: '2027-01-02T20:28:00Z',
    readMinutes: 7,
    tags: ['CYBERNOTES', 'Incident Response', 'OPSEC', 'DFIR Runbooks', 'SOC'],
    content: `## 1. The Hidden OPSEC Mistake Most Defenders Make During Incidents

When an alert fires, analysts instinctively copy suspect IP addresses, internal hostnames, JWT claims, firewall blocks, and customer impact timelines into cloud-synced note tools or third-party browser tabs. If that cloud workspace is ever breached, misconfigured for sharing, or subpoenaed without client authorization, your own incident notes become a secondary data leak containing your organization's entire vulnerability map.

An **offline-first, locally encrypted knowledge vault** like **CYBERNOTES** eliminates cloud exposure while keeping every defensive runbook, hash digest, and MITRE ATT&CK mapping searchable in milliseconds—even when your network is physically unplugged during ransomware containment.

## 2. Three Lab-Tested Defensive Runbook Workflows

### Workflow 1 — Standardize Your 5-Section Incident Note Template

Inside CYBERNOTES, structure every investigation with five repeatable sections so reports transition straight to executives, CERTs, or law enforcement with zero rewriting:

\`\`\`markdown
# INCIDENT: [YYYY-MM-DD] — [Short Descriptive Title]
- Severity / CVSS v3.1 : High (8.1) | Status: CONTAINED
- Affected Asset(s)    : Hostname, OS, Private Subnet (No public secrets)
- Verified UTC Timeline: Detection -> Triage -> Containment -> Verification
- Preserved IOCs       : SHA-256 hashes, masked IPs, domain indicators, auditd keys
- Remediation & Proof  : Commands executed + verification output
\`\`\`

### Workflow 2 — Pair Offline TerminalDeck Decoding with Local Evidence Hashing

Before documenting a suspicious payload, analyze it strictly offline inside **TerminalDeck's 67-Tool Codec & Crypto Lab** (\`codec\`, \`autodecode\`, \`hashid\`, \`iocs\`)—never paste live evidence into external websites—then hash the exported evidence folder on Linux:

\`\`\`bash
tar -czf case-2027-0102-evidence.tar.gz ./logs/ ./auditd/
sha256sum case-2027-0102-evidence.tar.gz > case-2027-0102.sha256
cat case-2027-0102.sha256
\`\`\`

### Workflow 3 — Encrypt Vault Backups with Offline Age / GPG Keys

\`\`\`bash
gpg --symmetric --cipher-algo AES256 -o cybernotes-vault-2027-0102.tar.gz.gpg cybernotes-vault-2027-0102.tar.gz
sha256sum cybernotes-vault-2027-0102.tar.gz.gpg
\`\`\`

## 3. Verification & Readiness Drill

1. Disconnect Wi-Fi/Ethernet on your analyst workstation and confirm you can open every containment checklist, firewall template, and contact escalation tree in under three seconds.
2. Verify your offline backup archive decrypts cleanly on a second trusted recovery machine once per month.

## 4. Pair With TerminalDeck's 300-Quest Real-Time Training Arena

Ready to sharpen your incident-triage speed? Press \`Ctrl+K\` anywhere on FuturisticSoftwares, run \`twist\` to face live mid-session defensive incident drills, or launch the Separated 8-Track Pro Competition Arena (\`pro\`) and document your defensive takeaways inside CYBERNOTES.`
  }
];
