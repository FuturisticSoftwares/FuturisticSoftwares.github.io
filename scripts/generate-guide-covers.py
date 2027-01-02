#!/usr/bin/env python3
"""
FuturisticSoftwares.dev — Original 1200x630 WebP HUD Thumbnail Generator
Creates 20 unique, copyright-free, zero-duplicate CyberDeckOS / TerminalDeck
HUD cover graphics (1200x630 WebP) for the /guides/ evergreen tutorial library.
"""
import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "img", "guides")
os.makedirs(OUT_DIR, exist_ok=True)

W, H = 1200, 630

def load_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

BOLD_FONTS = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\consolab.ttf",
]
MONO_BOLD = [
    r"C:\Windows\Fonts\consolab.ttf",
    r"C:\Windows\Fonts\lucon.ttf",
]
MONO_REG = [
    r"C:\Windows\Fonts\consola.ttf",
    r"C:\Windows\Fonts\lucon.ttf",
]

NICHE_THEMES = {
    "hardening": {
        "tag": "CYBERDECKOS // LINUX HARDENING DIARY",
        "accent": (56, 236, 255),
        "accent2": (52, 211, 153),
        "bg1": (4, 12, 24),
        "bg2": (7, 26, 44),
    },
    "walkthrough": {
        "tag": "TERMINALDECK // DEFENSIVE WALKTHROUGH",
        "accent": (56, 236, 255),
        "accent2": (168, 85, 247),
        "bg1": (8, 10, 26),
        "bg2": (18, 16, 46),
    },
    "ransomware": {
        "tag": "SMALL BUSINESS // RANSOMWARE DEFENSE",
        "accent": (251, 191, 36),
        "accent2": (56, 236, 255),
        "bg1": (16, 11, 6),
        "bg2": (8, 22, 34),
    },
    "defensive": {
        "tag": "LEARN DEFENSIVE SECURITY // CYBERNOTES LAB",
        "accent": (52, 211, 153),
        "accent2": (56, 236, 255),
        "bg1": (4, 16, 20),
        "bg2": (8, 28, 42),
    },
}

GUIDES = [
    # Niche 1: CyberDeckOS Linux Hardening Diaries (7)
    ("cyberdeckos-kspp-sysctl-hardening-diary", "hardening", "DIARY #01",
     ["KSPP SYSCTL", "142 ATTACKS", "BLOCKED IN 24H"],
     "Debian Kernel Hardening Log & Live Verification",
     ["$ sysctl --system | grep kernel", "kernel.kptr_restrict = 2 [OK]", "kernel.dmesg_restrict = 1 [OK]", "net.ipv4.tcp_syncookies = 1 [OK]", "[SHIELD] 142 SYN/scan probes dropped", "[STATUS] ZERO KERNEL LEAKS"],
     [88, 94, 72, 96, 84, 99, 91]),
    ("cyberdeckos-nftables-feodo-c2-blocklist", "hardening", "DIARY #02",
     ["NFTABLES +", "FEODO BOTNET", "AUTO-BLOCKLIST"],
     "Dropping Live C2 IPs at Kernel Wire Speed",
     ["$ nft list set inet fs feodo_v4", "table inet fs_shield { ... }", "elements = { 45.xxx.xx.12, ... }", "[SYNC] 648 live C2 IPs loaded", "[DROP] 39 outbound beacons blocked", "[LATENCY] < 0.04ms wire drop"],
     [75, 92, 85, 97, 89, 95, 98]),
    ("cyberdeckos-apparmor-custom-profiles-guide", "hardening", "DIARY #03",
     ["APPARMOR MAC", "ZERO-ESCAPE", "PROFILES"],
     "Confining Web Servers & Python Security Tools",
     ["$ aa-status --enforced", "48 profiles in enforce mode [OK]", "0 processes unconfined [OK]", "profile /usr/sbin/nginx {", "  deny /etc/shadow rwx,", "  /var/www/html/** r, }"],
     [90, 86, 94, 92, 98, 95, 96]),
    ("cyberdeckos-auditd-journalctl-intrusion-hunt", "hardening", "DIARY #04",
     ["LINUX AUDITD", "SILENT THREAT", "FORENSICS"],
     "Catching Persistence via auditctl & journalctl",
     ["$ aureport --auth --summary", "-w /etc/passwd -p wa -k id_chg", "-w /etc/cron.d -p wa -k persist", "[AUDIT] syscall=59 execve tracked", "[ALERT] 0 unauthorized SUID mods", "[HASH] tamper-evident log OK"],
     [82, 88, 91, 95, 87, 94, 97]),
    ("cyberdeckos-wireguard-killswitch-zero-dns-leak", "hardening", "DIARY #05",
     ["WIREGUARD", "ZERO-DNS-LEAK", "KILL SWITCH"],
     "Fail-Closed Debian Tunnel & IPv6 Leak Lock",
     ["$ wg show wg0", "interface: wg0 [UP • CHACHA20]", "PostUp = nft add rule drop !wg0", "[DNS] 100% tunnel resolver locked", "[IPv6] leak vector sealed [OK]", "[TEST] 0/12 DNS leaks detected"],
     [95, 98, 92, 99, 94, 97, 99]),
    ("cyberdeckos-ssh-ed25519-fail2ban-hardening", "hardening", "DIARY #06",
     ["SSH ED25519", "+ FAIL2BAN", "BOT-PROOFING"],
     "Eliminating Brute-Force Noise on Debian Servers",
     ["$ fail2ban-client status sshd", "PasswordAuthentication no [OK]", "PermitRootLogin no [OK]", "Currently banned: 318 bot IPs", "MaxRetry = 3 | BanTime = 24h", "[CRYPTO] ssh-ed25519 active"],
     [79, 95, 98, 91, 96, 94, 99]),
    ("cyberdeckos-zram-bfq-kernel-performance-tuning", "hardening", "DIARY #07",
     ["ZRAM + BFQ", "BLAZING FAST", "PLASMA OS"],
     "Speeding Up Debian KDE Without Losing Visuals",
     ["$ zramctl --output-all", "/dev/zram0 lz4 50% RAM [ACTIVE]", "vm.swappiness = 10 [OK]", "I/O scheduler: [bfq] NVMe/SSD", "KWin EGL + GameMode [ENABLED]", "[FPS] Smooth 60 FPS desktop"],
     [92, 96, 94, 98, 95, 99, 97]),

    # Niche 2: TerminalDeck Defensive Quest Walkthroughs (7)
    ("terminaldeck-defensive-jwt-auditing-guide", "walkthrough", "QUEST GUIDE #01",
     ["JWT AUDITING", "WITHOUT", "HACKING"],
     "Spotting alg:none & Weak Claims Defensively",
     ["fs-os@tty0:~$ jwtdec <token>", "HEADER: {\"alg\":\"HS256\",\"typ\":\"JWT\"}", "CLAIM : {\"role\":\"analyst\",\"exp\":...}", "[CHECK] Reject alg:none strictly", "[CHECK] Verify iss, aud & exp", "[SKILL] Zero-Trust Token Audit"],
     [85, 91, 88, 95, 92, 96, 94]),
    ("terminaldeck-cidr-subnet-firewall-rules", "walkthrough", "QUEST GUIDE #02",
     ["CIDR SUBNET", "FIREWALL", "MATH MASTER"],
     "Writing Zero-Mistake Linux IP Blocklists",
     ["fs-os@tty0:~$ cidr 198.51.100.0/26", "NETMASK : 255.255.255.192", "USABLE  : .1 -> .62 (62 hosts)", "BCAST   : 198.51.100.63", "[RULE] nft drop ip saddr /26", "[SKILL] Precision Net Defense"],
     [80, 89, 93, 91, 96, 94, 98]),
    ("terminaldeck-http-security-headers-csp-blueprint", "walkthrough", "QUEST GUIDE #03",
     ["STRICT CSP", "ZERO-XSS", "BLUEPRINT"],
     "Locking Down script-src, HSTS & Frame Guards",
     ["$ curl -I https://target.dev", "Content-Security-Policy: 'self'", "Strict-Transport-Security: 2y", "X-Frame-Options: DENY [OK]", "X-Content-Type-Options: nosniff", "[GRADE] A+ Zero-XSS Verified"],
     [96, 94, 98, 97, 99, 95, 99]),
    ("terminaldeck-email-spf-dkim-dmarc-anti-spoofing", "walkthrough", "QUEST GUIDE #04",
     ["SPF + DKIM", "+ DMARC", "ANTI-PHISHING"],
     "Stopping Domain Spoofing Before Inboxes See It",
     ["$ dig TXT _dmarc.domain.dev", "v=DMARC1; p=reject; sp=reject;", "v=spf1 include:_spf ~all -> -all", "DKIM RSA-2048 selector [VALID]", "[BLOCK] 100% spoofed mail drops", "[SKILL] Email Auth Forensics"],
     [88, 92, 95, 97, 93, 98, 96]),
    ("terminaldeck-suid-cron-linux-persistence-audit", "walkthrough", "QUEST GUIDE #05",
     ["SUID & CRON", "PERSISTENCE", "5-MIN AUDIT"],
     "Hunting Privilege Traps on Linux Workstations",
     ["$ find / -perm -4000 2>/dev/null", "fs-os@tty0:~$ chmod 4755", "OCTAL 4755 => SUID rwsr-xr-x", "[CRON] /etc/crontab verified", "[ALERT] Flag unexpected /tmp job", "[SKILL] Linux DFIR Triage"],
     [84, 90, 94, 92, 97, 95, 96]),
    ("terminaldeck-cvss-v31-bug-bounty-triage-scoring", "walkthrough", "QUEST GUIDE #06",
     ["CVSS v3.1", "BUG BOUNTY", "TRIAGE GUIDE"],
     "Scoring Real Severity Without Guesswork",
     ["fs-os@tty0:~$ cvss AV:N/AC:L/.../A:H", "VECTOR : AV:N/AC:L/PR:N/UI:N/S:U", "IMPACT : C:H / I:H / A:H", "SCORE  : 9.8 [CRITICAL]", "[SLA] Immediate Patch Priority", "[SKILL] AppSec Triage Mastery"],
     [91, 95, 93, 98, 94, 97, 99]),
    ("terminaldeck-owasp-ssrf-imds-cloud-defense", "walkthrough", "QUEST GUIDE #07",
     ["BLOCKING", "CLOUD SSRF", "& IMDS THEFT"],
     "Enforcing IMDSv2 & Private-CIDR Egress Guards",
     ["[BLOCK] 169.254.169.254 DENIED", "[BLOCK] 127.0.0.0/8 & 10.0.0.0/8", "IMDSv2 HttpTokens=required [OK]", "DNS rebinding check [ACTIVE]", "[SHIELD] Zero cloud key leak", "[SKILL] Cloud AppSec Defense"],
     [89, 94, 96, 95, 98, 97, 99]),

    # Niche 3: Small Business Linux Ransomware Defense (6)
    ("small-business-linux-pos-10-minute-ransomware-backup", "ransomware", "SMB DEFENSE #01",
     ["LINUX POS", "10-MINUTE", "BACKUP SHIELD"],
     "Protecting Local Shops & Sari-Sari Stores Safely",
     ["$ restic backup /srv/pos-db", "snapshot 8f2a9c saved [2.4s]", "AES-256 encrypted USB + Offsite", "[VERIFY] restic check --read OK", "[RTO] Full POS restore < 4 min", "[COST] Zero ransom paid ever"],
     [94, 97, 95, 99, 96, 98, 99]),
    ("small-business-3-2-1-immutable-offline-backups", "ransomware", "SMB DEFENSE #02",
     ["3-2-1", "IMMUTABLE", "BACKUP VAULT"],
     "Surviving Double-Extortion Ransomware Cleanly",
     ["[COPY 1] Live NVMe + Btrfs snap", "[COPY 2] Encrypted offline USB", "[COPY 3] Object-Lock S3/R2 WORM", "chattr +i /mnt/vault/daily.enc", "[TEST] Monthly restore drill OK", "[SHIELD] Wiper-proof recovery"],
     [92, 95, 98, 96, 99, 97, 99]),
    ("small-business-cloudflare-free-waf-ddos-guide", "ransomware", "SMB DEFENSE #03",
     ["ZERO-BUDGET", "CLOUDFLARE", "WAF + DDOS"],
     "Hardening Small Business Websites on Free Tier",
     ["[DNS] Orange Cloud Proxy [ON]", "[SSL] Full (Strict) + TLS 1.3", "[WAF] Block wp-login & .env bots", "[RATE] 30 req/10s challenge rule", "[COST] $0/month enterprise edge", "[UPTIME] 99.99% verified"],
     [95, 93, 97, 96, 98, 99, 97]),
    ("small-business-postgresql-mysql-breach-hardening", "ransomware", "SMB DEFENSE #04",
     ["POSTGRES &", "MYSQL BREACH", "HARDENING"],
     "Locking Customer Databases Against Theft",
     ["listen_addresses = '127.0.0.1'", "pg_hba: scram-sha-256 [ONLY]", "REVOKE ALL ON PUBLIC [OK]", "ssl = on | min_tls = TLSv1.3", "[PORT] 5432/3306 closed to WAN", "[AUDIT] pgaudit logging active"],
     [88, 93, 95, 97, 94, 98, 96]),
    ("small-business-phishing-scam-account-takeover-defense", "ransomware", "SMB DEFENSE #05",
     ["PASSKEYS &", "ANTI-SCAM", "ACCOUNT ARMOR"],
     "Stopping Phishing Kits & SIM-Swap Hijacks",
     ["[AUTH] FIDO2 / Passkey [ENFORCED]", "[BLOCK] Evilginx reverse-proxy", "[SMS] Legacy OTP disabled [OK]", "[CHECK] Zero reused passwords", "[FAMILY] Safe recovery codes OK", "[STATUS] Account hijack-proof"],
     [93, 96, 98, 95, 99, 97, 99]),
    ("small-business-first-30-minutes-ransomware-checklist", "ransomware", "SMB DEFENSE #06",
     ["FIRST 30 MIN", "RANSOMWARE", "CHECKLIST"],
     "Calm Step-by-Step Containment for Any Team",
     ["[MIN 01] Unplug LAN / Wi-Fi NOW", "[MIN 05] Do NOT power off RAM!", "[MIN 10] Isolate offline backups", "[MIN 18] Capture logs & ransom ID", "[MIN 25] Report to CERT / Police", "[RULE] Preserve clean evidence"],
     [90, 94, 96, 98, 95, 99, 98]),
    # Niche 4: Learn Defensive Security & CYBERNOTES Field Playbooks (5 -> 25 Total Original Guides!)
    ("detect-ransomware-ubuntu-2404-auditd-cybernotes", "defensive", "DEFENSE LAB #01",
     ["DEFENSE:", "UBUNTU 24.04", "AUDITD + NOTES"],
     "Detecting Linux Ransomware & Logging in CYBERNOTES",
     ["$ sudo augenrules --load", "4 ransomware watches active [OK]", "$ sudo aureport --key --summary", "webroot_tamper: 14 | backup: 3", "[CYBERNOTES] SHA-256 log sealed", "[STATUS] EARLY CANARY ARMED"],
     [94, 97, 92, 99, 96, 98, 99]),
    ("zero-downtime-linux-firewall-ufw-fail2ban-hardening", "defensive", "DEFENSE LAB #02",
     ["UFW + NFT", "+ FAIL2BAN", "ZERO-DOWNTIME"],
     "Hardening VPS Firewalls Without SSH Lockout",
     ["$ sudo ufw status numbered", "[1] 22/tcp LIMIT IN [OK]", "[2] 80/443 ALLOW IN [OK]", "$ fail2ban-client status sshd", "Backend: nftables-multiport", "[RECIDIVE] 7-day auto-ban ON"],
     [91, 95, 94, 98, 96, 97, 99]),
    ("securing-small-business-wordpress-php-supply-chain", "defensive", "DEFENSE LAB #03",
     ["WORDPRESS &", "PHP BACKDOOR", "DEFENSE"],
     "Stopping Nulled Plugins & Uploads Web Shells",
     ["DISALLOW_FILE_EDIT = true [OK]", "location /uploads/*.php deny;", "$ wp core verify-checksums", "Success: checksums verified [OK]", "[SCAN] 0 rogue PHP shells found", "[LEDGER] CYBERNOTES plugin OK"],
     [89, 94, 96, 95, 98, 97, 98]),
    ("hardening-rootless-docker-containers-linux-defense", "defensive", "DEFENSE LAB #04",
     ["ROOTLESS", "DOCKER", "ZERO-ESCAPE"],
     "Read-Only Non-Root Containers & --cap-drop=ALL",
     ["--read-only --cap-drop=ALL", "--security-opt=no-new-privileges", "--user 10001:10001 [NON-ROOT]", "Priv=false | RO=true [OK]", "Bind: 127.0.0.1:8080 [SAFE]", "[IMAGE] Pinned by SHA-256"],
     [93, 96, 95, 98, 97, 99, 98]),
    ("offline-encrypted-threat-notes-incident-runbooks-cybernotes", "defensive", "DEFENSE LAB #05",
     ["OFFLINE", "CYBERNOTES", "IR RUNBOOKS"],
     "Zero-Cloud-Leak Incident Logs & AES-256 Vaults",
     ["[OPSEC] 0 cloud note exposure", "[VAULT] AES-256-GCM local sync", "$ sha256sum evidence.tar.gz", "[CODEC] 67 offline tools used", "[TIMELINE] UTC chain-of-custody", "[READY] Offline IR playbooks"],
     [95, 98, 94, 99, 97, 99, 98]),
]

def draw_cover(slug, niche_key, code_lbl, title_lines, subtitle, term_lines, bars):
    th = NICHE_THEMES[niche_key]
    acc = th["accent"]
    acc2 = th["accent2"]
    bg1, bg2 = th["bg1"], th["bg2"]

    img = Image.new("RGB", (W, H), bg1)
    draw = ImageDraw.Draw(img)

    # Diagonal gradient background
    for y in range(H):
        t = y / float(H)
        r = int(bg1[0] * (1 - t) + bg2[0] * t)
        g = int(bg1[1] * (1 - t) + bg2[1] * t)
        b = int(bg1[2] * (1 - t) + bg2[2] * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b))

    # Subtle tactical HUD grid
    grid_col = (min(255, bg2[0] + 14), min(255, bg2[1] + 22), min(255, bg2[2] + 30))
    for gx in range(0, W, 40):
        draw.line([(gx, 0), (gx, H)], fill=grid_col, width=1)
    for gy in range(0, H, 40):
        draw.line([(0, gy), (W, gy)], fill=grid_col, width=1)

    # Soft radial glow layer
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-120, -80, 520, 480), fill=(acc[0], acc[1], acc[2], 32))
    gd.ellipse((740, 180, 1340, 720), fill=(acc2[0], acc2[1], acc2[2], 26))
    glow = glow.filter(ImageFilter.GaussianBlur(55))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Outer HUD frame + tactical corners
    draw.rectangle([22, 22, W - 22, H - 22], outline=(acc[0] // 2, acc[1] // 2, acc[2] // 2), width=2)
    clen = 28
    for cx, cy, dx, dy in [(22, 22, 1, 1), (W - 22, 22, -1, 1), (22, H - 22, 1, -1), (W - 22, H - 22, -1, -1)]:
        draw.line([(cx, cy), (cx + dx * clen, cy)], fill=acc, width=4)
        draw.line([(cx, cy), (cx, cy + dy * clen)], fill=acc, width=4)

    # Top status bar
    f_mono_sm = load_font(MONO_BOLD, 16)
    f_mono_xs = load_font(MONO_REG, 15)
    f_badge = load_font(MONO_BOLD, 18)
    f_title = load_font(BOLD_FONTS, 62)
    f_sub = load_font(BOLD_FONTS, 24)

    draw.rectangle([24, 24, W - 24, 62], fill=(6, 16, 30))
    draw.line([(24, 62), (W - 24, 62)], fill=(acc[0] // 2, acc[1] // 2, acc[2] // 2), width=1)
    draw.ellipse([42, 37, 54, 49], fill=acc)
    draw.text((64, 34), f"{th['tag']}  •  {code_lbl}", font=f_mono_sm, fill=acc)
    draw.text((W - 390, 34), "FUTURISTICSOFTWARES.DEV // ORIGINAL", font=f_mono_sm, fill=(148, 178, 206))

    # Left panel: Niche pill + HUGE HUD title + subtitle
    px, py = 58, 96
    badge_txt = f"// ORIGINAL {code_lbl}"
    bb = draw.textbbox((0, 0), badge_txt, font=f_badge)
    pill_w = max(230, (bb[2] - bb[0]) + 34)
    draw.rounded_rectangle([px, py, px + pill_w, py + 38], radius=6, fill=(12, 32, 52), outline=acc, width=2)
    draw.text((px + 16, py + 9), badge_txt, font=f_badge, fill=acc)

    ty = py + 58
    for idx, line in enumerate(title_lines):
        col = (242, 250, 255) if idx != 1 else acc
        draw.text((px, ty), line, font=f_title, fill=col)
        ty += 74

    draw.line([(px, ty + 14), (px + 540, ty + 14)], fill=acc2, width=3)
    draw.text((px, ty + 30), subtitle, font=f_sub, fill=(198, 224, 244))

    # Bottom attribution strip
    draw.text((px, H - 72), "AUTHOR: WHITEHATDEV (CABIN CASTLE)  •  TEAM WHITE HAT", font=f_mono_sm, fill=acc2)
    draw.text((px, H - 48), "100% ORIGINAL HANDS-ON FIELD GUIDE  •  ZERO STOCK IMAGERY", font=f_mono_xs, fill=(130, 160, 190))

    # Right panel: Authentic CyberDeckOS HUD Terminal Window
    tx1, ty1, tx2, ty2 = 700, 96, W - 52, H - 64
    draw.rounded_rectangle([tx1, ty1, tx2, ty2], radius=10, fill=(5, 13, 24), outline=acc, width=2)
    draw.rectangle([tx1 + 2, ty1 + 2, tx2 - 2, ty1 + 36], fill=(10, 26, 44))
    draw.line([(tx1, ty1 + 36), (tx2, ty1 + 36)], fill=(acc[0] // 2, acc[1] // 2, acc[2] // 2), width=1)
    for idx, c in enumerate([(248, 113, 113), (251, 191, 36), (52, 211, 153)]):
        draw.ellipse([tx1 + 14 + idx * 18, ty1 + 12, tx1 + 24 + idx * 18, ty1 + 22], fill=c)
    draw.text((tx1 + 76, ty1 + 10), f"CYBERDECKOS // TTY0 :: {code_lbl}", font=f_mono_xs, fill=acc)

    ly = ty1 + 54
    for i, tline in enumerate(term_lines):
        if tline.startswith("$") or tline.startswith("fs-os@"):
            lcol = acc
        elif "[OK]" in tline or "[ACTIVE]" in tline or "[VALID]" in tline or "A+" in tline:
            lcol = (110, 231, 183)
        elif "[BLOCK]" in tline or "[ALERT]" in tline or "[DROP]" in tline or "CRITICAL" in tline:
            lcol = (253, 224, 71)
        else:
            lcol = (206, 226, 245)
        draw.text((tx1 + 18, ly), tline[:43], font=f_mono_xs, fill=lcol)
        ly += 34

    # Mini HUD telemetry bar graph at bottom of terminal window
    gy_base = ty2 - 26
    draw.line([(tx1 + 18, gy_base - 96), (tx2 - 18, gy_base - 96)], fill=(30, 56, 82), width=1)
    draw.text((tx1 + 18, gy_base - 118), "DEFENSE INTEGRITY TELEMETRY // VERIFIED", font=f_mono_xs, fill=acc2)
    bw = 42
    gap = 14
    bx0 = tx1 + 28
    for bi, val in enumerate(bars):
        bh = int((val / 100.0) * 78)
        bx1 = bx0 + bi * (bw + gap)
        bcol = acc if bi % 2 == 0 else acc2
        draw.rounded_rectangle([bx1, gy_base - bh, bx1 + bw, gy_base], radius=4, fill=bcol)

    out_path = os.path.join(OUT_DIR, f"{slug}-original.webp")
    img.save(out_path, "WEBP", quality=88, method=6)
    return out_path

if __name__ == "__main__":
    created = []
    for item in GUIDES:
        p = draw_cover(*item)
        created.append(p)
    print(f"GENERATED_ORIGINAL_WEBP_COVERS={len(created)}")
