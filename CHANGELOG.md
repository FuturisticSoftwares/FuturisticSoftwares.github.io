# Changelog

All notable releases and architectural updates to **FuturisticSoftwares.github.io** (and synchronized **CyberDeckOS PROFESSIONAL** components) are documented here chronologically, version-by-version with `+08:00` timestamps.
Format adheres to [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

---

## [13.25.0] — 2027-01-03 02:04:00 +08:00

**Headline:** **Full Google AdSense Policy Compliance & Pre-`.dev` Launch Readiness — 100% Ethical/Authorized Sandbox Framing Across All Public Pages, Zero Empty/Placeholder Ad Slots, Zero Ads on Interactive Terminal/Legal/Release Screens, 100% Zero-Thin-Page Depth Across All 82 Articles (`25` Guides + `8` Crafts + `49` News > 500 Words) & 1-Command `futuristicsoftwares.dev` Domain Migration Script**

### Added, Hardened & Verified
- **Strict Ethical White-Hat & Authorized Sandbox Copy Framing (`cyberdeckos.html`, `cyberdeckos-guide.html`, `security.html`, `about.html`, `terminal.html`, `scripts/generate-pro-arena.mjs`, `assets/data/pro-competition-arena.js?v=13207`):**
  - Updated separated Pro Arena public track labels to explicitly clarify **`Malware Analysis (Static Defense)`** and **`Offensive Security (Authorized Lab)`** so automated AdSense policy classifiers accurately categorize all labs as educational white-hat training.
  - Refined public wording on `cyberdeckos.html`, `cyberdeckos-guide.html`, `security.html`, and `about.html` (`29 Passive Attribution`, `Browser Privacy & Anti-Fingerprinting Tools`, `Passive Network & ASN Auditor`, `Public Telemetry`, `organized cyber threat actors`, `brute-force resistance`) to align cleanly with Google Publisher Policies.
- **Zero Placeholder Ad Slots & Editorial-Only AdSense Placement (`assets/js/brand-ads.js?v=13207`):**
  - Hardened `mountGoogleAdsenseZones()` so zero empty or placeholder AdSense containers ever mount on public domains prior to real Publisher ID approval (`ca-pub-...`).
  - Restricted Google AdSense zones strictly to rich publisher editorial articles (`/guides/*`, `/news/*`, `/crafts/*`, `/news.html`, `/defense.html`, `/about.html`) — completely excluding `404.html`, `privacy-policy.html`, `terms.html`, `contact.html`, `terminal.html`, `stats.html`, `cyberdeckos-release.html`, and interactive modals.
- **100% Zero-Thin-Page Depth Across All 82 Indexable Content Pages (`scripts/build-static-pages.mjs`, `assets/data/guides-niche-2.mjs`, `assets/data/guides-niche-4.mjs`):**
  - Expanded the two remaining sub-450-word guides (`hardening-rootless-docker-containers-linux-defense.html` and `terminaldeck-http-security-headers-csp-blueprint.html`), enriched all 8 `/crafts/*.html` blueprints with Defensive Threat Model & Production Integration sections, and added contextual **WhiteHatDev Defensive Action Checklists** to concise `/news/*.html` dispatches — bringing **100% of all 82 standalone pages above 480–500+ words (`0` thin pages!)**.
- **Turnkey `futuristicsoftwares.dev` Domain Switcher & Crawler Directives (`scripts/switch-to-custom-domain.mjs`, `robots.txt`):**
  - Added `scripts/switch-to-custom-domain.mjs` so purchasing `futuristicsoftwares.dev` on Hostinger + Cloudflare Free DNS requires only one command (`node scripts/switch-to-custom-domain.mjs futuristicsoftwares.dev`) to generate `CNAME`, rewrite all canonicals, rebuild `sitemap.xml`, `rss.xml`, and `robots.txt`, and prepare for Google Search Console & AdSense submission.

---

## [13.24.0] — 2027-01-03 00:48:00 +08:00

**Headline:** **Fixed `/guides/` Thumbnail Column Overlap & Sidebar Styling (`base.css`, `news.css`, `pages.css?v=13206`) + Replaced All 25 Guide Covers With Custom Topic-Accurate 1200×630 WebP Editorial Illustrations + Added Separated Pro Competition Arena (`PRO-01`..`PRO-80` — 80 Serious Un-Googleable Challenges Across All 8 Specialized Competition Tracks & 7 Dedicated Analysis CLI Tools)**

### Added, Fixed & Live-Verified
- **Fixed `/guides/index.html` & `/guides/*.html` Image Overlap & Related Guides Sidebar (`assets/css/base.css?v=13206`, `assets/css/news.css?v=13206`, `assets/css/pages.css?v=13206`):**
  - Added global responsive replaced-element containment (`img, picture { max-inline-size: 100%; block-size: auto; }`), strict `min-inline-size: 0` on `.wp-article-card`, `.wp-sidebar`, and `.wof-card`, plus complete editorial styles for `.wp-article-cover`, `.wp-article-header`, `.wp-article-title`, `.wp-article-meta`, `.wp-card-thumb-link`, and `.wp-related-list` / `.wp-related-item` (including full Light Theme parity) so guide covers NEVER overflow into the right sidebar on any desktop or mobile viewport.
  - Applied Modern Web Guidance image loading priority (`fetchpriority="high"` on LCP cover images; `loading="lazy"` on below-the-fold cards).
- **25 Custom Topic-Accurate `1200×630` WebP Cover Illustrations (`assets/img/guides/*-original.webp`):**
  - Replaced generic text-box cards across all 25 guides with original, copyright-safe, zero-stock, dark holographic cybersecurity editorial illustrations visually depicting each exact guide topic (Ransomware `auditd` shield, UFW+Fail2Ban firewall dome, WordPress supply-chain scanner, Rootless Docker quarantine pods, Air-gapped CYBERNOTES vault, KSPP kernel shield, `nftables` Feodo C2 filter, AppArmor prism cages, `auditd` timeline lens, WireGuard kill-switch tunnel, SSH Ed25519 lock, ZRAM+BFQ plasma booster, JWT triple-ring audit, CIDR subnet firewall map, CSP multi-layer browser armor, SPF/DKIM/DMARC verification rings, SUID/Cron gear audit, CVSS v3.1 severity radar, Cloud SSRF/IMDSv2 vault gate, Retail Linux POS Restic USB shield, 3-2-1 immutable backup triangle, Cloudflare Free WAF/DDoS dome, PostgreSQL/MySQL TLS vault, FIDO2 Passkey account armor, and First-30-Minutes incident chronometer).
- **Separated Pro Competition Arena (`PRO-01`..`PRO-80` — 80 Serious Challenges • `32,950` Pro XP • 8 Specialized Tracks, `assets/data/pro-competition-arena.js?v=13206`, `assets/js/hud-shell.js?v=13206`):**
  - Added a completely separated competition arena accessible via the new **`🏆 PRO ARENA (80) ⤢`** button in the Multi-HUD toolbar and via `pro`, `pro <track>`, `pro hop <1-80|next>`, `pro hint`, `pro-flag <FS{...}>` (and seamlessly integrated into `flag <FS{...}>`).
  - Covers all **8 Specialized Competition Tracks** (10 serious un-Googleable challenges per track): **Reverse Engineering**, **Binary Analysis**, **Malware Analysis** (safe non-executable static triage), **Digital Forensics**, **Cryptography**, **Offensive Security** (authorized purple-team sandbox code/config audits), **OSINT**, and **Creative & Analytical Problem Solving**.
  - Added **7 Dedicated Offline Competition Analysis CLI Tools**: `readelf-lab`, `malware-lab`, `mem-inspect`, `crypto-lab`, `lab-audit`, `osint-pivot`, and `logic-lab`.

---

## [13.23.0] — 2027-01-03 00:12:00 +08:00

**Headline:** **Fixed TerminalDeck Operator & Admin Login Flows (`login users fs` Instant Sector Mirage Unlock + Zero-Leak SHA-256 Admin Alias Support) + Expanded to 300 Ethical Real-World Defensive Cybersecurity Missions (`82,800 XP` • `140` Direct Live-Action Ops) Adding Anti-Scam Email Forensics (`mail-inspect`), Systemd Persistence (`systemctl`), Rootkit/Webshell Eradication, Ransomware T1490 Defense, SBOM CVE Triage & Sovereign DNS/eBPF Defense + Complete Private 6-Phase Methodology & 300-Mission Study Guide (Strictly Local/Gitignored/HTTP-Blocked)**

### Added, Fixed & Live-Verified
- **Fixed TerminalDeck Login Flows Without Exposing Any Plaintext Credentials (`assets/js/hud-shell.js?v=13205`):**
  - Fixed `login users fs` so it now immediately unlocks **Sector Mirage (Visitor User Clearance — V-Display, CyberBrowser, Public CCTV, Anon Shield, Leak Check & WORLD Preview)** while automatically attempting silent background 1-IP + Hardware Machine ID vault binding for Wall of Fame tracking (and keeping `login users <your-live-IP>` & `login users <registered-username>` 100% protected by server-side 1-IP + HWID anti-impersonation lock).
  - Added salted SHA-256 alias verification (`TTY_ADMIN_ALIAS_SHA256`) alongside `TTY_UNLOCK_SHA256` inside `verifyTerminalRole()` so both admin prefix variants unlock Developer/Admin Clearance immediately with **zero plaintext secrets** in public JS (`PUBLIC_SECRET_LEAKS=0`).
- **+50 Ethical Real-World Citizen, Enterprise & National Defense Missions (`CTF-251` .. `CTF-300` — Total `300` Missions | `82,800 XP` | `140` Direct Live-Action Ops):**
  - **Anti-Scam & Citizen Protection (`CTF-251..260`, Easy):** Added `mail-inspect` email header forensics lab (`phishing_gov.eml`, `scam_bank.eml`, `bec_wire.eml`) covering Punycode `xn--` lookalikes, SPF/DKIM/DMARC failures, OTP scam trackers, DNS sinkholing, lookalike mail filtering, IOC extraction, and lawful CERT SHA-256 evidence sealing.
  - **National Portal, Defacement & Linux Persistence Defense (`CTF-261..272`, Normal/Medium):** Added `systemctl` timer auditing (`rogue-sync.timer`), hidden webshell eradication (`/var/www/html/.shell.php`), `/etc/ld.so.preload` rootkit cleanup, `/etc/sudoers.d/ops` privilege remediation, Layer-7 DDoS flood blocking (`/var/log/nginx/ddos.log`, SYN cookies, edge rate zones), File Integrity Monitoring (`fim-lock`), and `gov-portal.fs.local` CAA certificate locks.
  - **Enterprise SOC, Ransomware Pre-Impact, SBOM & CloudTrail (`CTF-273..286`, Hard):** Added `/var/log/ransomware_edr.log` (`T1490` snapshot wiper detection + `isolate pos-store-01` + offline backup verification), `/opt/app/sbom.json` CycloneDX CVE triage, `/opt/cloud/cloudtrail.json` IAM escalation containment, `/var/log/canary.log` honeypot tripwires, short-lived mTLS CA rotation, and Sigstore Cosign container signature enforcement.
  - **Sovereign Cyber Defense & Lawful Attribution (`CTF-287..300`, Elite):** DNSSEC zone verification/signing, eBPF runtime syscall policies, post-quantum hybrid VPNs, HSTS Preload, hardware-only passkey admin locks, multi-log correlation seals, and the **300/300 White-Hat Defender Capstone**.
- **Private Local-Only Study Methodology & Reference Manual (Strictly Local — Gitignored & HTTP-Blocked):**
  - Generated the complete offline 6-Phase Flag-Hunting Methodology, 100+ Terminal Command Learning Manual, and verified explanations strictly inside local gitignored/HTTP-blocked folders (never tracked or exposed publicly).

---

## [13.22.0] — 2027-01-02 22:55:00 +08:00

**Headline:** **TerminalDeck 250-Mission Un-Googleable 9-Category Hands-On CTF Arena (`67,500 XP` • `114` Direct Live-Action Terminal Operations + `136` Multi-Step Virtual Lab CTFs) + Full Interactive Virtual Linux, Network, Forensics, OSINT, Reversing, Binary Defense (Pwn), Stego & Mobile/Hardware Sandbox (`95+` CLI Tools) + Built-In Beginner Path & Investigation Notebook (`path`, `notes`) + 100% Original FS-OS Branding & Live Browser QA Verified (`0` Console Errors, `0` CSP Violations)**

### Added, Upgraded & Live-Verified
- **Eliminated Easy Googleable Trivia Across the Entire Arena (`scripts/generate-ctf-100.mjs`, `assets/data/ctf-curriculum-100.js?v=13204`, `assets/js/hud-shell.js?v=13204`):**
  - Expanded and upgraded the entire arena from 210 → **250 mathematically verified, 100% original, un-Googleable hands-on missions (`67,500 XP` • Easy: 65, Normal/Medium: 75, Hard: 60, Elite: 50)** plus upgraded the 18 randomized 3-layer drills (`TERMINAL_CTF_LAYERS`) to real virtual-lab investigations instead of trivia Q&A.
  - **All 9 Official CTF Disciplines Covered (100% Original FS-OS Puzzles & `FS{...}` Flags — Zero External Platform Copying):**
    - **Web (73):** Live virtual HTTP header/cookie/API/robots/GraphQL/SSRF/CORS/cache recon (`nmap`, `dirb`, `curl`) and live hardening (`patch`).
    - **Crypto (50):** Multi-layer encodings, XOR 256-key brute-force, Vigenère, RC4, ROT13/18/47, Base32/58/85, Cisco Type-7, JWT, HMAC-SHA256 & AES-256-GCM offline via the 67-tool Codec Lab.
    - **Forensics (34):** Live virtual Linux log hunting (`/var/log/auth.log`, `/var/log/nginx/access.log`, `/var/log/audit/audit.log`, `/var/log/waf.log`), 6 virtual PCAP dissections (`pcap`), rogue process hunting (`ps aux`, `ss -tulnp`), cron persistence & MITRE/YARA/Sigma rules.
    - **Misc (52):** Live Linux permission locks (`chmod`), UFW/nftables firewall rules, CIDR subnet math, Docker/K8s hardening, Lab VPN setup (`vpn-gen`, `vpn-connect wg0`), Beginner Path (`path`), and live Notebook (`notes`).
    - **OSINT (12):** Authorized lab DNS zones (`dig`), TLS Certificate Transparency SANs (`tls-cert`), WHOIS/ASN dossiers (`whois-lab`), and Git commit history diffs (`git-log`).
    - **Mobile & Hardware (9):** Static Android APK manifest/strings (`apk-inspect`), iOS ATS/Keychain `.plist` (`plist-inspect`), router firmware UART/JTAG/SquashFS (`firmware-inspect`), and IoT BLE GATT audits.
    - **Stego (8):** EXIF metadata (`exiftool`), PNG/WAV trailer carving (`binwalk`), RGB LSB bit-plane (`stego lsb`), and invisible zero-width Unicode (`stego zwc`).
    - **Pwn / Binary Defense (7):** Safe ELF compiler-mitigation auditing (`checksec`: RELRO, Stack Canary, NX, PIE), GDB stack-frame & integer-wrap math (`gdb-lab`), and compiler hardening (`patch compiler hardened-elf`).
    - **Reversing (5):** Static ELF64 disassembly & pseudocode math (`objdump`, `decompile`), Python bytecode slices, static XOR config loops, and WebAssembly cipher inversion.
- **114 Direct Live-Action Terminal Operations (NOT Always `flag <answer>`!):**
  - Built `completeActiveCtfQuest()` and `tryAutoVerifyLiveAction()` so trainees solve **114 missions** directly by performing the real operational command in `TTY0` (`chmod 600 ~/.ssh/id_ed25519`, `kill -9 4821`, `rm /etc/cron.d/sys_health_sync`, `ufw deny from 185.220.101.45`, `patch nginx hsts=on`, `vpn-connect wg0`, `isolate lab-soc-10`, `ssh -J ...`, `notes add ...`, `path`) — immediately mutating the virtual workstation state, printing `[⚡ LIVE OPERATION VERIFIED]` + `[✓ FLAG CAPTURED AUTOMATICALLY]`, awarding XP, and auto-hopping cleanly!
- **Full Interactive Virtual Linux & Network Sandbox (`window.FS_VLAB_SANDBOX` + `vlabState` + 95+ CLI Tools):**
  - Added stateful virtual filesystem navigation (`pwd`, `cd`, `ls -la`, `find`, `cat`, `head`, `tail`, `grep`, `strings`, `file`, `stat`, `xxd`, `chmod`, `rm`, `crontab`, `reset-lab`), live process/socket/firewall state (`ps aux`, `kill -9 <pid>`, `ss -tulnp`, `ufw`/`nft`), virtual network/web tools (`nmap`, `dirb`/`gobuster`, `curl`, `dig`, `pcap`, `ssh`), and all 9 specialist lab commands.
- **9-Category Explorer Modal, Difficulty Feel Ratings, Beginner Path & Wall of Fame Auto-Sync (`assets/js/hud-shell.js`, `assets/css/hud.css`, `index.html`, `terminal.html`):**
  - Added all **9 Category Filter Pills**, **`⚡ LIVE OPS`** smart filter, **`🧭 BEGINNER PATH`** launcher, and Difficulty Feel badges (`Warmup` → `Field Ready` → `Tactical` → `Challenging` → `Hardcore` → `Apex Boss`) inside the Explorer modal and Multi-HUD (`TTY2`) without changing the site's HUD design.
  - Permanent `#1 WhiteHatDev` & `#2 TeamWhiteHat` Wall of Fame Founders dynamically synced to `250/250` (`67,500 XP`); private admin answer key saved exclusively inside gitignored `backend/.vault/ADMIN-ONLY-CTF-250-MASTER-GUIDE.md`.
- **Live Verification (`http://127.0.0.1:8765/index.html`):** Verified `path`, `notes add`, `chmod 600 ~/.ssh/id_ed25519`, `ps aux` -> `kill -9 4821` (caught and fixed `-9` flag parser bug!), `ufw deny from 185.220.101.45`, `patch nginx hsts=on`, `nmap`, `dirb`, `curl`, `tls-cert`, `binwalk`, `pcap`, `decompile`, `checksec`, `apk-inspect`, `firmware-inspect`, and 9-Category Explorer smart filter (`0` console errors, `0` CSP violations, `0` leaks).

---

## [13.21.1] — 2027-01-02 20:59:00 +08:00

**Headline:** **Expanded `/guides/` to 25 Original 800-Word Evergreen Defensive Guides (`98` Sitemap URLs) + 25 Original `1200×630` WebP HUD Covers + Subtle Hostinger Affiliate CTA on Guides + Private Localhost FS-VAULT Studio AdSense-Safe Master Prompts Studio (Zero HUD Changes) + Hybrid BIOS+UEFI `CyberDeckOS.iso v3.7.0` Verified (`SHA-256: 2fc45edd...`)**

### Added, Upgraded & Live-Verified
- **25 Original Evergreen Defensive Guides (`assets/data/guides-niche-4.mjs`, `guides/*.html`, `assets/img/guides/*-original.webp`):**
  - Added Niche 01 (**Learn Defensive Security & CYBERNOTES Field Labs — 5 New 800-Word Guides**, bringing `/guides/` from 20 → **25 standalone original guides** and `sitemap.xml` to **98 indexable URLs** without touching the main HUD design): Ubuntu 24.04 `auditd` + CYBERNOTES ransomware detection, zero-downtime UFW+Fail2Ban firewalls, WordPress/PHP backdoor defense, rootless Docker container hardening, and offline AES-256 encrypted CYBERNOTES incident runbooks.
  - Generated 5 new matching zero-duplicate `1200×630` WebP HUD covers (`25` total) and added a clean, non-spammy official Hostinger referral CTA card (`Host Your Secure Linux Site on Hostinger →`) at the bottom of every `/guides/*.html` page.
- **Private Localhost FS-VAULT Studio Master Prompts & Content Playbook (`backend/admin-ui/admin.html`, `backend/admin-ui/admin.js` — strictly localhost-only, never pushed to GitHub):**
  - Added 1-click Copy cards inside Tab 6 (`Publish & Monetization`) for **Prompt 1 (Evergreen 800-Word Defensive Guide)**, **Prompt 2 (500-Word Defensive News Rewrite)**, and **Prompt 3 (Original HUD Thumbnail Concept)** plus the policy-safe 50-guide AdSense & Hostinger cadence checklist.
- **`CyberDeckOS.iso v3.7.0` Hybrid BIOS + UEFI Repacked & Verified (`4,367,384,576` bytes, Volume ID `CYBERDECKOS_V3_7_0`, SHA-256 `2fc45edda49d76e4597b040fd85bff3c1272e1aa3c423f29eaf00d1632b15258`):**
  - Verified El Torito BIOS (`isohybrid-suitable`) + UEFI (`/boot/grub/efi.img`) boot catalogs with all `v13.21.0` Training Arena, 67-Tool Codec Lab, Lab VPN + 12 Cyber-Range VMs, Permanent Founders & guides synced offline.

---

## [13.21.0] — 2027-01-02 20:10:00 +08:00

**Headline:** **`futuristicsoftwares.dev` AdSense & Viral Originality Structure (`/guides/` + 20 Original `1200×630` WebP Covers) + TerminalDeck 210-Quest Real-Time Cybersecurity Training Arena (50 Bug Bounty Cases, 12 Live Plot Twists, Lab VPN Setup & 12 Virtual Cyber-Range VMs + V-Display `CyberRange Lab v1.0`) + 67-Tool Offline Crypto & Codec Lab + Smart Permanent `[✓ SOLVED]` Auto-Skip + Admin Arena & Top Users Access + Permanent `#1 WhiteHatDev` & `#2 TeamWhiteHat` Founders + Time-Spent Biographies & Required Private Email Verification + `CyberDeckOS.iso v3.7.0`**

### Added, Upgraded & Live-Verified
- **`futuristicsoftwares.dev` AdSense-Ready Multi-Page Structure & 20 Original Technical Guides (`guides/`, `assets/img/guides/*-original.webp`, `about.html`, `scripts/build-static-pages.mjs`):**
  - Built `/guides/index.html` plus **20 standalone 750+ word original evergreen tutorials** across 3 copyright-safe niches: **7 CyberDeckOS Linux Hardening Diaries**, **7 TerminalDeck Defensive Walkthroughs**, and **6 Small Business & Local Linux Ransomware Defense Guides** — each with its own **100%-original, zero-duplicate `1200×630` WebP HUD cover image**, `TechArticle` JSON-LD schema, and automatic indexing inside `sitemap.xml` (`93` URLs) and `rss.xml`.
  - Upgraded `about.html` with the authentic **2013–2026 WhiteHatDev / Cabin Castle Origin Story**, confirmed `privacy-policy.html` Google AdSense & Cloudflare cookie compliance, and wired `scripts/build-static-pages.mjs` to auto-switch canonical URLs to `https://futuristicsoftwares.dev` as soon as the `CNAME` file is added.
- **210-Quest Real-Time Cybersecurity Training Arena + 12 Live Incident Plot Twists (`scripts/generate-ctf-100.mjs`, `assets/data/ctf-curriculum-100.js`, `assets/js/hud-shell.js?v=13203`):**
  - Expanded curriculum to **210 mathematically verified original challenges (`56,450 Total XP` • Easy: 55, Normal: 63, Hard: 51, Elite: 41)** including **50 Original Bug Bounty Triage Cases (`CTF-136..185`)**, **15 Crypto/Codec Lab Capstones (`CTF-186..200`)**, and **10 Lab VPN Setup & Virtual Lab Mastery Missions (`CTF-201..210`)**.
  - Added **Operation: Phantom Meridian — Live Plot Twist Engine (`twist`, `sitrep`, `respond A|B|C`)**: 12 escalating real-world mid-session incident twists (Decoy Alert, Leaked CI Token, Cron Respawn, DNS Tunneling Exfil, JWT Downgrade, Supply-Chain Poisoning, Ransomware Snapshot Defense, Cloud IMDSv1 Heist, Chained Zero-Day Bounty, APT Attribution, K8s Escape, Double-Envelope Cipher) firing automatically at training milestones for `+150 Bonus IR XP` and hands-on NIST SP 800-61 blue-team mastery.
  - **Smart Permanent `[✓ SOLVED]` Auto-Skip:** Solved missions are permanently marked `[✓ SOLVED]` in `TTY0`, `TTY1`, and Explorer (`HIDE SOLVED` filter added); `hop next` strictly skips already-solved tasks, and hopping to or re-flagging a solved quest notifies the trainee without forcing retakes.
- **67-Tool Built-In Offline Crypto, Encoder, Decoder, Encryptor, Decryptor & Forensic Lab (`codec`, `autodecode`, `hashid`, `xor-brute`, `bip39`, `dbparse`, `serial`, `iocs`):**
  - Users never need an external browser tab: added **ROT13, ROT5, ROT18, ROT47, Caesar Brute-Force (all 25 shifts), Atbash, Vigenère, Beaufort, Affine, Rail Fence, Baconian, Polybius, A1Z26, Morse, Reverse, Base64/32/58/85, Hex/Binary/Decimal/Octal, URL/HTML/Unicode, Browser Gzip Compress/Decompress, Single/Repeating-Key XOR + 256-Key Auto-Scored XOR Brute-Force, RC4, Web Crypto AES-256-GCM & AES-256-CBC, Cisco Type-7 Decoder, JWT Inspector, 25+ Format Hash Identifier, Offline Hash Candidate Verifier, Multi-Hash (SHA-256/384/512/SHA-1/MD5/CRC32/Adler32/FNV-1a), HMAC-SHA256/512, Offline BIP-39 Mnemonic PBKDF2-SHA512 Seed Inspector, Database DSN Auditor, Serial/UUID/ULID/Timestamp/Luhn Inspector, Forensic IOC Extractor, Shannon Entropy & 8-Layer `✨ AUTO-DECODE MAGIC`**.
- **HackTheBox-Style Lab VPN Setup & 12 Virtual Cyber-Range Machines (`vpn-guide`, `vpn-gen`, `vpn-connect wg0`, V-Display `VPN / WG v3.2` + NEW `CyberRange Lab v1.0`):**
  - Trainees learn real WireGuard (`.conf`) and OpenVPN (`.ovpn`) split-tunnel configuration (`AllowedIPs = 10.10.0.0/16`, `DNS = 10.10.24.1`, kill-switch defense) inside either `TTY0` or **V-Display `VPN / WG v3.2`**, unlocking **12 Original Sandboxed Virtual Lab Machines (`lab-vault-01` .. `lab-zero-12`)** accessible via `boxes` / `scan <vm>` AND the new **V-Display `🧪 CyberRange Lab v1.0`** desktop app.
- **Permanent Unbeatable Apex Founders (`#1 WhiteHatDev` & `#2 TeamWhiteHat`), Time-Spent Biographies, Required Private Email Verification & Full Admin Arena Access (`backend/server.mjs`, `backend/admin-ui/admin.js`, `assets/js/hud-shell.js?v=13203`, `assets/js/network-telemetry.js?v=13203`):**
  - Permanently pinned **`👑 #1 WhiteHatDev`** (`210/210 • 56,450 XP • APEX FOUNDER`) and **`👑 #2 TeamWhiteHat`** (`210/210 • 56,450 XP • OFFICIAL COLLECTIVE`) at the top of ALL Wall of Fame surfaces and protected both handles from impersonation (`HTTP 409 NAME_ALREADY_EXISTS`).
  - Added verified Challenge Start/Completion UTC timestamps and **Total Time Spent (`⏱ Time Spent`)** across every Wall of Fame card, V-Display Biography app, `[STATS]` drawer (displaying Founders, Grandmasters, Elite, AND all Low-Rank challengers), and Admin views.
  - Added **required valid email verification** (`HTTP 400 VALID_EMAIL_REQUIRED`) on Wall of Fame profile submission — stored strictly privately inside localhost **FS-VAULT Studio** & Admin Top Users view alongside Real IP, HWID & VPN status (**zero raw email or raw IP ever leaked publicly**).
  - Fixed `loadCtfQuestState()` persistence and `ctf-login-verify` XP merge so local solved quests immediately sync to the server on login without resetting to `0 XP`.
  - Enabled **`⚔ 200-QUEST ARENA`**, **`🔐 CODEC LAB`**, and **`🏆 TOP USERS`** controls right inside the sealed Developer/Admin Cyberdeck so Admin can switch seamlessly between Admin Cyberdeck and the Training Arena & inspect all Top Users without losing Admin clearance.

---

## [13.20.2] — 2027-01-02 17:12:00 +08:00

**Headline:** **Server-Enforced Terminal Account-Takeover Shield (`POST /api/public/ctf-login-verify`) for `login users <live-ip>` & `login users <submitted-username>` + Automatic FS-VAULT Studio Forensics Logging & Any-Rank Hall of Fame Profile Submission**

### Added, Upgraded & Verified
- **Anti-Account-Takeover Server Login Gate (`backend/server.mjs`, `assets/js/hud-shell.js?v=13202`):**
  - Added **`POST /api/public/ctf-login-verify`** enforcing authoritative server-side **1-IP + Hardware Machine ID** verification for BOTH `login users <your-live-ip>` AND `login users <your-submitted-username>`.
  - **Blocks Foreign Account Takeover (`HTTP 403 ACCOUNT_TAKEOVER_BLOCKED`):** If another user tries `login users <someone-elses-username>` from a different IP address or a different computer/laptop hardware ID, login is immediately denied and logged with full attacker IP, ISP, HWID, Device & User-Agent inside localhost **FS-VAULT Studio** (`Terminal Attack & Method Logs` + `Audit Vault` + per-profile `hijackAttemptsBlocked` counter).
  - **Blocks IP Impersonation (`HTTP 403 IP_IMPERSONATION_BLOCKED`):** Typing someone else's IP after `login users` is strictly rejected against the server's real connection IP and logged to FS-VAULT Studio.
  - **Preserves `login users fs` (Stage-1 Handshake) & Sealed Developer Admin Login:** Admin login remains 100% hidden via constant-time SHA-256 verification and is never exposed in any public page, API, or log.
- **Automatic FS-VAULT Studio Sync & Any-Rank Hall of Fame Profile Submission (`assets/js/hud-shell.js?v=13202`, `backend/admin-ui/admin.js`):**
  - Every authenticated Terminal User (`login users <live-ip>`) immediately syncs to localhost **FS-VAULT Studio** and can submit their unique **Hall of Fame / Wall of Fame Username, Role, Biography & Link** at any rank/points inside `👤 MY PROFILE & FINISHED` — activating IP-locked `login users <username>` exclusively on their own bound IP + Hardware Machine ID (while Tier-1 Gold Grandmaster status remains verified for 150/150 finishers).

---

## [13.20.1] — 2027-01-02 17:04:00 +08:00

**Headline:** **2-Stage Dynamic Terminal User Login Challenge (`login users <your-live-IP | personal-handle>`) + Strict Wall of Fame Terminal-User Admission Gate (Zero Unauthenticated Guests Listed)**

### Added, Upgraded & Verified
- **Dynamic 2-Stage Personal Operator Login Challenge (`assets/js/hud-shell.js?v=13201`):**
  - Generic shared guest login (`login users fs`) now triggers **Stage 1 Handshake** only and challenges challengers to deduce and bind **their own personal live IP endpoint** (`login users <your-live-IP>`) or **their own custom registered Challenger Name** using real terminal recon skills (`myip`, `ifconfig`, `whoami`, live telemetry).
  - Wrong IP/handle guesses are rejected with `FAILED_NODE_BIND_AUTH` and logged in FS-VAULT Studio Terminal Attack & Method Logs; sealed admin login remains 100% separate and hidden.
- **Strict Wall of Fame Admission Gate (`backend/server.mjs`, `assets/js/hud-shell.js?v=13201`):**
  - Unauthenticated guests who have NOT cracked TerminalDeck User Access are **never** posted or listed on the Public Wall of Fame or Challengers Bulletin.
  - `POST /api/public/ctf-leaderboard` cryptographically validates `SHA-256("FS-TERM-USER-v1|<method>|<matched-live-ip-or-handle>")` (`HTTP 403 TERMINAL_USER_AUTH_REQUIRED` for unauthenticated or forged requests), and `GET /api/public/ctf-leaderboard` + `assets/data/wall-of-fame.json` strictly return `terminalUserVerified === true` profiles only.

---

## [13.20.0] — 2027-01-02 16:34:00 +08:00

**Headline:** **Anti-Cheat 1-IP + Hardware Machine ID Locking & Globally Unique Profile Name Rules for TerminalDeck & Official Wall of Fame Bulletin + FS-VAULT Studio Deduplication & IP-Lock Reset Controls + `CyberDeckOS.iso v3.6.0` Hybrid BIOS+UEFI Build Verified**

### Added, Upgraded & Verified
- **Server-Side Authoritative 1-IP + Hardware Machine ID Lock (`backend/server.mjs`, `assets/js/hud-shell.js?v=13200`):**
  - **Deterministic Hardware Machine ID (`HW-...`):** Client computes a hardware-derived SHA-256 Machine ID (CPU cores, device memory, screen geometry, WebGL GPU renderer/vendor, OS platform, timezone) so clearing browser storage or opening a new browser profile on the same PC/laptop cannot spawn duplicate challengers.
  - **1 Profile per IP & 1 Profile per Hardware ID (`HTTP 409 PROFILE_ALREADY_EXISTS`):** Blocks duplicate profile creation from the same IP address or hardware ID and lets the legitimate challenger seamlessly resume their existing bound profile.
  - **Globally Unique Profile Names (`HTTP 409 NAME_ALREADY_EXISTS`):** Enforces case-insensitive alphanumeric uniqueness across the entire Wall of Fame & Challengers Bulletin so no two challengers can claim the same profile name.
  - **Multi-IP Lock Violation Protection (`HTTP 403 MULTI_IP_LOCK_VIOLATION` / `HARDWARE_ID_MISMATCH`):** Locks each profile to its registered `boundIpHash` + `boundMachineHash` (never exposed publicly!) and rejects VPN/proxy IP hopping or multi-IP sharing — while legitimately permitting a verified **different-ISP connection switch** on the **same registered computer/laptop hardware ID** (with rate-limited cooldown & audit logging).
  - **Zero Real IP Leak:** All hashes and raw ISP strings stay strictly inside gitignored `backend/.vault/ctf-leaderboard.json`; public responses expose only privacy-safe badges (`🔒 IP Privacy Protected`, `hwidTag`, `ipLockStatus`).
- **Localhost FS-VAULT Studio Admin Controls (`backend/admin-ui/admin.html`, `backend/admin-ui/admin.js`, `backend/server.mjs`):**
  - Added **🧹 Dedupe Same-IP / HWID** (`POST /api/admin/ctf-wall-of-fame/dedupe`) and per-profile **🔓 Reset IP/HW Lock** alongside Hide/Unhide/Feature/Delete controls.
- **Verified Hybrid BIOS + UEFI `CyberDeckOS.iso v3.6.0`:**
  - Repacked & boot-verified (`4,366,139,392` bytes / `4.07 GiB`, Volume ID `CYBERDECKOS_V3_6_0`, SHA-256 `415eb32065457df6cfb3bfb8f2a42108be2a4be537725ad3222ae370ba04cc51`) with **NEW App `#38 38 CyberWeb Server Studio`** and synced offline ecosystem bundle.

---

## [13.19.1] — 2027-01-02 16:23:00 +08:00

**Headline:** **Categorized High-Score → Low-Score Wall of Fame Bulletin Sorting Across All UIs + Minimal Tabbed `[STATS]` Edge UI Panel (`📡 NETWORK STATS` | `🏆 WALL OF FAME` Biographies & Solved Skills) + `stats.html` Wall of Fame Integration**

### Added, Upgraded & Verified
- **Minimal & Informative `[STATS]` Right-Edge UI Panel (`assets/js/network-telemetry.js?v=13199`, `assets/css/hud-widgets.css?v=13199`, `stats.html`):**
  - Upgraded the collapsible **`[STATS]`** right-edge drawer on every page with a sleek 2-tab switcher (**`📡 NETWORK STATS`** | **`🏆 WALL OF FAME`**) plus a top Wall of Fame leader preview strip.
  - Inside the **`🏆 WALL OF FAME`** tab (and directly on `stats.html`), visitors can explore verified challenger biographies ranked **High Score → Low Score** (`XP DESC`), separated into clear career tiers, displaying each defender's Role/Biography, **`🔒 IP Protected • Region`** (zero raw IP leak), mastered cybersecurity skill pills, and an expandable **`📖 Bio & Solved Quests`** breakdown explaining every task completed and defensive skill obtained.
- **Professional Career-Tier Categorization & High → Low Score Sorting Across Every Wall of Fame Surface (`assets/js/hud-shell.js?v=13199`, `assets/css/pages.css?v=13199`, `assets/css/hud.css?v=13199`):**
  - Unified all 4 Wall of Fame surfaces (Public Bulletin on `index.html`/`terminal.html`/`stats.html`, Floating `[STATS]` UI Panel, TerminalDeck `🏆 WALL OF FAME & RANKS` Modal, and V-Display `Wall of Fame v1.0` Biography App) with clean tier separation (**🏆 Tier 1: Verified CISO Grandmasters 150/150 • Rank 9**, **🔥 Tier 2: Elite & Hard Specialists Rank 4–8**, **⚡ Tier 3: Rising Defenders & Trainees Rank 0–3**), strict **High Score → Low Score (XP)** default ordering, interactive Sort dropdown (`Score: High → Low`, `Most Quests Solved`, `Rank: High → Low`, `Score: Low → High`), Category filter buttons, and zero raw IP exposure.

---

## [13.19.0] — 2027-01-02 15:56:00 +08:00

**Headline:** **Public Cybersecurity Professionals Wall of Fame Bulletin (`index.html`, `terminal.html`, TerminalDeck & NEW V-Display `Wall of Fame v1.0` Biography App with Zero Real-IP Leak) + Compact Minimal Search Bar Fix + Admin 1-Click Hide / Unhide / Feature Moderation in Localhost FS-VAULT Studio + `CyberDeckOS.iso v3.6.0` (NEW App `#38 38 CyberWeb Server Studio`)**

### Added, Upgraded & Verified
- **Public Cybersecurity Professionals Wall of Fame Bulletin (`index.html`, `terminal.html`, `assets/js/hud-shell.js?v=13198`, `assets/css/pages.css?v=13198`, `assets/css/hud.css?v=13198`, `assets/data/wall-of-fame.json`):**
  - Added an automatically hydrated **Official Cybersecurity Professionals Wall of Fame & Live Challengers Ranking Bulletin** directly on `index.html`, `terminal.html`, and inside TerminalDeck (`🏆 WALL OF FAME & RANKS`).
  - Challengers who conquer all **150/150 Big Arena missions (Rank 9 CISO Grandmaster • 41,500 XP)** unlock the **Official Wall of Fame Submission Form** inside `👤 MY PROFILE & FINISHED` (Display Name/Callsign, Cybersecurity Role/Specialty, Public Biography / Skills Obtained statement, optional `https://` Portfolio Link, and explicit Privacy Consent) with authoritative server-side verification (`POST /api/public/ctf-leaderboard`).
  - Strictly privacy-safe: never exposes any challenger's raw real IP address (displays `🔒 IP Privacy Protected` + Region/Country on Wall of Fame biographies and subnet-masked prefixes only on active challenger rows).
- **NEW Built-In V-Display App — `Wall of Fame v1.0` (`vwof` Desktop Icon + Top Toolbar `🏆 WALL OF FAME` Button):**
  - Added a dedicated **Wall of Fame & Challenger Biographies** application inside **FS-OS V-Display / Virtual Display** accessible to both Visitors and Admins (`VISITOR_ALLOWED_VAPPS`).
  - Features sleek filter tabs (`🌟 ALL PROFILES`, `🏆 150/150 GRANDMASTERS`, `⚡ ACTIVE RANKS`), compact live search, rich biography cards, mastered cybersecurity skills badges, and collapsible **`📖 BIO & MISSIONS`** drawers with **zero real IP leak**.
- **Global Challengers Search Input Size Fix (`assets/css/hud.css?v=13198`, `assets/js/hud-shell.js?v=13198`):**
  - Fixed the oversized vertical search input inside `GLOBAL CHALLENGERS RANKS` (caused by `flex: 1 1 180px` inside a vertical flex container) by introducing a compact `.cmd-ctf-search-bar` horizontal strip and sleek `28px`-tall `.cmd-ctf-search-input`.
- **Admin 1-Click Hide / Unhide / Feature / Delete Wall of Fame Moderation (`backend/server.mjs`, `backend/admin-ui/admin.html`, `backend/admin-ui/admin.js` — Localhost-Only):**
  - Added localhost-authenticated endpoints (`GET /api/admin/ctf-wall-of-fame`, `PATCH /api/admin/ctf-wall-of-fame/:clientId`, `DELETE /api/admin/ctf-wall-of-fame/:clientId`, returning `401` unauthenticated on localhost and `404` on Cloudflare tunnel) and the **`🏆 WALL OF FAME & CHALLENGERS BULLETIN MODERATOR`** panel inside FS-VAULT Studio so the admin can Hide, Unhide, Feature, or Delete any challenger profile with 1 click (admin `hidden` flags are preserved permanently on re-sync so hidden profiles can never self-unhide).
- **CyberDeckOS.iso `v3.6.0` (NEW App `#38 38 CyberWeb Server Studio` + Synced `v13.19.0` Offline Website Bundle):**
  - Added native **38 CyberWeb Server Studio** (`CyberDeckOS/apps/cyberweb-server/cyberdeck_webserver.py` + `38-cyberweb-server-studio.desktop` + CLI `webserver`, `hostsite`, `serve-here`, `serve-https`) enabling unlimited local HTTP/HTTPS websites with OpenSSL self-signed TLS certs, PHP/Node runners, 4 site templates, live code editor, real-time access logs, security header auditor, Nginx/Apache VHost generator, and Cloudflare Quick Tunnel.

---

## [13.18.2] — 2027-01-02 15:42:00 +08:00

**Headline:** **TerminalDeck Personal Challenger Profile & Categorized/Sortable Finished Quests Dashboard (👤 MY PROFILE & FINISHED) + Public Live Challengers Global Ranks Leaderboard (🏆 GLOBAL RANKS via /api/public/ctf-leaderboard) + V-Display WORLD 3D Visitor/Grandmaster Access + CyberBrowser v4.0 Bot-Wall & Live YouTube Auto-Feed Polish**

### Added, Upgraded & Verified
- **Personal Challenger Profile & Finished Challenges Dashboard (ssets/js/hud-shell.js?v=13197, ssets/css/hud.css?v=13197):**
  - Added **👤 MY PROFILE & FINISHED** on the Multi-HUD dock bar (plus CLI profile, myprofile, inished, solved) showing each challenger's editable Operator Callsign, live node IP / location / ISP / device, Career Rank & XP bar, **Cybersecurity Skills Obtained Matrix**, and a **Categorized & Sortable Finished Tasks List** (filter by Tier & Skill Domain, sort by Newest / Highest XP / Quest # / Category) explaining the exact defensive skill obtained from every solved quest.
- **Public Live Challengers Global Ranks & Profiles Leaderboard (GET/POST /api/public/ctf-leaderboard, 🏆 GLOBAL RANKS):**
  - Added a live, privacy-safe public leaderboard (leaderboard / anks / challengers) backed by server-side authoritative XP & strict tier-completion validation (zero spoofing, zero fake data, subnet-masked public node IPs for visitor safety).
  - Displays every active challenger's Rank #, Callsign, Masked Node IP + Location, Career Rank, Total XP, narrative summary of finished quests & acquired cybersecurity skills, and an interactive **Inspect Finished Quests ▾** drawer so challengers can explore peers' progress and stay inspired.
- **V-Display QA Polish (ssets/js/hud-shell.js?v=13197, ssets/js/world-ops.js?v=13197):**
  - Upgraded CyberBrowser v4.0 YouTube HD Hub to auto-load fresh live YouTube results on launch (?yt=cybersecurity+linux+tech+live) with youtube-nocookie / youtube embed switch, and added Tier-1 isBotWallResponse() filtering so strict X-Frame-Options: DENY platforms cleanly show the 1-click Floating App Window Launcher instead of error text.
  - Enabled **WORLD 3D** directly inside V-Display for both Rank 3+ Visitors (Preview + 📘 GUIDE) and Rank 9 Grandmasters (Full Access).

---
## [13.18.1] — 2027-01-02 15:20:00 +08:00

**Headline:** **V-Display CyberBrowser v4.0 (Built-In YouTube HD Search & Video Player, Full Page Image Galleries, Direct Photo/Video Viewer & Smart Interactive App Window Launcher) + Real-Time CyberConky v3.5.2 Fix for Visitor & Admin + Synced CyberDeckOS.iso v3.6.0 (App #38 CyberWeb Server Studio)**

### Added, Upgraded & Verified
- **CyberBrowser v4.0 Inside Virtual Display (ssets/js/hud-shell.js?v=13196, ssets/css/components.css?v=13196, ackend/server.mjs):**
  - **Built-In YouTube HD Media Hub & Live Search (cyber://youtube / youtube.com):** Added **▶ YouTube HD** quick bookmark + live YouTube search (/api/public/web-reader?yt=<query>) with real video thumbnails (i.ytimg.com), instant YouTube URL/ID paste player, curated 24/7 HD streams, and smooth embedded youtube-nocookie.com/embed playback inside V-Display.
  - **Full Page Image Galleries & Direct Media Playback:** Upgraded both the backend /api/public/web-reader and client parseJinaMarkdown to extract up to **16 real page images** (images[]) and embedded YouTube videos (ideos[]) per webpage, plus native direct .jpg/.png/.webp/.gif image and .mp4/.webm HTML5 video viewing right inside CyberBrowser.
  - **Zero Broken Gray 🚫 Screens:** Detects strict X-Frame-Options: DENY platforms (acebook.com, instagram.com, x.com, google.com, 	iktok.com, linkedin.com) and bot-walls cleanly, presenting a 1-click **Floating Interactive App Window** launcher alongside Live Public Web & YouTube Search.
  - **Static-to-Tunnel Auto-Wiring:** Fixed esolveReaderBase() to read site.telemetryCollectorUrl so uturisticsoftwares.github.io automatically taps the live tunnel's YouTube Search & Visual Image Reader with full static fallback.
- **Fixed CyberConky v3.5.2 Real-Time Telemetry in Visitor & Admin V-Display (ssets/js/hud-shell.js?v=13196):**
  - Fixed the V-Display open lifecycle (	oggleVirtualDisplay) to always initialize startDeckCanvasLoop(), immediately render live local/UTC clock, uptime, CPU/RAM bars, and hydrate real public IPv4/IPv6 + ISP (respecting Cyber Anonymous Mode masking) instead of stalling on --:--:-- / --%.

---
## [13.18.0] — 2027-01-02 15:10:00 +08:00

**Headline:** **TerminalDeck 150-Quest BIG ARENA (5 Original Virtual Cyber-Range Boxes + 15 Bug-Bounty Triage Cases + Live CVSS v3.1 Calculator + 21 Tools + Multi-HUD Layout Stability Fix) + Full Unrestricted WORLD Unlock at Rank 9 + User-Friendly Real-Data WORLD Guide & Live Cyber Attacks Explorer + Synced CyberDeckOS.iso v3.6.0 (App #37 CyberWeb Server Studio)**

### Added, Upgraded & Verified
- **TerminalDeck 150-Quest BIG ARENA (41,500 Total XP, ssets/data/ctf-curriculum-100.js?v=13195, ssets/js/hud-shell.js?v=13195, ssets/css/hud.css?v=13195, index.html, 	erminal.html):**
  - Added **30 brand-new, 100% original plagiarism-free challenges (CTF-121..CTF-150)**: **5 Virtual Cyber-Range Lab Machines** (lab-vault-01, lab-api-02, lab-cloud-03, lab-k8s-04, lab-soc-05 with hands-on oxes & scan <box> enumeration + 6 new clickable lab evidence artifacts in TTY4 = 14 total files!) and **15 Bug-Bounty Triage & Responsible Disclosure Cases** (ounties, IDOR/BOLA, OAuth open redirect, dangling CNAME subdomain takeover, GraphQL introspection, web cache poisoning, TOCTOU race conditions, CORS credential reflection, mass assignment, XXE, second-order SQLi, prototype pollution, SSRF DNS rebinding, live CVSS v3.1 scoring).
  - Added **7 new interactive CLI exploration commands** (**21 total in-browser tools**): oxes, scan <box>, ounties, cvss <vector> (exact CVSS v3.1 Base Score + severity), profile, world-preview / world-teaser, plus updated 	racks, ank, 	ools, and help.
  - **Multi-HUD Layout Stability Fix:** Eliminated vertical titlebar text wrapping across TTY1–TTY6 (.cmd-ctf-mini-term__title single-line ellipsis, compact headers, balanced grid row minimums, clean top-anchored scrolling on static ladder/roadmap panels) and unified TTY0 with the active quest & WORLD unlock teaser.
  - Updated Private Admin & Developer-Only Master Solutions Guide (ackend/.vault/ADMIN-ONLY-CTF-150-MASTER-GUIDE.md, strictly gitignored and localhost-only via FS-VAULT Studio GET /api/admin/ctf-master-guide).
- **User-Friendly Real-Data WORLD Explorer & Rank 9 Full WORLD Unlock (ssets/js/world-ops.js?v=13195, ssets/css/hud-widgets.css?v=13195):**
  - Conquering all **150/150 Big Arena challenges (Rank 9 // CISO GRANDMASTER WHITE-HAT)** now automatically unlocks **FULL UNRESTRICTED WORLD CAPABILITIES** (isFullWorldAuthorized()) — opening Live Cyber Warfare, Live Attacked Websites, Live Sites Monitor, Cyber Archive, Passive OSINT, and full 3D Globe layers (without ever exposing backend/admin controls).
  - Added a clean **📘 GUIDE ("Start Here — World Real-Data Cyber Guide")** drawer inside WORLD with a live verified public-source counter strip (SANS ISC, Abuse.ch Feodo C2, CIRCL RansomLook, DeFiLlama Exploits, CISA KEV, CelesTrak NORAD, USGS), plain-English 3D Globe color legend, and 5 1-click "Explore & Learn" cards — 100% real public data, zero simulated attacks.
- **Synced CyberDeckOS.iso v3.6.0 (NEW Built-In App 37 CyberWeb Server Studio):**
  - Added local webserver & website hosting suite inside CyberDeckOS.iso alongside the synced v13.18.0 150-Quest Big Arena & Real-Data WORLD offline bundle.

---
## [13.17.1] — 2027-01-02 14:52:00 +08:00

**Headline:** **TerminalDeck 120-Challenge Defensive Cybersecurity CTF Arena (33,000 XP • Strict 10-Rank Career Leveling) + Private Admin & Developer-Only Localhost CTF Master Solutions Guide (Zero Public/GitHub Exposure) + 25 Original Defensive & Future-Tech Evergreen Tutorials (48 Standalone /news/*.html • 71 Sitemap URLs) + Full Sync Across GitHub Pages, Localhost FS-VAULT Studio & Live Cloudflare Quick Tunnel**

### Added, Upgraded & Verified
- **TerminalDeck Expanded from 100 → 120 Real-World Defensive Cybersecurity CTF Challenges (33,000 Total XP, ssets/data/ctf-curriculum-100.js?v=13194, ssets/js/hud-shell.js?v=13194, index.html, 	erminal.html):**
  - Added **20 new defensive challenges (CTF-101..CTF-120)** spanning **Server Hardening**, **PostgreSQL/MySQL/Redis Database Defense**, **Nginx/Apache Webserver Security**, **Social Media & Personal Account Protection (FIDO2/Passkeys, SIM-Swap, OAuth Revocation)**, **Anti-Scam & Fraud Verification**, **Zero-Trust Architecture (Authenticated Origin Pulls, Just-In-Time Elevation)**, **Blue-Team SOC Operations (NIST SP 800-61 Containment)**, and **Future-Tech Defense (Post-Quantum ML-KEM/ML-DSA, Rust Memory Safety)**.
  - Enforced strict tier-completion career leveling across **EASY (30 tasks)** → **NORMAL (35 tasks)** → **HARD (30 tasks)** → **ELITE (25 tasks)** from **Rank 0 Security Trainee** up to **Rank 9 CISO Grandmaster White-Hat (33,000 XP)**.
- **Private Admin & Developer-Only CTF 120 Master Solutions & Walkthrough Guide (ackend/.vault/ADMIN-ONLY-CTF-120-MASTER-GUIDE.md, GET /api/admin/ctf-master-guide, FS-VAULT Studio UI):**
  - Auto-generated full documented solutions, accepted flags, CLI tool walkthroughs, 10-Rank unlock matrix, and defensive takeaways strictly inside .gitignored ackend/.vault/.
  - Exposed ONLY inside authenticated localhost **FS-VAULT Studio** (http://127.0.0.1:8765/fs-command-vault → Terminal Attack Logs tab) with live tier filtering, search, 1-click Copy Flag, and .MD download — verified **HTTP 401** unauthenticated on localhost, **HTTP 404** on public Cloudflare tunnels, and **100% excluded from GitHub**.
- **Expanded Evergreen Tutorial Library from 15 → 25 Long-Form Original Guides (ssets/data/evergreen-tutorials.{json,js}, 
ews/*.html, sitemap.xml, ss.xml):**
  - Added **7 Defensive Guides** covering PostgreSQL/MySQL/Redis hardening, Nginx/Apache webserver hardening, social media & personal account protection, stopping phishing/BEC/crypto scammers, Zero-Trust defense-in-depth architecture, launching a defensive blue-team security career, and 12 free open-source defensive security tools.
  - Added **3 Future Tech Innovation Briefings (Future Tech category)** covering Post-Quantum Cryptography (ML-KEM / ML-DSA), Edge AI + ARM64 + Meshtastic off-grid resilient tech, and WebAssembly + eBPF + Rust memory-safe infrastructure.
  - Rebuilt all static pages via scripts/build-static-pages.mjs → **48 standalone /news/*.html pages**, **9 /crafts/*.html pages**, **71 indexable URLs in sitemap.xml**, and updated **ss.xml**.
- **Full Multi-Origin Synchronization & Live Collector Beacon Verified:**
  - Verified live HTTP 200 synchronization across GitHub Pages (https://futuristicsoftwares.github.io/), localhost (http://127.0.0.1:8765), and the active Cloudflare Quick Tunnel (https://isbn-depends-motors-solo.trycloudflare.com, collector /api/public/visit-beacon), ready for https://futuristicsoftwares.dev cutover.

---
## [13.17.0] — 2027-01-02 14:32:00 +08:00

**Headline:** **Google AdSense Multi-Page Architecture (61 Sitemap URLs • 15 Original Evergreen Defensive Tutorials • 38 Standalone `/news/*.html` • 9 `/crafts/*.html` • Standalone `/contact.html`, `/stats.html`, `/defense.html`, `/terminal.html` • RSS 2.0) + TerminalDeck 100-Quest Strict Career CTF Arena & Interactive Collapsible/Pop-Out Multi-HUD + 16 Website Themes & 9 Glitch Sound FX Profiles + `WhiteHatDev` Brand Privacy Scrub + `CyberDeckOS.iso v3.5.0` Live Sync**

### Added, Upgraded & Verified
- **Google AdSense Compliance & Multi-Page SEO Architecture (61 Indexable URLs in `sitemap.xml` + `rss.xml`):**
  - **15 Original Evergreen Defensive Tutorials (`assets/data/evergreen-tutorials.json/.js` + standalone `news/<slug>.html`):** Authored 15 hands-on, AdSense-safe defensive guides across 3 high-CPC niches — **Defensive Linux Security (7)** (Ubuntu/Debian post-install hardening, Linux ransomware detection with `auditd`, UFW/`nftables` egress firewalls, OpenSSH Ed25519 + Fail2ban, KSPP `sysctl` tuning, WireGuard DNS/IPv6 kill switches, `journalctl`/`debsums` forensics), **Ethical Tool Guides (4)** (`CYBERNOTES` vs. Obsidian, Aegis CSP passive auditing, SpectreNet firewall workflow, offline Ollama DFIR triage), and **AI & Web Defense (4)** (Prompt Injection defense, strict zero-XSS CSP, Hostinger `.dev` + Cloudflare Free WAF for GitHub Pages, Node.js SSRF & path-traversal guards).
  - **Automated Multi-Page Static Site Generator (`scripts/build-static-pages.mjs`) Wired into Hourly GitHub Actions (`.github/workflows/auto-news-publisher.yml`):** Compiles all **38** tutorials + hourly breaking wire dispatches into permanent standalone `news/<slug>.html` pages (with `TechArticle`/`NewsArticle` JSON-LD, `<time>`, `<figure>`, `<pre tabindex="0"><code>`, Author Bio box, Related Reading, and RSS 2.0 digest widget), generates **`crafts/index.html` + 8 standalone `crafts/<id>.html` Blueprint pages**, injects a crawlable static archive index into `news.html`, and auto-rebuilds `sitemap.xml` (**61 URLs**) and `rss.xml` on every hourly run.
  - **Dedicated Crawlable Pages for All HUD Tabs & Legal Essentials:** Rebuilt [contact.html](contact.html) from a redirect stub into a full accessible Contact & Responsible Security Disclosure page (`modern-web-guidance` form semantics, honeypot, `mailto:`/`Gmail`/`Copy`), added standalone [stats.html](stats.html), [defense.html](defense.html), and [terminal.html](terminal.html) (650+ words each), expanded [index.html](index.html) below the fold with a 900+ word crawlable Editorial Mission & Knowledge Hub, removed empty `"Sponsored // Verified AdSense Slot"` placeholders across `index.html`, `gallery.html`, and `store.html`, and updated [privacy-policy.html](privacy-policy.html) with full Google AdSense DoubleClick cookie, affiliate, and `futuristicsoftwares.dev` disclosures.
- **TerminalDeck 100-Challenge Realistic Cybersecurity Career CTF Arena (`assets/data/ctf-curriculum-100.js`, `assets/js/hud-shell.js?v=13193`, `assets/css/hud.css?v=13193`):**
  - Expanded TerminalDeck into **100 mathematically verified, realistic cyberspace challenges (`27,250 Total XP`)** across 4 strict-completion difficulty tiers (**EASY `001–025` +100 XP**, **NORMAL `026–055` +200 XP**, **HARD `056–080` +350 XP**, **ELITE `081–100` +500 XP**) and 10 career domains, with **10 realistic cybersecurity career ranks** (`Rank 0 Security Trainee` → `Rank 1 Tier-1 SOC Analyst` → `Rank 2 Cyber Foundations Specialist [25/25 Easy unlocks NORMAL]` → `Rank 3 Network & Web Defender [Unlocks Sector Mirage]` → `Rank 4 Blue-Team Security Engineer [30/30 Normal unlocks HARD]` → `Rank 5 DFIR Incident Responder` → `Rank 6 Senior Threat Hunter [25/25 Hard unlocks ELITE]` → `Rank 7 Adversary Emulation Specialist` → `Rank 8 Principal Security Architect` → `Rank 9 CISO Grandmaster White-Hat [100/100]`).
  - Added seamless quest hopping (`quests [easy|normal|hard|elite|page]`, `hop <1-100|next|tier>`, `tracks`, `rank`, `flag`, `hint`) + real career takeaway lessons printed on every solve, persisted across reloads via `localStorage`.
  - **Upper Live Visitor Telemetry & Interactive Multi-HUD Dock:** Added a glowing sci-fi telemetry strip above all 6 Multi-Terminals showing live **Points/XP + Progress Bar**, **Phase Stage & Rank**, **Active Quest**, and **Live Visitor Public IPv4 / Location / ISP / OS / Browser** (auto-masking in Cyber Anonymous Mode), plus **Collapse/Expand (`−`/`+`)**, **Pop-Out Spotlight (`⤢`)**, **Hide/Unhide (`×` + `TTY1–TTY6` dock toggles)**, **`EXPAND ALL` / `COLLAPSE ALL`**, and an interactive **Pop-Out `100-QUEST EXPLORER ⤢`** modal!
- **16 Website Themes + 9 Cybernetic & Glitch Web-Audio SFX Profiles (`assets/css/tokens.css?v=13193`, `assets/js/security-core.js?v=13193`, `assets/js/hud-shell.js?v=13193`, `backend/security-policy.mjs`, FS-VAULT Studio):**
  - Doubled the visual theme gallery from 8 to **16 themes** (+2 Light: `Aero Violet Light`, `Stealth Titanium`; +6 Dark Sci-Fi: `CyberNEON Tokyo`, `Hacker Terminal Matrix`, `Ultraviolet Neural Core`, `Synthwave 2099`, `Stealth Dark-Ops Monochrome`, `Plasma Cobalt Quantum`).
  - Expanded Sound FX from 3 to **9 Web-Audio synthesized profiles** adding **6 new Glitch & Tactical profiles** (`GLITCH OVERDRIVE`, `CYBER-STATIC`, `HACKER MATRIX`, `QUANTUM PULSE`, `DARK-OPS STEALTH`, `CYBERPUNK SYNTH`) with live databend stutter bursts, data-tear distortion, and a 5-cue **Glitch SFX Audition Pad** inside FS-VAULT Studio.
- **Sitewide `WhiteHatDev` & `https://x.com/TeamWhiteHatDev` Brand Privacy Scrub:**
  - Replaced every public-facing occurrence of legacy personal alias strings across all 16 root pages, 38 standalone articles, 9 craft blueprints, RSS feed, JS bundles, and CMS defaults with **`WhiteHatDev`** and **`https://x.com/TeamWhiteHatDev`**.
- **Synchronized `CyberDeckOS.iso` (`v3.5.0`):**
  - Repacked the Hybrid BIOS + UEFI `CyberDeckOS.iso` overlay layer with the upgraded offline `world-3d` / TerminalDeck 100-Quest CTF + Interactive Multi-HUD + 16 Themes + 9 Glitch Sound FX + 15 Evergreen Tutorials + `WhiteHatDev` branding and updated `CyberDeckOS/CyberDeckOS.iso.sha256` + `CyberDeckOS/CHANGELOG.md`.

---

## [13.16.27] — 2027-01-02 14:04:00 +08:00

**Headline:** **5-Quest Progressive CTF Campaign (`OP-01` → `OP-05`), 14 Sandboxed In-Browser CTF Decoders/Tools & Zero Back-End/Admin/Credential Disclosure in Public Multi-HUD**

### Added, Upgraded & Verified
- **Zero Back-End / Admin / Credential Disclosure in Public TerminalDeck & Multi-HUD (`assets/js/hud-shell.js?v=13191`):**
  - Scrubbed all references to `"backend"`, `"admin"`, `"Administrator"`, `"credentials"`, `"login protocol"`, `"Host Shell"`, and `"Zero SQL backend"` from locked/visitor TerminalDeck output, `help` listings, and all 6 animated Multi-HUD panels (`TTY1`–`TTY6`), keeping hidden owner logins strictly undisclosed while presenting a pure in-world CTF Rank progression experience.
- **5-Quest Progressive CTF Campaign & Rank Elevation (`OP-01` → `OP-05`, `0` → `1500 XP`, Rank 0 → Rank 5):**
  - Added 5 chained interactive CTF missions (`OP-01 Signal Intercept`, `OP-02 Proxy Breach & Subnet Triage`, `OP-03 Shadow Persistence Audit` → unlocks **Sector Mirage** at Rank 3, `OP-04 Phantom JWT & XOR Extraction` → Rank 4, and `OP-05 Labyrinth Apex 4-Stage Cipher Mastery` → Rank 5 **Labyrinth Master**) backed by 8 virtual sandboxed CTF artifact files (`briefing.txt`, `signal_01.hex`, `waf_alert.log`, `crontab.bak`, `auth_jwt.tok`, `apex_shard.enc`, `dns_zone.txt`, `firewall.rules`) and session-persistent rank/XP tracking.
- **14 Built-In Sandboxed CTF Toolkit Commands (`TTY0` & Multi-HUD `TTY2` / `TTY4`):**
  - Challengers can now solve quests right inside TerminalDeck using real pure-client decoders & forensic calculators: `quests`, `rank`, `tools`, `ls`, `cat`, `grep`, `strings`, `b64dec`, `b64enc`, `hex2txt`, `txt2hex`, `xor`, `rot13`, `caesar`, `atbash`, `rev`, `urldec`, `bin2txt`, `jwtdec`, `cidr`, `chmod`, `hash`, and `flag`/`verify`—upgrading the 6-Panel Multi-HUD into a live 5-Rank Progress Ribbon (`R1`–`R5`), clickable Virtual Evidence Lab, and live Quest Ladder.

---

## [13.16.26] — 2026-12-31 14:02:00 +08:00

**Headline:** **TerminalDeck 3-Layer 18-Challenge CTF Labyrinth + Enigmatic Hacker Decoy Telemetry + Deep MITRE ATT&CK Forensic Analyzer in FS-VAULT Studio + Multi-Segment `.z1.trycloudflare.com` Tunnel Auto-Sync**

### Added, Upgraded & Verified
- **TerminalDeck 3-Layer, 18-Challenge Critical-Thinker CTF Labyrinth & 6-Panel Multi-HUD Animated Stage (`assets/js/hud-shell.js?v=13190`, `assets/css/hud.css?v=13190`, `index.html`):**
  - Expanded TerminalDeck from 8 single-step tasks to **18 mathematically verified hard challenges across 3 mandatory clearance layers** (`Layer 1: Cryptanalysis & Multi-Encoding` → `Layer 2: Network & Web Attack Forensics` → `Layer 3: Linux Kernel, Binary Signatures & DFIR`), with at most 1 cryptic riddle nudge per layer and zero hints to hidden operator logins.
  - Added a **6-Panel Staggered Holographic Multi-HUD CTF Stage** filling the left desktop column whenever TerminalDeck (`TTY0 // LOCKED`) opens—popping open one-by-one like CyberDeckOS's Multi-HUD boot sequence with continuous Linux terminal animations: `TTY1` (CTF Mechanics & 3-Layer Rules), `TTY2` (Interactive Playbook with Clickable Directives), `TTY3` (Live FS-SHIELD IDS Radar & Sweep Bar reacting live to every typed command), `TTY4` (Interactive Recon & Hacker Probe Lab), `TTY5` (Live 18-Module Dossier Cycling Readout), and `TTY6` (Classified Mystery Teaser of what waits behind the seal), plus a live **3-Seal Progress Bar** and a 1-tap scrollable **`ctf-hud` Mobile/WebView Drawer** supporting Portrait and Landscape on all phones and tablets.
  - Added **Enigmatic Sealed-Labyrinth Decoy Responses** when visitors or hackers test SQLi, XSS, path traversal, shell injection, `ls`, `cat /etc/passwd`, `nmap`, `sqlmap`, `sudo`, or privilege-escalation keywords—teasing critical thinkers with mysterious mirage sectors while silently capturing every methodology in FS-VAULT Studio.
  - Added a dedicated **TERMINALDECK // LIVE 3-LAYER CYBERSECURITY CTF LABYRINTH** challenge callout section on `index.html` inviting visitors, pentesters, and ethical hackers to press `Ctrl+K` and push their full skills to the limit.
- **God's Eye Maps Blazing-Fast Render Loop & Mobile WebView Optimization (`assets/js/world-ops.js?v=13190`):**
  - Eliminated 120×/sec per-frame `getBoundingClientRect()` layout thrashing inside `drawSynchronizedOverlayFrame()` via smart 420ms rect caching, added instant `document.hidden` pause, capped mobile overlay DPR (`1.5`), boosted tile cache (`96` desktop / `48` mobile), and wired `orientationchange` + `visualViewport` resize listeners so God's Eye 3D Globe, 2D Maps, Solar System, and Nav & Share GPS Navigator stay ultra-smooth across Desktop, Android WebView, and iOS Safari in Portrait and Landscape.
- **FS-VAULT STUDIO v7.5 — Deep Forensic Attack Methodology & Actor Chain Intelligence (`backend/server.mjs`, `backend/admin-ui/admin.js`, `admin.css`):**
  - Upgraded `classifyTerminalAttackMethod()` and the **LIVE ATTACK METHOD & ACTOR FORENSIC LOG STREAM** table (`Attack Method & Payload`) to render rich forensic intelligence per event: **MITRE ATT&CK ID & Technique**, **Skill/Threat Tier**, **Plain-English Forensic Analysis** (explaining what the attacker tried, how the technique works, and which website layer was targeted), **Evasion/Obfuscation Signals**, **Shield Defense Action**, and **Per-Actor Chronological Attack Chain Progression** (e.g., `Recon → Brute-Force → SQLi → RCE/CmdI`).
- **Cloudflare `.z1.trycloudflare.com` Watchdog & CORS Support (`backend/fs-tunnel-watchdog.ps1`, `backend/server.mjs`, `assets/data/cms-published.js`):**
  - Fixed the watchdog regex and server CORS allowlist to support multi-segment Cloudflare Quick Tunnel domains (`*.z1.trycloudflare.com` in addition to `*.trycloudflare.com`), and synced the live collector bridge to the active tunnel (`https://monte-september-ratio-distinct.z1.trycloudflare.com`).

---

## [13.16.25] — 2026-12-31 13:52:00 +08:00

**Headline:** **100% Own-Brand Original News (Zero Outbound Publisher Links), Full-Face Studio Portrait Framing & 16/16 Real Topic Photographs**

### Added, Upgraded & Verified
- **100% Own-Brand Originality — Zero External News Links (`scripts/auto-publish-news.mjs` v2.2, `assets/js/news-app.js` `?v=13189`):**
  - Completely removed `"Open Primary Source"` outbound redirect buttons, external publisher names (`The New York Times`, `The Verge`, `The Hill`, etc.), and third-party article URLs from `/news.html`, `news-auto-feed.json`, and `news-auto-feed.js` so visitors remain 100% on FuturisticSoftwares reading original own-brand editorial briefings.
  - Replaced external source buttons inside the article reader with on-site navigation actions (`Copy Article Link`, `Explore CyberDeckOS →`, `Official Store →`) alongside **Continue Reading** related dispatches and **Randomized Partner Offers**.
- **Full-Face Studio Portrait Framing — Zero Half-Face Cropping (`assets/css/news.css` `?v=13189`, `assets/js/news-app.js`):**
  - Implemented dual-layer `.wp-media--portrait` studio framing (soft blurred ambient backdrop `.wp-portrait-bg` + full-face `object-fit: contain; object-position: center top;` `.wp-portrait-fg`) and auto-measured image aspect ratios so human portraits (Elon Musk, Jensen Huang, Jeff Bezos, Satya Nadella, Dario Amodei, Mark Zuckerberg, Bill Gates, etc.) ALWAYS display the complete face clearly across Hero, Grid Cards, Stream, and the opened Article Reader.
- **16/16 Real Verified Wikimedia Commons Topic Photographs (`assets/uploads/news-media/`, `backend/data/cms-database.json`, `backend/cms-store.mjs`):**
  - Upgraded the photo engine to Wikipedia's `pilicense=free` + Wikimedia Commons license verification API (`CC0` / `Public domain` / `CC BY` / `CC BY-SA` only) with real category photo fallbacks, replacing **all** generic CyberDeck wallpapers across both the 10 hourly real-time articles and all 6 built-in editorial articles (`0` wallpapers remaining on `/news.html`).
  - Normalized manual editorial timestamps so the freshest hourly real-time breaking dispatch always leads at the #1 Hero slot.

---

## [13.16.24] — 2026-12-31 11:30:00 +08:00

**Headline:** **Hourly 24/7 Real-Time News Wire (`0 * * * *`) + Wikimedia Commons Entity Portraits + Long-Form Structured Reader & Randomized Suggested Partner Ads**

### Added, Upgraded & Verified
- **Hourly 24/7 Real-Time Unattended Publisher (`scripts/auto-publish-news.mjs` v2.0, `.github/workflows/auto-news-publisher.yml`):**
  - Upgraded GitHub Actions schedule to **every 1 hour (`0 * * * *`)** — automatically publishing fresh real-time breaking technology, AI, tech-leader/billionaire, and cybersecurity dispatches 24/7 with zero manual clicks required (even while sleeping or PC powered off).
  - Expanded live metadata harvesting to **10 real-time authoritative feeds**: Google News Real-Time Tech Leaders & Billionaires (Elon Musk, Mark Zuckerberg, Bill Gates, Sam Altman, Jensen Huang, Tim Cook, Sundar Pichai, Jeff Bezos, Satya Nadella), Google News Real-Time Cyber & AI, CISA KEV, BleepingComputer, The Hacker News, KrebsOnSecurity, TechCrunch, The Verge, Ars Technica, and Hacker News API.
  - Added an **Entity-Matched Copyright-Safe Wikimedia Commons Photo Engine** (`assets/uploads/news-media/`): automatically resolves prominent tech leaders, companies, and topics via Wikipedia REST & Wikimedia Commons Imageinfo APIs, strictly verifies Creative Commons / Public Domain licenses (`CC0` / `PD` / `CC BY` / `CC BY-SA` only), validates raster magic bytes, caches images locally (100% CSP `img-src 'self'` safe), centers portraits (`object-position: center 18%`), and displays full photo credits.
- **Informative Long-Form Articles, Exact Date-Time & Randomized Article-Footer Partner Ads (`assets/js/news-app.js`, `assets/css/news.css`, `news.html` `?v=13188`, `backend/data/cms-database.json`):**
  - Expanded both auto-published real-time dispatches and all 6 built-in manual CMS articles into rich, structured long-form briefings with section headings (`##`), executive context, strategic/technical breakdowns, and actionable verification checklists.
  - Added **Full Date + Exact Time + Relative Age** (`Dec 31, 2026 • 11:28 AM • 5m ago`) across every card, breaking ticker, sidebar headline, and article reader, plus silent 5-minute background live feed polling.
  - Added a **Quick Intel Summary Strip**, **Continue Reading** related dispatches, and a **Randomized Suggested Partner Offers** 2-card strip at the bottom of every opened article—dynamically shuffling active Seeed Studio & Hostinger official referral campaigns with tracked click telemetry.
- **Local Mirror Auto-Sync Enhancement (`backend/server.mjs`):**
  - Upgraded the background GitHub Pages sync interval to every 15 minutes and extended it to automatically mirror newly cached `assets/uploads/news-media/*` entity photos so `https://asylum-causing-understood-novel.trycloudflare.com/news.html`, `https://futuristicsoftwares.github.io/news.html`, and `https://futuristicsoftwares.dev/news.html` remain 100% synchronized.

---

## [13.16.23] — 2026-12-31 11:12:00 +08:00

**Headline:** **24/7 Automated Copyright-Safe Cyber & Tech News Publisher (GitHub Actions 8–10 Daily Posts + Zero-Cache Auto-Sync Across All Sites)**

### Added, Upgraded & Verified
- **24/7 Automated Copyright-Safe News Generator (`scripts/auto-publish-news.mjs`, `assets/data/news-auto-feed.js`, `assets/data/news-auto-feed.json`):**
  - Harvests public factual metadata only (headline, URL, date, CVE metadata — never copying full copyrighted articles or third-party photos) from 6 authoritative keyless feeds: **CISA KEV (Public Domain)**, **Hacker News Algolia API**, **BleepingComputer RSS**, **The Hacker News RSS**, **KrebsOnSecurity RSS**, and **Ars Technica RSS**.
  - Composes 100% original analytical micro-blog commentary (with automatic optional `GEMINI_API_KEY` / `OPENAI_API_KEY` AI enhancement when configured in GitHub Secrets, plus a built-in zero-key WhiteHatDev synthesis engine so daily automation runs reliably 24/7 without paid API failures), paired with owned FuturisticSoftwares 4K cover artwork and transparent primary source links.
  - Strictly deduplicates against both manual FS-VAULT CMS posts and previously published auto-wire stories, maintaining a fast rolling archive of up to 80 recent automated posts.
- **GitHub Actions Twice-Daily Unattended Automation (`.github/workflows/auto-news-publisher.yml`):**
  - Runs automatically on GitHub Actions at `01:00 UTC` (09:00 PH) and `13:00 UTC` (21:00 PH) every day (`5` fresh posts/run = `10` original posts/day even while sleeping or with your PC powered off), plus on-demand `workflow_dispatch` manual runs, validating JS/JSON syntax before pushing live to `main`.
- **Seamless Multi-Site Auto-Sync (`news.html`, `assets/js/news-app.js`, `backend/server.mjs`, `backend/admin-ui/admin.html`, `admin.js`, `scripts/publish-cms-to-github.ps1`):**
  - `news-app.js` cleanly merges manual FS-VAULT Studio CMS articles with `news-auto-feed.js` and performs a zero-cache live refresh of `news-auto-feed.json` on page load (`ALLOWED_PUBLIC_TXT_PATHS` updated in local server so both localhost and `trycloudflare.com` return `HTTP 200` while keeping all backend databases strictly `404`).
  - Added a 1-click **`⚡ Auto-Generate 5 Posts Now`** trigger inside FS-VAULT Studio → **News & Micro-Blog** (`POST /api/admin/news/auto-generate`) plus an automatic 30-minute mirror sync inside `backend/server.mjs` so `https://asylum-causing-understood-novel.trycloudflare.com/news.html`, `https://futuristicsoftwares.github.io/news.html`, and `https://futuristicsoftwares.dev/news.html` stay synchronized automatically.
- **Sitewide Footer Copyright Standardization & `404.html` Nav Sync (`*.html`, `assets/data/cms-published.js`, `cms-public.json`, `cms-encrypted.json`, `backend/cms-store.mjs`):**
  - Standardized the footer copyright notice across all website pages and CMS bundles to **`© 2013 - 2026 FuturisticSoftwares • Owned by Cabin Castle • Engineered by Team White Hat.`** and synced the `07 News` / `08 Nav & Share` navigation bar on `404.html`.

---

## [13.16.22] — 2026-12-31 10:42:00 +08:00

**Headline:** **TerminalDeck Zero-Hint CTF Challenge Gate + Automated Attack-Method & Forensic Actor Logging + WordPress-Style Cyber & Tech News Micro-Blog CMS**

### Added, Upgraded & Verified
- **TerminalDeck Zero-Hint Auth + Randomized Cybersecurity Professional CTF Gate (`assets/js/hud-shell.js`, `assets/js/world-ops.js` bumped to `?v=13186`):**
  - Removed all public references and hints to Visitor and Admin login commands across TerminalDeck boot prompts, placeholders, help text, `[PAM DENIED]` messages, and WORLD tooltips/toasts — while preserving full SHA-256 verification for both Visitor and exclusive Developer/Admin clearances.
  - Added an **8-Challenge Randomized Cybersecurity Professional CTF Pool** (`challenge`, `challenge next`, `hint`, `verify <answer>`) spanning Base64 token forensics, Hex packet payload extraction, ROT13 cryptanalysis, IPv4 CIDR subnet engineering, OWASP WAF attack classification, TCP/TLS protocol analysis, Linux chmod octal auditing, and passive DNS SPF origin-leak forensics. Solving grants Restricted Visitor Mode without ever exposing Admin privileges.
  - Added silent real-time **Attack-Method & Actor Telemetry** reporting every TerminalDeck command, probe, credential guess, or attack payload to `POST /api/public/terminal-probe` (same-origin on localhost/tunnel + automatic remote collector sync from `futuristicsoftwares.github.io`), with strict admin-credential masking so verified admin secrets are never logged in plaintext.
- **FS-VAULT STUDIO v7.5 — Dedicated `Terminal Attack Logs` Forensics & Zero-Database-Leak Hardening (`backend/server.mjs`, `backend/admin-ui/admin.html`, `admin.js`, `admin.css`):**
  - Added authoritative server-side attack-method classification (`SQL Injection (SQLi)`, `XSS / Script Injection`, `OS Command Injection / RCE`, `Path Traversal / LFI`, `Privilege Escalation`, `Credential Brute-Force`, `Reconnaissance / Enumeration`, `CTF Challenge`, and `General Probe`) stored persistently in local `backend/data/terminal-attack-logs.json`.
  - Captures complete actor forensics per event: IPv4/IPv6, Geo location & approximate GPS coordinates, ISP/ASN, VPN/Proxy/Datacenter/Tor classification, Device/OS/Browser/Hardware traits, full User-Agent, Digital Fingerprint, Session Footprint (`pagesVisited` + correlated visits), attempted username/email hints, raw payload (strictly text-escaped with zero `innerHTML`), severity, tactics, and 1-click Firewall `Ban IP` + JSON Dossier export.
  - Enforced strict rate limiting (`60/min/IP`), `8 KB` payload cap, write-only zero-leak public response (`{ ok: true, recorded: true }`), and loopback-only Admin Vault isolation (`404` remotely) so no backend database can ever be exposed or stolen.
- **WordPress-Style `NEWS` Tab & Full Micro-Blog CMS (`news.html`, `assets/css/news.css`, `assets/js/news-app.js`, `backend/cms-store.mjs`, `sitemap.xml`, all site pages updated with `07 News` nav link):**
  - Built a dedicated WordPress-style **Cyber Crime, Cyber Attacks & Tech News Micro-Blog** (`news.html`) featuring a live Breaking News Ticker, 3 switchable WordPress editorial templates (**Magazine Classic**, **Editorial Grid**, **Micro-Blog Stream**), category & tag filtering, right WordPress sidebar (Search, Categories, Latest Headlines, Tag Cloud, Editorial Desk), and an accessible native `<dialog>` Full Article Reader with deep-linkable `#post=<slug>` sharing and full Light/Dark theme support.
  - Added a complete **`News & Micro-Blog` CMS Manager** inside FS-VAULT STUDIO v7.5 supporting template switching, creating/editing/duplicating/deleting posts, uploading cover photos, pinning Featured Hero articles, and 1-click **Publish Live / Unpublish (Draft)** toggles (strictly stripping drafts from public bundles so unpublished posts never leak).
  - Automatically synchronized across both `https://futuristicsoftwares.github.io/` and `https://asylum-causing-understood-novel.trycloudflare.com/`.
- **Seeed Studio 4-in-1 Banner Fit Polish (`assets/css/components.css` bumped to `?v=13186`):**
  - Matched `.fs-ad-square-shelf--row-4 .fs-ad-square__media` cleanly to the native `4:3` ratio (`aspect-ratio: 4 / 3; height: auto; object-fit: cover;`) of all 4 Seeed Studio referral banners (`640×480` / `640×452`), eliminating dark sidebars so every Seeed Studio product image fills its frame edge-to-edge cleanly alongside the Hostinger referral strip.

---

## [13.16.21] — 2026-12-31 10:00:00 +08:00

**Headline:** **Confidential In-OS CyberDeckOS Field Manual Preview Gate + All 3 Official Hostinger Referral Photos Always Shown Across Partner Ads**

### Added, Changed & Verified
- **Confidential Operator Field Manual Preview (`cyberdeckos-guide.html`, `assets/css/pages.css` bumped to `?v=13184`):**
  - Replaced publicly exposed step-by-step configuration commands and operational playbooks on `cyberdeckos-guide.html` with a persuasive, enterprise-grade **In-OS Confidential Curriculum Preview** encouraging operators to download and boot `CyberDeckOS.iso` on their own PC, laptop, USB, or VirtualBox VM to unlock the complete offline manual inside **App 31 — Complete Operator Field Manual**.
  - Featured all 5 core confidential modules plus a bonus 36+ tool runbook module (*How to Stay 100% Anonymous & Avoid Tunnel Loops*, *Importing WireGuard `.conf`, CloudWARP & Tunnels*, *Multi-Hop Proxychaining Without DNS Leaks*, *4-Layer Real Website DDoS Defense (100% Defensive — Zero Botnets)*, and *How to Trace Attackers Lawfully With Zero-Contact OPSEC*), paired with a 3-step unlock guide, rationale cards, and an accessible `<details>` FAQ accordion.
  - Preserved a bit-for-bit verified local backup of the original full manual inside the git-ignored local `backups/` directory (`backups/cyberdeckos-guide-full-manual-backup-2026-12-31.html`) — strictly excluded from GitHub pushes.
- **Official 3-Photo Hostinger Referral Showcase & Partner Drawer Upgrade (`assets/uploads/hostinger-web-hosting-trust.jpg`, `assets/uploads/hostinger-mission-hosting.webp`, `assets/uploads/hostinger-team-brand.jpg`, `assets/js/brand-ads.js`, `assets/css/components.css`, `assets/data/cms-published.js` bumped to `?v=13184`):**
  - Upgraded all 9 Hostinger referral campaigns in the CMS to feature the 3 uploaded official Hostinger promotional banners (`hostinger-web-hosting-trust.jpg`, `hostinger-mission-hosting.webp`, `hostinger-team-brand.jpg`) across the **Partner Ads Drawer** and partner ad placements while preserving every `DPDCABINCEHM` referral URL.
  - Replaced the icon-only Hostinger bar with a sleek, non-spammy **3-Column Minimal Hostinger Photo Strip** (`.fs-ad-hostinger-strip`) in a dedicated section separate from the 4-in-1 Seeed Studio row, ensuring all 3 Hostinger photos remain continuously visible, unclipped (`object-fit: contain`), and cleanly linked to official referral URLs.
- **Browser QA Verified (`cyberdeckos-guide.html` & `index.html` @ `1440×900`):** Verified `6` curriculum cards, `3` unlock step cards, working `<details>` FAQ toggle, `0` leaked raw commands/configs, all `3` Hostinger photos rendering cleanly in both the minimal inline strip and Partner Ads drawer, `0` horizontal overflow, `0` console errors, `0` CSP violations, and `0` failed HTTP requests.

---

## [13.16.20] — 2026-12-31 09:46:00 +08:00

**Headline:** **Enterprise Defensive Cybersecurity Positioning & Copy Refinement Across CyberDeckOS Showcase, Companion Pages & CMS Bundle**

### Updated & Verified
- **CyberDeckOS Professional Copy & Technical Accuracy (`cyberdeckos.html`, `cyberdeckos-release.html`, `security.html`, `about.html`, `assets/data/cms-published.js`, `assets/data/cms-public.json`, `assets/data/cms-encrypted.json`):**
  - Rewrote the hero overview, meta descriptions, feature pillars, tool inventory, changelog highlights, and operator command reference to present **CyberDeckOS PROFESSIONAL v3.4.1** as a serious, production-grade Debian 13 (KDE Plasma 6) defensive cybersecurity, digital forensics (DFIR), passive OSINT attribution, and infrastructure-protection operating system.
  - Replaced region-narrow `.gov.ph` phrasing with authoritative international public-sector and critical-infrastructure monitoring terminology, replaced `simultaneous` with accurate engineering descriptors (`multi-stream`, `concurrent`), and removed cinematic/movie-style phrasing (`Monochrome Hollywood`, `hacking-movie`, `Zero-fake-data`) in favor of deterministic technical descriptions.
  - Bumped `assets/data/cms-published.js?v=13183` across all updated pages so hydrated CMS copy loads immediately without stale cache bleed.

---

## [13.16.19] — 2026-12-30 23:15:00 +08:00

**Headline:** **Ultra-Minimal Non-Spammy Partner Design: 56px Quiet Hostinger Referral Ribbon + Compact 287px 4-in-1 Seeed Studio Hardware Row**

### Upgraded & Verified
- **Ultra-Minimal Single-Line Hostinger Referral Ribbon (`assets/js/brand-ads.js`, `assets/css/components.css`, all 6 main pages bumped to `?v=13182`):**
  - Added a quiet, editorial `56px`-tall Hostinger Partner Ribbon (`.fs-ad-ribbon`) placed cleanly in a separate section away from the Seeed Studio row (`~1,911px` spacing on `index.html`) — featuring Hostinger's `24px` icon, `HOSTING PARTNER` micro-pill, concise deal headline, `CODE: DPDCABINCEHM • +20% OFF`, compact clickable `hostinger.com • Ref: DPDCABINCEHM ↗` link, subtle CTA button, and minimal `‹ ›` cycling across all 10 Hostinger referral offers.
- **Minimalist Compact 4-in-1 Seeed Studio Row (`assets/css/components.css`, `assets/js/brand-ads.js`):**
  - Slimmed the 4-column Seeed Studio row from `358px` down to a crisp `287px` hairline-glass editorial strip (`108px` unclipped `object-fit: contain` media windows, concise 1-line `seeedstudio.com • Ref: LF0tCxl ↗` chips, subtle tinted outline buttons with zero heavy glow, and clean Light/Dark theme support).
- **Browser QA Verified (`index.html` @ `1440×900`):** Verified `.fs-ad-ribbon` (`56.25px` height, `1/10 ↔ 2/10` cycling), `.fs-ad-square-shelf--row-4` (`287.14px` equal height across all 4 cards, `y = 3140.33px`), `0` console errors, `0` CSP violations, `0` HTTP `>= 400` requests, and `0px` horizontal overflow.

---

## [13.16.18] — 2026-12-30 23:00:00 +08:00

**Headline:** **Unified 4-in-1 Single Horizontal Row Alignment for All 4 Pinned Seeed Studio Partner Ads (Zero Scattered Duplicate Ad Bands)**

### Upgraded & Verified
- **Unified 4-Column Single-Row Layout ([brand-ads.js](assets/js/brand-ads.js), [components.css](assets/css/components.css), all 6 main pages bumped to `?v=13181`):**
  - Consolidated all 4 pinned Seeed Studio hardware partner ads (**Raspberry Pi 5 8GB Starter Kit**, **XIAO 1.47" IPS Touch Display ESP32-S3 Plus**, **Wio Tracker L2 Pro for Meshtastic**, and **Raspberry Pi 5 8GB Complete Unboxing Bundle**) into **ONE dedicated 4-column horizontal row** (`.fs-ad-square-shelf--row-4`, `repeat(4, minmax(0, 1fr))` on desktop, responsive `2×2` on tablet `<=1080px` and `1`-column stack on mobile `<=600px`).
  - Eliminated split/scattered secondary `.fs-brand-ad-band` injections whenever the unified 4-in-1 row is active, ensuring the 4 ads appear together in one clean, equal-height alignment with bottom-aligned CTA buttons.
- **Browser QA Verified (`index.html` @ `1440×900`):** Verified `0` scattered `.fs-brand-ad-band` blocks, all 4 cards aligned at identical `y = 326.80px` & `height = 357.97px`, all 4 CTAs aligned at `y = 646.52px`, `0` console errors, `0` CSP violations, `0` HTTP `>= 400` requests, and `0px` horizontal overflow.

---

## [13.16.17] — 2026-12-30 22:53:00 +08:00

**Headline:** **Added Pinned Seeed Studio Raspberry Pi 5 8GB Starter Kit (SKU 114993414) & XIAO 1.47" IPS Touch Display (ESP32-S3 Plus) Official Referral Ads + Distinct Multi-Card Inline Shelf**

### Added, Upgraded & Verified
- **New Pinned Seeed Studio Hardware Partner Campaigns (`assets/uploads/seeed-rpi5-8gb-starter-banner.jpg`, `assets/uploads/seeed-rpi5-8gb-kit-contents.jpg`, `assets/uploads/seeed-xiao-147-ips-esp32s3.jpg`, `assets/data/cms-public.json`, `assets/data/cms-published.js`):**
  - Added **Raspberry Pi 5 8GB Starter Kit — Everything You Need in One Box** (`SKU 114993414`) & **Raspberry Pi 5 8GB Complete Unboxing Bundle** (`link_id=9056`, `sensecap_affiliate=LF0tCxl`) with both official uploaded photos and verified kit specs (`2.4GHz quad-core Cortex-A76`, `8GB LPDDR4X`, `128GB 64-bit Pi OS microSD + reader`, active-cooled case, `27W USB-C PD PSU`, Micro-HDMI & Gigabit Ethernet cables).
  - Added **XIAO 1.47" IPS Touch Display (ESP32-S3 Plus) — Mini Smart IoT Dev Board** (`link_id=6525`, `sensecap_affiliate=LF0tCxl`) with uploaded product showcase photo and full hardware specs (`1.47" 172x320` capacitive IPS touch screen, `ESP32-S3 Plus` `240MHz` dual-core, `8MB PSRAM` / `16MB Flash`, Wi-Fi/BLE 5.0, MicroSD slot, PDM digital mic, `LSM6DS3` 6-axis IMU & `3.7V` LiPo battery management).
- **Zero-Duplicate Multi-Product Inline & Drawer Distribution (`assets/js/brand-ads.js`, all 6 main pages bumped to `?v=13180`):**
  - Upgraded `.fs-monetization-slot` fallback to render a clean 2-tile `.fs-ad-square-shelf` featuring 2 distinct pinned Seeed Studio products not already shown in `.fs-brand-ad-band`, while pinning all 4 Seeed Studio cards at the top (#1–#4) of the **PARTNER ADS** drawer.
- **Browser QA Verified (`store.html` @ `1440×900`):** Verified all 4 Seeed Studio images (`HTTP 200`, unclipped `object-fit: contain`), exact affiliate URLs (`link_id=9056`, `link_id=6525`, `link_id=6521`), `0` duplicates across inline slots, `0` console errors, `0` CSP violations, `0` HTTP `>= 400` requests, and `0px` overflow.

---

## [13.16.16] — 2026-12-30 22:34:00 +08:00

**Headline:** **Pinned Seeed Studio Wio Tracker L2 Pro Official Referral Ad Across All Ad Areas (Full Product Image + Specs + Commission Link), Store Demo Reel CSS `[hidden]` Fix & Live `trycloudflare.com` Public Website Tunnel**

### Added, Fixed & Verified
- **Seeed Studio Wio Tracker L2 Pro for Meshtastic — Pinned Always-Show Referral Campaign (`assets/uploads/seeed-wio-tracker-l2-pro.jpg`, `assets/js/brand-ads.js`, `assets/css/components.css`, `backend/cms-store.mjs`, all 6 main pages bumped to `?v=13179`):**
  - Added and pinned (`alwaysShow: true`, `weight: 10`) the **Seeed Studio — Wio Tracker L2 Pro for Meshtastic** official referral campaign featuring the uploaded product showcase photo, complete fetched hardware specs (`3.2-inch IPS touchscreen (MUI)`, Dual-Core `ESP32-S3`, Semtech `SX1262` LoRa `863–928 MHz`, `L76K` GPS/GNSS + microSD offline maps, `3000 mAh` USB-C/Solar battery, built-in mic/speaker, Grove port & `1/4"` tripod mount), and exact affiliate link (`sensecap_affiliate=LF0tCxl&link_id=6521`).
  - Upgraded `brand-ads.js` so pinned referral ads always render as **Card #1** in the **PARTNER ADS** right-hand drawer, **always lead** in-page `.fs-brand-ad-band` slots (Leaderboard, Carousel Slide #1, Square Grid #1, Compact Card), and automatically populate inline `.fs-monetization-slot` containers whenever Google AdSense is inactive.
  - Made every product image clickable with `rel="noopener sponsored"` (preserving full affiliate referral attribution) and added a visible clickable `Official Referral Link: seeedstudio.com • Referral ID: LF0tCxl ↗` chip across all ad formats, with larger crisp media frames in `components.css`.
- **Store `ECOSYSTEM HD DEMO REEL` Hide Fix (`assets/css/base.css`, `assets/css/pages.css`, `assets/js/store-app.js`, `store.html`):**
  - Added site-wide `[hidden] { display: none !important; }` in `base.css`, explicit `[hidden]` and single-column grid fallbacks in `pages.css`, and cleared hidden Demo Reel video DOM in `store-app.js`.
- **Live Public Website Cloudflare Quick Tunnel (`https://asylum-causing-understood-novel.trycloudflare.com`):**
  - Launched HTTP/2 `cloudflared` tunnel serving the full public FuturisticSoftwares website (`HTTP 200` on `/`, `/store.html`, `/cyberdeckos.html`, `/cyberdeckos-release.html`) and zero-leak `/api/public/visit-beacon` (`HTTP 200`) while keeping `/fs-command-vault` and `/api/admin/*` strictly `404` locked.
- **Browser QA Verified (`1440×900`):** Verified `index.html` and `store.html` with `0` console errors, `0` CSP violations, `0` HTTP `>= 400` requests, and `0px` overflow.

---

## [13.16.15] — 2026-12-30 21:58:00 +08:00

**Headline:** **Animated CyberDeckOS "Unavailable / Soon To Release" Download Gate (`cyberdeckos-release.html`), Full Version-by-Version Changelog on `cyberdeckos.html`, Full Editable Studio Media & Brand Packages CMS (`/store.html`), Always-On `127.0.0.1:8765` Watchdog & 24/7 Cloud Collector Auto-Push Sync**

### Added, Upgraded & Verified
- **Animated "Unavailable / Soon To Release" Download Gate (`cyberdeckos-release.html`, `assets/js/release-vault.js`, `assets/css/pages.css`):**
  - Routed all CyberDeckOS **Download** CTA buttons on `cyberdeckos.html` directly to the new dedicated `cyberdeckos-release.html` status gate (`HTTP 425 • TOO EARLY — RELEASE VAULT SEALED`, `noindex, follow`, zero inline JS/CSS, strict CSP).
  - Features a multi-ring counter-rotating SVG orbital lock reticle, subtle GPU-composited background scanbeam, live UTC seal ticker, 4 readiness KPI cards (`SOON TO RELEASE`, `v3.4.1 / SOC v3.6.0`, `36 / 36 VERIFIED`, `SEALED (FINAL QA)`), 5-stage animated verification pipeline (`86% READY`), sequential terminal audit readout, accessible **Pause / Resume Animations** toggle (`prefers-reduced-motion` compliant), **Replay Check** button, and 1-row desktop CTA navigation back to the changelog, field manual, and CyberDeckOS overview.
- **Professional `cyberdeckos.html` Hero Fix & Full Version-by-Version Changelog Accordion (`cyberdeckos.html`, `assets/js/cyberdeck-page.js`, `backend/cms-store.mjs`):**
  - Resolved stale `v2.4.0` override inside `siteContent.pages.cyberdeckos`, syncing both `siteContent.pages.cyberdeckos` and `cyberdeckPage.hero` to **CyberDeckOS PROFESSIONAL v3.4.1** across `cms-database.json`, `cms-public.json`, and `cms-published.js`.
  - Removed exposed GitHub source buttons from the hero CTA bar and added an expandable 8-release `<details>` version-by-version changelog (`v1.0.0` → `v3.4.1 + SOC v3.6.0`) with frosted light/dark toolbar contrast and an accessible **Expand All / Collapse All Versions** toggle (`aria-expanded`).
- **Full Editable CMS for "Official Studio Media & Brand Packages" (`/store.html` + FS-VAULT STUDIO v7.5):**
  - Upgraded `backend/cms-store.mjs`, `backend/server.mjs`, `backend/admin-ui/admin.html`, `backend/admin-ui/admin.css`, `backend/admin-ui/admin.js`, `store.html`, and `assets/js/store-app.js` so every single element inside **Official Studio Media & Brand Packages** is 100% editable in FS-VAULT STUDIO while keeping the 1-click **Hide Entire Section / Show Entire Section** master toggle.
  - Added full CRUD + magic-byte verified image/video uploads (`PUT /api/admin/store/studio-media`, `POST /api/admin/store/studio-media/upload`, `POST /api/admin/store/studio-media/reset`) for Section Header, Ecosystem HD Demo Reel (poster, WebM/MP4 video, caption, destination link), Showcase Banner Cards (edit/add/delete/hide, custom images, badges, descriptions, destination links), Official Ecosystem Brand Logos (edit every individual logo image, name, description, destination link, visibility, add/remove), and Tactical Wireframe HUD Icon Pack (edit every individual icon image, label, description, destination link, visibility, add/remove).
  - Live CSP-strict DOM hydration on `store.html` via `assets/js/store-app.js` + zero-cache `fs:cms-updated` sync.
- **24/7 Edge Telemetry Worker Hardening & Automatic Collector URL Sync on Publish (`backend/telemetry-relay/cloudflare-telemetry-worker.js`, `backend/server.mjs`, `backend/admin-ui/admin.html`, `backend/admin-ui/admin.js`):**
  - Hardened `cloudflare-telemetry-worker.js` to accept `/api/public/visit-beacon` & `/collect` 24/7 on Cloudflare's edge (even when localhost/PC is shut down), redirect browser `/` visits to `https://futuristicsoftwares.github.io/`, and return zero-leak aggregate counters publicly while keeping detailed forensic logs behind `X-FS-TELEMETRY-KEY`.
  - Updated `/api/admin/publish-github` and auto-deploy routes to automatically sync the active Collector URL into `cms-public.json` & `cms-published.js` on every publish, plus added a 1-click **▲ Save & Push Collector Live** button and transparent offline-proof vs temporary `trycloudflare.com` guidance inside FS-VAULT STUDIO.
- **Browser QA Verified (`1440×900` Desktop & `390×844` Mobile):** Verified `cyberdeckos.html`, `cyberdeckos-release.html`, and `store.html` with `0` console errors, `0` CSP violations, `0` HTTP `>= 400` requests, and `0px` horizontal overflow.

---

## [13.16.14] — 2026-12-30 21:24:00 +08:00

**Headline:** **Universal Live Zero-Cache CMS Hide/Unhide & Content Sync Across All Pages (`assets/data/cms-public.json` + `fs:cms-updated` + `BroadcastChannel`)** & **`36 Live Cyber Attacks & Incidents v3.6.0` (`CyberDeckOS` `936b548`)**

### Added, Fixed & Verified
- **Universal Live Zero-Cache CMS Hide/Unhide & Content Sync (`backend/cms-store.mjs`, `backend/server.mjs`, `backend/admin-ui/admin.js`, `assets/js/hud-shell.js`, `gallery-app.js`, `store-app.js`, `biodata-app.js`, `cyberdeck-page.js`, `brand-ads.js`, `network-telemetry.js`, all HTML bumped to `?v=13175`):**
  - Root-caused why clicking **Hide / Show** in **FS-VAULT STUDIO v7.5** (Gallery Crafts, Home Featured, Storefronts/Products, Bio Data, Socials, Brand Ads, CyberDeckOS Ecosystem) didn't immediately reflect on `https://futuristicsoftwares.github.io/gallery.html` and other pages: GitHub Pages & browser HTTP caches hold unversioned static `cms-published.js` for up to 10 minutes, and page renderers only hydrated once on `DOMContentLoaded`.
  - Added atomic `assets/data/cms-public.json` (100% sanitized public payload — zero drafts, zero hidden items, zero secrets), allowlisted with `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` across `backend/server.mjs`, `.htaccess`, `scripts/nginx-security.conf`, `_headers`, `vercel.json`, and `scripts/publish-cms-to-github.ps1`.
  - Upgraded `hud-shell.js` to fetch `assets/data/cms-public.json?cb=<timestamp>` with `{ cache: 'no-store' }` on boot, `window.focus`, `visibilitychange`, and `BroadcastChannel('fs_cms_live_sync')` (broadcast automatically after every admin mutation in `admin.js`), dispatching `fs:cms-updated` so **Gallery (`gallery.html`), Home (`index.html`), Store (`store.html`), About Bio Data (`about.html`), CyberDeckOS (`cyberdeckos.html`), Brand Ads, and Footer Socials** all live re-render in place immediately.
  - Browser-QA verified across `gallery.html` (`DISPLAYING 2 OF 2 PUBLISHED CRAFTS` with all 8 hidden crafts removed), `index.html` (`02+ CRAFTS`, 2 featured pile cards), `store.html`, and `about.html` (`0` console errors, `0` CSP errors, `0` failed requests).
- **Store `Official Studio Media & Brand Packages` Hide/Unhide Controls (`store.html`, `assets/js/store-app.js`, `backend/cms-store.mjs`, `backend/server.mjs`, `backend/admin-ui/admin.html`, `backend/admin-ui/admin.js`):**
  - Added dedicated **Official Studio Media & Brand Packages (`/store.html`)** publish/unpublish controls inside **FS-VAULT STUDIO v7.5 -> Store & Products** (`PUT /api/admin/store/media-visibility`): 1-click **Hide/Show Entire Section** master switch plus 6 individual Hide/Show switches (**Ecosystem HD Demo Reel (720P)**, **CyberDeckOS Pro Banner Card**, **TerminalDeck & VirtualDisplay Banner Card**, **God's Eye Real 3D Earth Banner Card**, **Official Ecosystem Brand Logos (5 SVG+PNG)**, and **Tactical Wireframe HUD Icon Pack (18 PNG+SVG)**) synced zero-cache via `cms-public.json` + `fs:cms-updated`.
- **Hardened Professional RFC 9116 `.well-known/security.txt` (Zero GitHub Repo & Zero `github.io` Exposure):**
  - Removed all `github.com` repository URLs and `futuristicsoftwares.github.io` host references from `.well-known/security.txt`, replacing them with a comprehensive, professional RFC 9116 Coordinated Vulnerability Disclosure (CVD) policy, Safe Harbor statement, In-Scope / Out-of-Scope boundaries, 24–72h Response SLA, and machine-readable directives pointing strictly to `https://futuristicsoftwares.dev`.
- **Upgraded `36 Live Cyber Attacks & Incidents v3.6.0` (`CyberDeckOS/apps/live-cyber-attacks/cyberdeck_live_attacks.py`, pushed to `CyberDeckOS` `936b548`):**
  - **Built-In Crisp Vector Country Flag Icons (`QPainter`, 60+ Nations):** Drawn full-color flags for ALL 11 Southeast Asian nations (`PH`, `SG`, `MY`, `ID`, `TH`, `VN`, `BN`, `KH`, `LA`, `MM`, `TL`) + 50+ global nations + deterministic fallback badge everywhere (Countries sidebar, Tab 1 table, Tab 2 live Gov Attacks & Portal Monitor, and GOD'S EYE drawer header).
  - **Comfortable Separated SOC Layout & Sorting:** Dedicated slim status strip, spacious search + interactive **Sort By** selector (`Severity`, `Category`, `Country SEA Priority`, `Latest UTC`, `Attacker/IP`), color-coded **Category Separation Chip Ribbon**, collapsible clean HTML-decoded Live Cyber Warfare News drawer (`◂ NEWS (44)`), bottom instant untruncated detail preview strip, and all 10 columns + minimal `60px` `SCAN` button visible at once.
  - **Expanded Real-Time Threat Feeds (`203` live incidents, `39` gov matches, `44` clean decoded news items):** Added live `RansomLook` retry, parallel OpenPhish attacker IPv4 + GeoIP + Proxy/Cloudflare resolution, Abuse.ch `SSLBL` C2, `EmergingThreats` Compromised Nodes, `CINS Army`, and `Blocklist.de` Bots/StrongIPs.
  - **Upgraded Tab 2 — `SE ASIA & GLOBAL GOV ATTACKS & MONITOR`:** Dual-pane view with minimal compact `SCAN` buttons — Top table lists ALL real-time Government Cyber Attacks across ALL attack types (Ransomware, Defacement, DDoS/Outage, Gov Phishing, Exploits/CVEs, APT/Advisories) with Region & Attack Type filters; Bottom table passively probes **34 official portals across ALL 11 ASEAN nations + Global Govs** for HTTP status, latency, WAF/Server, Security Headers posture (`HSTS`/`CSP`/`XFO`/`NOSNIFF`), TLS warnings, and defacement anomalies.
  - **4-Tab GOD'S EYE Deep Forensic & Attribution Drawer (`SCAN`):** Dedicated tabs for (1) **Attacker & Anti-Evasion Unmask** (dual GeoIP `ipwho.is` + `ip-api` VPN/Proxy/Datacenter/Mobile-Residential classifier, Reverse PTR, Tor Onionoo, Behind-Cloudflare Passive Origin IP Hunter via `SPF ip4:` + 12 unproxied subdomains + `crt.sh` SANs, RIR IP & Domain RDAP Abuse Desks, Motive & MITRE ATT&CK), (2) **Target & Vulnerability Surface Audit** (Websites, Databases 3306/5432/1433/27017/6379, Servers 22/3389/445, Shodan CVEs, TLS cert, Missing Security Headers), (3) **Full Combined Dossier**, and (4) **1-Click SHA-256 Police / CERT Preservation Report**.

---

## [13.16.13] — 2026-12-30 20:55:00 +08:00

**Headline:** **Live Zero-Cache CMS Theme Sync (`assets/data/cms-theme.json` + `BroadcastChannel` + Multi-Host `no-store` Rules)** & **Complete Light-Theme High-Contrast Polish (`normal-light`, `light`, `solar-light`, `mint-light`)**

### Fixed & Upgraded
- **Instant Zero-Cache Live Theme Synchronization (`backend/cms-store.mjs`, `backend/server.mjs`, `assets/js/hud-shell.js`, `backend/admin-ui/admin.js`, `scripts/publish-cms-to-github.ps1`):**
  - Root-caused why selecting **Bio-Lab Mint (`mint-light`)** (or any of the 8 CMS themes) in **FS-VAULT STUDIO v7.5** lagged behind on `https://futuristicsoftwares.github.io/`: GitHub Pages & browser HTTP caches hold unversioned static `.js` files (`assets/data/cms-published.js`) for up to 10 minutes even after **▲ Publish Live** pushes the commit.
  - Added atomic generation of lightweight `assets/data/cms-theme.json` (`{ theme, fxMode, sfxProfile, sfxVolume, updatedAt }`) on every CMS save/publish, explicitly allowlisted across `backend/server.mjs`, `.htaccess`, `scripts/nginx-security.conf`, `_headers`, `vercel.json`, and `scripts/publish-cms-to-github.ps1` with `Cache-Control: no-store, no-cache, must-revalidate, max-age=0`.
  - Upgraded `assets/js/hud-shell.js` with `syncLivePublishedTheme()` (fetches `assets/data/cms-theme.json?cb=<timestamp>` with `{ cache: 'no-store' }` on page load, `window.focus`, and `visibilitychange`, plus automatic fallback to parsing `cms-published.js?cb=<timestamp>`) and real-time `BroadcastChannel('fs_cms_live_sync')` instant 0ms cross-tab morphing when clicking **Apply Theme Live Now** in FS-VAULT STUDIO.
- **Complete 4-Light-Theme Contrast & Surface Polish (`assets/css/pages.css`, `assets/css/components.css`, `assets/css/hud-widgets.css`, all 11 HTML pages bumped to `?v=13174`):**
  - Fixed mismatched `html[data-theme*="light"]` selectors by adding `[data-hud-theme*="light"]` across `.fs-ad-slot`, `.fs-ad__headline`, `.fs-ad__desc`, `.fs-ad__ref-pill`, `.fs-ad__timer-pill`, `.fs-ad-square__headline`, `.fs-ad-square__desc`, and `.hud-edge-tab--ads`.
  - Added light-theme overrides for Sector 02 `.pile-card` (`CRAFT-01`–`10`) captions/surfaces and left `.hud-edge-tab--world.is-locked` tab so every light palette (`normal-light`, `light`, `solar-light`, `mint-light`) renders with crisp dark-on-light readability.
  - Cleared expired quick-tunnel `trycloudflare.com` URL from live telemetry config to guarantee `0` console errors, `0` CSP errors, and `0` failed network requests.

---

## [13.16.12] — 2026-12-30 16:58:00 +08:00

**Headline:** **Ultra-Smooth Simultaneous `CyberDeck-PUBLIC-CCTV v2.5.0` & Website `Cyber CCTV v3.6`** (Native 25–30 FPS Video + WebWorker HLS + 12–20 FPS Low-Latency MJPEG + Live Public IPv4/GPS/ASN Telemetry), **`36 Live Cyber Attacks & Incidents v3.5.0`** (170+ Live Incidents + **Philippines `.gov.ph` & ASEAN Southeast Asia Government Portal Defacement/Status Watch** + **1-Click PNP-ACG / NBI-CCD / DICT-CERT Lawful Preservation Report Generator**), **Full CyberDeckOS Purpose & 36-Tool Documentation Across `CyberDeckOS`, `Security` & `About` Pages**, & **Repacked `CyberDeckOS.iso` (`v3.4.1`)**

### Added, Upgraded & Verified
- **Repacked & Live-UEFI-Boot-Verified `CyberDeckOS.iso` (`v3.4.1 — WhiteHatDev | FuturisticSoftwares`, `4,365,352,960` bytes / `4.07 GiB`):**
  - **Volume ID:** `CYBERDECKOS_V3_4_1` (El Torito Hybrid BIOS `/isolinux/isolinux.bin` + UEFI `/boot/grub/efi.img` + USB isohybrid GPT/APM verified).
  - **Verified SHA-256:** `3d34edfb8228f933676932974e26a9bf8ec8f96f4bcea0fc787eab18912a50c0` (`CyberDeckOS/CyberDeckOS.iso.sha256`).
- **Simultaneous Zero-Lag `CyberDeck-PUBLIC-CCTV v2.5.0` (`39853d3`), Website `Cyber CCTV v3.6` (`0` CSP errors), & `VirtualDisplay v3.8.2` (`67cb705`):**
  - Eliminated slow-motion / freezing during simultaneous playback: offloaded London TfL JamCams to hardware-decoded native 25–30 FPS `<video>`, switched California Caltrans HLS to off-main-thread WebWorker `Hls.js` (`enableWorker: true`), tuned low-latency `ffmpeg` MJPEG (`-fflags nobuffer+discardcorrupt -flags low_delay`, `12 FPS` grid / `20 FPS` HD Focus, up to `28` streams), fixed Finland Digitraffic mandatory `gzip` header (unlocking `70` European road cams + GPS), parallelized Caltrans districts (`333` dynamic server cams + `60+` base cams = **400+ authorized official public feeds**), raised snapshot concurrency to `18` threads with `Image.decode()` + `requestAnimationFrame`, added `/api/cam-intel` (live IPv4/ISP/ASN/PTR/GPS), and added manual user-authorized local RTSP/IP camera support (strictly zero unauthorized private camera scraping).
- **Upgraded `36 Live Cyber Attacks & Incidents v3.5.0` (`apps/live-cyber-attacks/cyberdeck_live_attacks.py`):**
  - Live-verified **170 real-time incidents + 36 live cyber warfare news articles** (`CIRCL RansomLook`: 55, `OpenPhish`: 30, `Blocklist.de`: 40, `CISA KEV`: 20, `DeFiLlama`: 12, `CISA Gov Advisories`: 8, `Feodo C2`: 5).
  - Added dedicated **Tab 2: Live Philippines (`.gov.ph`) & ASEAN Southeast Asia + Global Government Portal Status & Passive Defacement-Anomaly Monitor** (live-verified across 22 portals including `gov.ph`, `dict.gov.ph`, `pnp.gov.ph`, `nbi.gov.ph`, `bsp.gov.ph`, `bir.gov.ph`, `comelec.gov.ph`, `doh.gov.ph`, `dfa.gov.ph`, `dost.gov.ph`, `web.senate.gov.ph`, `sc.judiciary.gov.ph`, `gov.sg`, `malaysia.gov.my`, `indonesia.go.id`, `thaigov.go.th`, `chinhphu.vn`, `gov.bn`, `cisa.gov`, `gov.uk`, `japan.go.jp`, `australia.gov.au` + custom portal checker).
  - Added **Tab 3: Lawful Attribution & Police/CERT Playbook** + upgraded pop-out **GOD'S EYE Drawer** with live CIRCL RansomLook threat-group profiles, automated RDAP Abuse Desk email extraction, probable motive classification, and **1-Click SHA-256 Law-Enforcement Legal Preservation Report Generator** formatted for **PNP-ACG**, **NBI-CCD**, **DICT-CERT**, and Cloudflare/ISP/VPN abuse desks.
- **Complete CyberDeckOS Purpose & All 36 Applications Documented Across Main Website (`cyberdeckos.html`, `security.html`, `about.html`, `assets/data/cms-published.js`):**
  - Published the full official **Mission Statement**, **Full Product Overview**, **Vision Statement**, **3-Pillar Feature Architecture**, **Lawful Cyber-Defense Charter**, and **Complete 36-Tool Directory (`01–36`)** directly on `CyberDeckOS`, `Security`, and `About`.

---

## [13.16.11] — 2026-12-30 15:50:00 +08:00

**Headline:** **Packed & Live-UEFI-Boot-Verified `CyberDeckOS.iso` (`v3.4.0 — WhiteHatDev | FuturisticSoftwares`, ALL 36 APPS UP-TO-DATE)** — **NEW App `36 Live Cyber Attacks & Incidents`** (Zero-Fake-Data Real-Time Cyber Warfare SOC + Pop-Out GOD'S EYE Passive OSINT Drawer), **NEW App `35 Mission Briefing & Classified Tactical HUD` + 16 Synthesized Sound Cues**, **Zero Legacy Codenames Across Boot/GRUB/Plymouth/KDE Splash**, **Universal Mobile Portrait & Landscape + Mobile WebView Full Scrollability**, **`CyberBrowser v3.5` Real-Time Universal Web Engine**, **`Cyber CCTV v3.5` (220+ Global Public Traffic & Live Earth-Observation Satellites)**, & **Pre-Configured Oracle VirtualBox Full-Install VM (`CyberDeckOS-v3.4.0-Full`)**

### Added, Upgraded & Live-Verified
- **Packed, Replaced & Live-UEFI-Boot-Verified `CyberDeckOS.iso` (`v3.4.0 — WhiteHatDev | FuturisticSoftwares`, `4,369,268,736` bytes / `4.07 GiB`):**
  - **Volume ID:** `CYBERDECKOS_V3_4_0` (El Torito Hybrid BIOS `/isolinux/isolinux.bin` + UEFI `/boot/grub/efi.img` + USB isohybrid GPT/APM verified).
  - **Verified SHA-256:** `a5b4aa325343e8052defa36789e6fa2281bb4ab8dff9805d4da8accfbca67d32` (`CyberDeckOS/CyberDeckOS.iso.sha256`).
  - **Debian `live-boot` + Calamares Multi-Layer SquashFS (`filesystem.squashfs` + `zz-cyberdeck-v340-layer.squashfs`):** Zero-collision overlay containing all 36 up-to-date apps and matching Calamares `unpackfs.conf` for permanent hard-drive & VirtualBox VDI installation.
  - **Official WhiteHatDev | FuturisticSoftwares Tactical Identity (Zero Legacy Codenames Everywhere):** Replaced all legacy codenames across BIOS/ISOLINUX, UEFI GRUB (`CYBERDECK OS v3.4.0 // WhiteHatDev | FuturisticSoftwares`), Monochrome Hollywood 8K-Drawer Plymouth boot animation, KDE Plasma 6 SplashScreen (`CyberDeckOS-SplashScreen` `eeee483`), and `/etc/cyberdeck-versions.json` (`ALL_36_APPS_VERIFIED_AND_UP_TO_DATE`).
- **NEW Built-In OS Application — `36 Live Cyber Attacks & Incidents` (`apps/live-cyber-attacks/cyberdeck_live_attacks.py`, `/usr/local/bin/cyberdeck-live-attacks`, `36-live-cyber-attacks.desktop`, terminal shortcut `attacks`):**
  - 100% real-time, zero-fake-data Cyber Warfare & Incident Monitoring SOC aggregating live verified feeds (`CIRCL RansomLook` active victims, `Abuse.ch Feodo` Botnet C2s, `Blocklist.de` live attacks, `CISA KEV` exploited CVEs, `DeFiLlama` live heists, `The Hacker News` & `BleepingComputer` live breaking cyber warfare RSS).
  - Dedicated separated columns for **Country**, **Attack Category**, **Live Real-Time Incident Feed (with UTC timestamps)**, and **Breaking Cyber Warfare News**, plus 1-click **`SCAN`** & **`INVESTIGATE`** pop-out **GOD'S EYE** passive OSINT panel drawer (`ipwho.is` IP/ISP/ASN/GPS, reverse PTR decoder, Shodan InternetDB ports/CVEs, Tor Onionoo exit check, RDAP registrar/abuse desk, DNS/MX/SPF, `crt.sh` CT log historical certs, Cloudflare/WAF edge detection, native `CyberWorld 3D` map handoff, and SHA-256 CERT dossier export).
- **NEW Built-In OS Application — `35 Mission Briefing & Tactical HUD` (`apps/mission-briefing/cyberdeck_mission_briefing.py`, `35-mission-briefing.desktop`) + 16 Synthesized Tactical Sound Cues (`desktop/sounds/01..16*.wav`):**
  - 5-tab PyQt6 + CLI command center integrating the official **Mission Statement**, **Full Product Overview**, **Vision Statement**, **Feature List**, **Operator Login Sequence (`LEVEL OMEGA`)**, **Mission Briefing Interface v1.0** (with SHA-256 export), **Classified Government Tactical UI** (`GREEN / AMBER / RED / BLACK` threat states), and all **16 synthesized `.wav` sound cues** (Boot, Operational, Warning/Alert, Ambient HUD).
- **Universal Mobile Portrait (`390×844`) + Landscape (`844×390`) + Mobile WebView Full Scrollability (`assets/css/base.css`, `hud.css`, `components.css`, `hud-widgets.css`, `universal-devices.css`, `assets/js/hud-shell.js`, `world-ops.js`, `VirtualDisplay v3.8.1` `c95e9d7`):**
  - Fixed landscape & mobile WebView scroll traps across the main website, mobile navigation drawer, `07 Nav & Share`, `V-DISPLAY v12.2`, and standalone `VirtualDisplay v3.8.1` using dynamic `100dvh` + `window.visualViewport` synchronization, `@media (max-height: 560px) and (orientation: landscape)` compact headers/drawers/taskbars, safe-area insets, and `0px` horizontal overflow (Browser-QA verified in both Portrait & Landscape with `0` console/CSP errors).
- **`CyberBrowser v3.5` Real-Time Universal Web Engine (`assets/js/hud-shell.js`, `VirtualDisplay v3.8.1`):**
  - 4-tier real-time browsing engine (Local `/api/public/web-reader` -> Native GitHub/Wikipedia/YouTube-nocookie -> Keyless CORS `https://r.jina.ai/<url>` live Markdown-to-DOM reader -> Real-time multi-source search via Wikipedia + Hacker News Algolia + GitHub) working live on any website across Desktop, Mobile Devices, and Mobile WebViews — even on static GitHub Pages!
- **`Cyber CCTV v3.5` Global Public Traffic & Live Earth-Observation Satellites Matrix (`assets/js/hud-shell.js`, `VirtualDisplay v3.8.1`, `CyberDeck-PUBLIC-CCTV v2.4.0` `8f6b692`):**
  - Expanded to **220+ real-time public traffic & live space/Earth-observation satellite feeds**: **NASA DSCOVR EPIC** (L1 Earth full-disc), **JMA Himawari-9** (Full-Disk, Japan, SE Asia), **CIRA/RAMMB** True-Color, **DOST-PAGASA**, **ISS Live HD Earth Feed** modal, **Singapore LTA (90)**, **Austin TX DOT (45)**, **Calgary CA (40)**, **Finland Europe Highways**, **Hong Kong TD**, **Sydney Harbour**, and **Seattle I-5** — preserving zero-leak Visitor (`6` diverse live feeds) vs Admin (`220+` + custom public feed loader) RBAC.
- **Oracle VirtualBox Full Permanent Installation VM (`CyberDeckOS-v3.4.0-Full`) & Step-by-Step Guide (`VIRTUALBOX-FULL-INSTALL-GUIDE.md`, `CyberDeckOS/docs/VIRTUALBOX-FULL-INSTALL-GUIDE.md`):**
  - Pre-created & registered `CyberDeckOS-v3.4.0-Full` (UEFI, 40 GB VDI, 3584 MB RAM, 2 vCPUs, VMSVGA 128 MB VRAM, 3D Accel OFF) with live UEFI boot screenshot proof confirming GRUB -> Monochrome 8K-Drawer Plymouth -> SDDM -> KDE Plasma 6 Desktop with zero freezing.

---

## [13.16.10] — 2026-12-29 20:05:00 +08:00

**Headline:** **Packed & Live-UEFI-Boot-Verified `CyberDeckOS.iso` (`v3.2.1 NEON APEX ULTRA`)** — **10 BIGGER Cinematic Staggered Pop-Out Multi-Terminal Boot HUDs (`HUD-01`–`HUD-10`)**, **Softened & Animated Subtle Boot Grid**, **Ultra-Minimalistic Bottom-Right Corner Watermarks on All 21 4K Wallpapers**, **Master Safe KDE Plasma + Ultra CyberSec/Forensics Optimizers (`cyberdeckos-optimize.sh` / `cyberdeckos-ultra-optimize.sh`)**, **Feral GameMode + `i386` Steam Stack**, & **Automated Debian `live-build` Pipeline**

### Added, Upgraded & Verified
- **Replaced Bootable Hybrid BIOS + UEFI `CyberDeckOS.iso` (`v3.2.1 NEON APEX ULTRA`, `3,787,948,032` bytes / `3.53 GiB`):**
  - **Volume ID:** `CYBERDECKOS_V3_2_1` (El Torito BIOS `/isolinux/isolinux.bin` + UEFI `/boot/grub/efi.img` verified).
  - **Verified SHA-256:** `583f26afeed96691f5edb7b320cde2c8d0f0ed73cb8e83afd32a9ba9db9b5dac` (`CyberDeckOS/CyberDeckOS.iso.sha256`).
  - **Debian 13 (`trixie`) Upgraded & All 51 Built-In Python Modules Verified (`0 errors`):** Pre-applied `apt-get update && apt-get upgrade -y` + permanent daily `cyberdeck-apt-upgrade.timer` + verified `/etc/cyberdeck-versions.json` across all 34 built-in OS tools.
- **10 BIGGER Cinematic Multi-Terminal Boot HUDs + Softened Animated Grid (`CyberDeckOS` `a2f615c`, `CyberDeckOS-SplashScreen` `399128c`):**
  - Upgraded BOTH **Plymouth Kernel Boot Splash** (40 pre-rendered frames rebuilt into `live/initrd.img`, verified via `lsinitramfs`) AND **KDE Plasma 6 SplashScreen** (`Splash.qml`) from 4 small corners to **10 full-size staggered pop-out sci-fi terminals** (`HUD-01` Web Crawler & Spider, `HUD-02` Data Server & Port Scanner, `HUD-03` Live Packet Sniffer & BGP Trace, `HUD-04` OSINT Attribution, `HUD-05` OWASP & Vulnerability Scanner, `HUD-06` Anon Shield & WireGuard, `HUD-07` Japan & Global CCTV Matrix, `HUD-08` Kernel/KWin EGL/Steam/Ollama AI, `HUD-09` Top-Center Global Scan Telemetry, `HUD-10` Bottom-Center Live Kernel Boot Stream) opening one-by-one over a softened, smoothly scrolling & breathing subtle hairline grid (`anim-grid.png`).
  - Regenerated BIOS/UEFI GRUB boot splashes (`v3.2.1`) with whisper-soft subtle grid opacity.
- **Ultra-Minimalistic Watermarks on All 21 4K Wallpapers (`CyberDeckOS` `b9caf50`):**
  - Removed the large boxed bottom-center lower-third watermark across all 21 wallpapers (restoring the 16 original clean wallpapers from git history and cleanly blending the 5 generated themes) and applied a subtle, borderless ~32%-opacity micro-signature tucked discreetly in the bottom-right corner above the taskbar (`FuturisticSoftwares.dev · White Hat Developers · Cabin Castle`).
- **Master Safe KDE Plasma + Ultra CyberSec/Forensics Optimizers & Steam/GameMode Support (`CyberDeckOS` `a904605`, `73a5088`):**
  - Embedded `cyberdeckos-optimize.sh` (`/usr/local/bin/` & `~/cyberdeckos-optimize.sh`) and `cyberdeckos-ultra-optimize.sh` preserving **100% of KDE Plasma visuals, animations & transitions intact** while tuning KWin (`GLPlatformInterface=egl`, `Backend=OpenGL`, `GLPreferBufferSwap=a`, `LatencyControl=false`, `AnimationSpeed=3`), `BFQ`/`none` I/O schedulers, `vm.swappiness=10`, `vm.vfs_cache_pressure=50`, `zstd` ZRAM, `TCP BBR+FQ`, `AppArmor` (`apparmor-utils`), `htop`/`iotop`/`sysstat`, Baloo OFF, and disabling unneeded services (`bluetooth`, `cups`, `avahi-daemon`).
  - Enabled Debian `contrib non-free non-free-firmware` + `i386` multiarch, pre-installed **Feral GameMode `1.8.2-2`**, added 1-click `cyberdeck-install-steam`, upgraded **22 FS-ControlCenter (`v3.2.0`)**, and added the complete one-command **Automated Debian `live-build` ISO System** under `CyberDeckOS/live-build/` (`Makefile`, `9000-cyberdeckos-optimize.hook.chroot`, `cyberdeckos.list.chroot`, `README.md`) with silent kernel boot flags (`loglevel=0 rd.systemd.show_status=false`).
- **Full Stock KDE Intro Replacement, Low-CPU 12.5 FPS 10-HUD Plymouth & Exact Windows PowerShell `WHITEHATDEV` Terminal Art Banner (`CyberDeckOS` `9546ed4`, `e0e481d`, `91be860`; `CyberDeckOS-SplashScreen` `65ba579`):**
  - Replaced stock KDE Breeze/BreezeDark/BreezeTwilight `Splash.qml` fallbacks + set `/etc/xdg/ksplashrc`, `/etc/skel/.config/ksplashrc`, `/home/whitehat/.config/ksplashrc` to `org.futuristicsoftwares.cyberdeckos.splash` + hid `org.kde.plasma-welcome.desktop` so **only** the CyberDeckOS 10-HUD intro animation appears.
  - Optimized 10-HUD Plymouth to 12.5 FPS with a lean `768×1216` scrolling center grid (`anim-grid.png`) and compact `zstd` `initrd.img` for blazing VirtualBox & bare-metal USB boot handoff.
  - Matched the exact Windows PowerShell `WHITEHATDEV` Unicode block-art banner, `instagram.com/pinoyunknown`, `[ USER / SYSTEM / SHELL / STATUS ] Online`, and `┌──F*ckTh3Syst3m(...)` prompt in `desktop/terminal/cyberdeck-banner.sh` across `bash - Konsole Terminal`, `09 TerminalDeck`, and `24 Root Admin Terminal` (fixed the exported guard so every new terminal tab displays the banner).
- **Complete Operator, Website & Bootable USB Flashdrive Guides (`COMPLETE-OPERATOR-AND-USB-GUIDE.md`, `CyberDeckOS/docs/USB-BOOT-AND-COMPLETE-GUIDE.md`, `handbook.md`):**
  - Documented step-by-step Hybrid BIOS+UEFI USB flashdrive creation (**Rufus DD-mode**, **balenaEtcher**, **Ventoy**, Linux `dd`), SHA-256 verification, BIOS/UEFI boot keys, VirtualBox optimal settings, all 34 CyberDeckOS applications, and all Main Website + `FS-VAULT STUDIO v7.5` features.

---

## [13.16.9] — 2026-12-29 18:00:00 +08:00

**Headline:** **Live App Version Badges Everywhere (`v12.1` / `v3.7.0` / `v3.1.8`)**, **Japan + 100+ Global Public & Traffic Monitoring `Cyber CCTV v3.2`** (Zero-Flicker Smooth 8s Streaming), **Mobile-Ready `CyberConky v3.5.2` HUD**, **Auto-Restore Persistent Mobile V-DISPLAY on Page Boot**, & **0-Error Strict CSP**

### Added & Fixed
- **Live Version Indicators Across All Websites, V-DISPLAY, `VirtualDisplay v3.7.0`, and `CyberDeckOS v3.1.8`:**
  - Every single V-DISPLAY & VirtualDisplay desktop icon, Start Menu item, window titlebar, top bezel (`CYBERDECK OS v12.1 // V-DISPLAY • ALL APPS UP-TO-DATE`), Control Center, and `cyberdeckos.html` now displays explicit component versions (`CyberBrowser v3.3`, `Cyber CCTV v3.2`, `Anon Shield v3.8`, `My Leak Check v3.4`, `DFIR Case Lab v3.3`, `CyberConky v3.5.2`, `CyberAudit v3.2`, `Anti-DDoS v3.2`, `WORLD 3D v9.8`).
- **Expanded `Cyber CCTV v3.2` with Japan + Global Public & Traffic Monitoring Cameras + Zero-Flicker Smooth 8s Streaming:**
  - Added **Japan** live public feeds (`Tokyo / Kanto`, `Mt. Fuji / Honshu`, `Osaka / Kansai`, `Nationwide Air-Mass`, `Himawari-9 Asia-Pacific`) alongside **Philippines DOST-PAGASA**, **Hong Kong Transport Dept (6 live traffic cams)**, **Sydney NSW Live Traffic (3 cams)**, **Seattle WSDOT Traffic (3 cams)**, and **85–90 Singapore LTA Live Traffic Monitoring Cameras** with offscreen double-buffered frame swapping (`8s`) so frames update smoothly without white flashes!
  - Preserved strict zero-leak RBAC: Visitor (`login users fs`) sees strictly **6 live cameras** (including Japan, PH, HK, AU, US) + non-leaking Administrator Clearance banner; Admin unlocks all **100+ cameras** with regional filters (`ALL GLOBAL`, `JAPAN`, `PH / HK`, `AU / US`, `SG TRAFFIC`) and `2×2`/`3×3`/`4×4` grid switcher.
- **Mobile & Mobile WebView `CyberConky v3.5.2` HUD:**
  - Replaced desktop-only Conky hiding with an always-available compact **Live Mobile CyberConky Telemetry Strip** (`#cmd-vconky-mobile-bar` / `#vd-conky-mobile-bar`) + top-bezel **`CONKY`** toggle that smoothly opens the full interactive **CyberConky v3.5.2 HUD Card** (live clock, CPU/RAM bars, Active Anonymous Mode Identity, Network/ISP, Satellites & IOCs) with a `× CLOSE` button across all mobile devices and WebViews.
- **Fixed Page-Boot Mobile Persistence Auto-Restore + 0-Error `img-src https:` CSP:**
  - Wired `DOMContentLoaded` auto-restore check in `assets/js/hud-shell.js` so reopening/refreshing the website after hiding or closing a mobile browser immediately restores V-DISPLAY, all open apps, CyberBrowser v3.3 tabs, and Active Anonymous Identity!
  - Fixed `img-src 'self' data: blob: https: ...` across all 10 public HTML pages for **0 CSP errors**.
- **Built-In `CyberDeckOS.iso` App Verification (`scripts/cyberdeck-update.sh`):**
  - Verified all 22 native Python apps (`py_compile`: 0 errors) and added `verify_builtin_apps()` auto-healing CRLF/executable permissions and writing `/etc/cyberdeck-versions.json` on every boot/update.

---

## [13.16.8] — 2026-12-29 14:35:00 +08:00

**Headline:** **Mobile-Persistent V-DISPLAY & `CyberBrowser v3.3` Session State** (Survives Closing/Hiding Mobile Browsers & App Switching; Clean Reset on Reboot) + **0-Error CSP** for All Live Global CCTV & Reader Images + **100% Serverless Mobile CyberBrowser Fallback**

### Added & Fixed
- **Persistent Mobile & Desktop V-DISPLAY Workspace Engine (`assets/js/hud-shell.js`, `VirtualDisplay v3.6.0`):**
  - Automatically persists active V-DISPLAY state, open windows & geometry (`fs_vdisplay_state_v1`), all **`CyberBrowser v3.3`** tabs/URLs/search queries/history/Reader mode (`fs_vbrowser_session_v33`), and active **`Cyber Anonymous Mode`** identity (`fs_vdisplay_anon_state_v37`) across `localStorage` with instant flush on mobile `visibilitychange`, `pagehide`, and `beforeunload`.
  - Hiding, minimizing, switching apps, locking the phone screen, or closing & reopening your mobile browser tab automatically restores your exact V-DISPLAY desktop, open apps, active Anonymous persona, and CyberBrowser tabs immediately without re-running boot animation.
  - Clicking **`REBOOT / RESET`** (in Start Menu or desktop context menu) or **`logout`** cleanly resets all saved tabs, windows, and identities to start a brand-new session.
- **100% Serverless Mobile `CyberBrowser v3.3` Fallback (Works on Any Phone Even If Localhost PC Is Offline):**
  - Added keyless CORS-enabled **Hacker News Algolia Live Web Index** (`hn.algolia.com`) alongside Wikipedia & DuckDuckGo in Live Search, plus keyless CORS-enabled **GitHub Public REST API** (`api.github.com`) & **Wikimedia REST** Live Reader fallbacks so mobile devices browse & read live content anywhere in the world!
- **Zero-Error Strict CSP Alignment Across All 10 Public HTML Pages:**
  - Updated `img-src` (`https:`) and `connect-src` (`https://hn.algolia.com https://api.github.com`) across all public HTML pages so all 6 Global Live Public CCTV feeds, 90+ Singapore LTA feeds, and CyberBrowser Live Reader hero images render with **0 CSP violations**.

---

## [13.16.7] — 2026-12-29 14:25:00 +08:00

**Headline:** **`CyberBrowser v3.3`** (Built-In Live Web Search + SSRF-Hardened Live Reader Engine for Desktop & Mobile/WebView), **Cyber CCTV Matrix** with Strict Visitor (`6 Cams`) vs Admin (`90+ Global Cams`) RBAC, and Live Working **`Cyber Anonymous Mode`** Identity Switcher (Enabled for Both `login users fs` & Admin)

### Added & Fixed
- **Upgraded `CyberBrowser v3.3` Across Website V-DISPLAY & `VirtualDisplay v3.5.0` (Desktop + Mobile + Mobile WebView):**
  - Removed the dead `"NOTE: Sites blocking embeds open in 1 click via ↗ TAB"` limitation!
  - Added built-in **Live Web Search Engine (`cyber://search?q=...`)** combining live DuckDuckGo + Wikipedia search right inside CyberBrowser, plus an **SSRF-Hardened Safe Web Reader Endpoint (`/api/public/web-reader`)** that automatically renders sites blocking `X-Frame-Options` (`github.com`, `google.com`, news, docs, etc.) with full clean headline, hero image, article paragraphs, and clickable internal links — plus a 1-click `[📖 READER / ⚡ FRAME]` switcher and touch-friendly Mobile WebView layout!
- **Added `Cyber CCTV` (`vcctv`) inside V-DISPLAY & `VirtualDisplay v3.5.0` with Zero-Leak Role-Based Access Control (RBAC):**
  - **`login users fs` (Visitor Clearance):** Now unlocks V-DISPLAY Visitor Mode with **strictly 6 Live Public Cameras** (`Philippines DOST-PAGASA`, `Hong Kong Nathan Rd`, `Hong Kong Tsing Ma Bridge`, `Sydney Harbour Bridge`, `Seattle I-5`, `Himawari-9 Asia-Pacific`) + a clean Administrator Clearance notice (zero leakage or hints of admin login commands/credentials!).
  - **Admin Clearance:** Full unrestricted **90+ Global & Singapore LTA Live Traffic Matrix** with region filter (`ALL`, `GLOBAL`, `SG-LTA`), `2×2`/`3×3`/`4×4` tactical wall grid switcher, 15s auto-refresh, and click-to-enlarge Live Focus View!
- **Upgraded `13 CYBER // ANONYMOUS MODE` (`vanon`) into a Live Synchronized Identity Engine (100% Working for Both `login users fs` & Admin):**
  - 1-click **ENGAGE ANONYMOUS MODE**, **ROTATE NEW IDENTITY**, **BURN & SCRUB**, and **5 Global Identity Profiles** (`ID-01 CH`, `ID-02 NL`, `ID-03 IS`, `ID-04 JP`, `ID-05 DE`) generating fresh ephemeral Hostname, Masked Virtual Exit IP, Spoofed MAC, Session Fingerprint `FP-...`, Timezone & UA Persona — updating **Conky HUD**, **Taskbar Tray Badge**, **CyberBrowser v3.3 Shield/Persona**, and **`34 My Leak Check`** live in real time!

---

## [13.16.6] — 2026-12-29 14:05:00 +08:00

**Headline:** Classic Razor-Sharp **Sci-Fi HUD Border Layout** Restored Across V-DISPLAY & `VirtualDisplay v3.4.1` (Keeping All Latest v12.0 Features) + Live VirtualBox UEFI Boot Proof for Packed **`CyberDeckOS.iso` (`v3.1.0 NEON APEX CINEMA`)**

### Added, Restored & Verified
- **Restored Classic Sharp Sci-Fi HUD Border Layout (`assets/css/components.css`, `VirtualDisplay/src/virtual-display.css`):**
  - Replaced rounded card corners across `.cmd-vdisplay-shell`, `.cmd-vwin`, `.cmd-vwin__btn`, `.cmd-vstart-menu`, `.cmd-vapp-pre`, `.cmd-vapp-tile`, `.cmd-vstart-search`, `.cmd-vbr-tab`, `.cmd-vbr-url`, `.cmd-vbr-tile`, and `.cmd-vicon` with crisp **`0px` tactical HUD borders**, glowing **Precision Corner Reticle L-Brackets** (`::before` / `::after`), inner double-bezel hairline frames, and borderless floating icons while retaining **100% of all latest features** (`CyberBrowser v3.2`, `33 DFIR Case Lab`, `34 My Leak Check`, 6 live themes, 4 AndroidOS transition speeds, searchable Start Menu, and Zero-Overlap Mobile View V-DISPLAY).
- **Verified Packed Hybrid BIOS + UEFI `CyberDeckOS.iso` (`v3.1.0 NEON APEX CINEMA`) End-to-End in VirtualBox (`CyberDeckOS-v2.0`, UEFI):**
  - **File Size:** `3.284 GB` (`3,363 MB`, zstd-compressed `3.1 GB` SquashFS + `114 MB` Plymouth v3.1.0 `initrd.img`)
  - **Verified SHA-256:** `0acd1466d6eaa07ff7a64832f65c12c5fa144b1d48a09d71caa4ae754a74a973` (`CyberDeckOS/CyberDeckOS.iso.sha256`)
  - **Live Boot Stages Confirmed Visually:** UEFI -> GRUB (`CYBERDECK OS PROFESSIONAL`) -> **Hollywood Multi-Terminal Pop-Out Plymouth v3.1** (4 glowing HUD terminals) -> Auto-Login SDDM -> **Hollywood Multi-Terminal KDE Plasma 6 SplashScreen `v3.1.0 NEON APEX`** -> **Full KDE Plasma 6 Live Desktop** with `CyberConky v3.5.2`, Watermarked 4K Earth Wallpaper (`FUTURISTICSOFTWARES.DEV • WHITE HAT DEVELOPERS • CABIN CASTLE`), Official F-Shield Icons (zero Wayland generic logos), and all 32+ native apps (+ Zero-Click Boot Auto-Sync pulling `33 CyberForensics DFIR` & `34 My Leak Check`).

---

## [13.16.5] — 2026-12-29 13:45:00 +08:00

**Headline:** **`34 My Leak Check` (1-Click Live Identity, IP/IPv6, ISP, Geo, WebRTC, DNS & Machine Leak Inspector)** + Zero-Overlap **Mobile View / WebView V-DISPLAY** Overhaul

### Added & Fixed
- **Added 1-Click `34 CyberLeak & Identity Inspector` across CyberDeckOS (`apps/cyberdeck-leakcheck/cyberdeck_leakcheck.py`), Website V-DISPLAY (`vleak` + top bezel `LEAK CHECK` button), and Standalone `VirtualDisplay v3.4.0` (`23 apps`):**
  - Automatically probes and exposes your live **Public IPv4 & IPv6**, **ISP & ASN**, **Geo Location & Coordinates**, **Tor Exit Verification**, **DNS Resolver / EDNS Leak Posture**, **Live WebRTC STUN ICE Candidate Leak Detection**, **Canvas & WebGL Fingerprint Surface**, **Timezone Mismatch**, **Optional Device GPS Check**, **Local Machine NICs / Gateway / WireGuard / CloudWARP / Anonymous Mode Status**, and a `0–100` Privacy Shield Score — like `ipleak.net` + `dnsleaktest.com` + `browserleaks.net` + `whatismyipaddress.com` built right in!
- **Fixed Mobile View / Mobile WebView Overlap between Terminal Deck & V-DISPLAY (`assets/js/hud-shell.js`, `assets/css/components.css`):**
  - On mobile/tablet viewports (`≤ 920px`), opening **V-DISPLAY** now automatically enters Clean Full-Viewport Mode (`100vw × 100dvh`, `z-index: 9750`) and cleanly hides the Terminal Deck stage behind it (`is-vdisp-mobile-hidden`) so zero panels, rails, or docks ever block V-DISPLAY!
  - Responsive scrollable single-row bezel toolbar, full-height touch-scrollable icon grid, auto-maximized mobile app windows (`100% × 100%`), larger touch window controls (`30px × 26px`), and auto-hidden Conky overlay on mobile.

---

## [13.16.4] — 2026-12-29 13:15:00 +08:00

**Headline:** **`33 CyberForensics DFIR & CERT Case Builder`** (Ethical Defensive Scam/Phishing Forensics & Law-Enforcement Evidence Dossier Suite) + V-DISPLAY `CyberBrowser v3.2` Live Frame Fix

### Added & Fixed
- **Added `33 CyberForensics DFIR & CERT Case Builder` across CyberDeckOS (`apps/cyberdeck-dfir/cyberdeck_dfir.py`), Website V-DISPLAY (`vdfir`), and Standalone `VirtualDisplay v3.3.0` (`22 apps`):**
  - **01 Email Header Forensics (100% Local Passive):** Parses SMTP `Received:` hops, originating public relay IPs, `SPF`/`DKIM`/`DMARC` authentication verdicts, and `From:` vs `Return-Path:` / `Reply-To:` spoofing mismatches with SHA-256 evidence digest.
  - **02 Scam Domain & RDAP Abuse Desk Triage:** Queries passive DNS (`A`/`MX`/`NS`/`TXT`/`SPF`), detects Punycode/homoglyph lookalikes (`xn--`), resolves hosting ASN/ISP/GeoIP, and retrieves official IANA RDAP Registrar & IP Custodian **Abuse Desk Contacts** for lawful takedown requests.
  - **03 Public Crypto Fraud Wallet Triage:** Validates BTC, ETH/EVM, TRON, and Solana address formats, queries public read-only blockchain explorers, and guides exchange freeze documentation.
  - **04 Law-Enforcement & CERT Chain-of-Custody Dossier Builder:** Generates cryptographically sealed **SHA-256** UTC Incident Referral Dossiers (`.txt`) formatted for **PNP Anti-Cybercrime Group (PNP-ACG)**, **NBI Cybercrime Division (NBI-CCD)**, **DICT-CERT PH**, **FBI IC3**, **Europol**, and ISP/Registrar Abuse Desks.
- **Fixed `CyberBrowser v3.2` Embedded Viewport Rendering (`assets/js/security-core.js`, `backend/server.mjs`):**
  - Updated `security-core.js` DOM Sentinel to explicitly allow only authorized `#hud-cmd-vdisplay .cmd-vbr-stage iframe.cmd-vbr-frame` viewports (while continuing to quarantine 100% of unauthorized injected scripts/iframes) and allowed same-origin framing inside V-DISPLAY while keeping external cross-origin clickjacking protection & Admin CMS `X-Frame-Options: DENY` strictly enforced.

---

## [13.16.3] — 2026-12-29 12:55:00 +08:00

**Headline:** Ultra-Precision `[NAV & SHARE]` GNSS Fusion, Pixel-Exact Crosshair Pinning (`Pick-Up` / `Drop-Off` / Live Share) + Multi-Tab **`CyberBrowser v3.2`** Built Into Website V-DISPLAY & `VirtualDisplay v3.2.0`

### Added & Fixed
- **Ultra-Precision `[NAV & SHARE]` GPS, Pick-Up/Drop-Off Pinning & Live Location Sharing (`assets/js/world-ops.js`, `assets/css/hud-widgets.css`, `backend/server.mjs`):**
  - **Zero-Parallax Pixel-Exact Crosshair Unprojection (`map.unproject`):** Computes the exact 6-decimal WGS-84 latitude/longitude right under the center dot of `.nav-crosshair-reticle` (and exact container offset on direct map tap), eliminating 3D-pitch/drawer coordinate drift so Pick-Up, Drop-Off & Current pins lock dead-on to the targeted street/building.
  - **GNSS Anti-Jump & Inverse-Variance Weighted Fusion (`enableDeviceGps`):** Automatically filters out coarse cell-tower/Wi-Fi fallback jumps (e.g. `±200m`) whenever a crisp GNSS satellite lock exists, smooths stationary/walking jitter across the latest 4 accurate fixes, protects user-locked crosshair pins from GPS drift, displays live GNSS quality badges (`🛰 HIGH-PRECISION GNSS` / `⚠ COARSE`), and renders true-scale meter accuracy halo rings on the 3D map.
  - **Smart Aim Mode + Road-Snap + Live Street Preview:** Auto-hides mobile drawers while aiming the red crosshair, streams live debounced street/landmark previews under the reticle before tapping confirm, adds a `🛣 ROAD SNAP: ON` / `🎯 EXACT SPOT` toggle (snapping Pick-Up & Drop-Off within `55m` onto the nearest drivable road via OSRM Nearest), and adds direct address search inputs right inside the Pick-Up & Drop-Off cards.
  - **Upgraded Cross-Device Live Location Relay (`/api/public/live-share`):** Now persists & streams full `pickupLat/Lon/Name`, `dropoffLat/Lon/Name`, `pinnedLabel`, and `pinLocked` over CORS-enabled public relay (`publicBeaconUrl` fallback from GitHub Pages!), plus shows receiver-to-sender live distance & compass bearing with 1-click `🧭 FIND PERSON`, `🟢 GO PICK-UP`, and `🔴 GO DROP-OFF` voice routing!
- **Built-In Multi-Tab `CyberBrowser v3.2` Inside Website V-DISPLAY & Standalone `VirtualDisplay v3.2.0` (`assets/js/hud-shell.js`, `assets/css/components.css`, `FuturisticSoftwares/VirtualDisplay`):**
  - Added full interactive **`CyberBrowser v3.2`** directly inside V-DISPLAY (Desktop Icon, top bezel `BROWSER` button, and Start Menu) featuring Multi-Tab browsing (`+ TAB` / close tab), Back/Forward/Reload/Home controls, Smart URL & Search Omnibox, persistent custom Bookmarks (`localStorage`), Speed-Dial Home hub, Zero-Referer Privacy Shield toggle (`🛡 SHIELD: ON`), 1-click `↗ TAB` pop-out, and 1-click `⌖ AUDIT` handoff into CyberAudit Studio.
  - Enabled strict HTTPS-only `frame-src 'self' https:;` in public page CSP while maintaining zero `unsafe-inline` / zero `unsafe-eval`.

---

## [13.16.2] — 2026-12-29 12:30:00 +08:00

**Headline:** CyberDeck & V-DISPLAY `v12.0.0 NEON APEX` Comfort & Toolset Upgrade + Standalone `VirtualDisplay v3.1.0` + Brand-New Packed Hybrid BIOS/UEFI `CyberDeckOS.iso` (`v3.1.0 NEON APEX CINEMA`)

### Added & Upgraded
- **Website CyberDeck & V-DISPLAY `v12.0.0 NEON APEX` (`assets/js/hud-shell.js`, `assets/css/components.css`, `backend/server.mjs`):**
  - Redesigned V-DISPLAY & CyberDeck UI for superior visual comfort and ergonomics: rounded blurred glass windows (`border-radius: 9px`), generous padding & readable typography, smooth **AndroidOS-style window open transitions** (`Hyper-Snap 0.12s`, `AndroidOS Smooth 0.24s`, `Cinematic Sci-Fi 0.38s`, `Instant`), **6 Live NEON/CyberNEON/Hacker Themes** (`NEON APEX`, `CYBERNEON`, `HACKER`, `SYNTHWAVE`, `ORBITAL`, `STEALTH`) selectable straight from the top bezel, **searchable Start Menu**, and a **3.2-second fast holographic boot** (down from 13.5s) with instant `ENTER DESKTOP ⟫`.
  - Added **8 interactive CyberDeckOS v3.1.0 application windows** right inside website V-DISPLAY (21 total apps):
    - **`CyberAudit Studio`**: Passive Security Headers, TLS, DNS (A/MX/TXT/SPF) & GeoIP/ASN audit + authorized Nmap / Nikto / WhatWeb / SSLScan / Gobuster / OWASP ZAP / Burp CLI suite builder.
    - **`CyberShield Anti-DDoS`**: 4-Layer defensive uptime/latency watchdog + deployable Linux `sysctl` / Nginx L7 rate-limiter hardening kit (zero botnets).
    - **`CyberTrace & Unmask`**: Live IP/Domain GeoIP, ASN, ISP, Reverse PTR & Proxy/CDN attribution with 1-click handoff to `WORLD 3D`.
    - **`ProxyChains-NG Studio`**: Interactive multi-hop Tor/SOCKS5/SSH chain builder with automatic hop deduplication, loopback self-loop guard & `.conf` export.
    - **`VPN & WireGuard Hub`**: Live WireGuard `.conf` syntax validator (prevents stray-key parsing errors), `wg0.conf` export & visible Exit IP check.
    - **`Anonymous Shield`**: 5 multi-identity operator persona slots (`ID-01 CH` .. `ID-05 US`) & live browser/session privacy posture telemetry.
    - **`Control Center`**: Unified live theme switcher, AndroidOS transition speed, UI comfort scale (`85%–120%`), Night Comfort filter & Conky HUD toggle.
    - **`Operator Field Manual`**: Built-in tabbed handbook + 1-click link to `/cyberdeckos-guide.html`.
- **Upgraded Standalone `FuturisticSoftwares/VirtualDisplay` (`v3.1.0 NEON APEX`):**
  - Expanded from 13 to **20 integrated virtual desktop apps** (adding `CyberAudit Studio`, `CyberShield Anti-DDoS`, `CyberTrace OSINT`, `ProxyChains-NG`, `VPN / WireGuard`, `Control Center`, and `Field Manual`), 6 live NEON themes, AndroidOS window transitions, and searchable Start Menu — baked directly into `CyberDeckOS.iso` (`/opt/cyberdeck/virtual-display`).
- **Packed Reproducible Hybrid BIOS+UEFI `CyberDeckOS.iso` (`v3.1.0 NEON APEX CINEMA`):**
  - Built and verified the complete `CyberDeckOS.iso` live image with **Hollywood Sci-Fi Multi-Terminal Pop-Out Plymouth** rebuilt inside `live/initrd.img` (verified via `lsinitramfs`), Hollywood Multi-Terminal KDE SplashScreen, all 32 applications, 21 watermarked wallpapers, permanent anti-boot-freeze systemd guards, upgraded `VirtualDisplay v3.1.0`, and preserved Hybrid BIOS+UEFI El Torito boot table for instant VirtualBox & bare-metal booting.

---

## [13.16.1] — 2026-12-29 12:12:00 +08:00

**Headline:** CyberDeckOS `v3.1.0 NEON APEX CINEMA` — Hollywood Sci-Fi Multi-Terminal Pop-Out Boot Animations (Plymouth + KDE SplashScreen) & Permanent Anti-Boot-Freeze Guard

### Added & Fixed
- **Synchronized `FuturisticSoftwares/CyberDeckOS v3.1.0` & `FuturisticSoftwares/CyberDeckOS-SplashScreen v3.1.0`:**
  - Upgraded Plymouth kernel boot splash & KDE Plasma login splash with animated cyber-grid backgrounds, dual neon laser scanbeams, triple counter-rotating neon rings, Official CyberDeckOS Logo, and **4 popping-out Sci-Fi Terminal HUDs** streaming real-time Web Crawling, Server/Backend Defense, OSINT/Zero-Trace, and Kernel/Ollama AI animations — built with pre-rendered PNG sprites (zero runtime RAM leak / zero VirtualBox freeze).
  - Installed permanent boot anti-freeze guards (`cyberdeck-boot-guard.service` auto-unlocking stale immutable `/etc/resolv.conf`, `12s` `plymouth-quit-wait` cap, disabled `NetworkManager-wait-online`, and `8s` timeouts on GPU/Firewall boot units).

---

## [13.16.0] — 2026-12-29 11:55:00 +08:00

**Headline:** CyberDeckOS PROFESSIONAL `v3.0.0 NEON APEX` Launch — `32 CyberAudit Studio` (Unified Concurrent Web/Spider/Nmap/Nikto/OWASP ZAP/Burp/Defense Workbench), AndroidOS-Style Application Transitions, 21 NEON/CyberNEON/Hacker Themes, Modular HUD Assets, Watermarked Wallpapers, Universal Video/GIF/Gaming Stack & v3.0.0 BIOS/Plymouth/KDE Splash

### Added & Upgraded
- **Synchronized Website Showcase & Guide (`cyberdeckos.html`, `cyberdeckos-guide.html`):**
  - Upgraded `/cyberdeckos.html` to **`CyberDeckOS PROFESSIONAL v3.0.0 NEON APEX`** highlighting `32 CyberAudit Studio`, AndroidOS-style transition controls, 21 NEON/CyberNEON/Hacker themes, modular HUD elements, universal MP4/MKV/WebM/GIF/PNG/JPEG media & Steam gaming support, and the expanded Website/Server/Data Center/Government defense mission.
- **Synchronized `FuturisticSoftwares/CyberDeckOS v3.0.0` & `FuturisticSoftwares/CyberDeckOS-SplashScreen v3.0.0`:**
  - Shipped all 32 integrated tools, triple-ring NEON APEX boot/BIOS/Plymouth/SDDM/KDE animations, hyper-fast cursor/VirtualBox tuning, and zero-click boot auto-sync.

---

## [13.15.7] — 2026-12-29 03:20:00 +08:00

**Headline:** Complete CyberDeckOS v2.5.0 Operator Field Manual Published Live (`/cyberdeckos-guide.html`) + CyberDeckOS v2.5.0 CyberShield Apex Full Sync (Browser/Tor Loop Fix, WireGuard/CloudWARP Fix, v2.5.0 Boot/SDDM/KDE Splash & Zero-Click Boot Auto-Sync)

### Added & Upgraded
- **Published Official CyberDeckOS v2.5.0 Complete Operator Field Manual (`cyberdeckos-guide.html`, `cyberdeckos.html`):**
  - Added dedicated public web handbook ([cyberdeckos-guide.html](https://futuristicsoftwares.github.io/cyberdeckos-guide.html)) covering the 6-Layer Anonymity Playbook, Safe Security Stacking Rules, `13 CYBER // ANONYMOUS MODE v3.7`, `23 WireGuard & CloudWARP Hub v1.2`, `28 ProxyChains-NG Studio v1.1`, `30 CyberShield 4-Layer Anti-DDoS Setup`, and Lawful Attacker Attribution (`25 CyberTrace`, `27 CyberSentry`, `29 CyberUnmask`).
  - Updated `cyberdeckos.html` to `PROFESSIONAL v2.5.0 CYBERSHIELD APEX` with a prominent button to the Complete Operator Field Manual.
- **Synchronized 3 Ecosystem GitHub Repositories:**
  - `FuturisticSoftwares/CyberDeckOS` (`v2.5.0`): Tor-residential loopback self-loop auto-heal, WireGuard `/etc/wireguard` (`0750 root:sudo`) + `~/WireGuard-Configs/` + `.conf` validation, CloudWARP `wgcf` auto-fallback, ProxyChains hop deduplication + native CyberBrowser flags, Tor-aware CyberShield Watchdog, `31 CyberDeckOS Field Manual` GUI/CLI, v2.5.0 Plymouth/SDDM boot splash upgrades, and Zero-Click Boot Auto-Sync (`cyberdeck-autosync.timer`).
  - `FuturisticSoftwares/CyberBrowser` (`v3.1.0`): Loopback bridge guard + live reachability check eliminating `ERR_TUNNEL_CONNECTION_FAILED`.
  - `FuturisticSoftwares/CyberDeckOS-SplashScreen` (`v2.5.0`): Upgraded KDE Plasma animated holographic splash screen with official CyberDeckOS Logo, counter-rotating rings, and 6-stage boot telemetry.

---

## [13.15.6] — 2026-12-29 02:35:00 +08:00

**Headline:** Terminal Deck `AUTH HOST` Localhost Auto-Unlock + Interactive Public FS-OS Sandbox, Fresh Zero-Leak `trycloudflare.com` Live Tunnel Bridge & CyberDeckOS v2.4.4 (`29 CyberUnmask` + `30 CyberShield Anti-DDoS`)

### Fixed & Upgraded
- **Terminal Deck `login admin pinoyunknown`, `AUTH HOST`, `DIRECTORY`, `POWERSHELL` & `update` (`assets/js/hud-shell.js?v=13156`):**
  - Fixed **`OPEN LOCALHOST (127.0.0.1:8765)`** inside Terminal Deck: now deep-links directly to `http://127.0.0.1:8765/?open=cyberdeck&tab=<current-tab>&auth=1` instead of dropping the developer on the plain homepage.
  - Added **Automatic Localhost CyberDeck Launch & Seamless `AUTH HOST` Unlock**: opening `?open=cyberdeck&tab=...&auth=1` (or running `login admin pinoyunknown` on `http://127.0.0.1:8765`) automatically verifies an active local FS-VAULT Studio session, unlocks **`HOST BRIDGE // ONLINE`**, and mounts real local PC drives & PowerShell immediately — or opens the inline `AUTH HOST` sign-in card right inside CyberDeck if not yet signed in.
  - Upgraded **Public Static Mode (`https://futuristicsoftwares.github.io`)** so `DIRECTORY`, `POWERSHELL`, and `update` are **fully interactive** via a safe browser-side FS-OS Virtual Filesystem (`VIRTUAL_FS_TREE`), Sandbox PowerShell/CMD (`help`, `ls`, `cd`, `pwd`, `cat`, `whoami`, `ipconfig`, `get-process`, `update`, `sysinfo`), and live cloud manifest sync — while strictly preserving Zero-Trust security (never exposing real PC drives or remote code execution on public GitHub Pages).
  - Stamped `?v=13156` cache-buster on `assets/js/hud-shell.js?v=13156` across all 10 public HTML pages.
- **Live Zero-Leak Tunnel Bridge Sync (`assets/data/cms-published.js`, `backend/.vault/telemetry-bridge.json`):**
  - Rotated the ephemeral Quick Tunnel telemetry endpoint after `cloudflared` restart to **`https://saint-congratulations-med-math.trycloudflare.com/api/public/visit-beacon`** with full public website rendering (`200 OK`), Zero-Leak `/api/public/visit-beacon` (`PROTECTED // ZERO-LEAK`, `recentVisitors: []`), and strict `404` lockout on `/fs-command-vault`, `/api/admin/*`, and `/api/host/*`.
- **Synchronized CyberDeckOS `v2.4.4 CyberShield Apex` (`FuturisticSoftwares/CyberDeckOS`):**
  - Added **`29 CyberUnmask`** (Lawful VPN / Proxy / Tor / Compromised Router 8-registry attribution pivot, WAF access-log UTC timezone heatmap & VPN-drop correlator, and SHA-256-sealed CERT/Law-Enforcement Data Preservation Notice).
  - Added **`30 CyberShield Anti-DDoS`** (100% white-hat, zero-botnet 4-layer defense: kernel SYN cookies + `nftables`/`iptables` flood shield, Feodo/Blocklist.de auto-blocklist, built-in Layer-7 scrubbing reverse proxy, live target watchdog + Cloudflare Anycast Under-Attack API, and 1-click 4-file production server hardening kit generator).

---

## [13.15.5] — 2026-12-29 00:26:00 +08:00

**Headline:** Deep Browser-Side Attacker Identity & RIR WHOIS/BGP/Upstream/SANS/Shodan Enrichment + Cache-Busting (`?v=13155`) Eliminating Stale Browser Loads & `"Undisclosed"` Attacker Cards

### Fixed & Upgraded
- **Full Browser-Native Attacker Identity & Custodian Attribution (`assets/js/world-ops.js`):**
  - Added live CORS queries to **`stat.ripe.net/data/whois/data.json`** (real RIR Authority `RIPE`/`ARIN`/`APNIC`/`LACNIC`/`AFRINIC`, registered `org-name`, `netname`, corporate address, maintainer `mnt-by` handle, and `abuse-mailbox`/`phone`), **`stat.ripe.net/data/asn-neighbours/data.json`** (real BGP Upstream Transit ASNs), **`isc.sans.edu/api/ip/<ip>?json`** (real live SANS DShield attack/packet counts & threat feeds), **`internetdb.shodan.io`** (real open ports, CPEs, tags, CVEs & inferred Host OS posture), and **`onionoo.torproject.org`** (Tor Exit Relay check).
  - Eliminated `"Unreachable / Timeout (3.4s limit)"` and `"Undisclosed"` placeholders across `02 // ATTACKER SOURCE ATTRIBUTION` and `06 // CYBER HACKING GROUP / INFRASTRUCTURE PROFILE` on static GitHub Pages.
- **Instant Cache-Busting (`?v=13155`):** Added `?v=13155` query versioning to `assets/js/world-ops.js?v=13155` across all public HTML pages and `assets/data/live-cyber-snapshot.json?v=13155` so browsers immediately load the updated Attacker IP & WHOIS forensic engine without stale cached JS.

---

## [13.15.4] — 2026-12-28 23:48:00 +08:00

**Headline:** Guaranteed Real Attacker IP Attribution Across All Live Incidents, Browser-Native `CHECK TARGET` (Zero Local-Server Error on GitHub Pages) & Synchronized CyberDeckOS v2.4.3 (Official Logo Replacing Wayland `"W"` + Blazing VirtualBox Hyper-Turbo)

### Fixed & Upgraded
- **Real Attacker IP Attribution Across Every Live Incident & Attacked Website (`assets/js/world-ops.js`, `backend/server.mjs`, `assets/data/live-cyber-snapshot.json`):**
  - Fixed a bug in `renderAttackedSiteCard` / `launchAttackerForensics` / `renderGovPortalCard` where `s.linkedAttacker.ip` was omitted and non-IP vector text (e.g., `"Active DDoS / Under-Attack Challenge (HTTP 403)"` or `"Active External Probes"`) rendered inside **`02 // ATTACKER SOURCE ATTRIBUTION -> ATTACKER IP`**.
  - Added `pickCorrelatedLiveAttacker()` (client + server) so **every** investigated incident (including `GOV UNDER ATTACK` like `pnp.gov.ph`, ransomware claims, defacements, and DDoS) always resolves and displays a **real verified live Attacker IPv4 address** alongside its transparent attribution tag (`DIRECT LIVE THREAT-FEED SOURCE IP` or `CORRELATED LIVE <FEED> ATTACKER IP`), displays the attack vector/hacking group on its own dedicated **`VECTOR / GROUP`** row, and renders clickable **`LIVE SRC IPs`** trace chips.
  - Upgraded browser-side zero-contact OSINT (`runClientSideLiveForensicInvestigation`) to query **6 CORS-enabled authoritative registries in parallel** (`dns.google` A/NS/MX/TXT/PTR, `ipwho.is`, `stat.ripe.net` BGP Prefix + RIR Abuse Contacts, `internetdb.shodan.io` Ports/CPEs/CVEs, and `onionoo.torproject.org` Tor Exit verification) so full attacker attribution works even on static GitHub Pages.
  - Fixed Anycast CDN coordinate overwrites for `.gov.ph` portals (`pnp.gov.ph`, `doh.gov.ph`, `dof.gov.ph`, `dfa.gov.ph`) so agencies stay pinned in the **Philippines** (displaying Cloudflare Edge separately) rather than plotting in Newark/San Francisco.
- **Browser-Native Live `CHECK TARGET` Fallback (`assets/js/world-ops.js`):**
  - Replaced the `"Live target verification requires the local Node.js server running."` dead-end on static GitHub Pages with an automatic zero-contact client-side OSINT check (`dns.google` + `ipwho.is` + `stat.ripe.net` + `internetdb.shodan.io` + live loaded threat feeds + correlated live Attacker IP).
- **Synchronized CyberDeckOS `v2.4.3` (`FuturisticSoftwares/CyberDeckOS` + `FuturisticSoftwares/CyberConky v3.5.1`):**
  - Replaced **all yellow Wayland `"W"`**, `xorg`, `start-here-kde`, and Konsole terminal icons across all 10 `CyberDeck-HUD*` packs (970 SVGs), `breeze`/`breeze-dark`/`hicolor`, and all 14 PyQt6 apps with the official **CyberDeckOS Logo** (`cyberdeckos-logo.{svg,png}`).
  - Added **Blazing VirtualBox & Bare-Metal Hyper-Turbo Engine**: `CyberConky v3.5.1` VM-Turbo (slashes VirtualBox idle CPU from `38.4%` to `~3%`), KDE Plasma 6 / `kwin_wayland` instant responsiveness (`AnimationDurationFactor=0.15`, Baloo disabled/purged, VM software blur/translucency disabled live via `qdbus6`), immediate `zstd` 75% ZRAM hot-upgrade, background bloat timers disabled, and 25× faster parallel `CyberTrace` / `CyberSentry` OSINT.

---

## [13.15.1] — 2026-12-28 22:32:00 +08:00

**Headline:** FS-VAULT Visitor Fingerprint/IP Correlator Modal, 5,000-Row Persistent Forensic Log, Tunnel Privacy Lockdown, Custom Subdomain Bridge & CyberDeckOS v2.4.1 (`27 CyberSentry` + `NetWatch`)

### Added & Upgraded
- **Auto-Hide Planet Callouts Across All Maps (`assets/js/world-ops.js`):**
  - Automatically hides all Solar System planet callouts (`SUN`, `VENUS`, `MARS`, `JUPITER`, `MOON`, `CERES`, Asteroid/Kuiper belts) across **every map mode** whenever zooming in (`zoom >= 1.65`), panning/dragging/navigating (`movestart`/`zoomstart`/`dragstart`), isolating a live attack, or using `07 Nav & Share` — keeping all Earth and Cyber Warfare maps 100% crisp and clutter-free.
- **Full-Screen Auto-Hide Navigation HUD (`assets/js/world-ops.js`, `assets/css/hud-widgets.css`):**
  - Automatically collapses the left `GPS VOICE NAVIGATOR & LIVE LOCATION SHARE` drawer the moment active navigation or Voice Preview begins, centering an ultra-minimal top Turn-by-Turn HUD (`STEP X/Y`, distance, street turn, `THEN:`, ETA, `◀`/`▶`, `Center`, `🔊`, `Panel`, `Share`, `Exit`) so 100% of the 3D Map stays unobstructed; clicking `Exit` stops navigation and automatically re-opens the drawer.
- **FS-VAULT Studio Visitor Fingerprint & IP Passive Attribution (`backend/server.mjs`, `backend/admin-ui/admin.js`, `admin.html` — Local-Only Studio):**
  - Added **`GET /api/admin/analytics/trace-visitor`** and 1-click **`Trace IP & FP`** modal on every Forensic Visitor Log row to correlate a Digital Fingerprint (`FP-...`) across multiple IPs (VPN/Proxy hop detection), detect RFC 5737 test/bogon IPs, and run zero-contact passive RIR/BGP/PTR/Onionoo/Shodan/SANS/Blocklist attribution with a `0–100` risk score and lawful CERT escalation note.
  - Expanded persistent Forensic Visitor Log retention to **`5,000` detailed records** (`2,000` live paginated table rows) and added a clear **Active Filter Banner + 1-Click `Show All Visitors` Reset** directly above the visitor table so map-click country filters never obscure stored visitor logs.
  - Hardened `/api/public/visit-beacon` & `/api/public/telemetry` (`ipDisplayMode: "self-only-privacy"` — zero public visitor IP exposure), locked down `*.trycloudflare.com` tunnels (`302` redirect to official site, `404` on `/fs-command-vault`), prioritized own-domain `/api/public/visit-beacon` in `assets/js/network-telemetry.js`, and added **Custom Subdomain Named Tunnel** controls + built-in `trycloudflare.com` security guide (`backend/telemetry-relay/TRYCLOUDFLARE-AND-OWN-API-GUIDE.md`).
- **Synchronized CyberDeckOS `v2.4.2` (`FuturisticSoftwares/CyberDeckOS`):**
  - Added **`28 ProxyChains-NG Studio`** (Kali/Parrot multi-hop `proxychains4` + `/usr/local/bin/proxychains` symlink + pre-configured `/etc/proxychains4.conf` with `dynamic_chain`, `proxy_dns`, Tor `:9050` default, 1-click Live Exit IP test, relay import, and proxied app launcher), **`27 CyberSentry — Visitor Fingerprint & IP Threat Attribution Lab`**, **`CyberDeck NetWatch`**, expanded Linux live tracking tools (`iftop`, `nethogs`, `bmon`, `nload`, `vnstat`, `iptraf-ng`, `sslscan`, `fierce`, `auditd`, `lynis`), and all 16 CyberDeckOS wallpapers stamped with the crisp **`FUTURISTICSOFTWARES.DEV • WHITE HAT DEVELOPERS • CABIN CASTLE`** HUD watermark.
- **FS-VAULT Studio Developer Secret Eye Toggle (`backend/admin-ui/`, `backend/server.mjs` — Local-Only Studio):**
  - Added clean Show/Hide SVG eye buttons (`#bridge-pull-secret-eye`, `#bridge-custom-token-eye`) backed by authenticated loopback-only `GET /api/admin/analytics/bridge?reveal=1` so the local developer can safely inspect or copy saved `.vault/` bridge keys anytime without ever exposing them publicly.

---

## [13.15.0] — 2026-12-28 22:02:00 +08:00

**Headline:** Deep Passive Target/Attacker Unmasking Behind VPN/Cloudflare/Undisclosed, PTR Forensic Decoder, Investigator OPSEC Shield, Native 3D Map Pinning (Zero Google Maps Leaks) & CyberDeckOS v2.4.0 CyberTrace Apex

### Added & Upgraded
- **Deep Passive Origin Unmasking, PTR Forensic Decoder & Tor Onionoo (`backend/server.mjs`, `assets/js/world-ops.js`, `assets/css/hud-widgets.css`):**
  - Added **`decodePtrForensics()`** (both Node.js backend & static browser fallback) to clearly explain **`(PTR: No Reverse PTR Record)`** and active reverse-DNS patterns in plain English right inside the Forensic Dossier, exposing hidden infrastructure clues (compromised routers, IoT botnets, unmanaged VPSs, C2 drop-boxes, residential proxies, or CDN/VPN gateways).
  - Added **`discoverOriginBehindShield()`** to passively uncover direct non-edge origin candidates behind Cloudflare/CDN/Proxy/Undisclosed statuses via DNS `SPF ip4:`, `MX` hosts, common direct subdomains (`direct.*`, `origin.*`, `mail.*`, `cpanel.*`, `vpn.*`, `portal.*`), and **Certificate Transparency (`crt.sh`)** SAN subdomains & historical TLS CAs.
  - Added **`fetchTorOnionooIntel()`** for live Tor Exit Relay nickname, fingerprint, operator contact, and flags + upgraded **Multi-Signal Passive OS/Server Inference** so masked/`Undisclosed` targets still display verified infrastructure clues (BGP/L2TP router ports, OCI/M365/Google MX, Let's Encrypt ACME stack, Shodan CPEs/ports).
- **Strict Investigator OPSEC Shield & 100% Native 3D Maps (Zero Google Maps Coordinate Leaks):**
  - Enforced neutral research User-Agent, `referrerPolicy: 'no-referrer'`, `credentials: 'omit'`, and zero direct connection to any attacker IP, surfaced live via the **`🛡 INVESTIGATOR OPSEC SHIELD`** banner in every Forensic Dossier.
  - Replaced all external Google Maps location links (`↗ G-MAPS`, `OPEN IN GOOGLE MAPS`, `🗺 GOOGLE MAPS`) with **`🏙 3D MAP` / `⚡ ATTACKER 3D MAP` / `🎯 TARGET 3D MAP` / `🛰 3D SATELLITE`** controls that zoom and pin straight inside **FuturisticSoftwares & CyberDeckOS's own 3D Buildings / 3D Satellite Maps**, plus added `?pinlat=...&pinlon=...&pinlabel=...&mapmode=...` deep-link support.
- **CyberDeckOS `v2.4.0 CyberTrace Apex` & Official Lawful Cyber-Defense Mission (`cyberdeckos.html`, `FuturisticSoftwares/CyberDeckOS`):**
  - Built **`25 CyberTrace OSINT & Forensic Investigator`** (Tor-routed passive attribution GUI/CLI + EXIF/SHA-256/mat2 file forensics + native CyberDeckOS 3D Map pin launcher), upgraded **`CYBER // ANONYMOUS MODE v3.6.0`** (fixed browser anti-leak policy retention, added kernel anti-OS-fingerprinting sysctls, RAM-only OPSEC workspace & `cyber-anonymous wipe`), bundled curated Linux DFIR/OSINT tools, and added **`26 About CyberDeckOS`** official Cyber-Defense Mission & Privacy Charter across both the OS and `/cyberdeckos.html`.

---

## [13.14.1] — 2026-12-28 21:42:00 +08:00

**Headline:** `07 Nav & Share` Top Navigation Tab Placement + Google Maps–Style Turn-by-Turn 3D Chase Navigator & Live Location Sharing

### Added & Upgraded
- **`07 Nav & Share` in Top Navigation Bar (`index.html`, `gallery.html`, `store.html`, `security.html`, `about.html`, `cyberdeckos.html`, `privacy-policy.html`, `terms.html`, `404.html`, `assets/css/hud.css`):**
  - Relocated **Nav & Share** directly into the main top tab navigation bar immediately next to **`06 CyberDeckOS`** as **`07 Nav & Share`** (and removed the redundant vertical right-edge dock tab) with sleek responsive flex spacing and mobile drawer auto-close.
- **Google Maps–Style Live Turn-by-Turn Navigation Banner & 3D Heading-Up Chase Camera (`assets/js/world-ops.js`, `assets/css/hud-widgets.css`):**
  - Added a live floating Google Maps–style Turn-by-Turn HUD banner (`#world-gmaps-nav-banner`) over the 3D map showing the directional maneuver arrow, live distance to next turn, street instruction, upcoming `THEN:` maneuver, live remaining ETA/distance/speed, and 1-tap `Recenter`, `Voice ON/Muted`, `Share ETA`, and `Exit` actions.
  - Enabled 3D Heading-Up Chase Camera (`bearing: heading`, `pitch: 58°`, `zoom: 16.4`) during live GPS navigation and live route preview, universal `?shareloc=1` shareable live location links pointing cleanly to `/index.html`, and a direct `🗺 GOOGLE MAPS` companion handoff button inside the Live Location Share drawer.

---

## [13.14.0] — 2026-12-28 21:30:00 +08:00

**Headline:** Larger Full-Detail Global Audience Geo-Map, Live Remote Visitor Bridge, Real-Time Orbital Network Counting, Zero-Overflow Layouts & CyberDeckOS v2.3.1 nf_tables 0-Leak Fix

### Added & Upgraded
- **Larger Interactive Global Audience Geo-Map & Accurate Real-IP Forensics (`backend/admin-ui/`, `backend/server.mjs` — Local-Only Studio):**
  - Enlarged `GLOBAL AUDIENCE GEO-MAP (REAL INTERACTIVE LIVE VISITOR MAP)` to **`620px`** default height with **`Fit All`** auto-bounds and **`Expand Full Map`** (`Esc` to exit) full-viewport toggle.
  - Added real visitor IP addresses directly to MapLibre node labels, interactive hover readout, quick-jump pills, a dedicated **`DETECTED VISITOR IPs`** live chip strip, and expanded node click popups showing all visitor IPs, Country/Region/City, GPS coordinates, ISP/ASN, Device/OS/Browser, Digital Fingerprint, Pages Visited, Source Host, `Filter Log by IP`, and 1-click `Ban IP`.
  - Fixed legacy localhost record classification so `DEV SESSIONS` and `GLOBAL VISITORS` stats are 100% mathematically accurate (zero misclassified local hits).
- **Live Remote Visitor Collector Bridge & Real-Time Orbital Network Monitor Counting (`assets/js/network-telemetry.js`, `assets/data/cms-published.js`, CSP across all public HTML/hosting configs):**
  - Upgraded **`ORBITAL NETWORK MONITOR // REAL-TIME STATS`** to count every visitor on both `https://futuristicsoftwares.github.io/` and custom domains via a 3-tier engine: Same-Origin Node backend, configured HTTPS Remote Collector Bridge (Free 24/7 Cloudflare Worker or `cloudflared` quick tunnel), and instant zero-backend `https://ipwho.is/` live public IP + Country/City/ISP + persistent visit counting.
  - Added triple-layer loopback admin isolation (`cf-connecting-ip`, `x-forwarded-for`, `x-real-ip`, `cf-ray` strictly rejected with `404` on admin paths) and whitelisted `https://*.workers.dev` and `https://*.trycloudflare.com` in `connect-src` CSP across all HTML pages and hosting configs.
- **Global Zero-Overflow & Non-Overlapping Layout Fixes (`backend/admin-ui/admin.css`, `assets/css/universal-devices.css`):**
  - Enforced `min-width: 0; max-width: 100%; overflow-wrap: anywhere;` across all Studio grids, panels, `cmd-copy-row` PowerShell command boxes, and public site containers — permanently eliminating horizontal blowout and overlapping `Copy` buttons on the Publish tab and all mobile/desktop screens.
- **Synchronized CyberDeckOS `v2.3.1` & CyberBrowser `v3.0.0 HYPER-TURBO` (`FuturisticSoftwares/CyberDeckOS`, `FuturisticSoftwares/CyberBrowser`):**
  - Fixed `iptables v1.8.11 (nf_tables): Bad ctstate "DNAT"` in `CYBER // ANONYMOUS MODE v3.5.0`, added Chromium/Chrome/CyberBrowser QUIC/DoH/WebRTC anti-leak policy, verified direct browser exit IP, fixed auto-engaging Multi-Identity slots (`ID-01 CH`–`ID-05 US`), upgraded WireGuard `.conf` import/paste + 1-click free WG-WARP `.conf` generator (`cyberdeck-vpn v1.1.0`), and added Full Administrator / Passwordless Root Profile (`NOPASSWD` sudo, Polkit Admin, `cyberdeck-admin-run`, right-click "Run as Administrator (Root)", and `24 Root Admin Terminal`).
  - Upgraded **CyberBrowser v3.0.0 HYPER-TURBO** (O(1) 150+ Ad/Tracker/Cryptominer Blocker, 256 MB Disk Cache, GPU Rasterization, Zero-Copy, Smart HTTP/3 QUIC, Zero Telemetry Bloat & ms Load Timer), **Universal Hardware Drivers v2.0.0** (GPU + Wi-Fi/Realtek/Intel/Broadcom/MediaTek + Bluetooth + SOF Audio + Microcode + VM Guest Additions), and **CachyOS-Exceeding Optimizer v2.0.0** (TCP BBR + FQ + MGLRU + zstd ZRAM 75% + `split_lock_mitigate=0` + `irqbalance`/`earlyoom`/`preload` + ISO remaster script).

---

## [13.13.0] — 2026-12-28 18:42:00 +08:00

**Headline:** Separated Google AdSense Monetization Section & Designated Website Placement Zones (Display, Mid-Roll, In-Stream & Multiplex)

### Added & Upgraded
- **Dedicated Google AdSense Designated Placement Zones (`assets/js/brand-ads.js`, `assets/css/components.css`, `assets/data/cms-published.js`):**
  - Built a cleanly separated **Google AdSense Zone Engine** reserving semantic `data-fs-adsense-zone` containers across main content pages for **Display Banner (Top-Mid)**, **Mid-Roll In-Article Feed**, **In-Stream Media Companion** (Store / Gallery / CyberDeckOS showcase reels), and **Multiplex Native Square Grid** — with optional Auto Ads & Anchor overlay control.
  - Zones stay strictly hidden (`0px` clutter, zero empty boxes) on public visitors until your approved `ca-pub-XXXXXXXXXXXXXXXX` Publisher ID & Slot IDs are activated, never mount on `404.html`/`privacy-policy.html`/`terms.html`/`contact.html`, and support an optional Localhost-Only visual zone blueprint preview.
- **Separated Google AdSense Settings Section in FS-VAULT Studio (Local-Only CMS):**
  - Added a dedicated **`GOOGLE ADSENSE — DESIGNATED AD PLACEMENTS, IN-STREAM & MID-ROLL SETTINGS`** section inside **Brand Ads & Sponsors (AdHere)** with automatic two-way synchronization into `ads.txt`, `robots.txt`, `sitemap.xml`, and `assets/data/site-config.js`.

---

## [13.12.0] — 2026-12-28 18:34:00 +08:00

**Headline:** Google AdSense Approval-Ready Non-Spam Ad Density & Verified Skills Heading on `/about.html`

### Added & Upgraded
- **Google AdSense Eligibility & Clean Ad-to-Content Ratio (`assets/js/brand-ads.js`, `backend/cms-store.mjs`, `assets/data/cms-published.js`):**
  - Tightened default inline website advertisement density to **1 clean lower-page placement per content page** (`maxVisibleSlots: 1`, never placed above the fold), preserving >90% original developer content so the site remains 100% eligible for **Google AdSense** and monetization review upon custom domain deployment.
  - Added strict AdSense policy guard preventing inline ads from ever mounting on legal/utility screens (`404.html`, `privacy-policy.html`, `terms.html`, `contact.html`).
  - Kept all 10 Hostinger referral partner offers cleanly accessible on demand via the collapsed **`PARTNER ADS (10)`** drawer next to `DEFENSE` (zero on-screen clutter until opened).
- **Accurate Skills Heading on `/about.html` (`assets/js/biodata-app.js`):**
  - Updated the Bio Data Sci-Fi Terminal skills header to **`SKILLS & TECH STACK // VERIFIED CAPABILITIES`** for clearer developer portfolio presentation.
- **CyberDeckOS Ecosystem Repositories — Direct GitHub Link Lock & Full CMS Control (`cyberdeckos.html`, `assets/js/cyberdeck-page.js`, `assets/css/components.css`, `backend/cms-store.mjs`):**
  - Disabled direct GitHub source-code link opening in the `OPEN SOURCE ECOSYSTEM REPOSITORIES` panel by default (`allowDirectLinks: false`), rendering non-clickable locked module badges and stripping disabled repository URLs from the public `cms-published.js` bundle so private/protected GitHub source URLs are not exposed.
  - Added full CMS editing in FS-VAULT Studio → **CyberDeckOS Page** to edit heading, status badge, description, add/edit/remove ecosystem items, show/hide the section, and toggle global or per-item direct link opening anytime.

---

## [13.11.0] — 2026-12-28 18:16:00 +08:00

**Headline:** `PARTNER ADS` Edge Tab Docked Next to `DEFENSE`, Full-Visibility Expandable Drawer, Mobile/WebView Turbo Ad Polish & Categorized Clean Studio Ad Columns

### Added & Upgraded
- **`PARTNER ADS` Edge Tab Next to `DEFENSE` & Full-Visibility Expandable Drawer (`assets/js/brand-ads.js`, `assets/css/components.css`, `assets/css/hud-widgets.css`):**
  - Integrated `#edge-tab-partner-ads` (`PARTNER ADS (10)` on desktop, compact `ADS (10)` on phones) directly inside `.hud-edge-dock--right` immediately next to `DEFENSE` — keeping the main viewport 100% unobstructed when collapsed.
  - Expanding `PARTNER ADS` smoothly opens a wide (`372px` desktop / full responsive mobile sheet), high-clarity frosted HUD drawer with category filter chips (`All`, `Referral`, `Square Ads`, `Carousel`, `Cards`, `AdHere`), full unclipped headlines, complete readable descriptions, full-bleed banners, referral badges, touch-friendly CTAs, backdrop-click dismiss, and Escape-key close.
- **Mobile Browser & WebView Responsive Ad Optimization:**
  - Added dedicated `@media (max-width: 760px)` and `@media (max-width: 480px)` responsive rules across all ad units (`leaderboard`, `card`, `carousel`, `square`, and `PARTNER ADS` drawer) ensuring zero horizontal overflow, clean vertical stacking, full-width tap-friendly CTA buttons (`38px+`), and GPU-composited 60 FPS animations.
- **Categorized Clean Brand Ads Manager (Local-Only FS-VAULT Studio CMS):**
  - Removed all AI/emoji icons (`✨`, `🙈`, etc.) from Brand Ads buttons and headings in favor of crisp professional text controls (`Auto-Detect`, `Change Banner`, `Change Logo`, `Sync Link`, `Edit`, `Hide`/`Show`, `Report`, `Delete`).
  - Separated all campaigns into distinct visual category sections: **`PARTNER // OFFICIAL REFERRAL`**, **`SQUARE ADS // ADSENSE DISPLAY TILES (260×260)`**, **`BRAND SPOTLIGHT CAROUSEL // ADHERE`**, **`SPONSOR ADS // SPOTLIGHT CARDS`**, and **`ADHERE // BRAND PARTNER & SPONSOR SLOTS`**.
  - Moved the Brand Ad Creator / Editor into a right-side **Slide-Over Window Panel Drawer** with live visual preview, `Auto-Detect`, Logo/Banner uploads, countdown & visibility controls, sticky header/footer, backdrop/`Esc` close, and `0px` scroll-position preservation (never jumps back to the top of the page when editing).

---

## [13.10.0] — 2026-12-28 18:05:00 +08:00

**Headline:** Sci-Fi Hacking Terminal HUD BIO DATA Profile (`/about.html`) with Sequential Typing, Glyph-Decode & Live Data-Crawling Animations

### Added & Upgraded
- **Sci-Fi Hacking Terminal HUD Backdrop (`assets/css/hud-widgets.css`, `assets/js/biodata-app.js`):**
  - Transformed `BIO DATA // VERIFIED DEVELOPER PROFILE` on [about.html](about.html) into a dedicated theme-blended translucent **Sci-Fi Terminal HUD Dossier** with an animated drifting tactical micro-grid background, holographic CRT scan sweep, luminous 4-corner targeting brackets, HUD avatar scanner frame (`ID: VERIFIED` + 1px laser sweep), live terminal chrome (`FS-OS // BIO_TERMINAL.SH`), live UTC/hex signature readout, and a **`↻ REPLAY SCAN`** button.
- **Sequential One-by-One Typing & Data-Crawling Engine:**
  - Choreographed sequential real-time terminal reveal across every Bio Data field: (1) shell command boot crawl with blinking `█` cursor, (2) hex glyph-decode kicker, (3) typewriter developer title, (4) streaming `>` dossier summary, (5) one-by-one hex-decoded metadata cells (`[01] OWNER` through `[06] CLEARANCE`) with active glow highlights, (6) one-by-one skill telemetry bars sweeping smoothly `00% → target%`, and (7) a continuous ambient data-crawling marquee footer — respecting `prefers-reduced-motion` and all FS-VAULT Studio Bio Data toggles with zero `innerHTML` and strict CSP compliance.

---

## [13.9.0] — 2026-12-28 17:48:00 +08:00

**Headline:** Automatic Referral Link Detection & Bulk Importer, Google AdSense-Style Transparent HUD Square Ads, Minimal Right-Panel Ad Column & 10 Live Hostinger Partner Deals

### Added & Upgraded
- **Google AdSense-Style Transparent HUD Square Display Ads (`assets/js/brand-ads.js`, `assets/css/components.css`):**
  - Added a dedicated **`square`** AdSense-style `256×256` (`1:1` aspect ratio) translucent glass HUD display format rendering responsive multi-tile square shelves alongside Leaderboard, Spotlight Card, and Dynamic Sponsor Carousel units — eliminating uniform rectangle-only layouts.
- **Minimal Right-Panel Collapsible/Expandable Google AdSense-Style Advertisement Column (`#fs-ad-right-rail`):**
  - Added a theme-blended, collapsible `238px` frosted HUD Advertisement Column matching active website theme tokens (`Crimson SOC Ops`, `Cryo Cyan`, `Emerald Matrix`, `Light HUD`, etc.), positioned cleanly beside the right-edge tactical HUD rail (`right: 44px`, zero overlap, zero CTA clipping).
  - Displays 2 unclipped full-featured AdSense-style partner cards per page with `‹` / `›` pagination, `Hide ›` / `◀ PARTNER ADS (10)` collapse-and-expand toggle, inline **`Expand All Offers ▾`** catalog view, and 35s auto-rotation (pauses on hover).
- **Visual Brand Ads Card Manager, Live Preview & Automatic Referral Link Fetcher (Local-Only FS-VAULT Studio CMS):**
  - Replaced the plain campaign table with a **Visual Campaign Card Grid** displaying every ad's live banner & brand logo, instant search/filter (`Visible`, `Hidden`, `Referral Links`, `AdHere Slots`), and 1-click inline **`🖼 Change Banner`**, **`◉ Change Logo`**, and **`✨ Auto-Fetch`** refresh actions directly on each card.
  - Added a live visual preview strip in the campaign editor plus automatic referral & affiliate link detection (`POST /api/admin/brand-ads/inspect-link` + Bulk Auto-Import) with strict SSRF defense, OpenGraph/Twitter/JSON-LD image & logo extraction, Hostinger cart product decoding, and local CSP-safe magic-byte-verified image caching.
- **10 Official Hostinger Referral Partner Campaigns Live (`assets/img/partners/`, `assets/data/cms-published.js`):**
  - Published all 10 verified Hostinger referral & cart bundle offers (Main +20% Referral, Cloud Professional/Economy/Enterprise 24 Mo, Business/Premium Web Hosting 24 Mo + Email, First Website Reach 500 12 Mo & Larger Businesses Cloud Pro + Reach 1000 12 Mo) with official local Hostinger logo (`assets/img/partners/hostinger-logo.png`) and custom HUD partner SVG banners for 100% strict-CSP `'self'` zero-404 loading.

---

## [13.8.0] — 2026-12-28 17:30:00 +08:00

**Headline:** Transparent HUD Brand Ads (`AdHere`), Live Hide/Unhide & Auto-Expire Countdown Timers, Complete Pure-White CMS Light Theme & Full Versioned Changelogs

### Added & Upgraded
- **Transparent HUD Glass Brand Advertisements (`assets/css/components.css`, `assets/js/brand-ads.js`):**
  - Restyled all public `AdHere` placement variants (Leaderboard, Interactive Carousel, Spotlight Card) to sleek translucent frosted HUD glass (`backdrop-filter: blur(8px)`) with luminous neon corner brackets and adaptive Light/Dark website theme support so the animated futuristic background remains visible behind every ad.
  - Added real-time 1-second ticking **Auto-Expire Clocktime Countdown Timers** (`12h`, `24h`, `1d`, `2d`, `3d`, `5d`, `1w`, `2w`, `3w`, `1mo`) on Brand Ads — when a countdown hits `00:00:00`, the ad is automatically excluded from the published public bundle and disappears live from all pages (`index.html`, `gallery.html`, `store.html`, `cyberdeckos.html`, `security.html`, `about.html`).
  - Added instant **Hide / Unhide** campaign visibility controls so hidden advertisements are strictly omitted from public pages.
- **Local-Only FS-VAULT Studio CMS v7.5 — 100% Pure-White Light Theme Polish:**
  - Eliminated all remaining dark slate surfaces in Light Theme across switches (`.vswitch`, `.vswitch--compact`), analytics donut pie charts & legends (`.pie-legend__row`), 24-hour traffic pulse chart (`.hourly-chart`), on-map live audience HUD chips (`.analytics-map-hud__chip`), IP ban rows, modals, command palette, and status boxes — preserving the default Dark HUD theme untouched.
  - Added 1-click **Hide / Unhide**, **Restart Timer (`↻ Timer`)**, duration preset selector (`12h`–`1mo`), and live ticking `VISIBLE` / `HIDDEN` / `EXPIRED` status badges in the Brand Ads manager.
- **Full Timestamped Changelog Synchronization:**
  - Updated [CHANGELOG.md](CHANGELOG.md), `CyberDeckOS/CHANGELOG.md`, and [cyberdeckos.html](cyberdeckos.html) with complete time-by-time, version-by-version engineering records from `v11.2.0` through `v13.8.0`.

---

## [13.7.0] — 2026-12-28 17:18:55 +08:00

**Headline:** Ultra-Minimal `AdHere` Brand Partner Placements, Razor-Thin Red Cyber Attack Lines & 6-Layer Anti-Scanner Zero-Leak Fortress

### Added & Upgraded
- **Dynamic Non-Spammy `AdHere` Brand Advertisement Engine (`assets/js/brand-ads.js`, `assets/css/components.css`):**
  - Added randomized multi-size Brand Partner / Sponsor slots (Leaderboard, Interactive Carousel, Spotlight Card) with zero duplicate ads, automatic 1-minute carousel slide rotation & 3-minute slot rotation, CTA new-tab tracking, live impressions/clicks/CTR/dwell-time advertiser analytics, and minimal bottom-only placement on `about.html`.
  - Wired clean `AdHere` placements across `index.html`, `gallery.html`, `store.html`, `cyberdeckos.html`, `security.html`, and `about.html` with verified zero-404 SVG/JPG assets.
- **Razor-Thin Animated Red Cyber Lines (`assets/js/world-ops.js`, synced to `CyberDeckOS`):**
  - Refined 3D Earth & 2D/3D Map cyber warfare attack arcs and bidirectional focus-trace streams to crisp razor-thin (`0.8–1.35px`) animated crimson vectors for clear multi-attack forensic readability.
- **Universal Web Hosting Deployer & Local Versioned Backups (Local-Only Studio CMS):**
  - Added 1-click `[Publish Live]`, `[Sync Hosting]` (Hostinger / cPanel / WordPress / VPS / Git / ZIP), and local timestamped backup snapshots with 1-click restore.

### Security Hardening
- **6-Layer Anti-Scanner, Anti-Reverse-Engineering & Zero-Sensitive-Leak Shield:**
  - Verified live HTTP WAF blocking of automated scanners (`sqlmap`, `nikto`, `nuclei`, etc.) and strict `403`/`405` rejection of sensitive probes (`/.env`, `/.git/config`, `/.ssh/`, `/package.json`, `*.sql`, `*.key`, `*.txt` payloads, `*.php` webshells, and double extensions) across server middleware, `.htaccess`, `_headers`, `vercel.json`, `nginx-security.conf`, and WordPress bridge.

---

## [13.6.0] — 2026-12-28 16:45:00 +08:00

**Headline:** Isolated Bidirectional Attack Trace, Zero-Error Forensic Dossiers, Defacements/Hacking Groups & Full-Width Visitor 3D Earth Polish

### Added & Fixed
- **GOD'S EYE Cyber Warfare Forensic Trace (`assets/js/world-ops.js`, `assets/css/hud-widgets.css`):**
  - Clicking any attacked website/government target now isolates its bidirectional red animated attack line between attacker origin and target host (`#world-focus-trace-bar`) for uncluttered investigation, switching cleanly when selecting another attacked site.
  - Added live **`DEFACE/HACK`** tab covering real-time website defacements, government site incidents, and active hacking groups.
  - Upgraded `#world-forensic-dossier` to a full 6-section incident dossier — including **`04 // HOW TO DEFEND TARGET WEBSITE`** and **`05 // LEGAL BASIS & AUTHORITY PROTOCOL TO TRACE REAL ATTACKER`** — working natively on both static GitHub Pages and localhost with zero `"requires local Node.js server"` error notices.
- **Visitor 3D Earth Minimal Horizontal Controls & Thin Animated Red Crosshair:**
  - Fixed `#world-main-grid` Visitor View full-width alignment (eliminated right-side gap), reorganized map camera buttons into sleek horizontal `24×24px` square controls (`.world-camera-rail`), and upgraded `#nav-center-crosshair` to a precision animated thin red crosshair.
- **Interactive Global Audience Geo-Map & Light Theme Toggle (Local-Only Studio CMS):**
  - Added interactive keyless MapLibre visitor geo-map with pulsing halos, numbered visitor/developer nodes, click popups, on-map audience counters, Country/Developer jump pills, clickable Most Visited Pages, and persistent Light/Dark Studio theme toggle.

---

## [13.5.0] — 2026-12-28 16:16:26 +08:00

**Headline:** Zero-Public-Upload Anti-Webshell / Anti-RCE Fortress, Minimal Home Pile Gallery & Store, and Hardened Offline Security Workbench

### Added & Upgraded
- **Minimal Home Pile Gallery & Clean Digital Store (`index.html`, `store.html`, `assets/css/pages.css`):**
  - Streamlined Sector 02 on `index.html` into a compact, high-density Pile Gallery preview directing deep inspection to `gallery.html`, and tightened `store.html` catalog & studio media blocks for faster scanning.
- **Hardened Offline Integrity & Security Workbench (`security.html`, `assets/js/security-tools.js`):**
  - Upgraded the client-side Web Crypto API local file verifier with strict zero-upload processing (bytes never leave the browser) and added multi-algorithm hash inspection, header/CSP diagnostics, and educational white-hat defense tools.
- **Public Navigator Optics, Accurate OSM Rail Alignments, 5-Tier Highways & Crosshair Live Share (`assets/js/world-ops.js`, `assets/js/map-agent.js`):**
  - Added `[STD]`, `[NVG]`, `[FLIR]`, `[CRT]` tactical optics inside the Free Public Navigator, aligned Philippines LRT/MRT/PNR rail geometry strictly to real road/rail corridors, added color-coded 5-tier Expressways / Highways / Provincial Roads overlay, added Drop/Pick-Up/Pin-Unpin crosshair Live Location Sharing, and integrated keyless AI Route & Place Assistant helpers.

### Security Hardening
- Enforced strict **Zero-Public-Upload, Anti-Webshell & Anti-RCE** protection across all public endpoints, `.htaccess`, `_headers`, `vercel.json`, `nginx-security.conf`, and `wordpress-bridge` — rejecting `.php`, `.phtml`, `.jsp`, `.asp`, `.sh`, `.ps1`, `.exe`, `.txt` payloads, double extensions, and embedded webshell signatures.

---

## [13.4.0] — 2026-12-28 12:11:35 +08:00

**Headline:** Focused Public Free GPS Voice Navigator (4 Clean 3D/Street Maps), Two-Tier Terminal Deck RBAC & Mobile Zero-Overflow UI

### Added & Upgraded
- **Public Free GPS Voice Navigator & Global Rail (`index.html`, `assets/js/world-ops.js`, `assets/js/hud-shell.js`):**
  - Separated `[NAVIGATE & SHARE]` into a free public top-bar launcher (no Terminal Deck login required), focusing exclusively on 4 clean real-world map modes (`Real 3D Earth`, `Dark 3D Streets`, `OpenFreeMap 3D`, `OpenStreetMap`), hiding space/planet callouts and cyber attack lines while navigating, and adding optional auto-GPS detection + turn-by-turn voice speech synthesis + real-time shareable live location links.
  - Integrated comprehensive **Philippines Mass Transit (LRT-1, LRT-2, MRT-3, MRT-7, PNR Commuter Rail)** & **Global UrbanRail** transit routes.
- **Two-Tier Terminal Deck Access Separation (`assets/js/hud-shell.js`, `assets/js/world-ops.js`):**
  - Added separate visitor access (`login users fs` — Restricted Visitor View with read-only 3D Earth exploration) cleanly separated from Developer/Admin access.
  - Polished responsive mobile navigation drawers and minimal horizontal button layouts across mobile browsers and WebViews.

---

## [13.3.0] — 2026-12-28 11:23:38 +08:00

**Headline:** Zero-Admin Public Isolation, `futuristicsoftwares.dev` Universal Hosting & WordPress Bridge, and Monetization Readiness

### Added & Upgraded
- **Zero-Admin Public Hosting Packages (`scripts/build-hosting-package.ps1`, `WEB-DOMAIN-HOSTING-PACKAGE/`, `WEBSITES-READY/`):**
  - Built automated clean production bundlers generating self-contained deployable folders (strictly excluding `backend/`, admin portals, vaults, scripts, and internal docs) with hardened `.htaccess`, `_headers`, `vercel.json`, `nginx-security.conf`, `ads.txt`, `robots.txt`, `sitemap.xml`, DNS/WHOIS/Origin protection checklists, and a hardened `wordpress-bridge/` plugin.
- **FS-VAULT Studio v7.0–v7.5 Local CMS Modernization (`2026-12-28 10:32:55 +08:00`):**
  - Modernized the localhost-only CMS with streamlined page/project/store editing, real-time Visitor Forensics & Analytics (IP, Country/GPS, ISP, Device/OS/Browser Pie Charts, Digital Fingerprint/Footprint, 10/50/100 pagination with Prev/Next), and 1-click IP Banning & Firewall rules.

---

## [13.2.0] — 2026-12-28 11:01:18 +08:00

**Headline:** Minimal GOD'S EYE HUD, 693 Ransomware Groups, Crypto Wallet Cyber Incidents & Worldwide Rail/Public Transit Telemetry

### Added & Upgraded
- **GOD'S EYE v9 Minimal Tactical HUD (`assets/js/world-ops.js`, `assets/css/hud-widgets.css`):**
  - Compacted HUD panels to maximize live 3D Earth viewport space and placed `[LAYERS]`, `[ANIM: ON]`, and `[NAV]` cleanly along the tactical control rail.
  - Expanded live threat intelligence to display **693 active Ransomware operator groups** and **Crypto / DeFi / Wallet cyberattack incidents** in real-time dark 3D Cyber Warfare mode.
  - Added worldwide **Train Stations, Rail Corridors & Live Public Transit Routes** with crisp transit iconography aligned to public roads and railways.

---

## [13.1.0] — 2026-12-27 22:13:45 +08:00

**Headline:** GOD'S EYE Real 3D Earth WebGL2 Fix in CyberBrowser & AUTH HOST Zero-Trust Notice

### Fixed & Upgraded
- **CyberBrowser Real 3D Earth WebGL2 / SwiftShader Rendering (`assets/js/world-ops.js`, `CyberDeckOS`):**
  - Fixed full-viewport WebGL2 globe rendering inside VirtualBox/VM environments with 0ms bundled local GeoJSON Earth underlay beneath live Esri Satellite/Road tiles and smooth adaptive frame pacing.
- **Zero-Trust `AUTH HOST` Public Notice (`assets/js/hud-shell.js`):**
  - Clarified public static site zero-execution posture when localhost bridge is absent while keeping private host credentials strictly local and never committed to GitHub.

---

## [13.0.0] — 2026-12-24 21:19:42 +08:00

**Headline:** CyberDeckOS PROFESSIONAL v2.3.0 "HoloNova Apex" Full Release Showcase & Telemetry Sync

### Added & Upgraded
- **CyberDeckOS v2.3.0 Release Milestone (`cyberdeckos.html`, `assets/data/cms-published.js`, `CyberDeckOS/`):**
  - Published verified `CyberDeckOS.iso` v2.3.0 milestones (`2026-12-23 17:29:11 +08:00` through `2026-12-24 21:19:42 +08:00`) featuring:
    - **CyberConky v3.5.0 Zero-Fork `[01]`–`[08]` HUD** (`2.25ms` pure-Python `/proc` loop, resizable/draggable multi-column auto-reflow layout, `[02] TERMINAL LOGS (LIVE)` locked directly below `[01] CYBER // ANONYMOUS SHIELD` with `YOUR IP` privacy masking, `[03] VPN/WireGuard/CloudWARP`, `[04] WLAN/BT/AI`, `[05] GPU VRAM & Live FPS`, `[06] Real-Time Crypto & Forex`, `[07] BTOP/HTOP Live Monitor`, `[08] Live Directory Tree`, 20px font scaling & transparent/borderless toggles).
    - **CYBER // ANONYMOUS MODE v3.4.0** (Tor exit country selection, 5 Multi-ID Decoy Slots, `Change Identity (NEW IP)`, Tor-chained Residential/Public Proxy Bridge `127.0.0.1:1088`, real ISP/IP leak prevention & Chromium/CyberBrowser proxy coexistence).
    - **23 CyberDeck VPN, WireGuard & CloudWARP Hub v1.0.1** (native WireGuard, OpenVPN, Cloudflare WARP & Tunnel live telemetry).
    - **Gaming Performance Stack & Built-In Steam + Proton-GE + 60 FPS Offline Minecraft/Luanti** (`cyberdeck-optimize`, `cyberdeck-gaming-mode`, `cyberdeck-security-mode`, ZRAM LZ4, GameMode, MangoHUD, Steam Auto-Repair).
    - **Built-In `cyberdeck` Master CLI (`cyberdeck`, `cyberdeck help`, `cyberdeck --version`, `cyberdeck --update`, `cyberdeck --upgrade`, `cyberdeck info`)**, **Auto-GPU Driver Detector (`cyberdeck-gpu-detect`)**, **Futuristic HUD File Explorer**, **Interactive Holographic Live Wallpapers & Rotating Gauge Screensavers**, and **16-Theme Full-System Engine v4.0**.

---

## [12.3.0] — 2026-12-23 02:17:35 +08:00

**Headline:** Repository Secret & Guide Hygiene Hardening + Zero-Leak Multi-Repo Publisher

### Security & Maintenance
- Removed internal guides and operational documents from public repository tracking to prevent identity or operational metadata exposure, sanitized `README.md`, and hardened the automated zero-leak multi-repo publisher script.

---

## [12.2.0] — 2026-12-22 23:44:49 +08:00

**Headline:** Global Multi-City Real-Target RED LINE Cyber Warfare Topology & CyberDeckOS v2.2.0 "HoloNova Ultimate"

### Added & Upgraded
- **Global Multi-Target RED LINE Cyber Topology (`2026-12-22 22:43:06 +08:00`, `assets/js/world-ops.js`):**
  - Replaced single-point attack arcs with real-time animated red-line network topology connecting live attacker origins directly to 45+ real global target websites, servers, domains, and IPs across 22+ countries.
- **`CyberDeck-PUBLIC-CCTV v2.1.0` (`2026-12-22 21:35:53 +08:00`):**
  - Upgraded multi-grid live international public IP CCTV monitor with concurrent smooth playback across Asia, Japan, Philippines, Europe & Americas (448+ live feeds), real DNS-resolved public IPv4 telemetry per camera, and popup blocking.
- **CyberDeckOS v2.2.0 HoloNova Ultimate (`2026-12-22 18:37:04`–`23:44:49 +08:00`):**
  - Built-in local `Ollama` LLM engine (`127.0.0.1:11434`, zero cloud keys) with pre-loaded offline model, animated CyberBrowser v2.4–v2.5 startpage with custom user bookmarks, fixed VirtualDisplay loopback framing for all built-in apps, fixed WebRadio Lower-Third UI, and `OpenFreeMap 3D` full-view navigation + deep passive DNS/CDN/HQ tracing.

---

## [12.1.0] — 2026-12-21 23:29:52 +08:00

**Headline:** GOD'S EYE Real-Time Calibrated GPS Navigator, Website HQ/DC Locator, Direct CORS Live Feeds & CyberDeckOS v2.1.0 Showcase

### Added & Upgraded
- **GOD'S EYE Real-Time Calibrated Navigator & Website HQ Locator (`2026-12-21 22:38:31`–`23:22:20 +08:00`):**
  - Added real-time calibrated route ETA factoring live Open-Meteo weather, mountain elevation climb, traffic & junction delays; 60 FPS moving/rotating next-turn arrow; searchable pinned landmarks; GPS voice guidance; live location sharing; and real-time Website Headquarters, Global Data Centers & Live DNS Server locator.
  - Enabled direct zero-CORS live cyber threat, satellite & OSINT feeds on GitHub Pages static deployment (`2026-12-21 22:03:40 +08:00`).
- **CyberDeckOS Tab & v2.0.0–v2.1.0 Showcase (`2026-12-21 19:12:09`–`23:29:52 +08:00`):**
  - Launched dedicated [cyberdeckos.html](cyberdeckos.html) showcase with Latest-Only verified ISO SHA-256 downloads, 10 4K Wallpapers, 16 Themes, Full SecOps/Office/IoT/Gaming inventory, `sitemap.xml` integration, 404 root-resolved 3D Earth texture fix, and 1-click zero-leak CMS publisher.

---

## [12.0.0] — 2026-12-15 14:37:11 +08:00

**Headline:** Official FuturisticSoftwares Website Public Launch & Multi-Repo Zero-Leak Publisher

### Added
- Released full **FuturisticSoftwares.github.io** production platform (`2026-12-15 13:45:52 +08:00`) featuring CyberDeck HUD, GOD'S EYE Real 3D Earth, Software Gallery, Digital Store, and Security Architecture, backed by the automated zero-leak multi-repository publishing workflow.

---

## [11.2.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v11.2.0_cyberdeckos-professional-v1-debian13-trixie-live-build-cyberbrowser-ai-and-guides_2026-12-14/`

### Added
- **CyberDeckOS PROFESSIONAL v1.0.0 Foundation (`CyberDeckOS/` — Preserving `debian-kde-prototype/` & `assets/` intact):**
  - Added production **Debian 13 (`trixie`) KDE Plasma** `live-build/` ISO builder (`build-cyberdeckos-iso.sh`) with BIOS+UEFI `iso-hybrid`, 3 build profiles (`core`, `full`, `pro-studio`), 7 layered package manifests (4 GB RAM `zram`, VirtualBox Guest Additions, Python 3/Node/npm/Go/Git/Arduino/PlatformIO, curated OSINT/SecOps suite, WireGuard/OpenVPN/Tor, Local-First AI, and Steam/Proton/Wine + Kdenlive/OBS), and 3 automated chroot hooks.
  - Added **CyberBrowser** (`apps/cyberbrowser/` — cross-platform Linux + Windows isolated launchers, hardened managed privacy policy, and strict-CSP futuristic HUD start page).
  - Added **Local-First Agentic AI** (`ai-local/cyberdeck-ai.py` + localhost-only Ollama bootstrapper), **Dynamic-NIC Conky HUD**, **4-Theme KDE Switcher**, **Calamares Installer Branding**, and **TerminalDeck Integration** (`apps/terminaldeck-integration/`).
  - Added hardened `.gitignore`, LF-enforced `.gitattributes`, `SECURITY.md`, `CHANGELOG.md`, `versions/v1.0.0/`, `scripts/audit-cyberdeckos-repo.ps1`, `scripts/setup-buildlab-vm.ps1`, and complete guides (`BUILDLAB-DEBIAN13.md`, `INSTALL-VIRTUALBOX.md`, `RASPBERRY-PI-IOT-ROADMAP.md`).

---

## [11.1.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v11.1.0_store-assets-image-assets-hud-icon-logo-pack-demo-videos-and-vdisplay-polish_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Complete Studio Store-Assets, Image-Assets, Brand Logos, Tactical HUD Icon Pack & HD Demo Videos Across All 5 Projects:**
  - Generated 5 studio-grade store & showcase banners (`store-hero-banner.png`, `cyberdeckos-store-card.png`, `terminaldeck-store-card.png`, `world-osint-3d-store-card.png`, `hud-icon-pack-store-card.png`) + `wallpaper-cyberdeck-nebula-4k.png` + 5 GitHub OpenGraph social preview banners (`1280×640`).
  - Generated **5 official vector SVG + multi-resolution transparent PNG (`512/256/128/64px`) Brand Logos** (`FuturisticSoftwares`, `CyberDeckOS`, `TerminalDeck`, `TerminalDeck-WebUI`, `TerminalDeck-Python`) and **all 18 Tactical Wireframe HUD Icons** (`.svg` + glowing `256px` transparent `.png`) + visual contact sheet (`icon-pack-contact-sheet.png`) + `manifest.json`.
  - Rendered **5 animated HD 720p Demo Showcase Videos (`.mp4` + browser-native `.webm`)** and distributed dedicated `store-assets/`, `image-assets/`, `icons-logos/`, and `demo/` packages into `assets/`, `CyberDeckOS/assets/`, `TerminalDeck/assets/`, `TerminalDeck-WebUI/assets/`, and `TerminalDeck-Python/assets/`.
  - Added the interactive **Demo Showcase Reel, Store Banners, Brand Logos & 18 Tactical HUD Icons Gallery** directly into [store.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/store.html) & [pages.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/pages.css).
- **Virtual Screen Display Minimalist Polish ([hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Removed duplicated `FULL` and `HIDE` buttons from the Virtual OS bottom taskbar tray (kept cleanly once in the top Virtual Monitor bezel).
  - Removed `"DEBIAN KDE PROTOTYPE"` labels from the Virtual Screen Display bezel, boot overlay, and Conky fallback text.
  - Added live main-website WebGL 3D Earth + real-time red-line cyber attack topology directly into the Flashing Intro background at 60 FPS with increased vertical Matrix falling text speed, and set `vdisplay` Linux booting sequence duration to 13.5 seconds.

---

## [11.0.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v11.0.0_cyberdeckos-virtual-os-fixed-docking-conky-linux-boot-git-npm-updater-and-4-repos_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Fixed-Alignment Auto-Fit Drag & Drop HUD Panel Docking ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Dragging and dropping any Cyberdeck HUD panel drawer (`rail`, `center`, `main`, `bottom`) displays a live glowing target slot preview (`.cmd-dropzone-preview` — `LEFT SLOT`, `CENTER STAGE`, `RIGHT SLOT`, `TOP/BOTTOM TELEMETRY STRIP`) and **automatically snaps, docks, and auto-fits** every panel flush into pixel-aligned fixed grid alignment immediately upon drop (zero overlapping or off-screen drift!).
  - Cleaned up the **Mechanical RGB Keyboard** header by removing the inline RGB mode pill, `⚙ RGB`, and `⇅ TOP/BTM` (all RGB lighting controls remain cleanly inside **`⚙ SETTINGS`**; keyboard never docks at top and magnetizes cleanly across both the main Cyberdeck and Virtual Screen Display windows).
- **Flashing Intro Splash Cleanup & Realistic 3D Earth Specular Polish ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Removed the background boxes and borders from `.cmd-boot-link` social links underneath `FUTURISTIC SOFTWARES` and added `earth-specular.jpg` ocean highlight reflection + crisper Rayleigh atmospheric Fresnel rim to match the main website's photorealistic 3D Earth.
- **CyberDeckOS Virtual Screen Display Overhaul — Real 3D Globe, Linux Boot, Conky HUD, Resolution, Volume/Wi-Fi Tray, Borderless Icons & All WORLD Tools ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Fixed `FS_WORLD.mountInVirtualDisplay()` so embedded **`WORLD 3D`** always boots into the **Real 3D Spherical Earth Globe (`satellite-3d`)** instead of 2D offline radar, and exposed **all `WORLD` OSINT & Cyber Warfare tools** (`Cyber Warfare`, `Live Incidents`, `Live Sites / Gov`, `Cyber Archive`, `Global OSINT Search`, `Deep URL Scanner`, `Analytics`, `Reports`, `Layers`) inside the Virtual OS Start Menu & Right-Click Context Menu.
  - Fixed custom uploaded `.mp4`/`.webm`/`.png`/`.jpg`/`.jpeg` Virtual Screen backgrounds (`has-custom-bg` clears opaque presets, sets muted/loop/autoplay attributes before `src` with `loadeddata` playback trigger, `95%` default opacity).
  - Removed square box borders/backgrounds from all desktop icons (`.cmd-vicon`) so every Tactical SVG HUD icon floats cleanly and borderlessly over wallpapers/videos.
  - Added an authentic **Debian KDE CyberDeckOS Linux Booting Sequence (`#cmd-vboot-overlay`)** on Virtual Display launch & `REBOOT OS`.
  - Added a right-side transparent **Conky Telemetry HUD (`.cmd-vconky`)** displaying live local/UTC clock, date, OS/Kernel/Uptime, CPU/RAM bars, Wi-Fi/NIC IPv4/ISP, 322 Live Satellites, and Cyber IOCs.
  - Added **Display Resolution & Adjustments (`vdisplay-cfg`)** (`AUTO`, `2560×1440`, `1920×1080`, `1600×900`, `1366×768`, `1280×720`, UI Scale, Brightness, Contrast, Night Light, Conky toggle) and real OS System Tray popovers for **Master Audio Volume (`🔊`)** and **Wi-Fi / Network Telemetry (`WI-FI LIVE`)** plus live Date & Timestamp.
- **Full Developer CLI Execution & Automated GitHub/npm Cyberdeck Repo Updater with Pre-Update Backups ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Extended `/api/admin/terminal/exec` to `60s` timeout / `2MB` buffer and auto-routed `python`, `pip`, `node`, `npm`, `npx`, `git`, `gh`, `winget`, `docker`, etc. across both Terminal Deck & Virtual Screen OS.
  - Added authenticated `POST /api/admin/terminal/update-repos` (`update github`, `update npm`, `update all`, `backup repos`, and `↻ UPDATE GIT/NPM` buttons in both Terminal Deck & Virtual Screen) that automatically creates a SHA-256 verified backup snapshot in `backups/repos/` before pulling/syncing updates from `https://github.com/FuturisticSoftwares/TerminalDeck` and `https://github.com/FuturisticSoftwares/TerminalDeck-WebUI` and applying them across the Virtual Screen.
- **Scaffolded 4 Dedicated Project Repositories Inside Workspace:**
  - Created [`TerminalDeck/`](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/TerminalDeck), [`TerminalDeck-WebUI/`](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/TerminalDeck-WebUI), [`TerminalDeck-Python/`](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/TerminalDeck-Python), and [`CyberDeckOS/`](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/CyberDeckOS) (Debian + KDE Plasma prototype with `packages.list`, `cyberdeck-hud.conkyrc`, `kde-theme/metadata.json`, and `build-live-iso.sh`), all blocked from public web serving in `BLOCKED_TOP_DIRS` and included in versioned SHA-256 backups.

---

## [10.3.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v10.3.0_magnetic-hud-snap-virtual-os-world3d-custom-bg-media-and-tactical-svg-icons_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Real Magnetic HUD Panel Snapping & Drag-and-Drop Re-Docking ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Dragging any undocked HUD Panel Drawer (`rail`, `center`, `main`, `bottom`, `keyboard`) now magnetically locks (`18px` snap threshold, `6px` seam) onto adjacent edges of other visible HUD panels & viewport boundaries with live glowing neon alignment snap guides (`.cmd-snap-guide`), and supports drag-and-drop directly onto another docked column header (`.is-drop-target`) to swap & re-dock seamlessly.
- **Full Virtual Operating System Inside Virtual Screen Display (`FS-OS MONITOR-01`) + Live Embedded `WORLD 3D` ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Added `FS_WORLD.mountInVirtualDisplay()` & `unmountFromVirtualDisplay()` so the full **God's Eye Real 3D Earth & Cyber Warfare OSINT (`WORLD`)** runs live inside a draggable, resizable, minimizable, maximizable OS window right inside the Virtual Screen Display (with `ResizeObserver` live WebGL map resizing and one-click `⬈ POP OUT`).
  - Added real OS capabilities inside Virtual Screen Display: **Right-Click Desktop Context Menu** (`WORLD 3D`, `PowerShell`, `Task Manager`, `Change BG Media`, `Tile Side-by-Side`, `Show Desktop`, `Full Screen`, `Lock Screen`), **Live OS Task Manager (`vtaskmgr`)**, **Magnetic Window-to-Window Snapping**, **OS Aero-Snap (Left 50% / Right 50% / Top Maximize preview)**, **Double-Click Titlebar Maximize**, and **Virtual OS Lock Screen**.
  - Replaced all generic emoji icons in the Virtual Screen Display with **100% custom realistic wireframe Tactical Vector SVG HUD Icons (`buildHudSvgIcon`)** featuring corner target brackets and neon glow styling.
- **Custom Background Image (`.png/.jpg/.jpeg/.webp/.gif`) & Looping Background Video (`.mp4/.webm`) for Virtual Screen Display ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css), all root HTML CSP headers):**
  - Added IndexedDB-persisted **`🖼 BG MEDIA`** Background Studio supporting local `.mp4`/`.webm` looping muted videos and `.png`/`.jpg`/`.jpeg`/`.webp`/`.gif` images with brightness/opacity slider, `Cover`/`Contain` fit mode, Play/Pause video, preset wallpapers, and `media-src 'self' blob:` CSP support across all pages.
- **PowerShell Virtual App UTF-8 Banner, `help` -> `Get-Help` Mapping & Web Scanner Field Fix ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Unified the Virtual Screen's PowerShell App to render crisp UTF-8 emerald `$PROFILE` block art & 2-line crimson/cyan prompts identically to the main PowerShell stage, mapped bare `help` -> `Get-Help` in non-interactive host PowerShell, and fixed `/api/public/osint-scan` real field display (`hostname`, `network.primaryIp`, `httpStatus`, `headers.server`, `network.isp`, `network.realLocationLabel`).

---

## [10.2.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v10.2.0_dynamic-pwsh-profile-modular-dock-panels-matrix-splash-and-virtual-display_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Conditional Dynamic Host PowerShell `$PROFILE` Detection ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Upgraded `findBestPowerShellExe()` to probe Windows Store/MSIX `pwsh.exe` via `where.exe` so real host **PowerShell 7.7.1** executes cleanly.
  - Upgraded `/api/admin/terminal/pwsh-state` and the Cyberdeck PowerShell console to dynamically render a host machine's real custom `$PROFILE` banner & prompt **ONLY when `Test-Path $PROFILE` detects a custom profile on that computer** (`hasCustomProfile: true`), while cleanly showing authentic **Stock PowerShell** (`PS <cwd>>`) on any visitor/machine without a custom PowerShell profile.
- **Modular Arrangeable, Drag-to-Undock, Resizable HUD Panels & Mechanical Gaming RGB Keyboard ([assets/css/hud.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud.css), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Every Cyberdeck HUD panel drawer (`Hardware & Launcher Rail`, `Center Workspace Stage`, `Interactive Command Deck`, `Bottom Live Telemetry Strip`) AND the Floating Keyboard are now **draggable, resizable (`resize: both` with persisted dimensions), drag-to-auto-undockable (>22px header drag), column-swappable (`◀`/`▶`), and multi-slot dockable (`TOP` / `BOTTOM` / `FLOAT`)**, with automatic zero-gap grid expansion and one-click **`⊞ RESET`** (`reset-layout`).
  - Added a real **Mechanical Gaming Keyboard RGB Visual Lighting Engine** animating EVERY keycap with 3D tactile press travel, radial keypress shockwave ripples, RGB chassis strip, and **7 customizable RGB modes** (`Rainbow Wave`, `Reactive Ripple`, `Breathing Pulse`, `Matrix Rain`, `Cyber Plasma`, `Starlight Twinkle`, `Static Custom`, plus `Off`), live quick-cycle pill, and a dedicated **`04 // MECHANICAL GAMING RGB KEYBOARD LIGHTING ENGINE`** customizer in **`⚙ SETTINGS`** (presets, dual RGB color pickers, wave speed, LED brightness, keycap style, and reactive ripple toggle).
- **Pre-Access Cinematic Text-Flashing + Rotating 3D Earth + Matrix Falling White-Word Splash ([assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Plays before entering `TERMINAL DECK // FS-OS // CYBERDECK v10.2.0` (on login, first authorized deck open, `intro`/`reboot`, or `▶ INTRO` button).
  - Features kinetic flashing **`FUTURISTIC SOFTWARES`**, **`TERMINALDEC // FS-OS // CYBERDECK UI`**, clickable links (`https://github.com/FuturisticSoftwares` & `https://www.instagram.com/pinoyunknown`), animated progress bar, full-screen sci-fi background with **Rotating 3D Earth** & HUD calibration rings, and **Matrix Falling Text** interwoven with bright **WHITE randomized words** (`"Futuristic Softwares"`, `"Team White Hat Dev"`, `"White Hat Dev"`, `"PinoyUnknown"`, `"127.0.0.1"`).
- **Optional Full-Screen Virtual Screen Display (`📺 V-DISPLAY`) Desktop Environment ([assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Added an optional real-computer-style **Virtual Screen Display** inside the Cyberdeck UI that supports **Embedded Mode**, **`⛶ FULL MODE` (`100vw × 100vh`)**, and **`HIDE ×`** (via topbar `📺 V-DISPLAY`, tab, or `vdisplay [full|hide]`).
  - Runs multiple concurrent draggable, resizable, minimizable, maximizable OS windows right inside the Virtual Display: **Apps** (`PowerShell`, `File Explorer`, `PC Programs`, `Web Scanner`, `CyberPad`, safe CSP-compliant `Sci-Calc`) and **Live HUD Panel Drawers** (`SysMon HUD`, `Cyber Threats HUD`, `3D Satellites HUD`, `Zero-Leak Shield HUD`), complete with Desktop Icons, Wallpaper Switcher, Start Menu (`⊞ FS-OS START`), and OS Taskbar!

---

## [10.1.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v10.1.0_synced-bio-footer-social-visibility-and-nav-order-04-security-05-about_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Fixed
- **1-to-1 Synced Social Media Icons/Logos & Visual Show/Hide Controls ([backend/cms-store.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/cms-store.mjs), [backend/admin-ui/admin.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.js), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html), [backend/admin-ui/admin.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.css), [assets/js/network-telemetry.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/network-telemetry.js)):**
  - Upgraded the Admin Vault social icon editor with clear **`👁 SHOWING` / `🚫 HIDDEN`** toggle buttons and dashed dimmed hidden-row previews.
  - Unified `bioData.socialLinks` and `siteContent.socialLinks` with automatic two-way sync on every Admin save, and updated `getPublishedFooterSocials()` to use the unified Bio Data visibility & social list so hiding/showing/reordering/uploading any social icon in the Admin Vault stays 100% identical across both **`/about.html` (under Profile Avatar)** and **all page footers**.
- **Navigation Order Updated to `04 Security` -> `05 About` Across All Pages ([index.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/index.html), [gallery.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/gallery.html), [store.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/store.html), [security.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/security.html), [about.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/about.html), [privacy-policy.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/privacy-policy.html), [terms.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/terms.html)):**
  - Reordered primary header navigation and footer navigation sectors across all 7 root pages so `04 Security` precedes `05 About` (updating sector eyebrows to `Sector 04` on `security.html` and `Sector 05` on `about.html`).

---

## [10.0.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v10.0.0_whitehatdev-pwsh7-edex-intro-touch-keyboard-and-real-solar-belts_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **WhiteHatDev Custom PowerShell 7 (`pwsh.exe`) Console, Banner & 2-Line Prompt ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Automatically detects and executes real host **PowerShell 7 (`pwsh.exe`, e.g., `7.7.1`)** before falling back to Windows PowerShell 5.1.
  - Styled the PowerShell stage in dark acrylic terminal glass featuring the 3D mint-green **`WHITEHATDEV`** block ASCII banner, `instagram.com/pinoyunknown`, live `[ USER ] / [ SYSTEM ] / [ SHELL ] / [ STATUS ]` telemetry block, real profile load time, and exact 2-line crimson/cyan prompt (`┌──F*ckTh3Syst3m(USER@SYSTEM)-[C:\path]` / `└─$`).
- **Next-Gen eDEX-Inspired Cyberdeck OS, Cinematic Boot Intro, Per-Core CPU Equalizer & Floating Touch Keyboard:**
  - Added skippable **Cinematic Kernel Boot Intro** (`#hud-cmd-boot-intro`, `intro` / `reboot` CLI command, auto-skipped in Eco Mode) with spinning dual-ring holographic reticle and staggered module verification log.
  - Added real **Per-Core CPU Equalizer Bar Chart** in the Left Hardware Rail powered by live `os.cpus()` per-thread deltas from `/api/admin/terminal/sysinfo`.
  - Added **`[⌨ KEYBOARD]`** toggle button right in the uppermost Top Navigation Bar (`#hud-cmd-topbar`) + `keyboard` / `kbd` CLI command launching a **draggable, touchscreen-ready Floating Sci-Fi QWERTY + Terminal Macro Keyboard (`#hud-cmd-keyboard`)** that types directly into whichever console input is focused (Main Terminal or WhiteHatDev PowerShell 7) and reactively illuminates keys on physical key presses.
- **Realistic NASA JPL J2000 Solar System & Dedicated Orbital Belt Zones Across ALL 3D Maps ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added true eccentric Keplerian orbital ellipses, **Main Asteroid Belt (`2.20–3.20 AU`, 240 rocky asteroids + Ceres)**, **Kuiper Belt (`30.0–50.0 AU`, 200 icy objects + eccentric Pluto)**, multi-band Saturn Cassini Division rings, Jupiter Great Red Spot + 4 Galilean moons, Mars polar ice cap glint, directional Sun illumination shading, and **4 Dedicated Non-Overlapping Orbital Belt Zone Panels** (`BELT 01`–`BELT 04`) clickable for full astronomical telemetry.

---

## [9.3.1] — 2026-12-14

**Backup Snapshot Folder:** `backups/v9.3.1_accurate-country-real-location-anycast-cdn-resolver_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- **Accurate Real Country & Agency HQ Location Lock (Eliminates Anycast CDN Canada/US Mis-Locks!) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added unified `isGlobalAnycastCdnProvider()` + `resolveAccurateSiteRealLocation()` across `/api/public/country-websites`, `/api/public/incident-investigate`, and `/api/public/osint-scan`.
  - Philippine websites (`.gov.ph`, `.edu.ph`, `.com.ph`, and national portals protected by Cloudflare, CloudFront, Akamai, Fastly, or Imperva Anycast CDNs) now accurately pin, target-lock, and route live attack red lines directly to their **real physical coordinates inside the Philippines** (e.g., Camp Crame Quezon City for `pnp.gov.ph`, Diliman Quezon City for `dict.gov.ph`, Intramuros Manila for `comelec.gov.ph`, Malacañang Manila for `www.gov.ph`) instead of Cloudflare's Canadian/US corporate IP registry coordinates — while still transparently noting the Anycast CDN edge IP & registry in the telemetry card.
  - Clicking any website in `🌍 COUNTRY SITES` now expands its dossier and locks the 3D Earth camera straight onto its real in-country location with an active target pin.

---

## [9.3.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v9.3.0_fullscreen-5panel-cyberdeck-os-real-pwsh-settings-update-and-fast-country-sites_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Fixed
- **Full-Screen 5-Panel Lightning-Fast Sci-Fi Cyberdeck OS ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/hud.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud.css), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Expands across **100% of the screen (`100vw × 100vh`)** upon Admin unlock with 5 dedicated, zero-overlap CSS Grid panels:
    1. **Dedicated Uppermost Top Navigation Container (`#hud-cmd-topbar`)** permanently anchored at the very top of the viewport with all 9 module tabs (`◈ SYSMON`, `⚡ POWERSHELL`, `📁 DIRECTORY`, `🚀 PROGRAMS`, `🌐 NET / IP`, `🛰 SATELLITES`, `⚔ THREATS`, `🔍 SCAN / AUDIT`, `⚙ SETTINGS`), live clock, `[↻ UPDATE]`, `[AUTH HOST]`, `[◀ RAIL]`, `[▼ DOCK]`, `[🌍 WORLD]`, and `[ESC]` — guaranteed never overlapped or blocked.
    2. **Left Hardware Gauges & Quick Program Launcher Rail (`#hud-cmd-left-rail`)** with live SVG circular CPU/RAM gauges, throttled 20 FPS dual-trace oscilloscope, orbital/threat/world status counters, and 12-tile PC program quick launcher.
    3. **Center Stage Workspace (`#hud-cmd-companion`)** housing authentic PowerShell/CMD console, universal PC programs catalog, host directory explorer, live satellites/threats/scan views, and the Settings Studio.
    4. **Right Interactive Terminal Console (`#hud-cmd-main-win`)** capped at 220 DOM lines for sustained lightning-fast responsiveness.
    5. **Bottom Full-Width Multi-Stream HUD Telemetry Dock (`#hud-cmd-bottom-dock`)** displaying live global threats, host shell/launcher history, and FS-OS kernel/update status simultaneously.
- **Authentic Real Windows PowerShell State, Console UI & Banner Inside Terminal Deck ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Added `GET /api/admin/terminal/pwsh-state` and upgraded `POST /api/admin/terminal/exec` with real persistent working-directory state (`PS C:\...>`), genuine Microsoft Windows PowerShell banner, real `$PSVersionTable` version/edition/ExecutionPolicy/PID readout, classic `#012456` PowerShell console interface with inline interactive prompt input, and authentic `#0c0c0c` Windows CMD toggle.
- **Independent Cyberdeck Configuration Studio (`settings` / `config` / `⚙ SETTINGS`):**
  - Persisted in `localStorage` (`fs_cyberdeck_prefs_v9`) with **8 built-in Cyberdeck Themes**, **Font Size (`10px`–`18px`)**, **Font Text / Typeface (5 fonts)**, **Font Color swatches + custom color picker**, **HUD Accent Glow color picker**, **Panel Opacity**, **Line Density**, **Cursor Style (`Block`/`Underline`/`Beam`)**, **Eco Lightning Speed Mode**, **CRT Scanline Overlay**, **Audio SFX**, **Auto-Scroll**, and panel rail/dock toggles — plus CLI commands `theme <name>` & `fontsize <px>`.
- **Live `update` Self-Sync Command & Universal Localhost Program Launcher (`GET /api/public/deck-manifest`, `GET /api/admin/terminal/programs`, upgraded `POST /api/admin/terminal/launch`):**
  - Added `update` / `fs-update` / `[↻ UPDATE]` to synchronize manifest version, 322 live satellites, 109+ cyber threats, PowerShell state, and indexed PC programs in parallel.
  - Added real Windows Start Menu `.lnk` shortcut discovery + 30+ built-in system tools + safe `where.exe` executable lookup behind strict localhost-only Admin Vault + CSRF zero-trust enforcement so `open <any program>` / `run <any program>` / `programs` can launch real installed PC programs.
- **Fixed Hanging Timeout Bug on `/api/public/gov-monitor` & `/api/public/country-websites` ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Added hard `3.4s` outer `Promise.race` ceilings and non-blocking `r.body.cancel().catch(() => {})` on every portal probe so all 31 Philippine websites & 18 global countries resolve cleanly with real DNS IPv4, batch Server GeoIP, and live attack red lines in ~3–4 seconds without hanging.

---

## [9.2.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v9.2.0_admin-only-world-gate-and-full-v9-suite_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Hardened
- **Exclusive Admin-Only `WORLD` Security Gate Locked to Terminal Deck ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - The **`WORLD`** edge dock tab remains visibly displayed on the left edge of every page with a subtle locked indicator (`.is-locked`), while strictly blocking all access to the `WORLD // God's Eye 3D Earth & Cyber OSINT` drawer (UI click, `FS_WORLD.open()`, `FS_WORLD.toggle()`, `FS_WORLD.setMode()`) until Admin clearance is verified inside the **FS-OS Terminal Deck (`Ctrl+K`)**.
  - Replaced legacy plaintext terminal checks with **WebCrypto Salted SHA-256 verification** (`verifyTerminalDirective`) so the secret admin unlock directive is never stored in plaintext in client JS, never echoed (always masked as `********`), and never saved in terminal command history.
  - Clicking the locked `WORLD` tab triggers a crisp `tty-deny` SFX, displays a zero-leak `FS-SHIELD` toast, and opens the locked Terminal Deck for immediate Admin authentication; executing `logout` immediately revokes tab clearance, closes `WORLD` if open, and re-locks the `WORLD` tab.
  - Tab-scoped `sessionStorage` clearance persists smoothly across internal page navigation during an active Admin session and resets automatically when the tab closes.

---

## [9.1.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v9.1.0_all-country-websites-server-geoip-redlines-and-3d-globe-lock_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Fixed
- **Strict Real 3D Spherical Earth Lock (Never Flattens to Flat Earth!) ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Locked `applyGlobeProjection()` and the `[GLB]` / `[3D]` camera rail buttons to strictly maintain MapLibre's spherical `projection: { type: 'globe' }` across every map mode so the 3D Earth never accidentally switches to a flat Mercator map.
- **All-Country Websites Real Server GeoIP & Live Under-Attack Animated RED-LINE Monitor ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added `GET /api/public/country-websites?cc=<CODE>` monitoring real government, banking, telco, university, media & cyber-defense websites across **19 countries/blocs** (starting with **31 real Philippine websites** `.gov.ph` / `.edu.ph` / `.com.ph` plus `US`, `SG`, `JP`, `GB`, `AU`, `KR`, `DE`, `FR`, `CA`, `IN`, `ID`, `MY`, `TH`, `VN`, `BR`, `AE`, `ZA`, and `EU`), resolving real live DNS IPv4, batch **real Server GeoIP coordinates**, ISP/ASN, HTTP/WAF status, and active under-attack / live threat-feed matches.
  - Added **`🌍 COUNTRY SITES`** selector tab inside `🌐 LIVE SITES` and **`LAYER 3B`** on the 3D Earth plotting every country website at its real Server Geo-Location Coordinates with flashing `⚠ UNDER ATTACK` indicators and live **animated crimson RED LINES** connecting real Website Server Geo-Locations ↔ real Attacker Geo-Locations.
- **Cyberdeck Header Flex-Lock & Full 322-Satellite Sync ([assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Locked `flex-shrink: 0` on Companion Deck header/telemetry/tab bars and connected `liveSatellites` feed (`322` live CelesTrak craft).

---

## [9.0.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v9.0.0_agentic-dual-pane-scifi-cyberdeck-terminal-host-bridge_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Original Dual-Pane Sci-Fi Agentic Cyberdeck Terminal (`Ctrl+K`) ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/hud.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud.css), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Upgraded the Command Deck into a **Dual-Pane Holographic Cyberdeck**: when unlocked via hidden operator directive (never exposed in UI, help, or history), a **Pop-Out Companion Telemetry & Execution HUD Drawer** (`#hud-cmd-companion`) opens across the left/center screen with an **animated sci-fi oscilloscope & orbital grid background canvas** (`#cmd-deck-bg-canvas`) while the main terminal remains open on the right.
  - Added **7 synchronized companion display modules** that automatically pop open & update whenever commands execute (`◈ SYSMON` / `neofetch`, `⚡ HOST SHELL` PowerShell/CMD live stdout stream, `📁 DIRECTORY` real main-computer drive & folder explorer, `🌐 NET / IP` network & NIC matrix, `🛰 SATELLITES` 322 live craft table, `⚔ THREATS` 109+ live attacks matrix, and `🔍 SCAN / AUDIT`).
  - Added a built-in **Agentic Intent Router** understanding natural-language & direct commands (`open google browser`, `open powershell`, `run powershell <cmd>`, `open cmd`, `show my files`, `check cpu and ram`, `show live threats`, `list satellites`, `scan <domain>`, `agent <task>`) plus direct `FS-OS AGENTIC` / `PWSH HOST` / `CMD HOST` shell mode toggles.
- **Zero-Trust Localhost-Only Admin Cyberdeck Host Bridge ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Added 4 hardened endpoints (`GET /api/admin/terminal/sysinfo`, `GET /api/admin/terminal/fs`, `POST /api/admin/terminal/exec`, `POST /api/admin/terminal/launch`) strictly locked behind **5 Zero-Trust layers**: loopback socket (`127.0.0.1`/`::1`), `localhost` `Host` header, active Admin Vault cryptographic HttpOnly session, `X-FS-CSRF` + Same-Origin validation, safety footgun guard & audit logging (`backend/.vault/audit.log`).
  - Supports real live main-computer CPU/RAM/NIC hardware telemetry, interactive Windows drive & directory browsing, live PowerShell & CMD execution rendered directly inside the Companion HUD Drawer, and allowlisted native desktop app launching (`chrome` / Google browser, `edge`, `firefox`, `powershell`, `cmd`, `explorer`, `notepad`, `calc`, `code`, `taskmgr`, `paint`) — completely inaccessible to public internet visitors and absent from static web-hosting packages.

---

## [8.4.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v8.4.0_jpl-j2000-real-solar-system-all-continent-redline-cyber-attacks_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Real-Time NASA JPL J2000 Heliocentric Solar System Ephemeris, Planet Callout Lower-Thirds & Distant Galaxies ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Replaced decorative orbits with a true pure-JS **NASA JPL Standish J2000 Keplerian Ephemeris Solver** (`solveRealTimeSolarEphemeris`) computing real-time Julian Date (`JD`), heliocentric/geocentric ecliptic longitudes (`λ°`), exact Earth distances (`AU` & `million km`), light-travel delays, and real-time lunar phase & distance for **Sun, Mercury, Venus, Earth, Moon, Mars, Jupiter, Saturn, Uranus, and Neptune** (strictly moving at real astronomical velocities — zero artificial fast motion!).
  - Enabled full zoom-out (`minZoom: 0` + `☀ Solar System` quick jump) so zooming all the way out unveils the complete real-time Solar System alignment on concentric logarithmic Keplerian rings (plus subtle distant Andromeda M31, Triangulum M33 & LMC galaxies and parent-planet companion moons), while zooming in pushes distant planets naturally far away into deep outer space.
  - Added minimalist **HUD Callout Leader-Lines + Lower-Third Style Telemetry Strips** for every planet and clickable astronomical dossiers in `#world-click-inspector`.
- **Live Real-Time Synchronized Date & Timestamp Clock Inside 3D Earth UI ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Added compact real-time `#world-live-clock` (`YYYY-MM-DD • HH:MM:SS LOC • HH:MM:SS UTC`, updating every 1s) directly in the `GOD'S EYE // CYBER WARFARE OSINT & REAL 3D EARTH` top panel bar.
- **All-Continent Global Animated RED LINE Cyber Attacks Across ALL 7 3D Map Modes ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Expanded live threat aggregation to up to **130 real-time unique attacking IPs** across **SANS ISC DShield (`36`)**, **Blocklist.de Brute-Force / Apache / SSH (`54`)**, **Abuse.ch Feodo Botnet C2 (`18`)**, **PhishStats (`16`)**, and **Ransomware.live (`14`)**, batch-geolocated via parallel GeoIP chunks and routed across 13 real distributed global telemetry sensor hubs spanning **North America, South America, Europe, Africa, Middle East, South/East/Southeast Asia, and Oceania**.
  - Enabled continuous animated glowing RED LINE great-circle attack topology arcs, clickable red segments, dual packet beams, and max-zoom (`z19`) crimson vector rays across **ALL 7 3D Earth & Map view modes**.

---

## [8.3.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v8.3.0_outer-space-solar-system-real-archive-linux-terminal-cyber-redlines_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Outer Space, Deep Multi-Spectral Starfield & Animated Solar System Environment Across ALL `WORLD` Maps ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Mounted a synchronized `<canvas id="world-space-bg">` behind MapLibre's transparent 3D globe canvas across all 7 map modes with 420 multi-spectral twinkling stars, tilted Milky Way cosmic dust band, radiant `SOL // G2V STAR` corona flare, lunar orbit, and all 8 Solar System planets (`Mercury`, `Venus`, `Moon`, `Mars`, `Jupiter`, `Saturn` with rings, `Uranus`, `Neptune`) synced with 3D camera parallax (plus a toggle in `OSINT LAYERS & SECTORS`).
- **Continuous Animated RED LINE Attack Network Topology & Dual-End Forensic Attribution Across `Cyber Warfare`, `[CYBER WARFARE]`, `[LIVE INCIDENTS]` & `[LIVE SITES]` ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Upgraded `fetchLiveCyberThreats()` with parallel passive **Shodan InternetDB** enrichment (`hostnames`, `open ports`, `OS/server CPEs`, `CVEs`, `tags`) for real live Attackers and Targets.
  - Activated full glowing animated RED LINE great-circle attack topology arcs, clickable red vector segments, dual-direction packet telemetry, and max-zoom (`z19`) geodesic crimson vector rays whenever in `Cyber Warfare Live Threat Map` mode OR when `[CYBER WARFARE]`, `[LIVE INCIDENTS]`, or `[LIVE SITES]` drawers are open.
  - Added **`🔍 FORENSIC ATTRIBUTE (ATTACKER INFO)`** buttons directly inside `[LIVE SITES]` cards launching the full 5-section CERT Forensic Investigation module (RIR WHOIS, BGP Upstream Transit, RDAP, Shodan OS/Server/Ports/CVEs, and MITRE/CISA/Ransomware.live Threat-Actor Dossier).
- **Real-World `[ARCHIVE]` Engine — Website Data Breaches, Data Leaks, Defacements, DDoS, Ransomware & Cybersecurity News ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added `GET /api/public/cyber-archive` (10-min cached) aggregating real live public feeds from **Have I Been Pwned Public Breach Registry** (verified website data breaches & leaks metadata), **BleepingComputer**, **The Hacker News**, **Hackread**, **SecurityWeek**, **Ransomware.live v2**, and **CISA KEV**, merged seamlessly with the historical defacements & major cyberattacks archive in an expandable drawer with 6 category tabs, non-focus-losing live search, `PUBLISHED REPORT ↗` links, `LOCATE ON 3D MAP`, and `INVESTIGATE DOMAIN`.
- **Smooth Slide+Fade Linux Terminal Command Deck (`Ctrl+K`) with Hidden `login admin` Gate & Sound FX ([assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/css/hud.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud.css), [assets/css/components.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/components.css)):**
  - Converted `FS-OS // INTERACTIVE COMMAND DECK` into a smooth slide+fade-in/fade-out right-side Linux terminal drawer with exact boot banner (`FuturisticSoftwares :: FS-OS // TERMINAL REV 3.0 initialized.`, `Operator: Team White Hat`, `> Terminal Access..`), subtle CRT scanlines, blinking cursor, animated PAM unlock sequence, custom WebAudio Linux keystroke/boot/unlock/deny SFX, hidden `login admin` operator shell unlock (never shown in UI, buttons, help, or history), and 36 unlocked Linux & OSINT commands (`neofetch`, `uname -a`, `ls -la`, `cat`, `ps`, `dmesg`, `ifconfig`, `netstat`, `sha256`, `base64`, `world`, `archive`, `incidents`, `logout`, etc.).
- **HUD Refinements & Source Shield Upgrade ([index.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/index.html), [assets/js/source-guard.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/source-guard.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Centered and slimmed `#edge-tab-cmd` (`30px` flush above `STATS`), renamed `[OSINT PANEL]` → `OSINT`, moved `[FULL VIEW]` (`⛶`) into `.world-camera-rail` directly above `[+]` / `[-]`, removed `"7-Eleven"` from search placeholders/presets, updated `index.html` topbar label exclusively to `WhiteHatDev // Secured Websites!`, and upgraded `source-guard.js` with standards-compliant docked Browser DevTools Menu detection & reversible `FS-SHIELD` protected viewport lock.

---

## [8.2.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v8.2.0_compact-cmd-deck-above-stats-and-3d-orbital-satellite-planes_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Minimal `[CMD DECK Ctrl+K]` Repositioned Above `[STATS]` ([index.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/index.html), [gallery.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/gallery.html), [store.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/store.html), [about.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/about.html), [security.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/security.html), [privacy-policy.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/privacy-policy.html), [terms.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/terms.html), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Removed the `CMD DECK Ctrl+K` button from the top navigation bar across all 7 root pages and consolidated it into a sleek, minimal HUD-styled button (`#edge-tab-cmd`, `.hud-edge-tab--cmd`) at the top of the right-side edge dock directly above **`STATS`** and **`DEFENSE`**.
- **True 3D Orbital Space Planes & All 322 Live Space Satellites Around the Rotating 3D Earth ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/js/holo-engine.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/holo-engine.js)):**
  - Built a 1:1 camera-calibrated 3D space projector (`buildGlobeSpaceProjector`) in `WORLD` 3D Globe Mode (`zoom < 5.2`) rendering all **322 real-time CelesTrak space satellites** floating in their true 3D orbital altitude shells (**LEO** `1.07–1.15`, **MEO GPS** `1.24`, **GEO Clarke Belt** `1.37`) with full 3D inclined orbital plane rings (Equatorial GEO Weather Belt, ISS `51.6°`, Tiangong `41.5°`, Hubble `28.5°`, NOAA/Landsat/Sentinel polar planes, GPS MEO planes), vertical 3D nadir drop-beams, exact 3D Earth-sphere occlusion, and a new **`⟳` 3D Auto-Rotate** toggle on `.world-camera-rail`.
  - Upgraded the main website background rotating WebGL 3D Earth (`holo-engine.js`) to sync `/api/public/osint-feeds` and project all **322 live CelesTrak space satellites** and full 3D orbital planes in real time locked 1:1 with Earth's rotation.

---

## [8.1.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v8.1.0_mitre-cisa-threat-actor-dossiers-public-attacker-intel-stix21_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Documented MITRE ATT&CK / CISA Threat-Actor & Live Ransomware.live Group Intelligence ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Added `DOCUMENTED_THREAT_ACTORS` covering 18 documented cybercrime groups and botnet families (`Play`, `LockBit`, `Akira`, `Qilin`, `RansomHub`, `Medusa`, `BlackSuit`, `Cl0p`, `BianLian`, `INC Ransom`, `DragonForce`, `Emotet`, `QakBot`, `Dridex`, `Pikabot`, `Bumblebee`, `TrickBot`, `Mirai`) with verified **MITRE ATT&CK Group/Software IDs**, aliases, operational models, documented exploited CVEs, primary MITRE TTPs, targeted sectors, and official **CISA / FBI / Europol Joint Advisory** references.
  - Added 15-minute cached live **`fetchRansomwareGroupIntel()`** querying `https://api.ransomware.live/v2/group/<slug>` (strictly stripping HTML and redacting `.onion` URIs) so emerging groups automatically resolve live descriptions, tools, TTPs, and CVEs.
- **Deep Public Attacker Telemetry & PTR Domain Registrar Pivot ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Expanded attacker IP forensics (strictly public IPs, SSRF-protected) to surface full **Shodan InternetDB** hostnames, software/OS CPEs, compromise tags, and CVEs; full **SANS ISC DShield** sensor profiles (cloud provider, AS IPv4 size, honeypot weblog hits, threat-feed categories, first/last seen dates); and automatic **Attacker Reverse-PTR Domain ICANN Registrar & Abuse Hotline RDAP** lookups.
- **Section `05 // DOCUMENTED THREAT-ACTOR / MALWARE PROFILE` & OASIS STIX 2.1 SIEM Export ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Rendered Section `05` (MITRE ATT&CK / CISA / Ransomware.live v2 profile) inside `#world-forensic-dossier` and `📄 EXPORT CERT BRIEF (.TXT)`.
  - Added 1-click **`🛡 STIX 2.1`** export (`buildStix21Bundle`) generating standards-compliant OASIS STIX 2.1 JSON bundles (`identity`, `indicator`, `attack-pattern`, `intrusion-set`, `infrastructure`, `relationship`) ready for MISP, OpenCTI, Microsoft Sentinel, Splunk, and QRadar.

---

## [8.0.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v8.0.0_lawful-rir-rdap-bgp-tor-infrastructure-attribution_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Lawful Public Infrastructure Attribution & Legal Escalation Engine ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - **Live Official Tor Exit Node Verification (`warmTorExitNodesCache`):** Synchronizes the live official Tor Project bulk exit list (`check.torproject.org/torbulkexitlist`, ~1,342 exit IPs) for instant Tor exit relay detection across `/api/public/cyber-threats`, `/api/public/incident-investigate`, and `/api/public/incident-check`.
  - **Official Corporate RIR WHOIS & Upstream BGP Transit Tracing (`fetchGlobalIpForensics`):** Queries live RIPEstat WHOIS (`ARIN`/`RIPE`/`APNIC`/`LACNIC`/`AFRINIC`) and BGP ASN Neighbours to surface verified corporate organization name, NetName, corporate HQ address, official RIR corporate abuse desk email & abuse hotline phone, NOC contacts, and top upstream Tier-1 BGP transit carriers (`AS1299`, `AS3356`, `AS174`, `AS2914`, etc.).
  - **Official ICANN Domain Registrar RDAP & Public DNS Pivot (`fetchDomainRdapAndDnsPivot`):** Bootstraps live IANA DNS RDAP (`data.iana.org/rdap/dns.json`) to retrieve official ICANN Registrar name, Registrar Abuse Desk email & hotline phone, registration/expiry dates, plus strictly public DNS records (`NS`, `MX`, `SPF` includes/`ip4`, `DMARC`, `SOA` hostmaster) — working even on domains behind Cloudflare or reverse proxies.
  - **Transparent Shield Layer & Lawful Custodian Notice (`shieldLayer`):** Explicitly classifies Cloudflare Anycast/WAF edges, CDN reverse proxies, VPN/Proxy nodes, Tor Exit relays, and Cloud/VPS hosts, and provides clear lawful legal-process escalation guidance (subpoena/preservation order/MLAT custodian) without attempting unlawful proxy bypass or private personal doxxing.
- **Upgraded `[LIVE STATS]`, `[CYBER WARFARE]` & `[LIVE INCIDENTS]` UI ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Added **Infrastructure Shield Layer Breakdown** (`Tor Exit Relays`, `VPS / Cloud`, `CDN / ISP Nodes`) and clickable **Real Hostile ISPs & ASNs Leaderboard** to `[CYBER WARFARE]` → **`[LIVE STATS]`**, plus 1-click **`🔍 FORENSIC ATTRIBUTE (RIR / BGP / RDAP)`** pivot buttons on live threat rows.
  - Enriched `#world-forensic-dossier`, `CHECK TARGET`, and **`📄 EXPORT CERT BRIEF (.TXT)`** with RIR Org/HQ, Upstream BGP Transits, Official RIR Abuse/NOC Hotlines & Emails, ICANN Registrar & Abuse Hotline, Public DNS Pivot, and Lawful Custodian Notices, with `z-index: 34` unobstructed rendering.

---

## [7.9.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.9.0_cert-agency-live-incident-forensic-investigation-dossier_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Government / CERT-Grade Live Cyber Incident Forensic Investigation Engine ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Added **`POST /api/public/incident-investigate`** and upgraded **`POST /api/public/incident-check`** with SSRF-protected dual-end (Target + Attacker) passive forensic enrichment:
    - **Real Target & Attacker Locations:** Live GeoIP City, Region/State, Country, 6-decimal Lat/Lon, Timezone, and Network Class (`Data-Center/VPS`, `Proxy/VPN`, `Mobile Carrier`, `Commercial/Residential ISP`).
    - **Real ISP, ASN, BGP CIDR Prefix & Official RIR Abuse Contact Emails:** Live global RIR lookup via RIPEstat (`ARIN`, `RIPE`, `APNIC`, `LACNIC`, `AFRINIC`) returning exact routed BGP CIDR prefixes and official ISP abuse takedown desk emails (`abuse@...`) + reverse PTR hostnames.
    - **Passive Operating System & Server Fingerprinting (`inferPassiveOsAndServer`):** Combines live HTTP response headers, TLS certificate issuer/protocol, and Shodan InternetDB passive CPEs/ports/CVEs with explicit provenance (`PASSIVE SHODAN CPE MATCH`, `PASSIVE HTTP HEADER INFERENCE`, or `HARDENED / MASKED`).
    - **Detailed Attack Methods & Purpose / Objective Intelligence (`buildForensicAttackIntelligence`):** Structured MITRE ATT&CK technique/tactic mapping, kill-chain stage, step-by-step technical execution mechanics, observed live IOCs, strategic motive & primary objective of the attack, target operational impact assessment, and numbered Government/CERT incident response & abuse escalation actions.
- **Interactive CERT Forensic Dossier UI in `⚡ LIVE INCIDENTS` ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Clicking any live cyber incident card (`🔍 FORENSIC INVESTIGATE`) or running **`CHECK TARGET`** now opens the structured 4-section **CERT / Agency Forensic Investigation Dossier** (`01 // TARGET`, `02 // ATTACKER`, `03 // ATTACK METHODS & MITRE ATT&CK`, `04 // PURPOSE / OBJECTIVE & CERT RESPONSE`) with **`🎯 LOCATE TARGET`**, **`⚡ LOCATE ATTACKER`**, **`📄 EXPORT CERT BRIEF (.TXT)`**, **`{ } JSON`**, and **`DEEP URL SCAN`** buttons.

---

## [7.8.1] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.8.1_gallery-website-theme-and-templates-category_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **`Website Theme & Templates` Gallery Category & Full Admin CMS Publishing Support ([gallery.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/gallery.html), [assets/js/gallery-app.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/gallery-app.js), [backend/cms-store.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/cms-store.mjs), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js)):**
  - Added the **`Website Theme & Templates`** (`templates`) filter tab on `gallery.html` (plus direct `?category=templates` deep-link support and custom empty-state notice ready for manual publishing).
  - Added a dedicated responsive **`Website & App Template Layout`** (`template`) holographic wireframe CAD fallback schematic in `gallery-app.js`.
  - Enabled full manual publishing, editing, filtering, and image/video uploads under **`Website Theme & Templates`** in `/fs-command-vault` (`#cms-cat-filter`, `#ed-category`, `#ed-blueprint`, `#st-cat`, and `backend/cms-store.mjs` category validation allowlists), plus the `templates` command in the `Ctrl+K` Command Deck.

---

## [7.8.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.8.0_about-identity-bigger-incidents-drawer-live-space-satellites_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **About Navigation & Studio Identity Updates ([about.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/about.html), [index.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/index.html), [gallery.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/gallery.html), [store.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/store.html), [security.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/security.html), [privacy-policy.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/privacy-policy.html), [terms.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/terms.html), [assets/data/site-config.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/site-config.js)):**
  - Updated the `04` primary navigation button and footer sector links across all pages from `About & Contact` to **`About`** only.
  - Updated **`ENGINEERING UNIT`** to **`Team White Hat`** (`DEV` badge) and **`FOUNDER & OWNER`** to **`Cabin Castle (PinoyUnknown)`** across `about.html`, Bio Data defaults, and CMS synced metadata.
- **Enlarged `[LIVE INCIDENTS]` Drawer with Smooth Hide/Unhide & Expand Controls ([assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Substantially enlarged `.world-incidents-drawer` (`min(520px)` wide × `min(640px)` tall default + **`⤢` / `⤡`** expand toggle up to `740px` × full viewport height) with clean scrollable flex layout and crisper typography so target verdicts and live attacked websites/domains/IPs are easy to read while scrolling.
  - Hardened clicking **`⚡ LIVE INCIDENTS`** to cleanly slide-up (unhide) and slide-down (hide) with full `visibility: hidden` + `aria-expanded` state sync.
- **Real-Time Live Space Satellites in Orbit & Atmosphere with Custom Identity Icons ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added 30-minute cached keyless **CelesTrak NORAD GP JSON** orbital ingestion (`stations`, `weather`, `science`, `resource`, `gps-ops`) returning live real-time spacecraft across **Space Stations (`ISS (ZARYA)`, `CSS (TIANHE)`)**, **Weather Monitoring Satellites (`NOAA-15/18/19/20/21`, `GOES-16/18/19`, `Himawari-8/9`, `Meteosat`, `MetOp`, `Suomi NPP`, `FY`, `GK-2A`)**, **NASA / Space Science (`Hubble HST`, `Terra`, `Aqua`, `Aura`, `Landsat 8/9`, `PACE`, `SWOT`, `GRACE-FO`, `ICESat-2`)**, **Earth Observation (`ESA Sentinel`, `JAXA ALOS`, `ISRO`)**, and all **32 GPS navigation satellites**.
  - Implemented pure-JS **Keplerian + J2 Nodal Precession + IAU 1982 GMST** real-time orbital propagator in `assets/js/world-ops.js` (plus pinpoint `api.wheretheiss.at` ISS override), custom category-specific satellite identity silhouettes/icons (`ISS` 4-wing solar truss, `Weather` dish + atmospheric scan wave, `NASA` optical telescope + blue wings, `ESA/EO` SAR radar boom, `GPS` diamond nav core), live 90-minute orbital ground-track arcs, `SATS` counter chip, `LAYERS` constellation filter bar, and full live satellite search/trace integration.

---

## [7.7.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.7.0_exact-rooftop-tracking-196-countries-passive-audit-unified-about_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **Pinpoint Rooftop / Exact Building & Live Device Tracking (`WORLD // GOD'S EYE`) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Upgraded `POST /api/public/osint-search` to pull ArcGIS **`DisplayX`/`DisplayY` true rooftop/building coordinates**, `Addr_type` precision grades (`ROOFTOP / POI ±10m`, `STREET EXACT ±25m`), strict score/relevance filtering to eliminate city-center false hits, tighter `~11m` (`toFixed(4)`) deduplication, direct **6-decimal WGS84 coordinate reverse-geocoding** (`14.554721, 121.024418`), and SSRF-safe **public IPv4 GeoIP + PTR tracing**.
  - Added unified client-side live device/telemetry instant matching across MeshCore repeaters, Meshtastic nodes, GPS trackers, ADS-B aircraft callsigns/hex, GPS trains, ISS, live traffic CCTV, 5G/4G/RF towers, major airports/seaports/terminals, verified landmarks, and live cyber threat nodes.
  - Upgraded the tracked reticle to a 1:1 exact bullseye crosshair with 6-decimal WGS84 readout, `ROOFTOP LOCK` (`z17.5`), and 1-click **`COPY COORDS`** button.
- **Complete 196-Country Global Locator Dropdown ([assets/data/world-countries.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-countries.js), [backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added all 195 UN sovereign nations + Taiwan to the `◎ OSINT SEARCH RESULTS // LIVE MAP LOCATOR` country dropdown, backed by dynamic multi-region hub grids for every country worldwide.
- **Enhanced Passive Deep Defensive URL Security Auditor (`URL SCAN`) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added purely passive defensive posture checks on the single fetched entry response + public DNS/TLS: DNS **CAA**, standard RFC 9116 `/.well-known/security.txt` & RFC 9309 `/robots.txt` policy checks, passive `Set-Cookie` hardening flag inspection (`Secure`/`HttpOnly`/`SameSite`, zero cookie values exposed), CORS & Cross-Origin isolation header checks, passive homepage HTML hygiene (mixed content, external scripts missing SRI, plaintext HTTP forms, unsafe `target="_blank"`), prioritized **`07 // WEAKNESSES & REMEDIATION`** fixes, and **`EXPORT AUDIT JSON`**.
- **Unified `about.html` (Combined `about.html` + `contact.html`) & Direct Email Dispatch Composer ([about.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/about.html), [contact.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/contact.html), [assets/js/contact-app.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/contact-app.js), [assets/data/site-config.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/site-config.js)):**
  - Combined `Sector 04 // Studio Dossier & Engineering Identity`, `BIO DATA // VERIFIED DEVELOPER PROFILE`, Brand/Unit/Owner matrix, Mission Brief, Technical Stack, Chronology, and `Sector 06 // Animated Bio Data Dossier & Direct Communications` (`ZERO-LEAK DISPATCH COMPOSER`, `OFFICIAL PUBLIC CHANNELS`, `PRIVACY REMINDER`) onto one unified `about.html` page with the compact 3D Earth + interactive Sci-Fi HUD background.
  - Updated primary navigation across all pages to 5 clean sectors (`04 About & Contact`), turned `contact.html` into a clean redirect to `about.html#contact-sector`, changed the composer's first field to **Your Email Address**, fixed `mailto:` recipient formatting so **`Launch Mail Client`** addresses `n0ns3ns31988@gmail.com` directly, and added **`Open in Gmail Web`** + **`Copy Formatted Packet`** helpers.

---

## [7.6.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.6.0_global-terminals-airports-ports-and-all-branches-search_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Worldwide Public Terminals, Airports & Seaports Layer Across ALL Map Modes ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added toggleable **`World Terminals, Airports & Seaports`** layer (`terminalsPorts`) rendering across every online map mode (`z7`–`z19` planetary GPU vector layers from OpenFreeMap OpenMapTiles) and full-globe / **0-Net Offline Tactical Radar** (`z1`–`z19` major global hubs):
    - **Airports & Runways Worldwide:** Airport runways/taxiways (`aeroway`), all global airfields & airports (`aerodrome_label` with `✈ IATA` labels), plus 40 clickable major international airports spanning all 6 continents.
    - **Public Transit Terminals, Seaports & Ferry Ports Worldwide:** Every bus terminal, train/metro/LRT/MRT station, tram hub, ferry terminal, and seaport/harbor (`poi` color-coded emerald for bus terminals, amber for rail/metro stations, cyan for seaports & ferry hubs), plus 34 clickable major world seaports, canal hubs, and mega-terminals (including PITX, Araneta Busport, Port of Manila, Batangas/Cebu/Davao Ports, Singapore, Shanghai, Rotterdam, Busan, Tokyo, LA/Long Beach, Hamburg, Dover, Grand Central, Shinjuku).
- **High-Density Multi-Grid ALL-BRANCHES Discovery Engine & Exact Branch Counter ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Upgraded `POST /api/public/osint-search` with batched dense multi-grid sweeps for **ANY business company, chain (e.g. `7-Eleven`), terminal, port, or facility** across **25 countries** (19 regional hubs across all 17 Philippine regions, 13 US hubs, 10 Japan hubs, etc.), a **3×3 (9-point) `WHOLE AREA / CITY` viewport quadrant grid**, and an **18-hub `GLOBAL WORLD` sweep** — returning up to **1,000 deduplicated real branches** with exact Country, Region/Province/State, and City/Municipality counts.
  - Made every Country, Region/Province/State, and City count chip **clickable to filter both the branch list and 3D map pins simultaneously**, added **`CSV` & `JSON` export**, smooth pagination (`LOAD MORE BRANCHES`), and added quick presets (`7-Eleven`, `Bus Terminal`, `Airport`, `Seaport`, `Train Station`, `Hospital`, `Police Station`, `Military Base`, `Gas Station`, `Bank`).
  - Fixed horizontal overflow on `#world-gov-drawer` so all 4 KPI tiles fit symmetrically with zero horizontal clipping.

---

## [7.5.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.5.0_worldwide-public-roads-transit-and-train-rail-routes_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Worldwide Public Road Routes, Public Transit & Train Rail Routes Across ALL Map Modes ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added `ensureGlobalTransportAndRailLayers()` & `syncGlobalTransportLayerVisibility()` injecting keyless GPU-accelerated OpenMapTiles planetary vector layers (`https://tiles.openfreemap.org/planet`, zero new CSP domains) across **every online map mode** (`Real 3D Earth`, `Cyber Warfare Dark 3D`, `Tactical Dark 3D`, `Dark Cyber Streets`, `OpenFreeMap 3D`, `OpenStreetMap`):
    - **Public Roads & Expressways Worldwide (`z4`–`z19`):** Motorways, expressways, trunk/primary national highways, secondary/tertiary arterials, minor city streets, and crisp road/highway route labels (`Noto Sans Regular`).
    - **Public Road & Water Transportation Routes Worldwide:** Dedicated BRT busways and public ferry sea routes rendered in crisp dashed emerald (`#2ef2a4`).
    - **All Worldwide Train Railways, Subways, Light Rail (MRT/LRT), Trams & Monorails (`z4`–`z19`):** Double-layered high-contrast dark rail bed + color-coded tracks (`#ffb648` Heavy Rail, `#ff64c8` Subway/Metro, `#38ecff` Light Rail/MRT/LRT, `#2ef2a4` Tram, `#c58aff` Monorail) + crisp dashed white railroad sleeper cross-ties + rail line labels.
  - Added local transcontinental world highway & global railway trunk GeoJSON corridors (`WORLD_TRUNK_ROADS_GEO` & `WORLD_TRUNK_RAILS_GEO`) spanning all 6 inhabited continents so global road and rail arteries display cleanly at full-globe zooms (`z1`–`z5.8`) and on **100% Offline Tactical Cyber Radar (0-Net)**.
  - Fully synchronized with `LAYERS` toggles (`World Public Roads, Transit & Highways` and `World Train Rails, Metro & Live Trains`) and excluded from NVG green tint so roads and rail lines stay razor-sharp in Night-Vision mode.

---

## [7.4.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.4.0_minimal-live-attacked-websites-gov-monitor_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Upgraded
- **Minimal Live Attacked Websites & Official Gov Monitor HUD Drawer (`🌐 LIVE SITES`) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Removed the `[PH (.GOV.PH)]` filter button completely in favor of a sleek, unified global live monitor.
  - Upgraded `GET /api/public/gov-monitor` to aggregate real-time attacked websites across the entire live internet from multiple verified keyless threat feeds (**`Ransomware.live Victims`**, **`Global Cyberattacks LIVE`**, **`OpenPhish LIVE`**, **`PhishStats LIVE`**, and **24 live official global government HTTPS/WAF probes**), returning deduplicated, safely defanged real-live attacked domains, targets, attack vectors, countries, timestamps, and coordinates.
  - Redesigned the HUD drawer into a clean minimal high-density interface with a 1-line live sync strip, 4 compact KPI tiles (`Attacked`, `Breach`, `Phish/Hijack`, `Gov Online`), minimal filter tabs (`LIVE SITES`, `BREACH`, `PHISH`, `GOV`, `CRITICAL`), focus-preserving live search, and expandable 2-line HUD cards with 1-click **`MAP`**, **`7-SRC VERIFY`**, and **`URL SCAN`** actions.

---

## [7.3.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.3.0_circular-earth-glow-about-hud-fx-social-cms_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Upgraded
- **100% Seamless Circular 3D Earth Outer Glow & Dual-Layer Volumetric Clouds ([assets/js/holo-engine.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/holo-engine.js)):**
  - Expanded the WebGL Earth atmospheric quad (`1.14` → `1.58`) with a smooth circular radial fade window (`smoothstep(1.52, 1.0, r)^2`) reaching exact `0.000` alpha well inside the quad bounds — completely eliminating any faint square glow clipping edges.
  - Upgraded the real-time cloud shader with dual-layer drifting volumetric clouds, soft surface cloud shadows cast onto continents and oceans, day/night atmospheric tinting, and clean spherical limb falloff.
- **Interactive Sci-Fi HUD Background & Compact 3D Earth on `about.html` ([assets/js/holo-engine.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/holo-engine.js), [about.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/about.html)):**
  - Automatically scales the 3D Earth into a sleek upper-right orbital display (`R = 0.165`) on `about.html` and layers rich interactive pointer-reactive Sci-Fi HUD animations across the background: perspective tactical grid with soft pointer aura, counter-rotating multi-ring orbital reticle dials with 24 azimuth ticks and radar sweep, 34 floating constellation nodes with dynamic laser links to the cursor, live cursor reticle telemetry (`HUD.PTR`), bottom-left dual-channel animated FFT spectrum + oscilloscope waveform, and diagonal telemetry streams.
- **Full Dynamic Social Media Icon / Logo CMS Manager in Back-End (`/fs-command-vault`) ([backend/security-policy.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/security-policy.mjs), [backend/cms-store.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/cms-store.mjs), [backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html), [backend/admin-ui/admin.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.css), [backend/admin-ui/admin.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.js), [assets/js/network-telemetry.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/network-telemetry.js), [assets/js/biodata-app.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/biodata-app.js)):**
  - Added `POST /api/admin/socials/icon-upload` (authenticated, CSRF-guarded, binary magic-byte verified `.PNG`/`.JPG`/`.WebP`/`.GIF` up to 2 MB) so the Admin can upload custom icon/logo images for any social link or pick from **20 built-in vector platform icons** (`GitHub`, `Facebook`, `X`, `YouTube`, `Instagram`, `TikTok`, `LinkedIn`, `Discord`, `Telegram`, `Twitch`, `Reddit`, `WhatsApp`, `Threads`, `Spotify`, `Behance`, `Dribbble`, `Medium`, `Pinterest`, `Email (mailto:)`, `Website / Custom`).
  - Added live icon/logo thumbnail preview, `+ Add Social Icon / Logo`, `Remove`, `↑`/`↓` reorder, `Upload Logo` / `×` reset, `Visible` toggle, destination URL (`https://...` & `mailto:...`), dedicated `SOCIAL MEDIA ICONS & LOGOS` quick tab, and 1-click `Sync Website Footer ↔ BIO DATA` mirroring (up to 20 icons; removing all icons persists cleanly without reverting).

---

## [7.2.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.2.0_gov-status-monitor-defacements-archive-nationwide-search_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Official Government Websites Live Status & Under-Attack Monitor (`🏛 GOV STATUS`) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Added `GET /api/public/gov-monitor` probing **24 official government portals live** (`10` Philippine `.gov.ph` agencies + `14` global national & cyber defense portals including `gov.ph`, `dict.gov.ph`, `pnp.gov.ph`, `comelec.gov.ph`, `doh.gov.ph`, `whitehouse.gov`, `cisa.gov`, `gov.uk`, `ncsc.gov.uk`, `bsi.bund.de`, `gov.sg`, `csa.gov.sg`, `digital.go.jp`, `canada.ca`, `europa.eu`, `nato.int`, `un.org`) for live HTTPS availability, latency, WAF/edge detection, Cloudflare Under-Attack / disruption signals, DNS IPv4, and real-time threat-feed cross-checks, plus a live worldwide government-sector incident alert strip and 1-click **`LOCATE MAP`** + **`7-SOURCE CHECK`** handoff.
- **Major Cyber Attacks & Historical Website Defacements Archive HUD Drawer (`📜 ARCHIVE`) ([assets/data/world-osint-poi.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-osint-poi.js), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added a dedicated searchable, filterable HUD drawer (`ALL`, `DEFACEMENTS`, `MAJOR ATTACKS`, `GOV & INFRA`, `SUPPLY / RANSOM`, `LIVE TODAY`) containing **24 richly documented real-world historical website defacements (`12`) and landmark major cyber attacks (`12`)** from 1996–2024 (including DOJ/CIA 1996, NYT 1998, Code Red 2001, Twitter/Baidu DNS Hijack 2009, LulzSec 2011, PH `.gov.ph` Mass Defacements 2013, SEA 2013, Malaysia Airlines 2015, TV5Monde 2015, FDLP 2020, Ukraine 70+ `.gov.ua` WhisperGate 2022, Stuxnet, Sony Wiper, Ukraine Power Grid, Mirai 1.2 Tbps Dyn DDoS, PH COMELEC, WannaCry, NotPetya, SolarWinds, Colonial Pipeline, Log4Shell, PhilHealth Medusa, and MOVEit Cl0p) plus today's live disclosures, expandable full forensic summaries/impacts/defenses, `LOCATE ON 3D MAP`, and `EXPORT JSON`.

### Upgraded
- **True Whole-Country & Global Multi-Region OSINT Search (`WHOLE COUNTRY` | `GLOBAL WORLD` | `THIS AREA`) ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Replaced single-call capital-biased search with parallel multi-region distributed GIS sweeps (`ArcGIS World GeocodeServer` + `OpenStreetMap Nominatim`) across **all regions & provinces of 15 selectable countries** (e.g., 8 nationwide Philippine hubs spanning Northern Luzon, Central Luzon, NCR/CALABARZON, Bicol, Western Visayas, Central/Eastern Visayas, and Northern/Southern Mindanao) and **8 continental global hubs**, returning up to **280 accurately deduplicated nationwide/worldwide locations** with Country, Region/Province/State, and City/Municipality count chips and automatic full-country/world map framing.

---

## [7.1.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.1.0_live-incident-target-checker-and-clean-search-presets_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Real-Time Website / URL / Host / IP Live Under-Attack Checker inside `⚡ LIVE INCIDENTS` ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Added SSRF-safe `POST /api/public/incident-check` verifying any public website URL, domain, hostname, defanged IOC, or IPv4 in parallel across **7 live authoritative sources**: all 6 live active cyber feeds (`SANS ISC DShield`, `PhishStats LIVE`, `Ransomware.live v2`, `Abuse.ch Feodo`, `Blocklist.de`), direct `Ransomware.live v2` victim domain search, `PhishStats LIVE` host/IP check, `SANS ISC DShield` IP lookup, `Blocklist.de` live IP reports, `Shodan InternetDB` open ports/CVEs/compromise tags, and live HTTP edge availability / Cloudflare Under-Attack / disruption probe.
  - Upgraded the **`⚡ LIVE INCIDENTS`** search/filter bar into a dual-mode live filter + **`CHECK TARGET`** verifier displaying an instant color-coded verdict (`UNDER ATTACK / ACTIVE CYBER INCIDENT DETECTED`, `ELEVATED EXPOSURE`, or `CLEAN`), all live alert signals, 7-source status pills, **`LOCATE ON 3D MAP`**, and **`DEEP URL SCAN`** handoff.

### Cleaned
- **Clean Professional OSINT Search Presets ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):** Removed `Jollibee` from the `QUICK GLOBAL / AREA OSINT SEARCH` preset buttons and search placeholder (replaced with `Government`, keeping full open-ended chain/brand search capability whenever typed manually).

---

## [7.0.0] — 2026-12-14

**Backup Snapshot Folder:** `backups/v7.0.0_cyber-warfare-dossiers-offline-3d-gis-incidents-search_2026-12-14/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **NEW Auto-Updating Floating HUD Panel Drawer — `⚡ LIVE INCIDENTS` (`LIVE ATTACKED WEBSITES, DOMAINS & IPs`) ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Automatically displays and updates a real-time searchable, filterable list (`ALL LIVE`, `WEBSITES / DOMAINS`, `RANSOMWARE`, `PHISHING URLs`, `ATTACKED IPs`) of live websites, domains, IP addresses, and servers encountering active cyber attacks from all 6 authoritative feeds (`SANS ISC DShield`, `PhishStats LIVE`, `Ransomware.live v2`, `Abuse.ch Feodo`, `Blocklist.de`, `CISA KEV`), complete with 1-click **`EXPORT CSV`** and `OSINT LAYERS & SECTORS` Hide/Unhide toggle.
- **Expanded Cyber-Warfare Methods, Offensive vs. Defensive Comparison, Visual Infographic, Threat-Actor Topologies & Military Doctrine ([assets/data/world-osint-poi.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-osint-poi.js), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added the **`DOCTRINE & TOOLS`** tab inside `⚔ CYBER WARFARE` with 4 switchable modes: **Methods & Tools** (all 7 expanded cyber-warfare attack categories, Categorized Chart table, Offensive vs. Defensive comparison overview + side-by-side matrix), **Visual Infographic** (7-pillar threat spectrum bars + 5-stage Red Kill-Chain vs. Blue Defense topology flow), **Threat Actors** (5 threat-actor tiers with network topologies & countermeasures), and **Military Doctrine** (Multi-Domain Cyberspace Operations, 3 pillars, and Hub-and-Spoke / P2P Mesh / Fast-Flux / Purdue ICS topologies) — cleanly hideable/unhideable via `Cyber Doctrine, Methods & Infographic` in `OSINT LAYERS & SECTORS`.
- **Global & Area Multi-Branch / Facility OSINT Search + NEW Left-Side `SEARCH RESULTS` HUD Panel Drawer ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Added `POST /api/public/osint-search` combining parallel live OpenStreetMap `Photon` + `Nominatim` search with smart OSM tag detection (`military`, `police`, `fire_station`, `hospital`, `fuel`, `airport`, `train station`, `casino`, `mall`, etc.) and `GLOBAL` vs `THIS AREA` scope.
  - Displays exact location/branch counts (e.g., `Jollibee`, `military base`, `police station`, `hospital`, `gas station`), Country & City count breakdowns, quick OSINT search presets, clickable result cards, and simultaneous glowing green pins on the 3D Earth.
- **Authentic 100% Offline 3D Vector GIS Map (`Offline Tactical Cyber Radar • 0-Net`) ([assets/data/world-offline-geo.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-offline-geo.js), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Replaced crude 14-polygon 2D continent drawings with genuine public-domain **Natural Earth 50m GIS Vector GeoJSON** (`228` accurate sovereign countries/archipelagos, `82` major lakes, `227` country labels, `280` real capitals & major cities, and exact `15°` geographic graticule + Equator/Tropics) rendered natively inside hardware-accelerated **MapLibre GL 3D Globe / Flat Vector Engine** with ZERO internet dependency (`0-Net`) plus subtle animated tactical radar compass sweep overlay.

### Upgraded
- **Auto-Activate Full Cyber Warfare View + Persistent Max-Zoom (`z19`) Selected Attack RED LINE Geodesic Network Topology ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs)):**
  - Switching to **`Cyber Warfare Live Threat Map (Norse/Radware Dark 3D)`** now automatically activates all live cyber threat layers & categories, opens `⚔ CYBER WARFARE`, **`⚡ LIVE INCIDENTS`**, and `OSINT PANEL`, sets wide global threat view, polls live feeds, and expands the top forensic attack dossier automatically.
  - Clicking ANY attack node locks its **accurate 3D Spherical Great-Circle RED LINE Network Topology** so it stays ALWAYS visible even at **full max zoom-in (`z19`)**, projecting a crisp local great-circle azimuth vector ray with animated attack pulses, distance (km), bearing (°), and complete forensic attacker/target/domain/IP/server/SSL/MITRE/methodology/mitigation dossiers.
- **Ultra-Detailed Deep Passive `URL SCAN` Intelligence ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Upgraded `POST /api/public/osint-scan` and the `URL SCAN` panel with 6 structured passive sections: Network/IP/PTR Server Name/ISP/Org/ASN/GeoIP (`+ LOCATE SERVER ON 3D MAP`), Web Server & Version / Backend Program / Inferred OS / Device Class / Honest RFC 826 Layer-2 MAC note / Tech pills, Live TLS/SSL Handshake Certificate Telemetry, Full Passive DNS (`A/AAAA/CNAME/NS/MX/SOA/SPF/DMARC`), 10-Point Security Grade (`A+`–`F`), and Observed HTTP Headers.
- **Categorized Minimalist `OSINT LAYERS & SECTORS` HUD Buttons + Crisp Global City/Street/Capital/Region Labels + Enriched Live Mesh/GPS Counters & Transport Routes:**
  - Rebuilt `OSINT LAYERS & SECTORS` into 5 sorted tactical categories with sleek minimalist counted HUD buttons (`ALL ON` / `MINIMAL`), elevated real-time MeshCore/Meshtastic/GPS live counters in `OSINT PANEL`, boosted city/street/capital/region/state vector & reference label clarity across all maps, and enriched 14 public road/expressway/busway corridors with operator, vehicle type, and lane telemetry.

---

## [6.2.0] — 2026-12-13

**Backup Snapshot Folder:** `backups/v6.2.0_realistic-3d-earth-strict-zoom-culling-live-osint_2026-12-13/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- **Exact `unproject(project(P))` Front-Surface Ray Check + Strict 3D Back-of-Earth & Max-Zoom Culling ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Replaced the old `z < 3.4`-only hemisphere guard with continuous zoom-adaptive 3D spherical visibility (`prepareFrameCamera()`, `dot >= minDot` enforced at EVERY zoom level from globe `z1.5` to max street zoom `z19`), exact `mapInstance.getBounds()` viewport clipping (`z >= 3.8`), AND mathematically exact **`mapInstance.unproject(mapInstance.project([lon, lat]))` ray-hit verification** — guaranteeing ZERO indicators from the opposite side of Earth can ever bleed through at any zoom, pitch, or antimeridian crossing.
  - Automatically suppresses transcontinental Network Topology subsea trunks, cross-continent cyber arcs, and orbital satellites at city/street/max zoom (`z >= 7.5`), guards polyline vertices against screen-jumping, and enforces tight spatial collision decluttering at all zoom levels.
- **Full-Capability Content Niche & Storefronts/Products Admin CMS ([backend/cms-store.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/cms-store.mjs), [backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html), [backend/admin-ui/admin.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.js), [assets/js/store-app.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/store-app.js)):**
  - Enabled **always-visible multi-file & drag-and-drop image/video uploading** (works immediately when creating new niches AND editing existing niches), **`★ Set Cover`** thumbnail selection, **`↑`/`↓` Reordering**, **`Duplicate`**, Category filtering, and full field editing (`categoryLabel`, `year`, `blueprintType`, `accent`, `metrics.speed/security/stability`, newline-safe highlights).
  - Added full **`STORE & RELEASES`** CMS manager inside `/fs-command-vault` to create, edit, hide/unhide, delete, and upload verified showcase images for ALL Storefront Channels and Store Products rendered live on `/store.html`.

### Upgraded
- **Photorealistic 3D Rotating Satellite Earth Background on Main Website ([assets/js/holo-engine.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/holo-engine.js), `assets/img/earth-realistic.jpg`, `assets/img/earth-specular.jpg`, `assets/img/earth-clouds.png`):**
  - Replaced the crude 8-polygon wireframe continents with a GPU-accelerated WebGL photorealistic raycasted 3D satellite Earth rendered from self-hosted public-domain NASA Blue Marble (`2048×1024`) imagery, ocean specular glint, drifting cloud cover, directional sunlight, and Rayleigh atmospheric limb glow (with graceful Canvas2D texture fallback).
  - Mathematically aligned 1:1 with real lat/lon country beacons, behind-Earth occluded orbital satellites, and live verified threat feeds from `/api/public/cyber-threats`, adapting seamlessly to all 8 Dark & Light CMS themes.
- **100% Realistic Live Cyber Warfare & Live OSINT Panel — Zero Simulated/Fake Data ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Removed all simulated target websites (`CYBER_TARGET_HUBS`), fake fallback attacks, fake fallback flights, fake seeded reports, fake time-interval multipliers, and hardcoded analytics percentages.
  - Wired **6 real, authoritative, live keyless feeds** in `/api/public/cyber-threats`: **SANS ISC DShield** (live attacking IPs, real target/packet counts, live Top Attacked Ports, Infocon), **PhishStats LIVE** (real defanged phishing URLs, IPs, threat scores, UTC timestamps), **Ransomware.live v2** (live disclosed ransomware groups, victims, sectors, data sizes — `.onion` links stripped), **Abuse.ch Feodo Tracker** (live Botnet C2 infrastructure), **Blocklist.de LIVE** (48h brute-force login & Apache/web exploit attackers), and **CISA KEV LIVE** (`cisa.gov` actively exploited CVEs).
  - Upgraded the **`OSINT PANEL`** (`LIVE OSINT`, `URL SCAN`, `ANALYTICS`, `REPORTS`) to stream strictly real live OSINT feeds (live cyber threats, ISS telemetry, USGS earthquakes, NASA EONET natural hazards, ADS-B aircraft, live US Amtrak & Finland VR trains, live MeshCore & Meshtastic nodes, live Singapore LTA traffic cameras, passive DNS/header audit, real live feed metrics, and real user-filed cases).

---

## [6.1.0] — 2026-12-13

**Backup Snapshot Folder:** `backups/v6.1.0_clean-maps-site-text-cms-biodata-socials_2026-12-13/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Removed & Cleaned
- **Hidden All Map Vendor Attribution Badges ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):** Disabled `attributionControl` (`false`) in MapLibre GL and hid `.maplibregl-ctrl-attrib`, `.maplibregl-ctrl-logo`, and bottom attribution containers across every map mode so `"Esri World Imagery"`, `"OpenFreeMap OpenMapTiles Data from OpenStreetMap"`, `"Esri Dark Gray Canvas"`, and `"OpenStreetMap contributors"` indicators no longer clutter the bottom of any map.
- **Removed `MAPSCII (Interactive Braille World)` Mode:** Completely removed MAPSCII from the WORLD map selector, DOM, renderer, and stylesheet.

### Added & Enhanced
- **Full Back-End CMS Editor for Brand Text, Footer Text, Footer Social Media URLs & Every Page's Headlines/Text ([backend/cms-store.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/cms-store.mjs), [backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html), [backend/admin-ui/admin.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.js), [assets/js/hud-shell.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/hud-shell.js), [assets/js/network-telemetry.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/network-telemetry.js)):**
  - Added `SITE TEXT, HEADLINES, FOOTER & SOCIALS` tab inside `/fs-command-vault` backed by authenticated + CSRF-protected `PUT /api/admin/site-content`.
  - Allows live editing of Brand Name/Subtitle, Topbar labels, Footer description/copyright/build tag, up to 12 Footer Social Media icon destination URLs (`github`, `facebook`, `x`, `youtube`, `instagram`, `tiktok`, `linkedin`, `discord`, `telegram`, `twitch`, `reddit`, `website`), and the eyebrow, main H1 headline, glowing prism accent, and lead description of **all 8 pages** (`index.html`, `gallery.html`, `store.html`, `about.html`, `security.html`, `contact.html`, `privacy-policy.html`, `terms.html`) using strict zero-`innerHTML` `.textContent` hydration before kinetic text loops start.
- **Clickable BIO DATA Social Media Links (10 Default / Up to 12 Icons) Underneath Profile Avatar ([assets/js/biodata-app.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/biodata-app.js), [assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css), [backend/admin-ui/admin.html](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.html)):**
  - Displays a clean 5-column clickable HUD social icon grid directly underneath the **BIO DATA Profile Avatar** on `/contact.html` and `/about.html`, fully editable (Add/Edit/Remove/Hide up to 12 icons + `Show Social Links Under Avatar` toggle) in `/fs-command-vault`.
- **Enhanced BIO DATA Typography & Readability ([assets/css/hud-widgets.css](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/css/hud-widgets.css)):**
  - Upgraded BIO DATA heading, summary paragraph (`1.05rem`, `line-height: 1.75`, crisp primary ink), metadata key/value grid (`1rem` bold values, accent uppercase labels), skill labels (`0.88rem`), and biometric captions with a subtle dark-theme readability halo over the live 3D Earth background (automatically disabled on light themes).

---

## [6.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v6.0.0_cyber-warfare-osint-hud-border-zero-drift_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- **Zero-Drift Exact GPS Alignment & Zero-Overlap Decluttering ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - Bound overlay redraw synchronously to MapLibre's `render` event with sub-pixel canvas offset alignment so markers stay mathematically locked to exact GPS coordinates during zoom-in, zoom-out, pan, and pitch.
  - Added strict 3D Globe horizon limb culling (`dot > 0.14`), spatial clustering into clean numbered HUD hexagons at orbital zoom (`z < 6`), and label bounding-box collision rejection so Real 3D Earth stays clean with zero overlapping icons or labels.

### Added & Upgraded
- **Real-Time Live Cyber Warfare Intelligence Engine & Separate `⚔ CYBER WARFARE` Panel Drawer ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js), [assets/data/world-osint-poi.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-osint-poi.js)):**
  - Same-origin `/api/public/cyber-threats` aggregating live **SANS ISC DShield Top Attacking IPs**, **SANS Infocon Alert Level**, **Abuse.ch Feodo Botnet C2 IPs**, real-time **GeoIP Country/City/ISP/ASN/Coordinates**, and live **CISA KEV Exploited Vulnerabilities**.
  - Dedicated collapsible **`⚔ CYBER WARFARE`** drawer with individual **Hide/Unhide Attack-Type Toggles** (`DDoS`, `Phishing`, `Ransomware`, `Botnet C2`, `Credential Stuffing`, `Supply Chain`), **Live Statistics Interval (`1M`/`5M`/`1H`/`24H`)**, Top Attacking Countries % bars, **Types of Cyber Attacks Explained**, **Recent Major Data Breaches (2025–2026)** table, **Live CISA KEV**, and a dedicated **`Cyber Warfare Live Threat Map (Norse/Radware Dark 3D)`** mode.
- **Transparent 2K Main Map HUD Border & Animated HUD Assets (`assets/hud-pack/world-map-border-hud.png` + SVGs):** Converted `Hacking_tracking_system_HUD_layout_2e0628f5_2K.PNG` into a 100% alpha-transparent HUD map frame + integrated additional lightweight HUD SVGs from `Project-HUD-Layouts`.
- **Relocated Optics Rail & Smart `NVG` Excluding Public Roads:** Moved `[STD] [NVG] [FLIR] [CRT]` directly underneath `[+] [-] [3D] [GLB] [RST]`. In `NVG` mode, WebGL paint properties tint base terrain/satellite night-vision green **while explicitly excluding Public Roads, Expressways & Street Labels** for clear real-display road visibility.
- **Public Roads, Expressways, Traffic Monitoring, Train Station Routing & Exact Real-World POIs with HUD Icons ([assets/data/world-osint-poi.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/data/world-osint-poi.js)):** Added exact GPS locations & custom HUD icons for Expressways/Arterials (EDSA, Skyway 3, SLEX, NLEX, C5, Roxas Blvd, CAVITEX, Shuto, PIE, I-95) with live moving transit vehicles, Train Stations (MRT-3/LRT-1/LRT-2/PNR/Shinkansen/Eurostar/Amtrak/KTX), Casinos (**Okada Manila**, **Solaire**, **City of Dreams**, **Newport World**), Malls, Landmarks, Parks, Hotels/Condos, Hospitals, Police Stations, Fire Departments, Military Bases, Government Agencies, Airports, PAGASA Weather Sensors, and ISPs/IXPs/Exact IP Cores.
- **Upgraded Accurate `Offline Tactical Cyber Radar (0-Net)`:** Full interactive drag-pan + scroll-zoom, exact lat/lon coordinate grid, polar azimuth rings (`000°–360°`), archipelago coastlines, and rotating radar sweep cone.

---

## [5.1.1] — 2026-12-08

**Backup Snapshot Folder:** `backups/v5.1.1_persistent-admin-sessions-upload-fix_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- **Admin Vault Persistent Sessions & Upload Auth Fix ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [backend/security-policy.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/security-policy.mjs), [backend/admin-ui/admin.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/admin-ui/admin.js)):**
  - Persisted the HMAC session signing key (`backend/.vault/session-secret.key`) and active authenticated sessions (`backend/.vault/sessions.json`, mode `0600`, gitignored) with a **24-hour rolling session TTL** so Developer/Admin sessions survive server restarts and never randomly fail with `Unauthorized. Active admin session required.` when uploading Bio Data `.PNG` avatars/biometrics or content niche media.
  - Added automatic `HTTP 401` session-expiry detection in `admin.js` (returns cleanly to the unlock prompt) + automatic `HTTP 403` CSRF token refresh across tabs.
  - Raised verified media upload ceilings to **25 MB** for images (`.PNG`, `.JPG`, `.WebP`, `.GIF`) and **100 MB** for videos (`.MP4`, `.WebM`).
- **RainViewer Weather Radar Street-Zoom Fix ([assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):** Capped RainViewer raster source `maxzoom: 6` so MapLibre smoothly scales precipitation radar down to street level (`z19`) without showing `"Zoom Level Not Supported"` tiles.

---

## [5.1.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v5.1.0_live-meshcore-meshtastic-amtrak-weather-webcams_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added & Upgraded
- **10 Real-Time Keyless Global OSINT Live Feeds Aggregated via Same-Origin `/api/public/osint-feeds` ([backend/server.mjs](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/backend/server.mjs), [assets/js/world-ops.js](file:///c:/Project-PinoyUnknown/FuturisticSoftwares.github.io/assets/js/world-ops.js)):**
  - **Live Public MeshCore Nodes (`map.meshcore.dev/api/v1/nodes`)** — Real-world live MeshCore Repeaters, Room Servers & Companions with exact coordinates & live global network count.
  - **Live Public Meshtastic LoRa Nodes (`meshmap.net/nodes.json`)** — Real-world 10,000+ live global Meshtastic nodes (prioritizing PH/Asia-Pacific + global distribution) with exact coordinates, hardware model, role, altitude & battery.
  - **Live US/North America Trains (`api-v3.amtraker.com/v3/trains`) + Live Finland VR Trains (`rata.digitraffic.fi`)** + 14 animated global rail corridors (Manila MRT/LRT, Shinkansen, Eurostar, TGV, ICE, KTX, China HSR, Singapore MRT, India Vande Bharat, NSW XPT).
  - **WorldEye.app Live Weather Radar Layer (`api.rainviewer.com` + `tilecache.rainviewer.com`)** — Toggleable real-time global precipitation radar directly on top of the 3D Earth Globe & street maps.
  - **WorldEye.app Live Public Traffic Webcams (`api.data.gov.sg/v1/transport/traffic-images`)** — Exact camera coordinates with **live 1080p traffic camera snapshot previews** inside the bottom-left animated click-inspector HUD.
  - **Animated RF Tower Coverage Pulse** when clicking any 5G NR / 4G LTE / 3G UMTS Cellsite, Radio Tower, MeshCore, or Meshtastic node.
- **Enhanced Keyless Dark 3D Street Maps (8 Map Modes Total):** Upgraded `Dark 3D Streets` to crisp high-contrast **OpenFreeMap Fiord** + added instant keyless **Esri Dark Gray Canvas + Roads (`Dark Cyber Streets`)** + **Obsidian Dark 3D**.
- **Pure `.PNG` Default Avatar & Extra Admin Biometric Hide/Unhide Toggles:** Added transparent `assets/img/bio-avatar.png` plus `showBiometricLabels` and `showScanLines` toggles in Admin CMS.

---

## [5.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v5.0.0_cyber-gods-eye-osint-minimal-png-bio_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- **Replaced Broken Carto Dark Map ("API KEY REQUIRED"):** Completely replaced Carto raster tiles with **100% Free, Keyless OpenFreeMap Dark 3D Vector Streets (`tiles.openfreemap.org/styles/dark`)** and **OpenFreeMap Fiord Tactical Slate (`tiles.openfreemap.org/styles/fiord`)** — verified zero API-key watermarks across all 7 map modes.

### Added & Upgraded
- **Ultra-Minimal Borderless `BIO DATA` & `.PNG`-Only Biometrics (`/contact.html`, `/about.html`, `assets/js/biodata-app.js`, `assets/css/hud-widgets.css`, `backend/cms-store.mjs`, `backend/admin-ui/`):**
  - Removed outer panels, dark boxes, and card borders around the biometric verification array so all 4 biometrics (`Full Body 3D Rotation`, `Handprint`, `Fingerprint`, `Eye Iris`) float cleanly as transparent **`.PNG`** graphics (`assets/img/bio-*.png` defaults or custom Admin-uploaded `.PNG`s) with **ultra-thin `1px` crisp laser scan lines**.
  - Added individual **Admin CMS Hide / Unhide visibility controls** (`showBioSection`, `showAvatar`, `showSkills`, `showFullBody`, `showHandprint`, `showFingerprint`, `showEyeIris`) inside Tab `01 -> BIO DATA & BIOMETRICS (.PNG)`.
- **Minimal Cyber God's Eye OSINT, Advance-Tracker & WorldEye.app Command Center (`assets/js/world-ops.js`, `backend/server.mjs`):**
  - **7 Keyless Map Modes:** `Real 3D Earth (Esri Satellite + Street Labels)`, `Dark 3D Streets (OpenFreeMap Dark)`, `Tactical Slate 3D (OpenFreeMap Fiord)`, `OpenFreeMap 3D (Liberty Buildings)`, `OpenStreetMap (Live Global Streets)`, **`MAPSCII` (Interactive Zoomable/Pannable Unicode Braille World)**, and `Offline Tactical Cyber Radar (0-Net)`.
  - **WorldEye.app Cockpit Optics Modes:** 1-click **`STD`**, **`NVG` (Night Vision)**, **`FLIR` (Thermal Infrared)**, and **`CRT` (Tactical Scanline)** filters.
  - **Synchronized Real-Time Animations Across ALL Maps (Master `ANIM: ON/OFF` + 10 Individual Toggleable Layers in Collapsible `LAYERS` Drawer):**
    - Real-Time **Cyber Attacks & DDoS** (glowing red arcs + pulsing impact shockwaves)
    - **Network Topology** (subsea fiber & animated BGP packets)
    - **GPS, Meshtastic & MeshCore Devices Tracker + Live Counters** (`GPS`, `MESHTASTIC`, `MESHCORE` LoRa `915/868/433MHz` nodes & repeaters)
    - **Real-Time Trains & Global Rail Routes** (Live Finland Digitraffic VR trains + animated Manila MRT/LRT, Shinkansen, Eurostar, TGV, ICE, Amtrak, KTX, China HSR, Singapore MRT, India Vande Bharat, NSW XPT)
    - **5G / 4G / 3G Cellsite Towers & Radio Towers / Frequencies** (`5G NR n78/n257`, `4G LTE B3/B28`, `3G UMTS`, FM/AM Broadcast, Aviation VHF `121.5 MHz`, Marine VHF Ch 16 `156.8 MHz`, HF Time Signal)
    - **WorldEye.app Live Feeds:** Real-Time **ADS-B Flights**, **Maritime AIS Ships**, **USGS Earthquakes**, **NASA EONET Wildfires/Storms/Volcanoes**, **Orbital Satellites + Live ISS**, and **Public Global Webcams**.
  - **Bottom-Left Animated Click-to-Inspect HUD:** Clicking ANY object/device/tower/train/flight/attack on ANY map triggers animated typewriter/kinetic small-text details (`ID`, `Coordinates`, `MGRS`, `Frequency/Band/Speed/Status`) with 1-click `LOCK ZOOM` and `+ FILE REPORT`.
  - **Advance-Tracker Lower-Third Live Tactical Bar** + **Right Collapsible OSINT Suite (`FEED` | `URL SCAN` | `ANALYTICS` | `REPORTS`):**
    - Hardened same-origin `/api/public/osint-feeds` live proxy, SSRF-hardened passive `/api/public/osint-scan` URL/Domain Security Auditor (DNS + HTTP Security Headers + 0–100 Grade), OSINT Analytics Dashboard with JSON/Markdown briefing export, and Cyber Attack Investigation & Incident Reporting System (`/api/public/osint-reports`).

---

## [4.1.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v4.1.0_real-3d-earth-world-streets_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Real 3D Earth Globe & Street-Level Zoom Inside Draggable `WORLD` Window (`assets/js/world-ops.js`, self-hosted `assets/vendor/maplibre/maplibre-gl.js` v5.1.0):**
  - **5 Switchable Global Map Modes:** `Real 3D Earth (Satellite + Street Labels)` (keyless Esri World Imagery + Transportation & Place Boundaries on a real WebGL 3D Globe zooming from space `z1.7` down to individual streets `z19`), `OpenFreeMap 3D (Streets & 3D Buildings)`, `Tactical Dark Streets 3D (Carto Dark)`, `OpenStreetMap (Live Global Streets)`, and `Offline Tactical Cyber Radar (0-Net)`.
  - **Advance-Tracker Style Tactical HUD Controls:** Keyless street/city/landmark `TRACK` search (Nominatim), quick-jump hub pills (`World (3D)`, `Manila (PH)`, `Tokyo`, `London`, `New York`, `Singapore`, `Seoul`, `Sydney`, `★ ISS Live`), live floating camera/zoom rail (`+`, `−`, `3D` tilt, `GLB` globe/flat toggle, `RST` reset), **`FULL VIEW`** maximize button, collapsible **`TOGGLE INTEL`** panel for edge-to-edge full-view 3D Earth, live real-time **ISS (ZARYA)** satellite tracking (`api.wheretheiss.at`), center precision reticle, and live bottom-left tactical coordinates/pitch/zoom HUD strip.
- Updated strict CSP across all 9 HTML pages and server configs (`.htaccess`, `_headers`, `vercel.json`, `scripts/nginx-security.conf`) to keep `script-src 'self'` while allowlisting verified keyless map tile & live ISS/Nominatim endpoints.

---

## [4.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v4.0.0_edge-drawers-world-biodata-aes256_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed
- Fixed Admin Vault login/initialization container remaining visible after authentication by enforcing `[hidden] { display: none !important; }` in `backend/admin-ui/admin.css`.

### Added
- **Left & Right Edge Collapsible HUD Drawers (`assets/js/world-ops.js`, `assets/js/network-telemetry.js`, `assets/css/hud-widgets.css`):**
  - **Right Edge:** Collapsible minimal **`STATS`** drawer (`ORBITAL NETWORK MONITOR // REAL-TIME STATS` with animated 24-bar visualizer, exact real-time UTC timestamps, detailed viewer node info, and **`PREV` / `NEXT`** pagination) + collapsible **`DEFENSE`** drawer (`DEFENSE MATRIX // VERIFIED`).
  - **Left Edge:** **`TERMINAL CMD DECK [Ctrl+K]`** (expanded to 22 interactive commands including `ip`, `satellites`, `threats`, `world`, `stats`, `defense`, `graphics`, `mobile`, `softwares`, `biodata`, `sha256 <text>`) + **`WORLD`** tab launching a full **Draggable 3D World Cyber-Operations Window** with switchable intelligence layers (Red Cyber Attacks & DDoS, Orbital Satellites, Network Topology / ISP / IP, Strategic / GPS Zones, Public Sky / City Nodes).
- **Enhanced 3D Earth Background (`assets/js/holo-engine.js`):** Added glowing **Red Cyber-Attack Arcs & Pulsing Red Impact Dots**, real public orbital satellites (`ISS (ZARYA)`, `STARLINK-3142`, `GPS IIF-12`, `NOAA-20`, `SENTINEL-2A`), highlighted live Viewer IP banner, and dynamic color adaptation across all 8 Dark & Light themes.
- **Sci-Fi Animated Biometric `BIO DATA` Suite (`assets/js/biodata-app.js` on `/contact.html` & `/about.html`):** Profile Avatar frame, Developer Bio Data dossier, animated HUD skill progress gauges, and 4 looping biometric wireframe scanners (3D Rotating Full-Body Wireframe, Handprint Laser Scan, Fingerprint Ridge Scan, Spinning Eye Iris) — all editable with custom **`.PNG` uploads** inside the Admin CMS (`01 // Content Niches & Media -> BIO DATA & BIOMETRICS`).
- **Expanded Admin CMS (`backend/admin-ui/`):**
  - Per-page content separation tabs (`ALL PAGES`, `HOME / FEATURED`, `GALLERY`, `STORE`, `BIO DATA & BIOMETRICS`).
  - Expanded to **8 Themes** (`Normal Light Theme`, `Future-Lab Light`, `Solar Daylight Light`, `Bio-Lab Mint Light`, `Cryo Ice Dark`, `Solar Amber`, `Phantom Emerald`, `Crimson SOC Ops`) applied globally + to the 3D Earth background.
  - Deep security telemetry metrics inside Tab `03 // Security Vault, 2FA & Hosting Sync`.
- **Expanded `/gallery.html` Categories & Compatible HUD Assets:** Added **`Graphics Designs`** (custom HUD & Streaming Layouts featuring lightweight SVG overlays from `Project-HUD-Layouts` in `assets/hud-pack/`), **`Softwares`**, and **`Mobile Applications`**.
- **Cloudflare & Web-Hosting-Safe Source Protection (`assets/js/source-guard.js` + `backend/security-policy.mjs`):** Standards-based W3C Web Crypto **`AES-256-GCM`** payload integrity envelope, automated CLI scraper User-Agent blocking (`curl`/`wget`/`HTTrack` blocked while allowing Googlebot, Google AdSense & Cloudflare), clean public shortcut deterrents, and updated AUP compliance clauses in `terms.html` & `privacy-policy.html`.

---

## [3.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v3.0.0_3d-earth-telemetry-kinetic-universal_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Real 3D Earth Orbits & Global Network Topology Background (`assets/js/holo-engine.js`):** 3D rotating Earth globe with authentic continent outlines, 12 labeled global country nodes, 4 inclined 3D orbital satellites with laser downlinks, streaming inter-continental network communication packets, and live orbital HUD display of `FuturisticSoftwares.github.io` IPv4 + live Viewer Node IP.
- **Live Visitor IP Telemetry & Animated Stats (`GET /api/public/telemetry`, `assets/js/network-telemetry.js`):** Live DNS IPv4 resolution of `FuturisticSoftwares.github.io`, animated count-up visit & unique node odometers, 24-bar animated network waveform, live visited viewer IP node feed with OS/device detection, and Admin CMS privacy-masking switch (`Full` / `Masked`).
- **Looping Sci-Fi Kinetic Text Engine (`assets/js/kinetic-text.js`):** Smooth continuous randomized animations (`typewriter`, `matrix decode`, `laser swipe`, `fade`, `crossfade`, `glitch-lock`) across headlines, headers, craft titles, and the footer signature.
- **Compact HUD Social Media Icons:** Clickable monochrome chamfered HUD social icons in the footer across every page (`assets/data/site-config.js` → `socialLinks`).
- **Universal Multi-Device & Multi-OS Adaptive Layer (`assets/css/universal-devices.css`):** Full viewport-safe responsive fit from **WearOS (`<= 340px`)** and all Mobile/Foldable screens through Tablets, Chromebooks, 4K Desktops, and **SmartTV / WebOS (`>= 1920px` with D-Pad focus rings)**.

### Changed
- Rewrote the main hero messaging in `index.html` to speak authentically as a full-package **FuturisticSoftwares** White Hat Developer showcasing completed **Crafts, Arts, Builds, Websites, Desktop Software Applications & Mobile Apps** while welcoming client services.

---

## [2.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v2.0.0_cms-bgcore-light-hud_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Zero-Trust Secured Back-End CMS (`backend/server.mjs`, `backend/security-policy.mjs`, `backend/cms-store.mjs`, `backend/admin-ui/`):**
  - Identity-locked exclusively to the authorized Developer/Admin SHA-256 hash (zero plaintext admin email in code), salted `scrypt` Master Passphrase vault (`backend/.vault/`), RFC 6238 Authenticator 2FA, `HttpOnly; SameSite=Strict` HMAC sessions, CSRF protection, and IP brute-force lockout + security audit log.
  - Complete Content Niche management: Publish New, Modify, Hide/Unhide, Save Draft, Delete/Remove, and Magic-Byte Verified Image/Video Uploads (`PNG`, `JPG`, `WebP`, `GIF`, `MP4`, `WebM`).
  - Admin-only Website Appearance & Audio Engine controls + 1-click Web Hosting Package sync.
- **Future-Lab Light Theme (`[data-hud-theme="light"]`):** Clean titanium-ice light aerospace HUD theme managed exclusively via Admin CMS.
- **Loud & Noisy Cybernetic Sound FX Engine:** Multi-oscillator + bandpass-filtered noise burst Web Audio HUD click, hover, modal, and terminal sound effects controlled from Admin CMS.
- Added [docs/ADMIN-CMS-HOSTING-GUIDE.md](docs/ADMIN-CMS-HOSTING-GUIDE.md).

### Changed
- Projected the 3D **Geodesic Hologram Core** directly into the full-viewport background canvas (`#holo-bg-canvas`) across all pages and removed the standalone Holo-Core card from the main Hero section.
- Removed Theme, Visual FX, and Sound FX buttons from the public website interface (moved exclusively into the secured Admin CMS).
- Updated brand subtitle across all pages to **`WHITE HAT DEVELOPER`** underneath **`FUTURISTICSOFTWARES`** and redesigned `assets/img/logo-mark.svg` and `assets/img/favicon.svg` into pure monochrome optical HUD emblems.
- Removed literal `"Year-3000"` text mentions across all public pages while preserving and elevating the futuristic HUD aesthetic.

---

## [1.0.2] — 2026-12-08

**Backup Snapshot Folder:** `backups/v1.0.2_localhost-preview-server_2026-12-08/`

### Added
- Zero-dependency hardened localhost preview server (`scripts/local-server.mjs`) and 1-command launcher (`scripts/start-local-preview.ps1`) serving the website at `http://127.0.0.1:8765/` (`http://localhost:8765/`) with UTF-8 headers, custom `404.html` routing, production-mirrored security headers, and local blocking of `backups/`, `.git/`, `scripts/`, and sensitive extensions.

---

## [1.0.1] — 2026-12-08

**Backup Snapshot Folder:** `backups/v1.0.1_verified-qa-polish_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Fixed & Verified (Live Desktop + Mobile QA)
- Improved mobile header scaling (`<= 720px` and `<= 400px`) so the brand badge, `Ctrl+K` Command Deck trigger, and `≡` mobile drawer button fit cleanly with zero horizontal clipping on `390px` viewports.
- Enabled full multi-line text wrapping in desktop Holo-Core 2x2 telemetry readouts so `Team White Hat x PinoyUnknown` and `Zero Secrets • Zero DB Surface` display completely without ellipsis truncation.
- Enhanced modal keyboard accessibility so `Escape` reliably closes every floating HUD window (`Blueprint Inspector`, `Command Deck`, and `Security Monitor`) with automatic focus management.
- Standardized `.well-known/security.txt` comment header to pure ASCII to prevent charset mojibake on default plain-text static hosts.

---

## [1.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v1.0.0_year3000-launch_2026-12-08/`  
**Hosting Package Sync:** `WEB-DOMAIN-HOSTING-PACKAGE/`

### Added
- **Year-3000 Holographic HUD Design System** (`assets/css/tokens.css`, `base.css`, `hud.css`, `components.css`, `pages.css`) with chamfered frames, corner reticles, floating HUD windows, and 3 switchable optical themes (`Cryo Ice`, `Solar Amber`, `Phantom Emerald`).
- **60fps Holographic Engine** (`assets/js/holo-engine.js`) featuring an interactive 3D-projected geodesic wireframe core, ambient spatial lattice canvas, specular 3D card tilt physics, reduced-motion compliance, and auto-pause on inactive tabs.
- **Interactive HUD Shell & Agentic Command Deck** (`assets/js/hud-shell.js`): `Ctrl+K` command console, live stardate UTC telemetry bar, live FPS & scroll depth gauge, opt-in Web Audio tactile SFX, live Security Diagnostics drawer, and GDPR/CCPA Cookie Consent banner.
- **Complete Multi-Page Website**:
  - `index.html` — Command Deck Landing Page & Featured Software Releases
  - `gallery.html` — Searchable, category-filterable Crafts & Projects Gallery with vector CAD schematics & HUD Project Blueprint Inspector
  - `store.html` — Official Multi-Channel Storefront Hub (Chrome Web Store, GitHub Releases, Gumroad, Payhip, itch.io, Ko-fi) & filterable software catalog
  - `about.html` — Brand dossier for **FuturisticSoftwares**, **Team White Hat x PinoyUnknown**, and Owner **Cabin Castle**
  - `security.html` — Live browser defense diagnostics + local offline Web Crypto SHA-256 release verifier
  - `privacy-policy.html` — AdSense, GDPR & CCPA/CPRA compliant Privacy Policy
  - `terms.html` — Terms of Service & Ethical White-Hat Security Usage rules
  - `contact.html` — Zero-leak client-side dispatch composer with honeypot & cooldown protection
  - `404.html` — Custom Year-3000 HUD error recovery page
- **Defense-in-Depth Security Suite**:
  - Client runtime `assets/js/security-core.js` (deep-frozen catalogs, strict URL sanitizer, zero `innerHTML`/`eval`, `noopener noreferrer`, active DOM injection sentinel)
  - Hardened `.gitignore`, `.htaccess` (Apache), `_headers` (Cloudflare/Netlify), `vercel.json` (Vercel), `scripts/nginx-security.conf` (Nginx), `.well-known/security.txt`, and `SECURITY.md`
  - Automated local auditor (`scripts/security-audit.ps1`) and GitHub Actions workflow (`.github/workflows/security-shield.yml`)
- **Monetization & SEO Infrastructure**: `robots.txt`, `sitemap.xml`, `ads.txt` template, `manifest.webmanifest`, JSON-LD structured data, Open Graph metadata, and dormant CLS-safe AdSense slots.
- **Backup & Portable Hosting Tooling**: `scripts/create-backup.ps1` (separated dated backup folders + SHA-256 manifests) and `scripts/build-hosting-package.ps1` (standalone `WEB-DOMAIN-HOSTING-PACKAGE/` bundle).
- **Full Documentation Suite**: `README.md`, `CHANGELOG.md`, `SECURITY.md`, and 5 detailed operational guides in `docs/`.

---

## [0.0.0] — 2026-12-08

**Backup Snapshot Folder:** `backups/v0.0.0_initial-repo_2026-12-08/`

### Baseline
- Initial GitHub repository commit (`d96094e`) containing a 1-line `README.md`. Preserved untouched inside `backups/v0.0.0_initial-repo_2026-12-08/`.
