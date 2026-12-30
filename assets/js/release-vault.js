/* ============================================================================
 * FuturisticSoftwares — CyberDeckOS Release Vault Animation Controller
 * Strict CSP compliant (zero inline scripts/styles, compositor-friendly motion,
 * WCAG 2.2.2 Pause/Resume control & prefers-reduced-motion compliant).
 * ============================================================================ */
(function initReleaseVault(global) {
  'use strict';

  const LOG_LINES = [
    '[BOOT] Initializing CyberDeckOS PROFESSIONAL Stable Release Gate (WhiteHatDev | FuturisticSoftwares)...',
    '[01/05] Kernel & Security Audit ...... AppArmor + UFW + Fail2Ban + KSPP Sysctl + LUKS2 [VERIFIED]',
    '[02/05] Built-In Tool Suite .......... 36 / 36 OSINT, DFIR, Anti-DDoS & Live Attacks SOC v3.6.0 [VERIFIED]',
    '[03/05] Surveillance & Speed ......... Public CCTV v2.5 (400+ Feeds), CyberBrowser v3.5, ZRAM + BBR [VERIFIED]',
    '[04/05] Boot & Installer ............. Hybrid BIOS + UEFI + USB ISOHybrid + Calamares VDI/SSD [VERIFIED]',
    '[05/05] Public ISO Distribution ...... RELEASE VAULT SEALED — STABLE EDITION SOON TO RELEASE [STANDBY]',
    '----------------------------------------------------------------------------------------------------',
    'STATUS 425 // DOWNLOAD CURRENTLY UNAVAILABLE. Final QA lock active — public stable release coming soon.'
  ];

  function bootReleaseVault() {
    const shell = document.getElementById('release-vault-shell');
    const logEl = document.getElementById('release-terminal-log');
    const pctEl = document.getElementById('release-progress-pct');
    const fillEl = document.getElementById('release-progress-fill');
    const utcEl = document.getElementById('release-utc-ticker');
    const motionBtn = document.getElementById('release-motion-btn');
    const replayBtn = document.getElementById('release-replay-btn');
    const stages = Array.from(document.querySelectorAll('.release-stage'));

    if (!shell || !logEl) return;

    let paused = false;
    let timers = [];
    const reducedMotion = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function updateUtc() {
      if (!utcEl) return;
      const now = new Date();
      const iso = now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      utcEl.textContent = `SEAL SYNC // ${iso} • STANDBY`;
    }
    updateUtc();
    const utcInterval = setInterval(() => {
      if (!paused && !document.hidden) updateUtc();
    }, 1000);
    global.addEventListener('beforeunload', () => clearInterval(utcInterval));

    function setStageProgress(pct, revealedCount) {
      if (fillEl) fillEl.style.transform = `scaleX(${Math.max(0, Math.min(1, pct / 100))})`;
      if (pctEl) pctEl.textContent = pct >= 86 ? '86% READY • FINAL RELEASE LOCK' : `${pct}% VERIFYING...`;
      stages.forEach((st, idx) => {
        st.classList.toggle('is-revealed', idx < revealedCount);
      });
    }

    function runSequence(instant) {
      clearTimers();
      if (instant || reducedMotion) {
        logEl.textContent = LOG_LINES.join('\n');
        setStageProgress(86, stages.length);
        return;
      }

      logEl.textContent = '';
      setStageProgress(8, 0);
      const rendered = [];
      const pctSteps = [12, 30, 48, 66, 80, 86, 86, 86];
      const stageSteps = [0, 1, 2, 3, 4, 5, 5, 5];

      LOG_LINES.forEach((line, idx) => {
        const tid = setTimeout(() => {
          if (paused) return;
          rendered.push(line);
          logEl.textContent = rendered.join('\n');
          logEl.scrollTop = logEl.scrollHeight;
          setStageProgress(pctSteps[idx] || 86, stageSteps[idx] || stages.length);
        }, 260 + idx * 380);
        timers.push(tid);
      });
    }

    if (motionBtn) {
      if (reducedMotion) {
        paused = true;
        shell.classList.add('is-motion-paused');
        motionBtn.textContent = 'Resume Animations';
      }
      motionBtn.addEventListener('click', () => {
        paused = !paused;
        shell.classList.toggle('is-motion-paused', paused);
        motionBtn.textContent = paused ? 'Resume Animations' : 'Pause Animations';
        if (paused) {
          clearTimers();
          logEl.textContent = LOG_LINES.join('\n');
          setStageProgress(86, stages.length);
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        if (paused) {
          paused = false;
          shell.classList.remove('is-motion-paused');
          if (motionBtn) motionBtn.textContent = 'Pause Animations';
        }
        runSequence(false);
      });
    }

    runSequence(reducedMotion);
  }

  document.addEventListener('DOMContentLoaded', bootReleaseVault);
})(window);
