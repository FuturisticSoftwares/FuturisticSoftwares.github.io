/* ============================================================================
 * FuturisticSoftwares — Sci-Fi Hacking Terminal BIO DATA HUD Suite
 * Features:
 *   - Dedicated translucent Sci-Fi Terminal HUD backdrop with drifting grid,
 *     CRT holographic scan beam, targeting brackets & live telemetry chrome
 *   - Sequential one-by-one typing, hex glyph-decode & data-crawling animations
 *     across Command Boot Log, Kicker, Developer Title, Bio Summary, KV Dossier
 *     Cells (OWNER..CLEARANCE), and animated Skill Telemetry Bars (0% -> target%)
 *   - Continuous ambient live data-crawling footer ticker & 1-click REPLAY SCAN
 *   - Respects prefers-reduced-motion & ALL Secured Admin CMS Bio Data toggles
 *   - Zero innerHTML, strict CSP compliant
 * ============================================================================ */

(function initBioDataApp(global) {
  'use strict';

  const SEC = global.FS_SECURITY;

  const DEFAULT_PNGS = {
    avatar: 'assets/img/bio-avatar.png',
    fullBody: 'assets/img/bio-fullbody.png',
    handprint: 'assets/img/bio-handprint.png',
    fingerprint: 'assets/img/bio-fingerprint.png',
    eyeIris: 'assets/img/bio-eyeiris.png'
  };

  const GLYPHS = '0123456789ABCDEF#$%/@*<>[]_';

  function randHex(len) {
    let out = '';
    const chars = '0123456789ABCDEF';
    for (let i = 0; i < len; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function renderBioSection(mount) {
    const cms = global.FS_CMS_PUBLISHED || {};
    const bio = cms.bioData || {
      fullName: 'Cabin Castle (PinoyUnknown)',
      alias: 'White Hat Developer',
      unit: 'Team White Hat',
      brand: 'FuturisticSoftwares',
      role: 'Full-Stack Web, Software, Mobile & Security Architect',
      location: 'Global Remote // Node PH-01',
      clearance: 'LEVEL-09 // VERIFIED OWNER',
      bioSummary:
        'Founder and Lead Architect behind FuturisticSoftwares. Dedicated to building ultra-responsive websites, hardened desktop software applications, cross-platform mobile applications, custom HUD & streaming graphics designs, and ethical white-hat security systems.',
      skills: [
        { label: 'Web Platforms & Responsive HUD Architecture', pct: 89 },
        { label: 'Desktop Software & Automation Engineering', pct: 96 },
        { label: 'Mobile Applications (Android / Cross-Platform)', pct: 80 },
        { label: 'White-Hat Security, CSP & Zero-Leak Defense', pct: 98 },
        { label: 'Graphics Designs, Visual Designs, Custom HUD & Streaming Overlays', pct: 87 },
        { label: 'Adobe Softwares, 3D Blender', pct: 80 }
      ],
      media: {}
    };

    const vis = {
      showBioSection: true,
      showAvatar: true,
      showSkills: true,
      showFullBody: true,
      showHandprint: true,
      showFingerprint: true,
      showEyeIris: true,
      showBiometricLabels: true,
      showScanLines: true,
      ...(bio.visibility || {})
    };

    // Clean up any previous timers on re-render
    if (mount._bioCleanup) {
      try { mount._bioCleanup(); } catch (_e) { /* ignore */ }
    }
    mount.textContent = '';

    if (!vis.showBioSection) {
      mount.setAttribute('hidden', '');
      return;
    }
    mount.removeAttribute('hidden');

    const media = bio.media || {};
    const fullName = bio.fullName || 'Cabin Castle (PinoyUnknown)';
    const alias = bio.alias || 'White Hat Developer';
    const unit = bio.unit || 'Team White Hat';
    const nodeLoc = bio.location || 'Global Remote // Node PH-01';
    const role = bio.role || 'Full-Stack Developer';
    const clearance = bio.clearance || 'LEVEL-09 // VERIFIED OWNER';
    const summaryText = bio.bioSummary || '';

    const kvFields = [
      ['OWNER', fullName, '01'],
      ['TITLE', alias, '02'],
      ['UNIT', unit, '03'],
      ['NODE', nodeLoc, '04'],
      ['SPECIALIZATION', role, '05'],
      ['CLEARANCE', clearance, '06']
    ];

    // ---------- Terminal Top Chrome Bar ----------
    const statusPill = SEC.el('span', { className: 'bio-term-status', text: 'INITIALIZING SCAN…' });
    const hexStreamEl = SEC.el('span', { className: 'bio-term-hex', text: `SIG::0x${randHex(8)}` });
    const replayBtn = SEC.el('button', {
      type: 'button',
      className: 'bio-term-replay',
      title: 'Replay Sci-Fi Terminal typing & data crawl animation',
      text: '↻ REPLAY SCAN'
    });

    const termChrome = SEC.el('div', { className: 'bio-term-chrome' }, [
      SEC.el('div', { className: 'bio-term-chrome__left' }, [
        SEC.el('span', { className: 'bio-term-diode', 'aria-hidden': 'true' }),
        SEC.el('span', { className: 'bio-term-id', text: 'FS-OS // BIO_TERMINAL.SH — VERIFIED DOSSIER' }),
        statusPill
      ]),
      SEC.el('div', { className: 'bio-term-chrome__right' }, [
        hexStreamEl,
        replayBtn
      ])
    ]);

    // ---------- Live Command & Data-Crawling Stream ----------
    const crawlCmdText = SEC.el('span', { className: 'bio-term-crawl__text', text: '' });
    const crawlLine = SEC.el('div', { className: 'bio-term-crawl', 'aria-live': 'polite' }, [
      SEC.el('span', { className: 'bio-term-crawl__prompt', text: 'root@fs-node:~#' }),
      crawlCmdText,
      SEC.el('span', { className: 'bio-term-cursor', 'aria-hidden': 'true', text: '█' })
    ]);

    // ---------- Bio Details Column ----------
    const kickerText = 'BIO DATA // VERIFIED DEVELOPER PROFILE';
    const titleText = `${fullName} — ${alias}`;
    const kickerEl = SEC.el('div', { className: 'bio-min-kicker', text: '' });
    const titleEl = SEC.el('h2', { className: 'bio-min-title', text: '' });
    const summaryTextEl = SEC.el('span', { className: 'bio-min-summary__text', text: '' });
    const summaryBox = SEC.el('div', { className: 'bio-min-summary' }, [
      SEC.el('span', { className: 'bio-min-summary__prefix', 'aria-hidden': 'true', text: '>' }),
      summaryTextEl
    ]);

    const kvRefs = [];
    const kvGrid = SEC.el('div', { className: 'bio-min-kv-grid' }, kvFields.map(([k, v, idxCode]) => {
      const valEl = SEC.el('span', { className: 'bio-min-kv__v', text: '' });
      const cell = SEC.el('div', { className: 'bio-min-kv' }, [
        SEC.el('div', { className: 'bio-min-kv__head' }, [
          SEC.el('span', { className: 'bio-min-kv__k', text: `[${idxCode}] ${k}` }),
          SEC.el('span', { className: 'bio-min-kv__dot', 'aria-hidden': 'true' })
        ]),
        valEl
      ]);
      kvRefs.push({ cell, valEl, value: v, key: k });
      return cell;
    }));

    const detailNodes = [kickerEl, titleEl, summaryBox, kvGrid];

    const skillRefs = [];
    if (vis.showSkills && Array.isArray(bio.skills) && bio.skills.length) {
      const skillsHeading = SEC.el('div', { className: 'bio-skills-kicker', text: 'SKILLS & TECH STACK // VERIFIED CAPABILITIES' });
      const skillsGrid = SEC.el('div', { className: 'bio-min-skills' }, bio.skills.map((sk) => {
        const pct = Math.max(5, Math.min(100, Number(sk.pct) || 90));
        const labelEl = SEC.el('span', { className: 'bio-min-skill__lbl', text: '' });
        const pctEl = SEC.el('span', { className: 'bio-min-skill__pct', text: '00%' });
        const fillEl = SEC.el('div', { className: 'bio-min-bar__fill' });
        fillEl.style.width = '0%';
        const row = SEC.el('div', { className: 'bio-min-skill' }, [
          SEC.el('div', { className: 'bio-min-skill__head' }, [labelEl, pctEl]),
          SEC.el('div', { className: 'bio-min-bar' }, [fillEl])
        ]);
        skillRefs.push({ row, labelEl, pctEl, fillEl, label: sk.label, pct });
        return row;
      }));
      detailNodes.push(skillsHeading, skillsGrid);
    }

    // ---------- Avatar Holographic HUD Column ----------
    const topChildren = [];
    let avatarLockTag = null;
    if (vis.showAvatar) {
      const avatarSrc = media.avatar || DEFAULT_PNGS.avatar;
      avatarLockTag = SEC.el('span', { className: 'bio-avatar-tag', text: 'SCANNING ID…' });
      const avatarNodes = [
        SEC.el('img', { src: avatarSrc, alt: `${fullName} Profile Avatar`, className: 'bio-min-avatar__img' }),
        SEC.el('span', { className: 'bio-avatar-hud-ring', 'aria-hidden': 'true' }),
        avatarLockTag
      ];
      if (vis.showScanLines !== false) {
        avatarNodes.push(SEC.el('div', { className: 'bio-thin-scan', 'aria-hidden': 'true' }));
      }
      const avatarColChildren = [SEC.el('div', { className: 'bio-min-avatar' }, avatarNodes)];

      const socials = (Array.isArray(bio.socialLinks) ? bio.socialLinks : [])
        .filter((s) => s && s.visible !== false && s.url)
        .slice(0, 20);
      const tel = global.FS_TELEMETRY;
      if (vis.showBioSocials !== false && socials.length && tel && (tel.buildSocialIconNode || tel.buildSocialSvg)) {
        avatarColChildren.push(
          SEC.el('nav', { className: 'bio-avatar-socials', 'aria-label': 'Developer social media links' }, socials.map((s) => {
            const label = s.label || s.id || 'Link';
            const iconNode = tel.buildSocialIconNode ? tel.buildSocialIconNode(s) : tel.buildSocialSvg(s.id);
            return SEC.el('a', {
              href: s.url,
              className: 'bio-social-link',
              title: label,
              'aria-label': `${label} profile`
            }, [iconNode]);
          }))
        );
      }
      topChildren.push(SEC.el('div', { className: 'bio-min-avatar-col' }, avatarColChildren));
    }
    topChildren.push(SEC.el('div', { className: 'bio-min-details' }, detailNodes));

    const shellChildren = [
      termChrome,
      crawlLine,
      SEC.el('div', { className: `bio-min-top${vis.showAvatar ? '' : ' bio-min-top--no-avatar'}` }, topChildren)
    ];

    // ---------- Transparent .PNG Biometrics (Preserved & Respecting Admin Toggles) ----------
    const allScanners = [
      { slot: 'fullBody', visKey: 'showFullBody', title: 'FULL BODY', status: '3D ROTATION', animClass: 'bio-anim-rotate3d' },
      { slot: 'handprint', visKey: 'showHandprint', title: 'HANDPRINT', status: 'SCANNING', animClass: '' },
      { slot: 'fingerprint', visKey: 'showFingerprint', title: 'FINGERPRINT', status: 'VERIFIED', animClass: '' },
      { slot: 'eyeIris', visKey: 'showEyeIris', title: 'EYE IRIS', status: 'OCULAR LOCK', animClass: 'bio-anim-spin' }
    ];
    const visibleScanners = allScanners.filter((sc) => vis[sc.visKey] !== false);
    if (visibleScanners.length) {
      const bioRow = SEC.el('div', { className: 'bio-png-array', 'aria-label': 'Biometric transparent PNG telemetry' }, visibleScanners.map((sc) => {
        const pngSrc = media[sc.slot] || DEFAULT_PNGS[sc.slot];
        const stageChildren = [
          SEC.el('img', {
            src: pngSrc,
            alt: `${sc.title} transparent PNG biometric`,
            className: `bio-png-media ${sc.animClass}`,
            loading: 'lazy'
          })
        ];
        if (vis.showScanLines !== false) {
          stageChildren.push(SEC.el('div', { className: 'bio-thin-scan', 'aria-hidden': 'true' }));
        }
        const itemChildren = [SEC.el('div', { className: 'bio-png-stage' }, stageChildren)];
        if (vis.showBiometricLabels !== false) {
          itemChildren.push(
            SEC.el('figcaption', { className: 'bio-png-caption' }, [
              SEC.el('span', { className: 'bio-png-caption__name', text: sc.title }),
              SEC.el('span', { className: 'bio-png-caption__state', text: sc.status })
            ])
          );
        }
        return SEC.el('figure', { className: 'bio-png-item' }, itemChildren);
      }));
      shellChildren.push(bioRow);
    }

    // ---------- Continuous Live Data-Crawling Telemetry Footer ----------
    const crawlTickerItems = [
      `SYS.BIO::VERIFIED`,
      `OWNER::${fullName.toUpperCase()}`,
      `UNIT::${unit.toUpperCase()}`,
      `CLEARANCE::${clearance.toUpperCase()}`,
      `NODE::${nodeLoc.toUpperCase()}`,
      `SHIELD::ZERO-LEAK CSP ACTIVE`,
      `INTEGRITY::SHA-256 LOCKED`,
      `STREAM::REAL-TIME DOSSIER SYNC`
    ];
    const tickerLineText = `${crawlTickerItems.join('  ///  ')}  ///  `;
    const footerCrawl = SEC.el('div', { className: 'bio-term-footer-crawl', 'aria-hidden': 'true' }, [
      SEC.el('div', { className: 'bio-term-footer-crawl__track' }, [
        SEC.el('span', { text: tickerLineText }),
        SEC.el('span', { text: tickerLineText })
      ])
    ]);
    shellChildren.push(footerCrawl);

    const shell = SEC.el('section', {
      className: 'bio-min-shell bio-term-hud',
      'aria-label': 'Verified Developer Bio Data Sci-Fi Terminal Dossier'
    }, [
      SEC.el('div', { className: 'bio-term-bg-grid', 'aria-hidden': 'true' }),
      SEC.el('div', { className: 'bio-term-bg-sweep', 'aria-hidden': 'true' }),
      SEC.el('div', { className: 'bio-term-inner' }, shellChildren)
    ]);

    mount.appendChild(shell);

    // ---------- Sequential Hacking Terminal Typing & Data-Crawling Animator ----------
    const reducedMotion = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let activeRunId = 0;
    const activeTimers = new Set();

    function schedule(fn, ms) {
      const id = setTimeout(() => {
        activeTimers.delete(id);
        fn();
      }, ms);
      activeTimers.add(id);
      return id;
    }

    function clearTimers() {
      activeTimers.forEach((id) => clearTimeout(id));
      activeTimers.clear();
    }

    function waitMs(ms, runId) {
      return new Promise((resolve) => {
        schedule(() => resolve(runId === activeRunId), ms);
      });
    }

    function typeText(elNode, fullText, stepMs, charsPerTick, runId, showCaret) {
      return new Promise((resolve) => {
        const text = String(fullText || '');
        if (!text) { elNode.textContent = ''; resolve(runId === activeRunId); return; }
        let idx = 0;
        if (showCaret) elNode.classList.add('is-typing');
        const tick = () => {
          if (runId !== activeRunId) {
            if (showCaret) elNode.classList.remove('is-typing');
            resolve(false);
            return;
          }
          idx = Math.min(text.length, idx + charsPerTick);
          elNode.textContent = text.slice(0, idx);
          if (idx >= text.length) {
            if (showCaret) elNode.classList.remove('is-typing');
            resolve(true);
            return;
          }
          schedule(tick, stepMs);
        };
        tick();
      });
    }

    function decodeScrambleType(elNode, fullText, stepMs, runId) {
      return new Promise((resolve) => {
        const text = String(fullText || '');
        if (!text) { elNode.textContent = ''; resolve(runId === activeRunId); return; }
        let locked = 0;
        elNode.classList.add('is-typing');
        const tick = () => {
          if (runId !== activeRunId) {
            elNode.classList.remove('is-typing');
            resolve(false);
            return;
          }
          locked = Math.min(text.length, locked + Math.max(1, Math.ceil(text.length / 18)));
          const trailLen = Math.min(4, text.length - locked);
          let scrambled = '';
          for (let i = 0; i < trailLen; i += 1) {
            scrambled += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
          elNode.textContent = text.slice(0, locked) + scrambled;
          if (locked >= text.length) {
            elNode.textContent = text;
            elNode.classList.remove('is-typing');
            resolve(true);
            return;
          }
          schedule(tick, stepMs);
        };
        tick();
      });
    }

    function animateSkillRow(ref, runId) {
      return new Promise((resolve) => {
        ref.row.classList.add('is-revealed', 'is-crawling');
        let frame = 0;
        const totalFrames = 14;
        const text = String(ref.label || '');
        const tick = () => {
          if (runId !== activeRunId) {
            ref.row.classList.remove('is-crawling');
            resolve(false);
            return;
          }
          frame += 1;
          const ratio = Math.min(1, frame / totalFrames);
          const chars = Math.ceil(text.length * ratio);
          ref.labelEl.textContent = text.slice(0, chars);
          const curPct = Math.round(ref.pct * ratio);
          ref.pctEl.textContent = `${String(curPct).padStart(2, '0')}%`;
          ref.fillEl.style.width = `${curPct}%`;
          if (frame >= totalFrames) {
            ref.labelEl.textContent = text;
            ref.pctEl.textContent = `${ref.pct}%`;
            ref.fillEl.style.width = `${ref.pct}%`;
            ref.row.classList.remove('is-crawling');
            resolve(true);
            return;
          }
          schedule(tick, 24);
        };
        tick();
      });
    }

    function showAllInstant() {
      statusPill.textContent = '● VERIFIED // LIVE';
      statusPill.classList.add('is-verified');
      if (avatarLockTag) {
        avatarLockTag.textContent = 'ID: VERIFIED';
        avatarLockTag.classList.add('is-verified');
      }
      crawlCmdText.textContent = `./inspect-biodata --verified --node="${nodeLoc}" [OK]`;
      kickerEl.textContent = kickerText;
      titleEl.textContent = titleText;
      summaryTextEl.textContent = summaryText;
      summaryBox.classList.add('is-revealed');
      kvRefs.forEach((r) => {
        r.cell.classList.add('is-revealed');
        r.valEl.textContent = r.value;
      });
      skillRefs.forEach((r) => {
        r.row.classList.add('is-revealed');
        r.labelEl.textContent = r.label;
        r.pctEl.textContent = `${r.pct}%`;
        r.fillEl.style.width = `${r.pct}%`;
      });
    }

    async function runTerminalSequence() {
      activeRunId += 1;
      const runId = activeRunId;
      clearTimers();

      if (reducedMotion) {
        showAllInstant();
        return;
      }

      // Reset visual state for clean sequential reveal
      statusPill.textContent = 'DECRYPTING DOSSIER…';
      statusPill.classList.remove('is-verified');
      if (avatarLockTag) {
        avatarLockTag.textContent = 'SCANNING ID…';
        avatarLockTag.classList.remove('is-verified');
      }
      crawlCmdText.textContent = '';
      kickerEl.textContent = '';
      titleEl.textContent = '';
      summaryTextEl.textContent = '';
      summaryBox.classList.remove('is-revealed');
      kvRefs.forEach((r) => {
        r.cell.classList.remove('is-revealed', 'is-crawling');
        r.valEl.textContent = '';
      });
      skillRefs.forEach((r) => {
        r.row.classList.remove('is-revealed', 'is-crawling');
        r.labelEl.textContent = '';
        r.pctEl.textContent = '00%';
        r.fillEl.style.width = '0%';
      });

      // Step 1: Boot crawl command
      if (!(await typeText(crawlCmdText, `./inspect-biodata --verified --target="${fullName}"`, 16, 2, runId, false))) return;
      if (!(await waitMs(120, runId))) return;

      // Step 2: Kicker glyph-decode + Title typewriter
      crawlCmdText.textContent = `[CRAWL 01/04] Decrypting identity signature :: SHA-256 MATCH`;
      if (!(await decodeScrambleType(kickerEl, kickerText, 20, runId))) return;
      if (!(await typeText(titleEl, titleText, 20, 2, runId, true))) return;
      if (avatarLockTag) {
        avatarLockTag.textContent = 'ID: VERIFIED';
        avatarLockTag.classList.add('is-verified');
      }

      // Step 3: Bio Summary live terminal stream
      crawlCmdText.textContent = `[CRAWL 02/04] Streaming verified architect dossier…`;
      summaryBox.classList.add('is-revealed');
      if (!(await typeText(summaryTextEl, summaryText, 12, 4, runId, true))) return;

      // Step 4: One-by-One KV Dossier Data Crawl (OWNER -> CLEARANCE)
      crawlCmdText.textContent = `[CRAWL 03/04] Extracting clearance & operational node metadata…`;
      for (let i = 0; i < kvRefs.length; i += 1) {
        const ref = kvRefs[i];
        ref.cell.classList.add('is-revealed', 'is-crawling');
        const ok = await decodeScrambleType(ref.valEl, ref.value, 16, runId);
        ref.cell.classList.remove('is-crawling');
        if (!ok) return;
        if (!(await waitMs(45, runId))) return;
      }

      // Step 5: One-by-One Skill Matrix Gauges Crawl & Count-Up
      if (skillRefs.length) {
        crawlCmdText.textContent = `[CRAWL 04/04] Loading verified skills & tech stack capabilities…`;
        for (let i = 0; i < skillRefs.length; i += 1) {
          const ok = await animateSkillRow(skillRefs[i], runId);
          if (!ok) return;
          if (!(await waitMs(40, runId))) return;
        }
      }

      // Step 6: Verified Lock + Ready Prompt
      statusPill.textContent = '● VERIFIED // LIVE';
      statusPill.classList.add('is-verified');
      await typeText(crawlCmdText, `[READY] Dossier unlocked :: ${clearance} • Zero-Leak Shield Active`, 14, 3, runId, false);
    }

    // Continuous subtle live hex signature + ambient telemetry pulse in chrome bar
    const hexTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        const utc = new Date().toISOString().slice(11, 19);
        hexStreamEl.textContent = `SIG::0x${randHex(6)} // ${utc}Z`;
      }
    }, 1500);

    replayBtn.addEventListener('click', () => {
      runTerminalSequence();
    });

    // Trigger sequence when scrolled into view (or immediately if already visible)
    let started = false;
    const triggerOnce = () => {
      if (started) return;
      started = true;
      runTerminalSequence();
    };

    let io = null;
    if (typeof global.IntersectionObserver === 'function' && !reducedMotion) {
      io = new global.IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          triggerOnce();
        }
      }, { threshold: 0.12 });
      io.observe(shell);
      // Fallback trigger if viewport is tall or observer delays
      schedule(triggerOnce, 900);
    } else {
      triggerOnce();
    }

    mount._bioCleanup = () => {
      activeRunId += 1;
      clearTimers();
      clearInterval(hexTimer);
      if (io) io.disconnect();
    };
  }

  function refreshAllBio() {
    document.querySelectorAll('[data-biodata-mount]').forEach(renderBioSection);
  }

  document.addEventListener('DOMContentLoaded', refreshAllBio);
  global.addEventListener('fs:cms-updated', refreshAllBio);
})(window);
