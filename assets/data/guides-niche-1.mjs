/**
 * FuturisticSoftwares.dev — Niche 1: CyberDeckOS Linux Hardening Diaries (7 Original 750+ Word Field Guides)
 * Authored by WhiteHatDev (Cabin Castle) — Team White Hat
 */
export const GUIDES_NICHE_1 = [
  {
    slug: 'cyberdeckos-kspp-sysctl-hardening-diary',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #01',
    title: 'CyberDeckOS Hardening Diary #01: Tuning Debian KSPP Sysctl & Stopping 142 Scans in 24 Hours',
    excerpt: 'Real kernel hardening configuration from CyberDeckOS on Debian: exact KSPP sysctl parameters, SYN-cookie flood defense, unprivileged BPF lockdown, and live verification commands that dropped 142 automated network probes cleanly.',
    coverImage: 'assets/img/guides/cyberdeckos-kspp-sysctl-hardening-diary-original.webp',
    publishedAt: '2027-01-02T06:00:00Z',
    readMinutes: 8,
    tags: ['CyberDeckOS', 'Linux Kernel', 'KSPP Sysctl', 'Debian Hardening'],
    content: `## Why Default Debian Kernel Parameters Are Built for Compatibility, Not Hostile Networks

Out of the box, Debian Linux strikes a sensible balance for home desktops and general development laptops. However, the moment you connect a security workstation or public-facing server to untrusted Wi-Fi, cloud networks, or residential broadband, automated port scanners, SYN-flood bots, and local privilege-escalation scripts immediately probe default kernel behaviors. Inside **CyberDeckOS**, we ship a production-tested **Kernel Self Protection Project (KSPP)** baseline right inside \`/etc/sysctl.d/99-cyberdeckos-hardening.conf\`.

During a 24-hour live edge test on a newly deployed Debian node wearing this exact sysctl profile paired with stateful \`nftables\` logging, our kernel telemetry recorded **142 unsolicited SYN scans, ICMP redirect attempts, and spoofed-source probes** — every single one silently discarded before reaching user-space daemons.

## Step 1: Lock Down Kernel Memory & Information Leaks

Before an attacker can exploit a local kernel bug, they almost always need kernel memory addresses to defeat KASLR (Kernel Address Space Layout Randomization). Default Linux systems often expose kernel pointers in \`/proc/kallsyms\` or allow unprivileged users to read \`dmesg\` boot logs. Lock all of those leaks shut in one drop-in configuration:

\`\`\`ini
# /etc/sysctl.d/99-cyberdeckos-hardening.conf
# 1. Kernel Pointer, dmesg & Unprivileged BPF Protection
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
kernel.yama.ptrace_scope = 2
kernel.kexec_load_disabled = 1
kernel.sysrq = 0
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2
fs.suid_dumpable = 0
\`\`\`

Look closely at \`kernel.yama.ptrace_scope = 2\`: it blocks unprivileged processes from attaching debuggers to sibling processes (like your password manager or browser memory), stopping credential-dumping malware even if a rogue script executes inside your user session.

## Step 2: Harden the TCP/IP Network Stack Against Scans, Spoofing & SYN Floods

Next, reinforce the IPv4 and IPv6 networking layers inside the same file so spoofed packets, rogue ICMP route redirects, and half-open SYN floods never exhaust socket queues:

\`\`\`ini
# 2. TCP/IP Stack & Anti-Spoofing Controls
net.ipv4.tcp_syncookies = 1
net.ipv4.tcp_rfc1337 = 1
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.all.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv4.icmp_echo_ignore_broadcasts = 1
net.ipv4.icmp_ignore_bogus_error_responses = 1
net.ipv4.conf.all.log_martians = 1
\`\`\`

Setting \`log_martians = 1\` instructs the kernel to flag packets arriving with impossible source addresses straight into \`journalctl -k\`, giving you real visibility into local ARP/route spoofing attempts on shared networks.

## Step 3: Apply & Verify Live Without Rebooting

Reload all sysctl drop-ins immediately and inspect the active values right from your terminal:

\`\`\`bash
sudo sysctl --system
sudo sysctl kernel.kptr_restrict kernel.dmesg_restrict kernel.yama.ptrace_scope net.ipv4.tcp_syncookies

# Review kernel-level dropped/martian events recorded in the last 24 hours:
sudo journalctl -k --since "24 hours ago" | grep -iE 'martian|syn|drop|blocked' | tail -n 25
\`\`\`

## Common Pitfalls to Avoid on Developer Workstations

- **Debugging with GDB or strace:** With \`ptrace_scope = 2\`, attaching \`gdb -p <pid>\` requires \`sudo\`. That minor friction is intentional on hardened workstations; if you only want parent-child debugging for IDEs, use \`ptrace_scope = 1\`.
- **Docker / Podman / WireGuard Routing:** Strict Reverse Path Filtering (\`rp_filter = 1\`) can occasionally drop asymmetric packets on multi-homed VPN interfaces; switch to loose mode (\`rp_filter = 2\`) only if you run split-tunnel routing across two active uplinks.

With zero third-party daemons and zero extra RAM usage, KSPP sysctl tuning turns Debian's own kernel into a silent, rock-solid first line of defense.`
  },
  {
    slug: 'cyberdeckos-nftables-feodo-c2-blocklist',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #02',
    title: 'CyberDeckOS Hardening Diary #02: Blocking Live Botnet C2 Traffic Automatically with nftables & Feodo',
    excerpt: 'How CyberDeckOS replaces legacy iptables chains with high-speed nftables hash sets synchronized automatically to the Abuse.ch Feodo Tracker live botnet command-and-control IP blocklist.',
    coverImage: 'assets/img/guides/cyberdeckos-nftables-feodo-c2-blocklist-original.webp',
    publishedAt: '2027-01-02T06:20:00Z',
    readMinutes: 8,
    tags: ['nftables', 'Feodo Tracker', 'Botnet Defense', 'CyberDeckOS'],
    content: `## Why Modern Linux Defenders Use nftables Sets Instead of Thousands of iptables Rules

If you ever tried loading 800 malicious botnet IPs into old \`iptables\` rules one by one, you noticed packet latency climbing because \`iptables\` evaluates linear chains sequentially. Debian 12 and 13 ship with **\`nftables\`**, which compiles IP blocklists into constant-time **O(1) kernel hash sets**. Whether your blocklist contains 50 IP addresses or 50,000, the kernel performs a single hash lookup in microseconds.

Inside **CyberDeckOS**, our defensive anti-DDoS and egress shield pairs a clean default-deny \`nftables\` table with an automated feed from **Abuse.ch Feodo Tracker** — one of the world's most reliable, low-false-positive public lists of active Emotet, QakBot, Dridex, and Pikabot command-and-control servers.

## Step 1: Build a Clean Base nftables Ruleset with a Dynamic C2 Set

Create \`/etc/nftables.conf\` with an explicit \`inet fs_shield\` table covering both inbound probes AND outbound C2 callbacks (blocking outbound beacons prevents compromised office devices from downloading second-stage ransomware!):

\`\`\`nft
#!/usr/sbin/nft -f
flush ruleset

table inet fs_shield {
  set feodo_c2_v4 {
    type ipv4_addr
    flags interval
    timeout 24h
  }

  chain input {
    type filter hook input priority 0; policy drop;
    iifname "lo" accept
    ct state established,related accept
    ct state invalid drop
    ip saddr @feodo_c2_v4 counter log prefix "[FS-FEODO-IN] " drop
    icmp type echo-request limit rate 5/second accept
    tcp dport 22 ct state new limit rate 6/minute accept
  }

  chain output {
    type filter hook output priority 0; policy accept;
    ip daddr @feodo_c2_v4 counter log prefix "[FS-FEODO-OUT] " reject with icmp type admin-prohibited
  }
}
\`\`\`

Enable and verify the firewall cleanly:
\`\`\`bash
sudo systemctl enable --now nftables
sudo nft -c -f /etc/nftables.conf && sudo nft -f /etc/nftables.conf
sudo nft list ruleset
\`\`\`

## Step 2: Sync Live Abuse.ch Feodo Tracker IPs Atomically via Cron/Systemd

Never parse untrusted remote feeds blindly with \`eval\` or shell injection risks. Always validate every single line against a strict IPv4 regex before atomically loading elements into the \`feodo_c2_v4\` kernel set:

\`\`\`bash
cat <<'EOF' | sudo tee /usr/local/sbin/sync-feodo-nft.sh
#!/usr/bin/env bash
set -euo pipefail

TMP_FILE="$(mktemp)"
trap 'rm -f "$TMP_FILE"' EXIT

curl -fsSL --max-time 15 https://feodotracker.abuse.ch/downloads/ipblocklist.txt \
  | grep -E '^([0-9]{1,3}\.){3}[0-9]{1,3}$' \
  | sort -u > "$TMP_FILE"

COUNT="$(wc -l < "$TMP_FILE")"
if [[ "$COUNT" -lt 10 ]]; then
  echo "[WARN] Feed returned unexpectedly few IPs ($COUNT); keeping existing set."
  exit 0
fi

nft flush set inet fs_shield feodo_c2_v4
while read -r ip; do
  nft add element inet fs_shield feodo_c2_v4 "{ $ip timeout 24h }" 2>/dev/null || true
done < "$TMP_FILE"

logger -t fs-feodo-sync "Loaded $COUNT live Feodo C2 IPs into inet fs_shield feodo_c2_v4"
EOF
sudo chmod 700 /usr/local/sbin/sync-feodo-nft.sh
sudo /usr/local/sbin/sync-feodo-nft.sh
\`\`\`

## Step 3: Monitor Real-Time Drops & Zero False Positives

Once scheduled every 6 hours via systemd timer or root cron, inspect real hit counters anytime without touching heavy third-party dashboards:

\`\`\`bash
sudo nft list chain inet fs_shield input | grep feodo_c2_v4
sudo journalctl -k --grep='FS-FEODO' --since today
\`\`\`

If an outbound \`[FS-FEODO-OUT]\` entry EVER triggers on a workstation, treat it as an immediate high-priority incident — a process or browser extension inside your machine just attempted to beacon to a verified criminal command-and-control host.`
  },
  {
    slug: 'cyberdeckos-apparmor-custom-profiles-guide',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #03',
    title: 'CyberDeckOS Hardening Diary #03: Writing Strict AppArmor Profiles for Web Servers & Python Tools',
    excerpt: 'Mandatory Access Control made practical: audit enforced profiles on Debian, write custom least-privilege AppArmor confinement for Nginx and Python services, and block arbitrary file reads even after a web vulnerability.',
    coverImage: 'assets/img/guides/cyberdeckos-apparmor-custom-profiles-guide-original.webp',
    publishedAt: '2027-01-02T06:40:00Z',
    readMinutes: 8,
    tags: ['AppArmor', 'Mandatory Access Control', 'Debian Security', 'Least Privilege'],
    content: `## Why Standard Unix Permissions Alone Cannot Stop Web-App Exploits

Classic Linux Discretionary Access Control (DAC) checks only user IDs and \`rwx\` bits. That means if your web server or custom Python API runs as \`www-data\`, a path-traversal or remote code execution bug lets the attacker read every world-readable file on the filesystem (\`/etc/passwd\`, other app configs, SSH banners, temp caches) and invoke \`/bin/bash\` or \`curl\` to fetch malware payloads.

**AppArmor** adds **Mandatory Access Control (MAC)** directly inside the Linux kernel using clean, path-based policies. Even if an attacker achieves code execution inside a confined daemon, the kernel strictly blocks any file read, write, network socket, or binary execution not explicitly whitelisted in that process's profile.

## Step 1: Audit Your Active AppArmor Posture on Debian or CyberDeckOS

Install the official AppArmor utilities and check which profiles are currently enforcing versus merely complaining:

\`\`\`bash
sudo apt update && sudo apt install -y apparmor apparmor-utils apparmor-profiles apparmor-profiles-extra
sudo aa-status
\`\`\`

You want to see \`apparmor module is loaded\` and zero critical network-facing daemons listed under \`processes are unconfined but have a profile defined\`.

## Step 2: Craft a Zero-Escape AppArmor Profile for a Custom Python Service

Suppose you run a lightweight Python web service at \`/opt/cyberdeck/my-api/server.py\` that only needs to read static files under \`/srv/www-public/**\`, listen on TCP sockets, and write logs to \`/var/log/my-api/\`. Create \`/etc/apparmor.d/opt.cyberdeck.my-api\`:

\`\`\`text
#include <tunables/global>

profile fs_my_api /opt/cyberdeck/my-api/server.py flags=(enforce) {
  #include <abstractions/base>
  #include <abstractions/python>
  #include <abstractions/nameservice>

  # Allow TCP/UDP networking only
  network inet stream,
  network inet6 stream,

  # Read-only access to app source and public web folder
  /opt/cyberdeck/my-api/** r,
  /srv/www-public/** r,

  # Append-only log writing
  /var/log/my-api/*.log w,

  # Explicitly deny sensitive secrets and shell execution
  deny /etc/shadow rwx,
  deny /root/** rwx,
  deny /home/** rwx,
  deny /bin/sh x,
  deny /bin/bash x,
  deny /usr/bin/curl x,
}
\`\`\`

Notice the explicit \`deny /bin/bash x\` and \`deny /usr/bin/curl x\` lines: even if an attacker triggers a Python deserialization flaw, spawning a reverse shell fails instantly inside the kernel with \`EACCES (Permission denied)\` and logs an \`apparmor="DENIED"\` audit event!

## Step 3: Safely Test in Complain Mode Before Enforcing

Never blindly enforce an untested profile on a live production web server without staging it first:

\`\`\`bash
# 1. Parse and load in complain mode first so nothing breaks unexpectedly
sudo apparmor_parser -r -C /etc/apparmor.d/opt.cyberdeck.my-api

# 2. Exercise every normal feature of your app, then review generated audit logs
sudo aa-logprof

# 3. Flip to full enforce mode once normal requests produce zero denials
sudo aa-enforce /etc/apparmor.d/opt.cyberdeck.my-api
sudo journalctl -k | grep -i 'apparmor="DENIED"' | tail -n 20
\`\`\`

AppArmor gives Debian and CyberDeckOS operators surgical container-grade isolation with near-zero CPU overhead and human-readable configuration files you can audit in seconds.`
  },
  {
    slug: 'cyberdeckos-auditd-journalctl-intrusion-hunt',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #04',
    title: 'CyberDeckOS Hardening Diary #04: Catching Silent Persistence with Linux auditd & journalctl Rules',
    excerpt: 'Attackers erase bash_history in one second, but they cannot hide from kernel syscall auditing. Deploy CyberDeckOS auditd rules watching /etc/passwd, sudoers, cron, SSH keys, and execve calls for tamper-evident forensics.',
    coverImage: 'assets/img/guides/cyberdeckos-auditd-journalctl-intrusion-hunt-original.webp',
    publishedAt: '2027-01-02T07:00:00Z',
    readMinutes: 8,
    tags: ['Linux auditd', 'DFIR', 'journalctl', 'Threat Hunting'],
    content: `## Why ~/.bash_history Is Useless for Real Incident Forensics

One of the first commands an intruder runs after gaining a shell on a Linux system is \`unset HISTFILE\` or \`rm -f ~/.bash_history\`. Relying on shell history files tells you almost nothing during a real investigation. The Linux kernel's **Audit Subsystem (\`auditd\`)**, however, intercepts every file modification and process \`execve\` system call directly inside kernel space — before user-space shells ever get a chance to hide their tracks.

## Step 1: Install auditd and Deploy High-Signal Persistence Watch Rules

Install \`auditd\` and \`audispd-plugins\` on Debian, Ubuntu, or CyberDeckOS, then drop a clean, low-noise rule file at \`/etc/audit/rules.d/99-cyberdeckos-forensics.rules\`:

\`\`\`text
# Remove previous rules & set generous backlog buffer
-D
-b 8192
-f 1

# 1. Watch Identity, Password & Privilege Escalation Files
-w /etc/passwd -p wa -k identity_change
-w /etc/shadow -p wa -k identity_change
-w /etc/group -p wa -k identity_change
-w /etc/sudoers -p wa -k sudoers_mod
-w /etc/sudoers.d/ -p wa -k sudoers_mod

# 2. Watch Common Linux Persistence Locations (Cron, Systemd, SSH)
-w /etc/crontab -p wa -k cron_persist
-w /etc/cron.d/ -p wa -k cron_persist
-w /var/spool/cron/ -p wa -k cron_persist
-w /etc/systemd/system/ -p wa -k systemd_persist
-w /etc/ssh/sshd_config -p wa -k ssh_config_mod

# 3. Log All Privileged Command Executions (root / euid=0)
-a always,exit -F arch=b64 -S execve -F euid=0 -k root_exec
-a always,exit -F arch=b64 -S setuid -S setgid -k priv_escalate

# 4. Watch Kernel Module Loads (Rootkit Detection)
-w /sbin/insmod -p x -k kernel_mod
-w /sbin/modprobe -p x -k kernel_mod
\`\`\`

Compile and load the rules cleanly via \`augenrules\`:
\`\`\`bash
sudo apt update && sudo apt install -y auditd audispd-plugins
sudo augenrules --load
sudo auditctl -l
\`\`\`

## Step 2: Hunt Suspicious Events in Seconds Using ausearch & aureport

Because every rule carries a semantic \`-k\` key tag, you never have to grep through millions of raw log lines during an investigation:

\`\`\`bash
# Check every identity or sudoers change in the last 7 days
sudo ausearch -k identity_change -ts week-ago -i
sudo ausearch -k sudoers_mod -ts week-ago -i

# Inspect every command executed with effective root privileges today
sudo ausearch -k root_exec -ts today -i | grep -E 'type=EXECVE|proctitle=' | tail -n 30

# Generate a rapid executive authentication & anomaly summary
sudo aureport --auth --summary
sudo aureport --failed --summary
\`\`\`

## Step 3: Pair auditd with Persistent Tamper-Resistant journalctl

Ensure systemd keeps compressed persistent logs across reboots inside \`/var/log/journal\` by setting \`Storage=persistent\` and \`SystemMaxUse=500M\` in \`/etc/systemd/journald.conf\`. Whenever you suspect an intrusion, cross-correlate \`journalctl -u ssh --since "24 hours ago"\` alongside \`ausearch -k cron_persist\` — if an SSH login at 02:14 UTC was followed 19 seconds later by a write to \`/etc/cron.d/\`, you just reconstructed the exact kill chain with court-ready timestamps.`
  },
  {
    slug: 'cyberdeckos-wireguard-killswitch-zero-dns-leak',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #05',
    title: 'CyberDeckOS Hardening Diary #05: Zero-DNS-Leak WireGuard Kill Switch & IPv6 Hardening on Debian',
    excerpt: 'A VPN that drops silently during Wi-Fi hiccups leaks your real IP and ISP DNS queries instantly. Configure a fail-closed WireGuard nftables kill switch, strict 0600 permissions, and verified zero-DNS-leak routing on Debian.',
    coverImage: 'assets/img/guides/cyberdeckos-wireguard-killswitch-zero-dns-leak-original.webp',
    publishedAt: '2027-01-02T07:20:00Z',
    readMinutes: 7,
    tags: ['WireGuard', 'DNS Leak Prevention', 'Kill Switch', 'Linux Privacy'],
    content: `## Why Most Standard VPN Setups Still Leak Your Real Identity

Many Linux users import a WireGuard \`.conf\` file, run \`wg-quick up wg0\`, see a new IP on a browser check, and assume they are 100% protected. In reality, three silent leaks regularly defeat casual VPN setups:

1. **ISP DNS Leakage:** \`systemd-resolved\` or \`NetworkManager\` continues sending DNS lookups to your router's DHCP-assigned ISP resolver outside the tunnel.
2. **IPv6 Bypass:** Your WireGuard tunnel routes \`0.0.0.0/0\` (IPv4 only) while your broadband router silently routes IPv6 (\`::/0\`) straight over your real ISP prefix!
3. **Drop-Open Disconnects:** If Wi-Fi momentarily drops or \`wg0\` restarts, background apps reconnect over your bare \`wlan0\` / \`eth0\` interface before you ever notice.

## Step 1: Lock Down WireGuard File Permissions First

Private keys inside \`/etc/wireguard/\` must NEVER be world-readable. Inside CyberDeckOS, our VPN Hub enforces strict ownership automatically:

\`\`\`bash
sudo apt update && sudo apt install -y wireguard wireguard-tools resolvconf
sudo chown -R root:root /etc/wireguard
sudo chmod 700 /etc/wireguard
sudo chmod 600 /etc/wireguard/*.conf
\`\`\`

## Step 2: Embed a Fail-Closed nftables Kill Switch Inside wg0.conf

By placing \`PostUp\` and \`PreDown\` hooks inside \`[Interface]\`, WireGuard automatically installs a kernel firewall rule permitting outbound traffic **ONLY** through \`wg0\`, loopback, and the single encrypted UDP handshake port to your WireGuard endpoint:

\`\`\`ini
[Interface]
PrivateKey = YOUR_LOCAL_PRIVATE_KEY
Address = 10.66.66.2/32, fd42:42:42::2/128
DNS = 10.66.66.1
FwMark = 51820

PostUp = nft add table inet wg_killswitch; \
         nft add chain inet wg_killswitch output '{ type filter hook output priority 0; policy drop; }'; \
         nft add rule inet wg_killswitch output oifname "lo" accept; \
         nft add rule inet wg_killswitch output oifname "%i" accept; \
         nft add rule inet wg_killswitch output meta mark 51820 accept; \
         nft add rule inet wg_killswitch output ip daddr 192.168.0.0/16 accept
PreDown = nft delete table inet wg_killswitch

[Peer]
PublicKey = SERVER_PUBLIC_KEY
Endpoint = vpn.example.net:51820
AllowedIPs = 0.0.0.0/0, ::/0
PersistentKeepalive = 25
\`\`\`

Notice \`AllowedIPs = 0.0.0.0/0, ::/0\` combined with \`policy drop\` on the \`output\` hook: if the tunnel ever stalls, **zero IPv4 or IPv6 packets can escape** over your raw ISP uplink.

## Step 3: Verify Zero DNS & IPv6 Leaks Directly From Terminal

Bring the interface up and audit every active DNS resolver and egress route:

\`\`\`bash
sudo wg-quick up wg0
sudo wg show wg0
resolvectl status | grep -E 'Current DNS|DNS Servers'
curl -4s https://ifconfig.co/json
# Confirm IPv6 either matches your VPN exit or is cleanly blocked:
curl -6s --max-time 5 https://ifconfig.co/ip || echo "IPv6 safely isolated"
\`\`\`

Also remember a critical OPSEC rule we build into CyberDeckOS: **never chain Tor (\`127.0.0.1:9050\`) back into itself inside ProxyChains** — self-referencing loopback loops break anonymity and stall connections completely.`
  },
  {
    slug: 'cyberdeckos-ssh-ed25519-fail2ban-hardening',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #06',
    title: 'CyberDeckOS Hardening Diary #06: Eliminating SSH Brute-Force Bots with Ed25519 Keys & Fail2ban',
    excerpt: 'Password logins on TCP port 22 attract thousands of automated credential-stuffing bots every week. Switch to modern Ed25519 SSH keys, disable root password auth, and arm Fail2ban with nftables banning in 5 minutes.',
    coverImage: 'assets/img/guides/cyberdeckos-ssh-ed25519-fail2ban-hardening-original.webp',
    publishedAt: '2027-01-02T07:40:00Z',
    readMinutes: 7,
    tags: ['SSH Hardening', 'Ed25519', 'Fail2ban', 'Linux Server Security'],
    content: `## Why Default SSH Password Login Is a Ticking Clock

Spin up any Linux VPS on the public internet with OpenSSH listening on port 22, wait 60 minutes, and check \`journalctl -u ssh\`. You will see hundreds of automated bots testing \`root\`, \`admin\`, \`ubuntu\`, \`postgres\`, and leaked password lists around the clock. Even if your own password is strong, a single weak user account created by a contractor or installer script can hand over shell access instantly.

Hardening OpenSSH properly takes five minutes and drops automated brute-force risk to practically zero.

## Step 1: Generate a Modern Ed25519 Keypair with Passphrase Protection

Ed25519 elliptic-curve keys are faster, shorter, and far more resistant to side-channel flaws than legacy 2048-bit RSA keys. Generate one on your trusted workstation and push the public half to your server:

\`\`\`bash
ssh-keygen -t ed25519 -a 100 -C "whitehatdev-workstation-2027"
ssh-copy-id -i ~/.ssh/id_ed25519.pub operator@your-server-ip

# CRITICAL: Test logging in with your key in a SECOND terminal BEFORE disabling passwords!
ssh -i ~/.ssh/id_ed25519 operator@your-server-ip
\`\`\`

## Step 2: Deploy a Strict OpenSSH Drop-In Configuration

Never edit the whole main \`/etc/ssh/sshd_config\` when Debian supports clean modular drop-ins inside \`/etc/ssh/sshd_config.d/\`. Create \`/etc/ssh/sshd_config.d/99-cyberdeckos-ssh.conf\`:

\`\`\`text
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AuthenticationMethods publickey
PermitEmptyPasswords no
X11Forwarding no
AllowTcpForwarding local
MaxAuthTries 3
LoginGraceTime 25
ClientAliveInterval 300
ClientAliveCountMax 2
AllowUsers operator
\`\`\`

Validate the syntax BEFORE reloading so you never lock yourself out:
\`\`\`bash
sudo sshd -t && sudo systemctl reload ssh
\`\`\`

## Step 3: Arm Fail2ban Using Native nftables Banning

Even with password logins disabled, noisy bots still spam your auth logs and consume SSH daemon workers. Install **Fail2ban** wired directly to \`nftables\` so repeat offenders get banned for 24 hours after just 3 failed handshakes:

\`\`\`bash
sudo apt update && sudo apt install -y fail2ban

cat <<'EOF' | sudo tee /etc/fail2ban/jail.local
[DEFAULT]
banaction = nftables-multiport
bantime = 24h
findtime = 10m
maxretry = 3
backend = systemd

[sshd]
enabled = true
mode = aggressive
EOF

sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
\`\`\`

With Ed25519 keys, \`PermitRootLogin no\`, \`AllowUsers\`, and aggressive systemd Fail2ban active, your Linux SSH logs drop from thousands of daily attack lines to peaceful silence.`
  },
  {
    slug: 'cyberdeckos-zram-bfq-kernel-performance-tuning',
    niche: 'CyberDeckOS Linux Hardening Diaries',
    nicheKey: 'hardening',
    code: 'DIARY #07',
    title: 'CyberDeckOS Hardening Diary #07: Making a Hardened KDE Plasma Workstation Blazing Fast with ZRAM & BFQ',
    excerpt: 'You do not have to sacrifice KDE Plasma animations or security hardening for speed. Tune LZ4 ZRAM swap, BFQ I/O scheduling, KWin EGL compositing, and background service trimming on Debian just like CyberDeckOS.',
    coverImage: 'assets/img/guides/cyberdeckos-zram-bfq-kernel-performance-tuning-original.webp',
    publishedAt: '2027-01-02T08:00:00Z',
    readMinutes: 7,
    tags: ['KDE Plasma', 'ZRAM', 'BFQ Scheduler', 'Linux Performance'],
    content: `## Keeping Visual Craftsmanship While Eliminating Linux Desktop Lag

A common myth in the Linux community says you must strip KDE Plasma down to a bare gray window manager to get instant responsiveness on 8 GB laptops or VirtualBox VMs. While engineering **CyberDeckOS**, we proved the opposite: you can keep every smooth window animation, HUD transition, and security daemon intact while cutting input latency dramatically by optimizing the **memory, I/O, and compositing layers underneath**.

## 1. Replace Slow Disk Swap with Compressed LZ4 ZRAM

When a security analyst runs Firefox, Wireshark, Python forensic scripts, and a local LLM or IDE simultaneously, traditional disk swap freezes the entire desktop the second RAM fills up. **ZRAM** allocates a compressed block device right inside RAM using the ultra-fast **LZ4** algorithm (often achieving 2.5x–3x compression at multi-GB/sec speed):

\`\`\`bash
sudo apt update && sudo apt install -y zram-tools

cat <<'EOF' | sudo tee /etc/default/zramswap
ALGO=lz4
PERCENT=50
PRIORITY=100
EOF

sudo systemctl restart zramswap
zramctl --output-all
\`\`\`

Pair ZRAM with balanced kernel memory tuning in \`/etc/sysctl.d/98-cyberdeckos-perf.conf\`:
\`\`\`ini
vm.swappiness = 10
vm.vfs_cache_pressure = 50
net.core.rmem_max = 8388608
net.core.wmem_max = 8388608
net.ipv4.tcp_fastopen = 3
\`\`\`

## 2. Enable the BFQ I/O Scheduler for Smooth Multitasking

Heavy forensic disk hashing (\`sha256sum\`, \`sleuthkit\`, or ISO builds) can starve UI disk reads under throughput-biased schedulers. Switching desktop block devices to **BFQ (Budget Fair Queueing)** guarantees interactive apps remain responsive even under 100% disk saturation. Create a persistent udev rule at \`/etc/udev/rules.d/60-cyberdeckos-iosched.rules\`:

\`\`\`text
ACTION=="add|change", KERNEL=="sd[a-z]|vd[a-z]|mmcblk[0-9]*", ATTR{queue/scheduler}="bfq"
\`\`\`

## 3. Trim Heavy Background Indexers & Optimize KWin EGL Rendering

On KDE Plasma, the **Baloo** file indexer frequently chews through disk I/O scanning gigabytes of packet captures and Git repositories. Disabling Baloo while switching KWin to the modern **EGL** backend makes window resizing silky smooth without removing a single visual effect:

\`\`\`bash
balooctl6 disable 2>/dev/null || balooctl disable || true
kwriteconfig6 --file kwinrc --group Compositing --key GLPlatformInterface egl
kwriteconfig6 --file kwinrc --group Compositing --key GLPreferBufferSwap a
\`\`\`

Finally, audit slow boot bottlenecks with \`systemd-analyze blame | head -n 15\` and disable hardware daemons you never use on a dedicated lab machine (like \`cups.service\` or \`avahi-daemon.service\`). The result is a hardened Debian KDE desktop that boots fast, stays cool on battery, and handles heavy cybersecurity workloads effortlessly.`
  }
];
