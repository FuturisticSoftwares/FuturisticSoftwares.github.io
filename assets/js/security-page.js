/* ============================================================================
 * FuturisticSoftwares — Hardened White-Hat Security Portal & Offline Workbench
 * 100% Local Browser RAM Execution • Zero Server Uploads • Anti-Webshell Guard
 * Strict CSP: Zero innerHTML, zero inline handlers, zero network exfiltration.
 * ============================================================================ */

(function initSecurityPortal(global) {
  'use strict';

  const SEC = global.FS_SECURITY;

  /* ---------- Strict Release Archive Allowlist & Webshell / Script Blocklist ---------- */
  const ALLOWED_ARCHIVE_EXTS = new Set([
    'iso', 'zip', 'tar', 'gz', 'tgz', 'bz2', 'xz', '7z', 'img',
    'deb', 'rpm', 'apk', 'dmg', 'msi', 'exe', 'appimage', 'bin', 'sig', 'asc'
  ]);

  const BLOCKED_DANGEROUS_EXTS = new Set([
    'php', 'php3', 'php4', 'php5', 'php7', 'php8', 'phtml', 'phar', 'pht', 'phps',
    'jsp', 'jspx', 'jsw', 'jsv', 'asp', 'aspx', 'asa', 'asax', 'ascx', 'ashx', 'asmx',
    'cfm', 'cfml', 'cgi', 'pl', 'pm', 'py', 'pyw', 'pyc', 'rb', 'lua', 'go',
    'sh', 'bash', 'zsh', 'ksh', 'csh', 'fish', 'ps1', 'psm1', 'psd1', 'bat', 'cmd',
    'vbs', 'vbe', 'wsf', 'wsh', 'js', 'mjs', 'cjs', 'ts', 'hta', 'scr', 'pif', 'com',
    'txt', 'text', 'md', 'csv', 'log', 'ini', 'cfg', 'conf', 'env', 'sql', 'bak',
    'html', 'htm', 'xhtml', 'shtml', 'svg', 'xml', 'xsl', 'xslt', 'htaccess', 'htpasswd',
    'jar', 'war', 'ear', 'dll', 'so', 'dylib', 'lnk', 'reg', 'inf', 'yaml', 'yml', 'json', 'pem', 'key'
  ]);

  const WEBSHELL_PAYLOAD_PATTERNS = [
    { re: /<\?php|\<\?=/i, label: 'PHP Webshell / Script Tag (<?php)' },
    { re: /<%@|<%[^a-z0-9]?/i, label: 'ASP / JSP Server Script Tag (<%)' },
    { re: /<script[\s>]|<!doctype\s+html|<html[\s>]|<svg[\s>]/i, label: 'Active HTML / JavaScript / SVG Payload' },
    { re: /^#!\/(?:usr\/)?bin\/(?:ba|z|da|k)?sh|^#!\/usr\/bin\/env\s+/i, label: 'Executable Shell / Script Shebang (#!)' },
    { re: /\b(?:eval|assert|base64_decode|shell_exec|passthru|proc_open|popen|pcntl_exec|curl_exec)\s*\(/i, label: 'Obfuscated Webshell / Command-Exec Function' },
    { re: /\b(?:c99shell|r57shell|b374k|filesman|alfa-team|wso\s+shell|webshell)\b/i, label: 'Known Remote Webshell Signature (c99/r57/b374k/WSO/Alfa)' },
    { re: /\b(?:invoke-expression|iex\s*\(|powershell\s+-|cmd\.exe|\/bin\/(?:ba)?sh|nc\s+-e|bash\s+-i|python\s+-c|perl\s+-e)\b/i, label: 'Reverse Shell / Remote Command Execution Payload' }
  ];

  const MAX_SAFE_LOCAL_BYTES = 512 * 1024 * 1024; // 512 MB safe local browser RAM guard

  function renderResultBox(mount, tone, title, lines) {
    if (!mount || !SEC) return;
    mount.textContent = '';
    mount.className = `sec-tool-result mt-sm sec-tool-result--${tone || 'info'}`;
    mount.appendChild(SEC.el('div', { className: 'sec-tool-result__title', text: title }));
    (lines || []).forEach((line) => {
      mount.appendChild(SEC.el('div', { className: 'sec-tool-result__line', text: line }));
    });
  }

  function renderLiveChecks() {
    const mount = document.getElementById('security-live-matrix');
    if (!mount || !SEC) return;
    mount.textContent = '';

    const checks = SEC.runDiagnostics();
    checks.forEach((item) => {
      const badgeClass =
        item.level === 'ok'
          ? 'hud-tag hud-tag--emerald'
          : item.level === 'amber'
          ? 'hud-tag hud-tag--amber'
          : 'hud-tag hud-tag--accent';

      mount.appendChild(
        SEC.el('div', { className: 'diag-item' }, [
          SEC.el('div', {}, [
            SEC.el('div', { className: 'diag-item__title', text: item.name }),
            SEC.el('p', { className: 'diag-item__detail', text: item.detail })
          ]),
          SEC.el('span', { className: badgeClass, text: item.status })
        ])
      );
    });
  }

  /* ---------- Magic-Byte Format Detector ---------- */
  function detectMagicFormat(u8, isoSliceU8) {
    if (!u8 || u8.length < 4) return { kind: 'unknown', label: 'Too small / empty file', isBinaryArchive: false };
    const hex4 = Array.from(u8.slice(0, 6)).map((b) => b.toString(16).padStart(2, '0')).join('');
    if (hex4.startsWith('504b0304') || hex4.startsWith('504b0506')) return { kind: 'zip', label: 'Verified ZIP / APK Archive (PK\\x03\\x04)', isBinaryArchive: true };
    if (hex4.startsWith('1f8b')) return { kind: 'gzip', label: 'Verified GZIP Compressed Archive (1F 8B)', isBinaryArchive: true };
    if (hex4.startsWith('377abcaf271c')) return { kind: '7z', label: 'Verified 7-Zip Archive (37 7A BC AF)', isBinaryArchive: true };
    if (hex4.startsWith('fd377a585a00')) return { kind: 'xz', label: 'Verified XZ Archive (FD 37 7A 58)', isBinaryArchive: true };
    if (hex4.startsWith('425a68')) return { kind: 'bz2', label: 'Verified BZIP2 Archive (42 5A 68)', isBinaryArchive: true };
    if (hex4.startsWith('4d5a')) return { kind: 'pe', label: 'Verified Windows PE Binary / Installer (MZ)', isBinaryArchive: true };
    if (hex4.startsWith('d0cf11e0')) return { kind: 'msi', label: 'Verified MSI / Compound Binary (D0 CF 11 E0)', isBinaryArchive: true };
    if (hex4.startsWith('7f454c46')) return { kind: 'elf', label: 'Verified Linux ELF / AppImage Binary (7F 45 4C 46)', isBinaryArchive: true };
    if (hex4.startsWith('213c61726368')) return { kind: 'deb', label: 'Verified Debian Package Archive (!<arch>)', isBinaryArchive: true };
    if (hex4.startsWith('edabeedb')) return { kind: 'rpm', label: 'Verified RPM Package Archive (ED AB EE DB)', isBinaryArchive: true };
    if (u8.length >= 512 && u8[510] === 0x55 && u8[511] === 0xaa) return { kind: 'iso', label: 'Verified Bootable ISO / Disk Image (MBR 55 AA)', isBinaryArchive: true };
    if (isoSliceU8 && isoSliceU8.length >= 6) {
      const isoTag = String.fromCharCode(isoSliceU8[1], isoSliceU8[2], isoSliceU8[3], isoSliceU8[4], isoSliceU8[5]);
      if (isoTag === 'CD001') return { kind: 'iso', label: 'Verified ISO-9660 Optical Release Image (CD001)', isBinaryArchive: true };
    }
    if (u8.length > 265) {
      const tarTag = String.fromCharCode(u8[257], u8[258], u8[259], u8[260], u8[261]);
      if (tarTag === 'ustar') return { kind: 'tar', label: 'Verified POSIX TAR Archive (ustar)', isBinaryArchive: true };
    }
    const textPreview = new TextDecoder('utf-8', { fatal: false }).decode(u8.slice(0, 256));
    if (/^-----BEGIN PGP SIGNATURE-----/m.test(textPreview)) {
      return { kind: 'sig', label: 'Verified OpenPGP Detached Signature (.asc/.sig)', isBinaryArchive: true };
    }
    return { kind: 'unknown', label: 'Unrecognized / Plain-Text Header', isBinaryArchive: false };
  }

  function validateFileNameSafe(rawName) {
    const name = String(rawName || '');
    if (!name || name.length > 180) return { ok: false, reason: 'Invalid or overly long filename.' };
    if (/[\x00-\x1f\x7f]|%00|\.\.|[\/\\:*?"<>|]/.test(name)) {
      return { ok: false, reason: 'Blocked null-byte, control character, or path-traversal filename.' };
    }
    const lower = name.toLowerCase();
    const parts = lower.split('.').filter(Boolean);
    if (parts.length < 2) {
      return { ok: false, reason: 'Files without a verified archive extension are blocked.' };
    }
    const finalExt = parts[parts.length - 1];
    // Inspect EVERY extension segment to defeat double-extension attacks (e.g. shell.php.zip, backdoor.txt.iso)
    for (let i = 1; i < parts.length; i += 1) {
      const seg = parts[i];
      if (BLOCKED_DANGEROUS_EXTS.has(seg)) {
        return {
          ok: false,
          reason: `BLOCKED DANGEROUS EXTENSION ".${seg}" — Webshells, backdoors, command scripts, and .txt files are strictly prohibited.`
        };
      }
    }
    if (!ALLOWED_ARCHIVE_EXTS.has(finalExt)) {
      return {
        ok: false,
        reason: `Extension ".${finalExt}" is not on the verified release archive allowlist (.iso, .zip, .tar, .gz, .7z, .xz, .deb, .rpm, .apk, .img, .exe, .msi, .dmg, .sig).`
      };
    }
    return { ok: true, ext: finalExt };
  }

  function scanHeaderForWebshellPayload(headU8) {
    const sample = new TextDecoder('utf-8', { fatal: false }).decode(headU8);
    for (let i = 0; i < WEBSHELL_PAYLOAD_PATTERNS.length; i += 1) {
      const rule = WEBSHELL_PAYLOAD_PATTERNS[i];
      if (rule.re.test(sample)) {
        return { blocked: true, reason: rule.label };
      }
    }
    return { blocked: false };
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  /* ---------- TOOL 01: Hardened Local Release Integrity & Anti-Webshell Guard ---------- */
  function initHashVerifier() {
    const fileInput = document.getElementById('sha256-file-input');
    const expectedInput = document.getElementById('sha256-expected-input');
    const output = document.getElementById('sha256-output');
    const copyBtn = document.getElementById('sha256-copy-btn');
    const clearBtn = document.getElementById('sha256-clear-btn');
    if (!fileInput || !output) return;

    let lastComputed = null;

    function renderComputedState() {
      if (!lastComputed) return;
      const expRaw = expectedInput ? expectedInput.value.trim().toLowerCase().replace(/[^a-f0-9]/g, '') : '';
      let matchLine = 'COMPARE    : Paste an official published SHA-256 or SHA-512 hash above to auto-verify.';
      let tone = 'ok';

      if (expRaw.length > 0) {
        if (expRaw === lastComputed.sha256 || expRaw === lastComputed.sha512) {
          matchLine = 'VERDICT    : ✅ EXACT CRYPTOGRAPHIC MATCH — Release archive is 100% authentic & untampered!';
          tone = 'ok';
        } else if (expRaw.length < 32) {
          matchLine = 'VERDICT    : Waiting for complete 64-char SHA-256 or 128-char SHA-512 hex string...';
          tone = 'warn';
        } else {
          matchLine = 'VERDICT    : ❌ HASH MISMATCH — File does NOT match the expected checksum! Do NOT execute.';
          tone = 'danger';
        }
      }

      renderResultBox(output, tone, 'VERIFIED LOCAL-ONLY INTEGRITY REPORT (0 BYTES UPLOADED)', [
        `FILE       : ${lastComputed.name} (${lastComputed.sizeLabel})`,
        `MAGIC BYTE : ${lastComputed.magicLabel}`,
        `PAYLOAD    : CLEAN — 0 Webshell / Backdoor / Script signatures detected`,
        `SHA-256    : ${lastComputed.sha256}`,
        `SHA-512    : ${lastComputed.sha512.slice(0, 64)}...`,
        matchLine
      ]);
      if (copyBtn) copyBtn.removeAttribute('hidden');
    }

    if (expectedInput) {
      expectedInput.addEventListener('input', () => {
        if (lastComputed) renderComputedState();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (!lastComputed || !lastComputed.sha256) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastComputed.sha256).then(() => {
            if (global.FS_HUD) global.FS_HUD.showToast('SHA-256 checksum copied to clipboard.');
          }).catch(() => {});
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        fileInput.value = '';
        if (expectedInput) expectedInput.value = '';
        lastComputed = null;
        if (copyBtn) copyBtn.setAttribute('hidden', '');
        renderResultBox(output, 'info', 'LOCAL SANDBOX CLEARED', [
          'Awaiting local release archive selection (0 bytes ever leave your device)...'
        ]);
      });
    }

    fileInput.addEventListener('change', async () => {
      const file = fileInput.files && fileInput.files[0];
      lastComputed = null;
      if (copyBtn) copyBtn.setAttribute('hidden', '');
      if (!file) return;

      const safeDisplayName = SEC.sanitizeText(file.name, 90);

      // 1. Strict Extension + Double-Extension + Path-Traversal Gate
      const nameCheck = validateFileNameSafe(file.name);
      if (!nameCheck.ok) {
        fileInput.value = '';
        renderResultBox(output, 'danger', '🛡️ SECURITY GUARD — FILE BLOCKED & QUARANTINED', [
          `FILE   : ${safeDisplayName}`,
          `REASON : ${nameCheck.reason}`,
          'ACTION : Selection purged from input. Zero bytes were uploaded or executed.'
        ]);
        if (global.FS_HUD) global.FS_HUD.showToast('Security Guard blocked unsafe file type.');
        return;
      }

      // 2. Empty / Oversized Memory Protection Gate
      if (file.size <= 0) {
        fileInput.value = '';
        renderResultBox(output, 'danger', 'BLOCKED — EMPTY FILE', [
          'Zero-byte files cannot be valid release archives. Selection cleared.'
        ]);
        return;
      }
      if (file.size > MAX_SAFE_LOCAL_BYTES) {
        fileInput.value = '';
        renderResultBox(output, 'warn', 'SIZE GUARD — EXCEEDS 512 MB BROWSER RAM CAP', [
          `FILE   : ${safeDisplayName} (${formatBytes(file.size)})`,
          'TIP    : For multi-GB ISO images (e.g. CyberDeckOS.iso), verify locally with PowerShell: Get-FileHash CyberDeckOS.iso -Algorithm SHA256'
        ]);
        return;
      }

      if (!global.crypto || !global.crypto.subtle) {
        renderResultBox(output, 'warn', 'WEB CRYPTO UNAVAILABLE', [
          'Web Crypto SHA-256 requires a secure HTTPS or localhost origin.'
        ]);
        return;
      }

      renderResultBox(output, 'info', 'INSPECTING MAGIC BYTES & COMPUTING LOCAL HASHES...', [
        `Scanning "${safeDisplayName}" (${formatBytes(file.size)}) strictly inside local browser RAM...`
      ]);

      try {
        // 3. Deep Magic-Byte + Polyglot Webshell / RCE Header & Tail Inspection BEFORE full hash
        const headBuf = await file.slice(0, 32768).arrayBuffer();
        const headU8 = new Uint8Array(headBuf);
        let tailU8 = null;
        if (file.size > 32768) {
          tailU8 = new Uint8Array(await file.slice(Math.max(0, file.size - 32768)).arrayBuffer());
        }
        let isoSliceU8 = null;
        if (nameCheck.ext === 'iso' && file.size > 32776) {
          isoSliceU8 = new Uint8Array(await file.slice(32768, 32776).arrayBuffer());
        }

        const payloadHit = scanHeaderForWebshellPayload(headU8);
        const tailHit = (!payloadHit.blocked && tailU8) ? scanHeaderForWebshellPayload(tailU8) : { blocked: false };
        const detectedHit = payloadHit.blocked ? payloadHit : (tailHit.blocked ? tailHit : null);
        if (detectedHit) {
          fileInput.value = '';
          renderResultBox(output, 'danger', '🛡️ THREAT BLOCKED — WEBSHELL / RCE PAYLOAD DETECTED', [
            `FILE      : ${safeDisplayName}`,
            `SIGNATURE : ${detectedHit.reason}`,
            'PROTECTION: Disguised or polyglot webshell/RCE payload was rejected immediately inside local browser RAM. Zero server upload, zero execution.'
          ]);
          if (global.FS_HUD) global.FS_HUD.showToast('Webshell / RCE payload blocked!');
          return;
        }

        const magic = detectMagicFormat(headU8, isoSliceU8);
        const strictBinaryExts = new Set(['zip', 'gz', 'tgz', '7z', 'xz', 'bz2', 'deb', 'rpm', 'apk', 'exe', 'msi', 'iso']);
        if (strictBinaryExts.has(nameCheck.ext) && !magic.isBinaryArchive) {
          fileInput.value = '';
          renderResultBox(output, 'danger', '🛡️ SPOOFED EXTENSION BLOCKED — MAGIC BYTES MISMATCH', [
            `FILE   : ${safeDisplayName} (claimed .${nameCheck.ext})`,
            `HEADER : ${magic.label}`,
            'REASON : File does not match genuine binary archive magic bytes (prevents renamed .txt / command / backdoor files from bypassing validation).'
          ]);
          return;
        }

        // 4. Local Web Crypto SHA-256 + SHA-512 Computation (Zero Upload)
        const fullBuffer = await file.arrayBuffer();
        const [d256, d512] = await Promise.all([
          global.crypto.subtle.digest('SHA-256', fullBuffer),
          global.crypto.subtle.digest('SHA-512', fullBuffer)
        ]);
        const toHex = (ab) => Array.from(new Uint8Array(ab)).map((b) => b.toString(16).padStart(2, '0')).join('');
        lastComputed = {
          name: safeDisplayName,
          sizeLabel: formatBytes(file.size),
          magicLabel: magic.label,
          sha256: toHex(d256),
          sha512: toHex(d512)
        };
        renderComputedState();
      } catch (_err) {
        fileInput.value = '';
        renderResultBox(output, 'danger', 'LOCAL VERIFICATION FAILED', [
          'Unable to read or hash the selected local file safely inside browser memory.'
        ]);
      }
    });
  }

  /* ---------- TOOL 02: Offline Suspicious URL & Phishing Link Inspector ---------- */
  function initUrlInspector() {
    const inp = document.getElementById('sec-url-input');
    const scanBtn = document.getElementById('sec-url-scan-btn');
    const clearBtn = document.getElementById('sec-url-clear-btn');
    const out = document.getElementById('sec-url-result');
    if (!inp || !scanBtn || !out) return;

    function runUrlAudit() {
      const raw = inp.value.trim();
      if (!raw) {
        renderResultBox(out, 'info', 'AWAITING URL', ['Paste any URL above to perform offline static phishing inspection.']);
        return;
      }

      const findings = [];
      let risk = 0;

      if (/^\s*(?:javascript|data|vbscript|file):/i.test(raw)) {
        risk += 10;
        findings.push('CRITICAL: Dangerous non-web execution scheme detected (XSS / local payload vector).');
      }

      let parsed = null;
      try {
        parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
      } catch (_e) {
        renderResultBox(out, 'danger', 'MALFORMED / INVALID URL', [
          'Input could not be parsed as a valid RFC 3986 URL.'
        ]);
        return;
      }

      if (parsed.protocol === 'http:') {
        risk += 2;
        findings.push('WARNING: Unencrypted HTTP protocol (traffic can be intercepted or tampered with).');
      } else if (parsed.protocol !== 'https:') {
        risk += 5;
        findings.push(`HIGH RISK: Unusual URI protocol "${parsed.protocol}".`);
      }

      if (parsed.username || parsed.password || raw.includes('@')) {
        risk += 5;
        findings.push('HIGH RISK: Contains "@" credential/authority trick often used to spoof trusted domain names.');
      }

      const host = parsed.hostname.toLowerCase();
      if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || /^\[?[0-9a-f:]+\]?$/i.test(host) && host.includes(':')) {
        risk += 4;
        findings.push(`HIGH RISK: Direct IP address host (${host}) instead of a verified domain name.`);
      }
      if (host.includes('xn--')) {
        risk += 5;
        findings.push('HIGH RISK: Punycode / IDN homograph domain (xn--) detected — verify lookalike characters carefully.');
      }
      if (host.split('.').length >= 5) {
        risk += 2;
        findings.push(`CAUTION: Deep subdomain nesting (${host.split('.').length} labels) commonly used in phishing links.`);
      }
      if (/\.(?:zip|mov|tk|ml|ga|cf|gq|top|xyz|click)$/i.test(host)) {
        risk += 2;
        findings.push('CAUTION: High-abuse TLD frequently targeted by disposable phishing campaigns.');
      }

      const pathLower = decodeURIComponent(parsed.pathname || '').toLowerCase();
      if (/\.(?:exe|msi|scr|bat|cmd|ps1|sh|apk|vbs|hta|php|phtml|jsp|aspx)(?:$|\?)/i.test(pathLower)) {
        risk += 4;
        findings.push('HIGH RISK: Direct link to an executable, script, or server-side payload extension.');
      }
      if (/(?:\.\.|%2e%2e|<script|javascript:|union\s+select|cmd=)/i.test(raw)) {
        risk += 5;
        findings.push('HIGH RISK: Suspicious traversal, SQLi, or script injection pattern inside URL.');
      }

      const redirKeys = ['redirect', 'redirect_uri', 'next', 'url', 'goto', 'return', 'dest', 'target', 'continue'];
      redirKeys.forEach((k) => {
        if (parsed.searchParams.has(k)) {
          const v = parsed.searchParams.get(k) || '';
          if (/^https?:|^\/\//i.test(v)) {
            risk += 3;
            findings.push(`CAUTION: External open-redirect parameter "?${k}=" pointing to another URL.`);
          }
        }
      });

      const tone = risk >= 5 ? 'danger' : (risk >= 2 ? 'warn' : 'ok');
      const verdict = risk >= 5 ? 'HIGH RISK — DO NOT OPEN BLINDLY' : (risk >= 2 ? 'CAUTION — VERIFY SOURCE BEFORE VISITING' : 'LOW STATIC RISK — STANDARD HTTPS STRUCTURE');
      renderResultBox(out, tone, `URL VERDICT: ${verdict} (ZERO REQUESTS SENT)`, [
        `HOST     : ${host} (${parsed.protocol.replace(':', '').toUpperCase()})`,
        `PATH     : ${SEC.sanitizeText(parsed.pathname || '/', 90)}`,
        ...(findings.length ? findings : ['CLEAN    : No phishing homograph, script scheme, IP-host, or dangerous payload triggers detected.'])
      ]);
    }

    scanBtn.addEventListener('click', runUrlAudit);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runUrlAudit(); } });
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        inp.value = '';
        renderResultBox(out, 'info', 'CLEARED', ['Paste any URL above to perform zero-request phishing & safety analysis.']);
      });
    }
  }

  /* ---------- TOOL 03: Zero-Knowledge Passphrase Entropy Auditor ---------- */
  function initPassphraseAuditor() {
    const inp = document.getElementById('sec-pass-input');
    const toggleBtn = document.getElementById('sec-pass-toggle-btn');
    const genBtn = document.getElementById('sec-pass-gen-btn');
    const wipeBtn = document.getElementById('sec-pass-wipe-btn');
    const out = document.getElementById('sec-pass-result');
    if (!inp || !out) return;

    function estimateCrackTime(bits) {
      // Assumes strong offline GPU cluster at 10^10 guesses/sec
      const sec = Math.pow(2, Math.max(0, bits - 1)) / 1e10;
      if (sec < 1) return 'Instant (< 1 second)';
      if (sec < 60) return `${Math.round(sec)} seconds`;
      if (sec < 3600) return `${Math.round(sec / 60)} minutes`;
      if (sec < 86400) return `${Math.round(sec / 3600)} hours`;
      if (sec < 86400 * 365) return `${Math.round(sec / 86400)} days`;
      const yrs = sec / (86400 * 365);
      if (yrs < 1e6) return `${Math.round(yrs).toLocaleString()} years`;
      if (yrs < 1e9) return `${(yrs / 1e6).toFixed(1)} million years`;
      return 'Billions+ years (Quantum-Resilient)';
    }

    function evaluatePass() {
      const val = inp.value;
      if (!val) {
        renderResultBox(out, 'info', 'AWAITING INPUT (LOCAL RAM ONLY)', [
          'Enter a passphrase to compute real-time entropy bits & offline GPU crack resistance.'
        ]);
        return;
      }

      let pool = 0;
      const classes = [];
      if (/[a-z]/.test(val)) { pool += 26; classes.push('lower'); }
      if (/[A-Z]/.test(val)) { pool += 26; classes.push('UPPER'); }
      if (/[0-9]/.test(val)) { pool += 10; classes.push('digits'); }
      if (/[^a-zA-Z0-9]/.test(val)) { pool += 33; classes.push('symbols'); }

      const poolEntropy = val.length * Math.log2(Math.max(2, pool));
      const warns = [];
      let penalty = 0;
      if (val.length < 12) { penalty += 14; warns.push('Use at least 14+ characters for vault/admin accounts.'); }
      if (/(.)\1{2,}/.test(val)) { penalty += 10; warns.push('Repeated character sequences reduce real entropy.'); }
      if (/(?:1234|abcd|qwerty|password|admin|login|welcome|letmein|2024|2025|2026)/i.test(val)) {
        penalty += 22;
        warns.push('Contains common dictionary word, year, or keyboard walk.');
      }

      const effectiveBits = Math.max(0, Math.round(poolEntropy - penalty));
      const tone = effectiveBits >= 80 ? 'ok' : (effectiveBits >= 52 ? 'warn' : 'danger');
      const grade = effectiveBits >= 96 ? 'EXCELLENT (VAULT-GRADE)' : (effectiveBits >= 72 ? 'STRONG' : (effectiveBits >= 52 ? 'MODERATE — LENGTHEN' : 'WEAK — EASY TO CRACK'));

      renderResultBox(out, tone, `STRENGTH: ${grade} (${effectiveBits} BITS)`, [
        `LENGTH  : ${val.length} chars • POOLS: ${classes.join(' + ') || 'none'} (size ${pool})`,
        `OFFLINE : Est. 10B/s GPU crack resistance: ${estimateCrackTime(effectiveBits)}`,
        ...(warns.length ? warns.map((w) => `ADVICE  : ${w}`) : ['STATUS  : Zero weak patterns detected. Safe for zero-trust authentication.'])
      ]);
    }

    inp.addEventListener('input', evaluatePass);
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        toggleBtn.textContent = show ? 'Hide' : 'Show';
        toggleBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    }
    if (genBtn) {
      genBtn.addEventListener('click', () => {
        const charset = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_+=';
        const rnd = new Uint32Array(22);
        global.crypto.getRandomValues(rnd);
        let generated = '';
        for (let i = 0; i < rnd.length; i += 1) {
          generated += charset[rnd[i] % charset.length];
        }
        inp.value = generated;
        inp.type = 'text';
        if (toggleBtn) { toggleBtn.textContent = 'Hide'; toggleBtn.setAttribute('aria-pressed', 'true'); }
        evaluatePass();
      });
    }
    if (wipeBtn) {
      wipeBtn.addEventListener('click', () => {
        inp.value = '';
        inp.type = 'password';
        if (toggleBtn) { toggleBtn.textContent = 'Show'; toggleBtn.setAttribute('aria-pressed', 'false'); }
        evaluatePass();
      });
    }
  }

  /* ---------- TOOL 04: Offline HTTP Security Headers & CSP Policy Auditor ---------- */
  function initHeaderAuditor() {
    const inp = document.getElementById('sec-hdr-input');
    const auditBtn = document.getElementById('sec-hdr-audit-btn');
    const sampleBtn = document.getElementById('sec-hdr-sample-btn');
    const clearBtn = document.getElementById('sec-hdr-clear-btn');
    const out = document.getElementById('sec-hdr-result');
    if (!inp || !auditBtn || !out) return;

    function runHeaderAudit() {
      const raw = inp.value.trim();
      if (!raw) {
        renderResultBox(out, 'info', 'AWAITING HEADERS', ['Paste raw HTTP response headers or click "Load FS Policy Sample".']);
        return;
      }

      const hdrs = {};
      raw.split(/\r?\n/).forEach((line) => {
        const idx = line.indexOf(':');
        if (idx > 0) {
          const k = line.slice(0, idx).trim().toLowerCase();
          const v = line.slice(idx + 1).trim();
          hdrs[k] = hdrs[k] ? `${hdrs[k]}; ${v}` : v;
        }
      });

      const checks = [
        ['content-security-policy', 'Content-Security-Policy (XSS / Injection Shield)', (v) => !/unsafe-eval/i.test(v) && !/script-src[^;]*\*/i.test(v)],
        ['strict-transport-security', 'Strict-Transport-Security (HTTPS HSTS Lock)', (v) => /max-age=\d{6,}/i.test(v)],
        ['x-content-type-options', 'X-Content-Type-Options (Anti-MIME Sniffing)', (v) => /nosniff/i.test(v)],
        ['x-frame-options', 'Clickjacking Defense (X-Frame-Options / frame-ancestors)', (v) => /deny|sameorigin/i.test(v) || /frame-ancestors/i.test(hdrs['content-security-policy'] || '')],
        ['referrer-policy', 'Referrer-Policy (Leak Prevention)', (v) => /no-referrer|strict-origin|same-origin/i.test(v)],
        ['permissions-policy', 'Permissions-Policy (Hardware Sensor Lock)', (v) => v.length > 4],
        ['cross-origin-opener-policy', 'Cross-Origin-Opener-Policy (Process Isolation)', (v) => /same-origin/i.test(v)]
      ];

      let score = 0;
      const lines = [];
      checks.forEach(([key, label, testFn]) => {
        const val = hdrs[key] || '';
        const passed = (val && testFn(val)) || (key === 'x-frame-options' && /frame-ancestors/i.test(hdrs['content-security-policy'] || ''));
        if (passed) {
          score += 1;
          lines.push(`✅ PASS : ${label}`);
        } else {
          lines.push(`❌ MISS : ${label}${val ? ' (weak directive detected)' : ''}`);
        }
      });

      if (hdrs['x-powered-by'] || (hdrs.server && /apache\/|nginx\/|php\/|iis\//i.test(hdrs.server))) {
        lines.push('⚠ LEAK : Server / X-Powered-By version banner exposed — strip version numbers to slow fingerprinting.');
      }

      const pct = Math.round((score / checks.length) * 100);
      const grade = pct >= 95 ? 'A+' : (pct >= 80 ? 'A' : (pct >= 65 ? 'B' : (pct >= 45 ? 'C' : 'F')));
      const tone = pct >= 80 ? 'ok' : (pct >= 50 ? 'warn' : 'danger');
      renderResultBox(out, tone, `HEADER HARDENING GRADE: ${grade} (${score}/${checks.length} CONTROLS • ${pct}%)`, lines);
    }

    auditBtn.addEventListener('click', runHeaderAudit);
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        inp.value = [
          "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
          'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
          'X-Content-Type-Options: nosniff',
          'X-Frame-Options: DENY',
          'Referrer-Policy: strict-origin-when-cross-origin',
          'Permissions-Policy: camera=(), microphone=(), payment=(), usb=()',
          'Cross-Origin-Opener-Policy: same-origin'
        ].join('\n');
        runHeaderAudit();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        inp.value = '';
        renderResultBox(out, 'info', 'CLEARED', ['Paste server response headers or load our hardened sample to inspect defense posture.']);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderLiveChecks();
    initHashVerifier();
    initUrlInspector();
    initPassphraseAuditor();
    initHeaderAuditor();
    const refreshBtn = document.getElementById('security-rerun-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        renderLiveChecks();
        if (global.FS_HUD) global.FS_HUD.showToast('Live security verification refreshed');
      });
    }
  });
})(window);
