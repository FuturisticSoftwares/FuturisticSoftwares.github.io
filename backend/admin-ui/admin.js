/* ============================================================================
 * FuturisticSoftwares — Secured Admin CMS Vault Controller v4.0
 * Strict CSP: Zero inline scripts, zero innerHTML sinks, CSRF header on all writes.
 * ============================================================================ */

(function initAdminVault(global) {
  'use strict';

  const state = {
    initialized: false,
    authenticated: false,
    totpEnabled: false,
    csrfToken: '',
    cms: null,
    pageTab: 'all',
    filter: 'all',
    catFilter: 'all',
    search: '',
    editingId: '',
    pendingFiles: []
  };

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'className') node.className = String(v);
        else if (k === 'text') node.textContent = String(v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      });
    }
    if (Array.isArray(children)) {
      children.forEach((c) => {
        if (c instanceof Node) node.appendChild(c);
        else if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      });
    }
    return node;
  }

  let toastTimer = null;
  function toast(msg) {
    const box = $('vault-toast');
    if (!box) return;
    box.textContent = String(msg);
    box.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('is-visible'), 3400);
  }

  async function api(url, options, _retried) {
    const opts = { ...(options || {}) };
    const headers = { ...(opts.headers || {}) };
    if (state.csrfToken && opts.method && opts.method !== 'GET') {
      headers['X-FS-CSRF'] = state.csrfToken;
    }
    let bodyToSend = opts.body;
    if (opts.json !== undefined) {
      headers['Content-Type'] = 'application/json';
      bodyToSend = JSON.stringify(opts.json);
      delete opts.json;
    }
    const resp = await fetch(url, {
      credentials: 'same-origin',
      ...opts,
      body: bodyToSend,
      headers
    });
    const data = await resp.json().catch(() => ({}));

    // Auto-refresh CSRF once if a fresh session token was rotated in another tab
    if (resp.status === 403 && !_retried && url !== '/api/admin/auth/login' && /csrf/i.test(data.error || '')) {
      const st = await fetch('/api/admin/auth/status', { credentials: 'same-origin' }).then((r) => r.json()).catch(() => ({}));
      if (st.authenticated && st.csrfToken) {
        state.csrfToken = st.csrfToken;
        return api(url, options, true);
      }
    }

    // If session genuinely expired (401 on protected endpoint), cleanly restore login prompt
    if (resp.status === 401 && url !== '/api/admin/auth/login' && url !== '/api/admin/auth/bootstrap') {
      state.authenticated = false;
      state.csrfToken = '';
      if ($('vault-workspace')) $('vault-workspace').setAttribute('hidden', '');
      if ($('vault-logout-btn')) $('vault-logout-btn').setAttribute('hidden', '');
      if ($('vault-auth-screen')) $('vault-auth-screen').removeAttribute('hidden');
      if ($('auth-feedback')) $('auth-feedback').textContent = 'Admin session expired or server restarted. Please unlock Admin Vault again to continue uploading.';
      throw new Error('Session expired — please unlock Admin Vault again.');
    }

    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    return data;
  }

  function testAdminSfx(profile, volume) {
    if (profile === 'muted') {
      toast('Sound FX is set to Muted.');
      return;
    }
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      const ctx = new AudioCtx();
      const gainVal = (profile === 'loud' ? 0.36 : 0.14) * volume * 1.35;
      const sampleLen = Math.floor(ctx.sampleRate * 0.1);
      const buf = ctx.createBuffer(1, sampleLen, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < sampleLen; i += 1) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleLen * 0.35));
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2800;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(gainVal * 0.85, ctx.currentTime);
      ng.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      noise.connect(filter);
      filter.connect(ng);
      ng.connect(ctx.destination);
      noise.start();

      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1420, ctx.currentTime + 0.11);
      og.gain.setValueAtTime(gainVal * 0.55, ctx.currentTime);
      og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch (_e) {
      toast('Audio preview unavailable.');
    }
  }

  /* ---------- Auth Screen (Guaranteed Auto-Hide Once Logged In) ---------- */
  async function checkAuthStatus() {
    const info = await api('/api/admin/auth/status');
    state.initialized = info.initialized;
    state.authenticated = info.authenticated;
    state.totpEnabled = info.totpEnabled;
    state.csrfToken = info.csrfToken || '';

    if (state.authenticated) {
      $('vault-auth-screen').setAttribute('hidden', '');
      $('vault-workspace').removeAttribute('hidden');
      $('vault-logout-btn').removeAttribute('hidden');
      await loadCmsData();
      return;
    }

    $('vault-workspace').setAttribute('hidden', '');
    $('vault-logout-btn').setAttribute('hidden', '');
    $('vault-auth-screen').removeAttribute('hidden');

    if (!state.initialized) {
      $('auth-bar-label').textContent = 'FIRST-TIME VAULT SETUP // LOCALHOST ONLY';
      $('auth-heading').textContent = 'Initialize Admin Security Vault';
      $('auth-desc').textContent =
        'Enter your sole authorized Developer/Admin email and choose a strong Master Passphrase (10+ characters). Setup locks permanently once completed.';
      $('auth-confirm-wrap').removeAttribute('hidden');
      $('auth-totp-wrap').setAttribute('hidden', '');
      $('auth-submit-btn').textContent = 'Initialize & Lock Vault';
    } else {
      $('auth-bar-label').textContent = 'ZERO-TRUST GATEWAY // IDENTITY LOCKED';
      $('auth-heading').textContent = 'Authenticate Admin Vault';
      $('auth-desc').textContent =
        'Access restricted strictly to the authorized Developer/Admin identity. Failed logins trigger automatic lockout.';
      $('auth-confirm-wrap').setAttribute('hidden', '');
      if (state.totpEnabled) $('auth-totp-wrap').removeAttribute('hidden');
      else $('auth-totp-wrap').setAttribute('hidden', '');
      $('auth-submit-btn').textContent = 'Unlock Admin Vault';
    }
  }

  async function handleAuthSubmit(evt) {
    evt.preventDefault();
    const feedback = $('auth-feedback');
    feedback.textContent = '';

    const email = $('auth-email').value.trim();
    const passphrase = $('auth-passphrase').value;

    try {
      if (!state.initialized) {
        const confirmPass = $('auth-passphrase-confirm').value;
        if (passphrase !== confirmPass) {
          feedback.textContent = 'Master Passphrase confirmation does not match.';
          return;
        }
        const res = await api('/api/admin/auth/bootstrap', {
          method: 'POST',
          json: { email, passphrase }
        });
        state.csrfToken = res.csrfToken;
        $('recovery-code-display').textContent = res.recoveryCode;
        $('recovery-banner').removeAttribute('hidden');
        toast('Admin Vault initialized securely!');
      } else {
        const totpCode = $('auth-totp').value.trim();
        const res = await api('/api/admin/auth/login', {
          method: 'POST',
          json: { email, passphrase, totpCode }
        });
        state.csrfToken = res.csrfToken;
        toast('Vault unlocked — login inputs hidden.');
      }

      $('vault-auth-form').reset();
      await checkAuthStatus();
    } catch (err) {
      feedback.textContent = err.message;
    }
  }

  /* ---------- Load & Render Complete CMS Workspace ---------- */
  async function loadCmsData() {
    const data = await api('/api/admin/cms');
    state.cms = data;
    renderStats();
    renderNiches();
    renderStoreManager();
    hydrateBioData();
    hydrateSiteContent();
    hydrateCyberdeckPage();
    hydrateSettings();
    renderSecurityDetails();
    renderAuditLog();
    await loadTotpPanel();
  }

  function renderStats() {
    const row = $('cms-stats-row');
    row.textContent = '';
    const niches = state.cms.niches || [];
    const published = niches.filter((n) => n.publishState === 'published' && n.visibility === 'visible').length;
    const drafts = niches.filter((n) => n.publishState === 'draft').length;
    const hidden = niches.filter((n) => n.visibility === 'hidden').length;
    const mediaCount = niches.reduce((sum, n) => sum + ((n.media && n.media.length) || 0), 0);

    [
      ['Total Niches', niches.length],
      ['Live Published', published],
      ['Private Drafts', drafts],
      ['Hidden Niches', hidden],
      ['Uploaded Media', mediaCount]
    ].forEach(([lbl, val]) => {
      row.appendChild(
        el('div', { className: 'stat-box' }, [
          el('div', { className: 'stat-box__val', text: String(val) }),
          el('div', { className: 'stat-box__lbl', text: lbl })
        ])
      );
    });
  }

  function renderNiches() {
    const list = $('cms-niches-list');
    list.textContent = '';
    const q = state.search.toLowerCase();

    const filtered = (state.cms.niches || []).filter((n) => {
      if (state.pageTab === 'home' && !n.featured && n.pageSection !== 'home') return false;
      if (state.pageTab === 'gallery' && n.pageSection && n.pageSection !== 'gallery' && n.pageSection !== 'home') return false;
      if (state.catFilter !== 'all' && n.category !== state.catFilter) return false;

      if (state.filter === 'published' && !(n.publishState === 'published' && n.visibility === 'visible')) return false;
      if (state.filter === 'draft' && n.publishState !== 'draft') return false;
      if (state.filter === 'hidden' && n.visibility !== 'hidden') return false;

      if (q) {
        const hay = `${n.code} ${n.title} ${n.subtitle} ${n.categoryLabel} ${(n.stack || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      list.appendChild(
        el('div', { className: 'vpanel' }, [
          el('h3', { text: 'No Content Niches Match This Page / Filter' }),
          el('p', { className: 'vmuted', text: 'Click "+ New Content Niche" or switch page tabs above.' })
        ])
      );
      return;
    }

    filtered.forEach((n) => {
      const isHidden = n.visibility === 'hidden';
      const isDraft = n.publishState === 'draft';

      const mediaStrip = el('div', { className: 'niche-card__media' });
      (n.media || []).forEach((m) => {
        if (m.kind === 'video') {
          mediaStrip.appendChild(el('video', { src: `/${m.url}`, className: 'niche-card__thumb', muted: true }));
        } else {
          mediaStrip.appendChild(el('img', { src: `/${m.url}`, alt: m.originalName || n.title, className: 'niche-card__thumb' }));
        }
      });

      list.appendChild(
        el('article', { className: `niche-card${isHidden ? ' niche-card--hidden' : ''}` }, [
          el('div', { className: 'niche-card__top' }, [
            el('span', { className: 'vbadge', text: `${n.code} // ${n.categoryLabel || n.category}` }),
            el('div', { className: 'niche-card__badges' }, [
              el('span', { className: `vbadge ${isDraft ? 'vbadge--warn' : 'vbadge--ok'}`, text: isDraft ? 'DRAFT' : 'PUBLISHED' }),
              el('span', { className: `vbadge ${isHidden ? 'vbadge--danger' : 'vbadge--ok'}`, text: isHidden ? 'HIDDEN' : 'VISIBLE' }),
              n.featured ? el('span', { className: 'vbadge', text: 'HOME FEATURED' }) : null
            ])
          ]),
          el('h3', { text: n.title }),
          el('p', { className: 'vmuted', text: n.summary || n.subtitle || 'No summary yet.' }),
          (n.media && n.media.length) ? mediaStrip : null,
          el('div', { className: 'vactions' }, [
            el('button', { type: 'button', className: 'vbtn vbtn--primary vbtn--sm', text: 'Edit / Upload Media', onClick: () => openEditor(n) }),
            el('button', { type: 'button', className: 'vbtn vbtn--ghost vbtn--sm', text: '↑', title: 'Move up', onClick: () => reorderNiche(n.id, 'up') }),
            el('button', { type: 'button', className: 'vbtn vbtn--ghost vbtn--sm', text: '↓', title: 'Move down', onClick: () => reorderNiche(n.id, 'down') }),
            el('button', { type: 'button', className: 'vbtn vbtn--ghost vbtn--sm', text: 'Duplicate', onClick: () => duplicateNiche(n) }),
            el('button', {
              type: 'button',
              className: 'vbtn vbtn--sm',
              text: isHidden ? 'Unhide' : 'Hide',
              onClick: () => quickUpdate(n.id, { visibility: isHidden ? 'visible' : 'hidden' }, isHidden ? 'Content niche unhidden.' : 'Content niche hidden.')
            }),
            el('button', {
              type: 'button',
              className: 'vbtn vbtn--ghost vbtn--sm',
              text: isDraft ? 'Publish Live' : 'Save Draft',
              onClick: () => quickUpdate(n.id, { publishState: isDraft ? 'published' : 'draft' }, isDraft ? 'Published live!' : 'Moved to private draft.')
            }),
            el('button', { type: 'button', className: 'vbtn vbtn--danger vbtn--sm', text: 'Delete', onClick: () => deleteNiche(n) })
          ])
        ])
      );
    });
  }

  /* ---------- Bio Data & Custom .PNG Biometrics Editor (With Hide/Unhide Controls) ---------- */
  const BIO_SLOTS = [
    { key: 'avatar', visKey: 'showAvatar', defaultPng: 'assets/img/bio-avatar.png', label: 'Profile Avatar (.PNG/.JPG/.WebP)', anim: 'Minimal Scanline Portrait' },
    { key: 'fullBody', visKey: 'showFullBody', defaultPng: 'assets/img/bio-fullbody.png', label: 'Full Body Wireframe (.PNG)', anim: '3D Rotating .PNG Loop' },
    { key: 'handprint', visKey: 'showHandprint', defaultPng: 'assets/img/bio-handprint.png', label: 'Handprint Biometric (.PNG)', anim: 'Thin Laser Sweep .PNG' },
    { key: 'fingerprint', visKey: 'showFingerprint', defaultPng: 'assets/img/bio-fingerprint.png', label: 'Fingerprint Ridge (.PNG)', anim: 'Thin Ridge Scan .PNG' },
    { key: 'eyeIris', visKey: 'showEyeIris', defaultPng: 'assets/img/bio-eyeiris.png', label: 'Eye Iris Wireframe (.PNG)', anim: 'Spinning Ocular .PNG' }
  ];

  function hydrateBioData() {
    const bio = state.cms.bioData || {};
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

    $('bio-fullname').value = bio.fullName || '';
    $('bio-alias').value = bio.alias || '';
    $('bio-unit').value = bio.unit || '';
    $('bio-location').value = bio.location || '';
    $('bio-role').value = bio.role || '';
    $('bio-clearance').value = bio.clearance || '';
    $('bio-summary').value = bio.bioSummary || '';
    $('bio-skills').value = (bio.skills || []).map((s) => `${s.label} | ${s.pct}`).join('\n');

    if ($('vis-bio-section')) $('vis-bio-section').checked = Boolean(vis.showBioSection);
    if ($('vis-bio-avatar')) $('vis-bio-avatar').checked = Boolean(vis.showAvatar);
    if ($('vis-bio-socials')) $('vis-bio-socials').checked = vis.showBioSocials !== false;
    renderSocialEditor('bio-socials-editor', Array.isArray(bio.socialLinks) ? bio.socialLinks : []);
    if ($('vis-bio-skills')) $('vis-bio-skills').checked = Boolean(vis.showSkills);
    if ($('vis-bio-fullbody')) $('vis-bio-fullbody').checked = Boolean(vis.showFullBody);
    if ($('vis-bio-handprint')) $('vis-bio-handprint').checked = Boolean(vis.showHandprint);
    if ($('vis-bio-fingerprint')) $('vis-bio-fingerprint').checked = Boolean(vis.showFingerprint);
    if ($('vis-bio-eyeiris')) $('vis-bio-eyeiris').checked = Boolean(vis.showEyeIris);
    if ($('vis-bio-labels')) $('vis-bio-labels').checked = Boolean(vis.showBiometricLabels);
    if ($('vis-bio-scanlines')) $('vis-bio-scanlines').checked = Boolean(vis.showScanLines);

    const grid = $('bio-slots-grid');
    grid.textContent = '';
    const media = bio.media || {};

    BIO_SLOTS.forEach((slot) => {
      const currentUrl = media[slot.key] || '';
      const previewSrc = currentUrl ? `/${currentUrl}` : (slot.defaultPng ? `/${slot.defaultPng}` : '');
      const isVisible = vis[slot.visKey] !== false;

      const fileInput = el('input', {
        type: 'file',
        accept: slot.key === 'avatar' ? 'image/png,image/jpeg,image/webp,image/gif' : 'image/png',
        className: 'vinput'
      });

      const previewBox = el('div', { className: 'bio-slot-preview' }, [
        previewSrc
          ? el('img', { src: previewSrc, alt: slot.label })
          : el('span', { text: `DEFAULT MINIMAL ACTIVE\n(${slot.anim})` })
      ]);

      const uploadBtn = el('button', {
        type: 'button',
        className: 'vbtn vbtn--primary vbtn--sm',
        text: 'Upload .PNG',
        onClick: async () => {
          const f = fileInput.files && fileInput.files[0];
          if (!f) {
            toast(`Choose a ${slot.key === 'avatar' ? 'PNG/JPG' : '.PNG'} file first.`);
            return;
          }
          try {
            toast(`Uploading verified ${slot.label}...`);
            const buf = await f.arrayBuffer();
            await api(`/api/admin/biodata/upload/${slot.key}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/octet-stream' },
              body: buf
            });
            toast(`${slot.label} uploaded & animated live on Bio Data!`);
            await loadCmsData();
          } catch (err) {
            toast(`Upload blocked: ${err.message}`);
          }
        }
      });

      const toggleVisBtn = el('button', {
        type: 'button',
        className: `vbtn vbtn--sm ${isVisible ? 'vbtn--ghost' : 'vbtn--primary'}`,
        text: isVisible ? 'Hide on Site' : 'Unhide on Site',
        onClick: async () => {
          try {
            await api('/api/admin/biodata', {
              method: 'PUT',
              json: { visibility: { [slot.visKey]: !isVisible } }
            });
            toast(`${slot.label} is now ${!isVisible ? 'VISIBLE' : 'HIDDEN'} on the public site.`);
            await loadCmsData();
          } catch (err) {
            toast(`Visibility error: ${err.message}`);
          }
        }
      });

      const resetBtn = currentUrl
        ? el('button', {
            type: 'button',
            className: 'vbtn vbtn--danger vbtn--sm',
            text: 'Reset Default .PNG',
            onClick: async () => {
              await api(`/api/admin/biodata/upload/${slot.key}`, { method: 'DELETE' });
              toast(`${slot.label} reset to default transparent .PNG.`);
              await loadCmsData();
            }
          })
        : null;

      grid.appendChild(
        el('div', { className: `bio-slot-card${isVisible ? '' : ' niche-card--hidden'}` }, [
          el('div', { className: 'niche-card__top' }, [
            el('div', { className: 'vbadge', text: slot.label }),
            el('span', { className: `vbadge ${isVisible ? 'vbadge--ok' : 'vbadge--danger'}`, text: isVisible ? 'VISIBLE' : 'HIDDEN' })
          ]),
          previewBox,
          fileInput,
          el('div', { className: 'vactions' }, [uploadBtn, toggleVisBtn, resetBtn])
        ])
      );
    });
  }

  /* ---------- Reusable Social Media Icon / Logo Manager (BIO DATA + Footer, up to 20) ---------- */
  const SOCIAL_ICON_OPTIONS = [
    ['github', 'GitHub'], ['facebook', 'Facebook'], ['x', 'X / Twitter'], ['youtube', 'YouTube'],
    ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['linkedin', 'LinkedIn'], ['discord', 'Discord'],
    ['telegram', 'Telegram'], ['twitch', 'Twitch'], ['reddit', 'Reddit'], ['whatsapp', 'WhatsApp'],
    ['threads', 'Threads'], ['spotify', 'Spotify'], ['behance', 'Behance'], ['dribbble', 'Dribbble'],
    ['medium', 'Medium'], ['pinterest', 'Pinterest'], ['email', 'Email (mailto:)'], ['website', 'Website / Custom']
  ];
  const SOCIAL_PREVIEW_PATHS = {
    github: 'M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z',
    facebook: 'M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.46c-.28-.04-1.24-.12-2.36-.12-2.34 0-3.94 1.43-3.94 4.05v2.11H7.7v3h2.6V21h3.2Z',
    x: 'M18.24 3H21l-6.02 6.88L22 21h-5.54l-4.34-5.67L7.16 21H4.4l6.44-7.36L4 3h5.68l3.92 5.18L18.24 3Zm-.97 16.3h1.53L8.82 4.62H7.18l10.09 14.68Z',
    youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z',
    instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 4.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2Zm0 7.8A3 3 0 1 1 15 12a3 3 0 0 1-3 3Zm5.2-8.1a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1Z',
    tiktok: 'M15.4 3h2.4a4.9 4.9 0 0 0 3.7 3.7v2.4a7.3 7.3 0 0 1-3.7-1.1v6.2a5.8 5.8 0 1 1-5-5.75v2.5a3.3 3.3 0 1 0 2.6 3.25V3Z',
    linkedin: 'M6.5 8.5A1.75 1.75 0 1 1 6.5 5a1.75 1.75 0 0 1 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.85v1.24h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.56V19h-3v-4.2c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22V19h-3v-9Z',
    discord: 'M19.5 5.4A15.8 15.8 0 0 0 15.6 4l-.2.4a14 14 0 0 1 3.3 1.7 11.4 11.4 0 0 0-13.4 0A14 14 0 0 1 8.6 4.4L8.4 4a15.8 15.8 0 0 0-3.9 1.4C2 9.1 1.3 12.7 1.6 16.3a16 16 0 0 0 4.8 2.4l1-1.6a10.4 10.4 0 0 1-1.6-.8l.4-.3a11.3 11.3 0 0 0 11.6 0l.4.3a10.4 10.4 0 0 1-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.4-4.2-.6-7.7-2.9-10.9ZM8.8 14c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm6.4 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z',
    telegram: 'M21.9 4.3 18.7 19.4c-.24 1.06-.87 1.32-1.76.82l-4.86-3.58-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.02-8.15c.39-.35-.09-.54-.61-.19L6.36 13.1 1.56 11.6c-1.04-.33-1.06-1.04.22-1.54L20.54 2.8c.87-.32 1.63.2 1.36 1.5Z',
    twitch: 'M4.3 2 3 5.4V19h4.6v2.5h2.6L12.7 19h3.7l5-5V2H4.3Zm15.4 11.2-2.9 2.9h-4.6l-2.5 2.5v-2.5H5.8V3.7h13.9v9.5ZM16.8 6.8h-1.7v5h1.7v-5Zm-4.6 0h-1.7v5h1.7v-5Z',
    reddit: 'M22 12.1a2.2 2.2 0 0 0-3.73-1.58 10.8 10.8 0 0 0-5.82-1.84l.99-4.65 3.23.69a1.56 1.56 0 1 0 .16-.77l-3.6-.77a.39.39 0 0 0-.46.3l-1.1 5.2a10.8 10.8 0 0 0-5.9 1.84A2.2 2.2 0 1 0 3.33 14a4.3 4.3 0 0 0-.05.66c0 3.37 3.92 6.1 8.75 6.1s8.75-2.73 8.75-6.1a4.3 4.3 0 0 0-.05-.66A2.2 2.2 0 0 0 22 12.1ZM7.02 13.66a1.56 1.56 0 1 1 1.56 1.56 1.56 1.56 0 0 1-1.56-1.56Zm8.72 4.13a5.7 5.7 0 0 1-3.71 1.16 5.7 5.7 0 0 1-3.71-1.16.4.4 0 0 1 .57-.57 4.9 4.9 0 0 0 3.14.95 4.9 4.9 0 0 0 3.14-.95.4.4 0 1 1 .57.57Zm-.28-2.57a1.56 1.56 0 1 1 1.56-1.56 1.56 1.56 0 0 1-1.56 1.56Z',
    whatsapp: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91A9.89 9.89 0 0 0 12.04 2Zm5.78 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4Z',
    threads: 'M12.18 2C6.84 2 3 5.79 3 11.96c0 6.13 3.74 10.04 9.2 10.04 3.43 0 5.95-1.27 7.5-3.77l-1.82-1.19c-1.18 1.88-3.08 2.84-5.64 2.84-4.18 0-6.98-3.05-6.98-7.92 0-4.92 2.87-7.84 7-7.84 4.1 0 6.72 2.53 6.72 6.53 0 2.7-1.17 4.44-2.85 4.44-1.01 0-1.57-.61-1.5-1.76l.28-5.11h-2.17l-.07 1.17c-.55-.84-1.47-1.35-2.61-1.35-2.25 0-3.93 1.85-3.93 4.35 0 2.58 1.63 4.39 3.85 4.39 1.16 0 2.13-.51 2.72-1.4.39 1.03 1.29 1.62 2.57 1.62 2.83 0 4.86-2.59 4.86-6.38C21.03 5.5 17.56 2 12.18 2Zm-.84 12.84c-1.18 0-1.99-.95-1.99-2.44 0-1.45.82-2.4 2-2.4 1.16 0 1.98.94 1.98 2.4 0 1.49-.82 2.44-1.99 2.44Z',
    spotify: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.56-1.15a.75.75 0 1 1-.33-1.46c4.58-1.05 8.5-.6 11.67 1.33a.75.75 0 0 1 .25 1.03Zm1.22-2.72a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 0 1-.55-1.8c4.37-1.33 9.79-.68 13.5 1.6a.94.94 0 0 1 .31 1.29Zm.11-2.83C14.04 8.57 7.64 8.36 3.94 9.48a1.12 1.12 0 1 1-.65-2.15c4.25-1.29 11.31-1.04 15.77 1.6a1.12 1.12 0 1 1-1.15 1.94Z',
    behance: 'M8.84 10.89c1.22-.58 1.85-1.43 1.85-2.72 0-2.54-1.9-3.17-4.08-3.17H2v14h4.74c2.47 0 4.66-1.18 4.66-4.05 0-1.76-.84-3.09-2.56-3.56v-.5ZM4.82 7.39h1.76c.96 0 1.82.27 1.82 1.38 0 1.02-.66 1.43-1.62 1.43H4.82V7.39Zm1.87 9.21H4.82v-3.24h1.94c1.19 0 1.94.5 1.94 1.66 0 1.24-.88 1.58-2.01 1.58ZM19.9 6.6h-5.3V8.2h5.3V6.6Zm-2.62 2.46c-2.97 0-4.88 2.13-4.88 5.04 0 3.05 1.97 4.9 4.95 4.9 2.26 0 3.85-1.02 4.49-3.08h-2.46c-.29.74-1.08 1.14-1.94 1.14-1.45 0-2.32-.85-2.38-2.29h6.96c.16-3.44-1.57-5.71-4.74-5.71Zm-2.16 4.02c.13-1.24.94-2.03 2.13-2.03 1.23 0 1.93.75 2.04 2.03h-4.17Z',
    dribbble: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm6.44 4.62a8.2 8.2 0 0 1 1.77 4.98 18.2 18.2 0 0 0-5.4-.15 26.8 26.8 0 0 0-.89-1.92 14.3 14.3 0 0 0 4.52-2.91ZM12 3.8a8.15 8.15 0 0 1 5.23 1.9 12.6 12.6 0 0 1-4.08 2.52A30.5 30.5 0 0 0 9.67 4.14 8.2 8.2 0 0 1 12 3.8ZM7.84 4.93a29 29 0 0 1 3.44 4.04 24.4 24.4 0 0 1-7.43 1.07A8.22 8.22 0 0 1 7.84 4.93ZM3.8 12v-.26a26.2 26.2 0 0 0 8.26-1.24c.24.47.47.96.68 1.45-2.85.88-5.4 2.75-7.17 5.24A8.16 8.16 0 0 1 3.8 12Zm8.2 8.2a8.14 8.14 0 0 1-5.05-1.76c1.56-2.22 3.83-3.92 6.42-4.69a29.6 29.6 0 0 1 1.49 5.95 8.16 8.16 0 0 1-2.86.5Zm4.54-1.35a31 31 0 0 0-1.37-5.5 16.5 16.5 0 0 1 4.94.28 8.22 8.22 0 0 1-3.57 5.22Z',
    medium: 'M13.54 12a6.8 6.8 0 1 1-6.77-6.82A6.79 6.79 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.38-2.88-3.38-6.42 1.51-6.42 3.38-6.42 3.38 2.88 3.38 6.42Zm3.04 0c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12Z',
    pinterest: 'M12 2a10 10 0 0 0-3.64 19.31c-.05-.79-.1-2 .02-2.87.11-.78.71-4.96.71-4.96s-.18-.36-.18-.9c0-.84.49-1.47 1.1-1.47.52 0 .77.39.77.85 0 .52-.33 1.3-.5 2.02-.14.6.3 1.1.9 1.1 1.08 0 1.91-1.14 1.91-2.78 0-1.45-1.05-2.47-2.54-2.47-1.73 0-2.75 1.3-2.75 2.64 0 .52.2 1.08.45 1.39.05.06.06.11.04.17l-.17.68c-.03.11-.09.13-.21.08-.78-.36-1.27-1.5-1.27-2.42 0-1.97 1.43-3.78 4.13-3.78 2.17 0 3.85 1.54 3.85 3.61 0 2.15-1.36 3.89-3.24 3.89-.63 0-1.23-.33-1.43-.72l-.39 1.49c-.14.55-.52 1.24-.78 1.66A10 10 0 1 0 12 2Z',
    email: 'M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2.2v.3l9 5.6 9-5.6v-.3H3Zm18 9.8V9.85l-8.47 5.28a1 1 0 0 1-1.06 0L3 9.85V17h18Z',
    website: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm6.93 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04A14.1 14.1 0 0 1 13.91 8h-3.82A14.1 14.1 0 0 1 12 4.04ZM4.26 14a7.9 7.9 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4Zm.81 2h2.95a15.6 15.6 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.07 16ZM8.02 8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.02 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.26 5.56A15.6 15.6 0 0 0 15.98 16h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a7.9 7.9 0 0 1 0 4Z'
  };
  const MAX_SOCIALS = 20;

  function renderSocialPreviewNode(previewEl, iconId, customIcon) {
    previewEl.textContent = '';
    if (customIcon) {
      previewEl.appendChild(el('img', { src: `/${customIcon.replace(/^\/+/, '')}`, alt: 'Custom social logo' }));
      return;
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', SOCIAL_PREVIEW_PATHS[iconId] || SOCIAL_PREVIEW_PATHS.website);
    svg.appendChild(p);
    previewEl.appendChild(svg);
  }

  function buildSocialRow(item) {
    let customIconPath = (item && item.customIcon) || '';
    const preview = el('div', { className: 'social-icon-preview', title: 'Live icon / custom logo preview' });

    const select = el('select', { className: 'vinput vinput--sm', 'data-social': 'id', 'aria-label': 'Social platform icon' });
    SOCIAL_ICON_OPTIONS.forEach(([val, lbl]) => {
      const opt = el('option', { value: val, text: lbl });
      if (val === (item.id || 'website')) opt.selected = true;
      select.appendChild(opt);
    });

    const logoInput = el('input', {
      type: 'file',
      accept: 'image/png,image/jpeg,image/webp,image/gif',
      className: 'social-logo-file-hidden',
      'aria-label': 'Upload custom social icon logo'
    });
    const uploadLogoBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--ghost vbtn--sm',
      title: 'Upload a custom .PNG / .JPG / .WebP logo for this link',
      text: customIconPath ? 'Change Logo' : 'Upload Logo',
      onClick: () => logoInput.click()
    });
    const clearLogoBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--sm',
      title: 'Revert back to built-in SVG platform icon',
      text: '×',
      onClick: () => {
        customIconPath = '';
        row.dataset.customIcon = '';
        uploadLogoBtn.textContent = 'Upload Logo';
        clearLogoBtn.setAttribute('hidden', '');
        renderSocialPreviewNode(preview, select.value, '');
      }
    });
    if (!customIconPath) clearLogoBtn.setAttribute('hidden', '');

    logoInput.addEventListener('change', async () => {
      const f = logoInput.files && logoInput.files[0];
      if (!f) return;
      try {
        toast('Uploading verified custom social logo...');
        const buf = await f.arrayBuffer();
        const res = await api('/api/admin/socials/icon-upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: buf
        });
        customIconPath = res.url || '';
        row.dataset.customIcon = customIconPath;
        uploadLogoBtn.textContent = 'Change Logo';
        clearLogoBtn.removeAttribute('hidden');
        renderSocialPreviewNode(preview, select.value, customIconPath);
        toast('Custom logo uploaded! Click Save to publish live.');
      } catch (err) {
        toast(`Logo upload blocked: ${err.message}`);
      } finally {
        logoInput.value = '';
      }
    });

    const labelInput = el('input', { type: 'text', className: 'vinput vinput--sm', maxlength: '40', placeholder: 'Display Name', 'data-social': 'label', 'aria-label': 'Social link label' });
    labelInput.value = item.label || '';
    const urlInput = el('input', { type: 'text', className: 'vinput vinput--sm', maxlength: '320', placeholder: 'https://... or mailto:...', 'data-social': 'url', 'aria-label': 'Social link destination URL' });
    urlInput.value = item.url || '';
    const visInput = el('input', { type: 'checkbox', className: 'social-logo-file-hidden', 'data-social': 'visible' });
    visInput.checked = item.visible !== false;

    const visToggleBtn = el('button', {
      type: 'button',
      className: `vbtn vbtn--sm ${visInput.checked ? 'vbtn--primary' : 'vbtn--ghost'}`,
      text: visInput.checked ? '👁 SHOWING' : '🚫 HIDDEN',
      title: 'Show or Hide this social icon across About Profile & All Page Footers',
      onClick: () => {
        visInput.checked = !visInput.checked;
        syncRowVisUi();
      }
    });

    const upBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--ghost vbtn--sm',
      title: 'Move Up',
      text: '↑',
      onClick: () => {
        if (row.previousElementSibling) row.parentNode.insertBefore(row, row.previousElementSibling);
      }
    });
    const downBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--ghost vbtn--sm',
      title: 'Move Down',
      text: '↓',
      onClick: () => {
        if (row.nextElementSibling) row.parentNode.insertBefore(row.nextElementSibling, row);
      }
    });

    const row = el('div', { className: `social-editor-row${visInput.checked ? '' : ' is-hidden-row'}` }, [
      preview,
      select,
      el('div', { className: 'social-logo-actions' }, [logoInput, uploadLogoBtn, clearLogoBtn]),
      labelInput,
      urlInput,
      el('div', { className: 'social-order-actions' }, [upBtn, downBtn]),
      el('div', { className: 'social-order-actions' }, [visInput, visToggleBtn])
    ]);
    row.dataset.customIcon = customIconPath;
    row.appendChild(el('button', {
      type: 'button',
      className: 'vbtn vbtn--danger vbtn--sm',
      text: 'Remove',
      onClick: () => row.remove()
    }));

    function syncRowVisUi() {
      const on = visInput.checked;
      visToggleBtn.textContent = on ? '👁 SHOWING' : '🚫 HIDDEN';
      visToggleBtn.className = `vbtn vbtn--sm ${on ? 'vbtn--primary' : 'vbtn--ghost'}`;
      row.classList.toggle('is-hidden-row', !on);
    }

    renderSocialPreviewNode(preview, select.value, customIconPath);

    select.addEventListener('change', () => {
      renderSocialPreviewNode(preview, select.value, customIconPath);
      if (!labelInput.value.trim()) {
        const found = SOCIAL_ICON_OPTIONS.find(([v]) => v === select.value);
        if (found) labelInput.value = found[1].replace(/\s*\(.*\)$/, '');
      }
      if (select.value === 'email' && (!urlInput.value.trim() || urlInput.value.trim() === 'https://')) {
        urlInput.value = 'mailto:';
      }
    });
    return row;
  }

  function renderSocialEditor(mountId, links) {
    const mount = $(mountId);
    if (!mount) return;
    mount.textContent = '';
    (links || []).slice(0, MAX_SOCIALS).forEach((item) => mount.appendChild(buildSocialRow(item)));
  }

  function addSocialRow(mountId) {
    const mount = $(mountId);
    if (!mount) return;
    if (mount.children.length >= MAX_SOCIALS) {
      toast(`Maximum of ${MAX_SOCIALS} social media links reached.`);
      return;
    }
    const newRow = buildSocialRow({ id: 'website', label: '', url: 'https://', visible: true, customIcon: '' });
    mount.appendChild(newRow);
    const lbl = newRow.querySelector('[data-social="label"]');
    if (lbl) lbl.focus();
  }

  function collectSocialEditor(mountId) {
    const mount = $(mountId);
    if (!mount) return [];
    return Array.from(mount.querySelectorAll('.social-editor-row')).map((row) => {
      const entry = {
        id: row.querySelector('[data-social="id"]').value,
        label: row.querySelector('[data-social="label"]').value.trim(),
        url: row.querySelector('[data-social="url"]').value.trim(),
        visible: row.querySelector('[data-social="visible"]').checked
      };
      if (row.dataset.customIcon) entry.customIcon = row.dataset.customIcon;
      return entry;
    }).filter((s) => s.url && s.url !== 'https://' && s.url !== 'mailto:').slice(0, MAX_SOCIALS);
  }

  /* ---------- Site Text, Page Headlines, Footer & Footer Socials Editor ---------- */
  let siteDraft = null;
  let siteDraftPage = 'index';

  function hydrateSiteContent() {
    siteDraft = JSON.parse(JSON.stringify(state.cms.siteContent || { brand: {}, footer: {}, socialLinks: [], pages: {} }));
    siteDraft.pages = siteDraft.pages || {};
    const b = siteDraft.brand || {};
    const f = siteDraft.footer || {};
    $('sc-brand-name').value = b.name || '';
    $('sc-brand-sub').value = b.subtitle || '';
    $('sc-shield-label').value = b.shieldLabel || '';
    $('sc-node-tag').value = b.nodeTag || '';
    $('sc-footer-desc').value = f.description || '';
    $('sc-footer-copy').value = f.copyright || '';
    $('sc-footer-build').value = f.buildTag || '';
    renderSocialEditor('footer-socials-editor', siteDraft.socialLinks || []);
    siteDraftPage = $('sc-page-select').value || 'index';
    loadPageIntoForm(siteDraftPage);
  }

  function loadPageIntoForm(key) {
    const p = (siteDraft && siteDraft.pages[key]) || {};
    $('sc-page-eyebrow').value = p.eyebrow || '';
    $('sc-page-headline').value = p.headline || '';
    $('sc-page-desc').value = p.description || '';
    const isHome = key === 'index';
    $('sc-page-accent').value = p.headlineAccent || '';
    $('sc-page-cta-headline').value = p.ctaHeadline || '';
    $('sc-page-cta-text').value = p.ctaText || '';
    if (isHome) {
      $('sc-page-cta-wrap').removeAttribute('hidden');
    } else {
      $('sc-page-cta-wrap').setAttribute('hidden', '');
    }
  }

  function storeFormIntoPage(key) {
    if (!siteDraft) return;
    const cur = siteDraft.pages[key] || {};
    const next = {
      ...cur,
      eyebrow: $('sc-page-eyebrow').value,
      headline: $('sc-page-headline').value,
      headlineAccent: $('sc-page-accent').value,
      description: $('sc-page-desc').value
    };
    if (key === 'index') {
      next.ctaHeadline = $('sc-page-cta-headline').value;
      next.ctaText = $('sc-page-cta-text').value;
    }
    siteDraft.pages[key] = next;
  }

  async function saveSiteContent(evt) {
    if (evt) evt.preventDefault();
    if (!siteDraft) return;
    storeFormIntoPage(siteDraftPage);
    try {
      await api('/api/admin/site-content', {
        method: 'PUT',
        json: {
          brand: {
            name: $('sc-brand-name').value,
            subtitle: $('sc-brand-sub').value,
            shieldLabel: $('sc-shield-label').value,
            nodeTag: $('sc-node-tag').value
          },
          footer: {
            description: $('sc-footer-desc').value,
            copyright: $('sc-footer-copy').value,
            buildTag: $('sc-footer-build').value
          },
          socialLinks: collectSocialEditor('footer-socials-editor'),
          pages: siteDraft.pages
        }
      });
      toast('Site text, page headlines, footer & social URLs published live!');
      await loadCmsData();
    } catch (err) {
      toast(`Site text error: ${err.message}`);
    }
  }

  /* ---------- CyberDeckOS Showcase Page, Destination Links & Wallpapers Editor ---------- */
  function createCyberdeckWpRow(item = {}) {
    const row = el('div', { className: 'social-row' });
    const imgSrc = item.image || 'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg';
    const preview = el('img', {
      src: imgSrc.startsWith('http') || imgSrc.startsWith('/') ? imgSrc : `/${imgSrc}`,
      alt: item.title || 'Wallpaper preview',
      width: 56,
      height: 32
    });
    preview.style.objectFit = 'cover';
    preview.style.borderRadius = '3px';
    preview.style.border = '1px solid rgba(56,236,255,0.4)';

    const badgeIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.badge || 'THEME', placeholder: 'Badge (e.g. THEME 07)' });
    const tagIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.tag || 'CYBERDECK', placeholder: 'Tag (e.g. CRYO CYAN)' });
    const titleIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.title || '', placeholder: 'Wallpaper Title' });
    const imgIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: imgSrc, placeholder: 'assets/uploads/... or https://...' });
    imgIn.addEventListener('change', () => {
      const v = imgIn.value.trim();
      if (v) preview.src = v.startsWith('http') || v.startsWith('/') ? v : `/${v}`;
    });

    const fileIn = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif' });
    fileIn.style.display = 'none';
    const upBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--ghost vbtn--sm',
      text: 'Upload Image',
      onClick: () => fileIn.click()
    });
    fileIn.addEventListener('change', async () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      try {
        toast('Uploading verified CyberDeckOS wallpaper...');
        const buf = await f.arrayBuffer();
        const res = await api('/api/admin/cyberdeck/wallpaper-upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: buf
        });
        imgIn.value = res.url;
        preview.src = `/${res.url}`;
        toast('Wallpaper uploaded! Click Save & Publish to update /cyberdeckos.html.');
      } catch (err) {
        toast(`Wallpaper upload blocked: ${err.message}`);
      } finally {
        fileIn.value = '';
      }
    });

    const delBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--danger vbtn--sm',
      text: 'Remove',
      onClick: () => row.remove()
    });

    row._getVal = () => ({
      badge: badgeIn.value.trim(),
      tag: tagIn.value.trim(),
      title: titleIn.value.trim(),
      image: imgIn.value.trim()
    });

    row.append(preview, badgeIn, tagIn, titleIn, imgIn, upBtn, fileIn, delBtn);
    return row;
  }

  function createCyberdeckVerRow(item = {}) {
    const row = el('div', { className: 'social-row' });
    const verIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.version || '', placeholder: 'v2.x.x' });
    verIn.style.maxWidth = '92px';
    const titleIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.title || '', placeholder: 'Milestone Title' });
    const sumIn = el('input', { type: 'text', className: 'vinput vinput--sm', value: item.summary || '', placeholder: 'Summary of changes in this version...' });
    const delBtn = el('button', {
      type: 'button',
      className: 'vbtn vbtn--danger vbtn--sm',
      text: 'Remove',
      onClick: () => row.remove()
    });
    row._getVal = () => ({
      version: verIn.value.trim(),
      title: titleIn.value.trim(),
      summary: sumIn.value.trim()
    });
    row.append(verIn, titleIn, sumIn, delBtn);
    return row;
  }

  function hydrateCyberdeckPage() {
    const cd = state.cms && state.cms.cyberdeckPage;
    if (!cd || !$('cyberdeck-form')) return;
    $('cd-ed-topbar').value = cd.topbarTag || '';
    $('cd-ed-eyebrow').value = cd.hero?.eyebrow || '';
    $('cd-ed-head').value = cd.hero?.headline || '';
    $('cd-ed-accent').value = cd.hero?.headlineAccent || '';
    $('cd-ed-desc').value = cd.hero?.description || '';
    $('cd-ed-dl-url').value = cd.hero?.downloadUrl || '';
    $('cd-ed-dl-label').value = cd.hero?.downloadLabel || '';
    $('cd-ed-repo-url').value = cd.hero?.repoUrl || '';
    $('cd-ed-repo-label').value = cd.hero?.repoLabel || '';

    $('cd-ed-ver').value = cd.latestRelease?.version || '';
    $('cd-ed-codename').value = cd.latestRelease?.codename || '';
    $('cd-ed-size').value = cd.latestRelease?.sizeLabel || '';
    $('cd-ed-verify-url').value = cd.latestRelease?.verifyUrl || '';
    $('cd-ed-sha256').value = cd.latestRelease?.sha256 || '';
    $('cd-ed-latest-summary').value = cd.latestRelease?.summary || '';

    $('cd-ed-mission-head').value = cd.mission?.heading || '';
    $('cd-ed-mission-desc').value = cd.mission?.description || '';
    $('cd-ed-sec-head').value = cd.security?.heading || '';

    const wpBox = $('cd-wallpapers-editor');
    wpBox.textContent = '';
    (cd.wallpapers || []).forEach((w) => wpBox.appendChild(createCyberdeckWpRow(w)));

    const verBox = $('cd-versions-editor');
    verBox.textContent = '';
    (cd.versions || []).forEach((v) => verBox.appendChild(createCyberdeckVerRow(v)));

    $('cd-ed-vm-steps').value = (cd.installGuide?.vmSteps || []).join('\n');
    $('cd-ed-pc-steps').value = (cd.installGuide?.pcSteps || []).join('\n');
    $('cd-ed-commands').value = (cd.installGuide?.commands || []).join('\n');
  }

  async function saveCyberdeckPage(evt) {
    if (evt) evt.preventDefault();
    const wallpapers = Array.from($('cd-wallpapers-editor').children)
      .map((r) => (typeof r._getVal === 'function' ? r._getVal() : null))
      .filter((w) => w && w.title && w.image);
    const versions = Array.from($('cd-versions-editor').children)
      .map((r) => (typeof r._getVal === 'function' ? r._getVal() : null))
      .filter((v) => v && v.version && v.title);
    const dlUrl = $('cd-ed-dl-url').value.trim();
    const repoUrl = $('cd-ed-repo-url').value.trim();
    const ver = $('cd-ed-ver').value.trim() || 'v2.0.1';

    try {
      await api('/api/admin/cyberdeck', {
        method: 'PUT',
        json: {
          topbarTag: $('cd-ed-topbar').value,
          hero: {
            eyebrow: $('cd-ed-eyebrow').value,
            headline: $('cd-ed-head').value,
            headlineAccent: $('cd-ed-accent').value,
            description: $('cd-ed-desc').value,
            downloadUrl: dlUrl,
            downloadLabel: $('cd-ed-dl-label').value,
            repoUrl,
            repoLabel: $('cd-ed-repo-label').value
          },
          latestRelease: {
            version: ver,
            codename: $('cd-ed-codename').value,
            sizeLabel: $('cd-ed-size').value,
            sha256: $('cd-ed-sha256').value,
            summary: $('cd-ed-latest-summary').value,
            downloadUrl: dlUrl,
            downloadLabel: `Download Latest ISO (${ver})`,
            verifyUrl: $('cd-ed-verify-url').value.trim() || repoUrl,
            verifyLabel: 'Verify SHA-256 & Repo'
          },
          mission: {
            heading: $('cd-ed-mission-head').value,
            description: $('cd-ed-mission-desc').value
          },
          security: {
            heading: $('cd-ed-sec-head').value
          },
          wallpapers,
          versions,
          installGuide: {
            vmSteps: $('cd-ed-vm-steps').value,
            pcSteps: $('cd-ed-pc-steps').value,
            commands: $('cd-ed-commands').value
          }
        }
      });
      toast('CyberDeckOS page destination links, descriptions, wallpapers & versions published live!');
      await loadCmsData();
    } catch (err) {
      toast(`CyberDeckOS save error: ${err.message}`);
    }
  }

  async function saveBioData(evt) {
    if (evt) evt.preventDefault();
    const skillLines = $('bio-skills').value.split(/\r?\n/).filter(Boolean).map((line) => {
      const [label, pctRaw] = line.split('|');
      return { label: (label || '').trim(), pct: Number((pctRaw || '90').replace(/[^0-9]/g, '')) || 90 };
    });

    try {
      await api('/api/admin/biodata', {
        method: 'PUT',
        json: {
          fullName: $('bio-fullname').value,
          alias: $('bio-alias').value,
          unit: $('bio-unit').value,
          location: $('bio-location').value,
          role: $('bio-role').value,
          clearance: $('bio-clearance').value,
          bioSummary: $('bio-summary').value,
          skills: skillLines,
          socialLinks: collectSocialEditor('bio-socials-editor'),
          visibility: {
            showBioSection: $('vis-bio-section') ? $('vis-bio-section').checked : true,
            showAvatar: $('vis-bio-avatar') ? $('vis-bio-avatar').checked : true,
            showBioSocials: $('vis-bio-socials') ? $('vis-bio-socials').checked : true,
            showSkills: $('vis-bio-skills') ? $('vis-bio-skills').checked : true,
            showFullBody: $('vis-bio-fullbody') ? $('vis-bio-fullbody').checked : true,
            showHandprint: $('vis-bio-handprint') ? $('vis-bio-handprint').checked : true,
            showFingerprint: $('vis-bio-fingerprint') ? $('vis-bio-fingerprint').checked : true,
            showEyeIris: $('vis-bio-eyeiris') ? $('vis-bio-eyeiris').checked : true,
            showBiometricLabels: $('vis-bio-labels') ? $('vis-bio-labels').checked : true,
            showScanLines: $('vis-bio-scanlines') ? $('vis-bio-scanlines').checked : true
          }
        }
      });
      toast('Bio Data dossier, visibility toggles & skill gauges synced live!');
      await loadCmsData();
    } catch (err) {
      toast(`Bio Data error: ${err.message}`);
    }
  }

  /* ---------- Content Niche CRUD, Reorder, Duplicate & Multi-File Media Uploads ---------- */
  async function reorderNiche(id, direction) {
    try {
      await api(`/api/admin/niches/${encodeURIComponent(id)}/reorder`, { method: 'POST', json: { direction } });
      toast(`Moved content niche ${direction}.`);
      await loadCmsData();
    } catch (err) {
      toast(`Reorder error: ${err.message}`);
    }
  }

  async function duplicateNiche(niche) {
    try {
      const res = await api(`/api/admin/niches/${encodeURIComponent(niche.id)}/duplicate`, { method: 'POST' });
      toast(`Duplicated "${niche.title}" as draft.`);
      await loadCmsData();
      if (res.niche) openEditor(res.niche);
    } catch (err) {
      toast(`Duplicate error: ${err.message}`);
    }
  }

  async function quickUpdate(id, patch, msg) {
    try {
      await api(`/api/admin/niches/${encodeURIComponent(id)}`, { method: 'PUT', json: patch });
      toast(msg);
      await loadCmsData();
    } catch (err) {
      toast(`Error: ${err.message}`);
    }
  }

  async function deleteNiche(niche) {
    if (!global.confirm(`Permanently delete "${niche.title}"? (A recovery snapshot is saved automatically in backend/.vault/db-history/)`)) {
      return;
    }
    try {
      await api(`/api/admin/niches/${encodeURIComponent(niche.id)}`, { method: 'DELETE' });
      toast(`Deleted "${niche.title}" and synced live site.`);
      await loadCmsData();
    } catch (err) {
      toast(`Delete failed: ${err.message}`);
    }
  }

  function renderPendingMediaNote() {
    const note = $('ed-media-pending-note');
    if (!note) return;
    if (!state.editingId && state.pendingFiles.length) {
      note.textContent = `Queued ${state.pendingFiles.length} file(s) (${state.pendingFiles.map((f) => f.name).join(', ')}) — will upload automatically when you save or publish.`;
      note.removeAttribute('hidden');
    } else {
      note.textContent = '';
      note.setAttribute('hidden', '');
    }
  }

  function openEditor(niche) {
    const isEdit = Boolean(niche);
    state.editingId = isEdit ? niche.id : '';
    state.pendingFiles = [];
    $('ed-media-file').value = '';
    $('editor-title').textContent = isEdit ? `MODIFY NICHE // ${niche.code}` : 'CREATE NEW CONTENT NICHE';

    $('ed-id').value = state.editingId;
    $('ed-title').value = isEdit ? (niche.title || '') : '';
    $('ed-code').value = isEdit ? (niche.code || '') : `CRAFT-${String((state.cms.niches || []).length + 1).padStart(2, '0')}`;
    $('ed-subtitle').value = isEdit ? (niche.subtitle || '') : '';
    $('ed-category').value = isEdit ? (niche.category || 'webapp') : (state.catFilter !== 'all' ? state.catFilter : 'webapp');
    $('ed-category-label').value = isEdit ? (niche.categoryLabel || '') : '';
    $('ed-page-section').value = isEdit ? (niche.pageSection || 'gallery') : (state.pageTab === 'home' ? 'home' : 'gallery');
    $('ed-platform').value = isEdit ? (niche.platform || '') : 'Web / Software';
    $('ed-status').value = isEdit ? (niche.status || '') : 'RELEASE v1.0';
    $('ed-visibility').value = isEdit ? (niche.visibility || 'visible') : 'visible';
    $('ed-year').value = isEdit ? (niche.year || String(new Date().getFullYear())) : String(new Date().getFullYear());
    $('ed-blueprint').value = isEdit ? (niche.blueprintType || 'hud') : 'hud';
    $('ed-accent').value = isEdit ? (niche.accent || 'cyan') : 'cyan';
    $('ed-m-speed').value = isEdit ? (niche.metrics?.speed || '98%') : '98%';
    $('ed-m-security').value = isEdit ? (niche.metrics?.security || '100%') : '100%';
    $('ed-m-stability').value = isEdit ? (niche.metrics?.stability || '98%') : '98%';
    $('ed-summary').value = isEdit ? (niche.summary || '') : '';
    $('ed-architecture').value = isEdit ? (niche.architecture || '') : '';
    $('ed-highlights').value = isEdit ? (niche.highlights || []).join('\n') : '';
    $('ed-stack').value = isEdit ? (niche.stack || []).join(', ') : '';
    $('ed-featured').checked = isEdit ? Boolean(niche.featured) : true;
    $('ed-store').value = isEdit ? (niche.links?.store || '') : 'store.html';
    $('ed-repo').value = isEdit ? (niche.links?.repo || '') : 'https://github.com/FuturisticSoftwares';
    $('ed-demo').value = isEdit ? (niche.links?.demo || '') : 'gallery.html';

    $('ed-media-upload-btn').textContent = isEdit ? 'Upload Selected Media' : 'Queue Files for Upload';
    renderPendingMediaNote();
    renderEditorMedia(isEdit ? niche : { id: '', media: [] });
    $('niche-editor-modal').removeAttribute('hidden');
  }

  function closeEditor() {
    $('niche-editor-modal').setAttribute('hidden', '');
    state.editingId = '';
    state.pendingFiles = [];
  }

  function renderEditorMedia(niche) {
    const grid = $('ed-media-gallery');
    grid.textContent = '';
    const items = niche.media || [];
    if (!items.length) {
      grid.appendChild(el('p', {
        className: 'vmuted',
        text: state.editingId
          ? 'No images or videos uploaded yet. Drop or select files above to attach media.'
          : 'Select or drop images/videos above — they will upload automatically as soon as you Publish or Save Draft.'
      }));
      return;
    }

    items.forEach((m, idx) => {
      const preview = m.kind === 'video'
        ? el('video', { src: `/${m.url}`, controls: true })
        : el('img', { src: `/${m.url}`, alt: m.originalName || 'Uploaded image' });

      const actions = [];
      if (idx > 0) {
        actions.push(el('button', {
          type: 'button',
          className: 'vbtn vbtn--ghost vbtn--sm',
          text: '★ Set Cover',
          onClick: async () => {
            await api(`/api/admin/niches/${encodeURIComponent(niche.id)}/media/${encodeURIComponent(m.id)}/cover`, { method: 'PUT' });
            toast('Updated card cover media!');
            await loadCmsData();
            const updated = (state.cms.niches || []).find((x) => x.id === niche.id);
            if (updated) renderEditorMedia(updated);
          }
        }));
      }
      actions.push(el('button', {
        type: 'button',
        className: 'vbtn vbtn--danger vbtn--sm',
        text: 'Remove',
        onClick: async () => {
          await api(`/api/admin/niches/${encodeURIComponent(niche.id)}/media/${encodeURIComponent(m.id)}`, { method: 'DELETE' });
          toast('Media removed.');
          await loadCmsData();
          const updated = (state.cms.niches || []).find((x) => x.id === niche.id);
          if (updated) renderEditorMedia(updated);
        }
      }));

      grid.appendChild(
        el('div', { className: 'media-tile' }, [
          preview,
          el('div', { className: `vbadge${idx === 0 ? ' vbadge--ok' : ''}`, text: `${idx === 0 ? '★ COVER • ' : ''}${m.kind.toUpperCase()} • ${Math.round((m.bytes || 0) / 1024)} KB` }),
          el('div', { className: 'vactions' }, actions)
        ])
      );
    });
  }

  async function uploadFilesToNiche(nicheId, fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return 0;
    let uploaded = 0;
    for (const file of files) {
      toast(`Uploading "${file.name}" (${uploaded + 1}/${files.length})...`);
      const buf = await file.arrayBuffer();
      await api(`/api/admin/niches/${encodeURIComponent(nicheId)}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', 'X-File-Name': encodeURIComponent(file.name) },
        body: buf
      });
      uploaded += 1;
    }
    return uploaded;
  }

  async function saveEditor(publishState) {
    const payload = {
      title: $('ed-title').value,
      code: $('ed-code').value,
      subtitle: $('ed-subtitle').value,
      category: $('ed-category').value,
      categoryLabel: $('ed-category-label').value.trim(),
      pageSection: $('ed-page-section').value,
      platform: $('ed-platform').value,
      status: $('ed-status').value,
      visibility: $('ed-visibility').value,
      year: $('ed-year').value,
      blueprintType: $('ed-blueprint').value,
      accent: $('ed-accent').value,
      metrics: {
        speed: $('ed-m-speed').value,
        security: $('ed-m-security').value,
        stability: $('ed-m-stability').value
      },
      publishState,
      summary: $('ed-summary').value,
      architecture: $('ed-architecture').value,
      highlights: $('ed-highlights').value,
      stack: $('ed-stack').value,
      featured: $('ed-featured').checked,
      links: {
        store: $('ed-store').value,
        repo: $('ed-repo').value,
        demo: $('ed-demo').value
      }
    };

    try {
      const inputFiles = Array.from($('ed-media-file').files || []);
      const queuedFiles = [...state.pendingFiles, ...inputFiles.filter((f) => !state.pendingFiles.includes(f))];

      if (state.editingId) {
        await api(`/api/admin/niches/${encodeURIComponent(state.editingId)}`, { method: 'PUT', json: payload });
        if (queuedFiles.length) await uploadFilesToNiche(state.editingId, queuedFiles);
        toast(publishState === 'draft' ? 'Saved as private draft.' : 'Published live to website!');
        await loadCmsData();
        closeEditor();
      } else {
        const res = await api('/api/admin/niches', { method: 'POST', json: payload });
        const newId = res.niche && res.niche.id;
        if (newId && queuedFiles.length) {
          const cnt = await uploadFilesToNiche(newId, queuedFiles);
          toast(`Created niche & uploaded ${cnt} verified media file(s)!`);
          await loadCmsData();
          closeEditor();
        } else {
          toast('New content niche created! You can also attach more media below.');
          await loadCmsData();
          openEditor(res.niche);
        }
      }
    } catch (err) {
      toast(`Save failed: ${err.message}`);
    }
  }

  async function handleMediaUpload(droppedFiles) {
    const input = $('ed-media-file');
    const files = droppedFiles && droppedFiles.length ? Array.from(droppedFiles) : Array.from(input.files || []);
    if (!files.length) {
      toast('Select or drop at least one image or video file first.');
      return;
    }

    if (!state.editingId) {
      state.pendingFiles.push(...files);
      input.value = '';
      renderPendingMediaNote();
      toast(`Queued ${state.pendingFiles.length} file(s) — click Publish Live or Save Draft to upload.`);
      return;
    }

    try {
      const cnt = await uploadFilesToNiche(state.editingId, files);
      input.value = '';
      toast(`Uploaded ${cnt} verified media file(s) & synced live!`);
      await loadCmsData();
      const updated = (state.cms.niches || []).find((x) => x.id === state.editingId);
      if (updated) renderEditorMedia(updated);
    } catch (err) {
      toast(`Upload blocked: ${err.message}`);
    }
  }

  /* ---------- Storefronts & Store Products Full CMS Manager (/store.html) ---------- */
  function renderStoreManager() {
    const sfMount = $('store-storefronts-list');
    const prodMount = $('store-products-list');
    if (!sfMount || !prodMount) return;
    const cat = state.cms.storeCatalog || { storefronts: [], products: [] };

    sfMount.textContent = '';
    (cat.storefronts || []).forEach((sf) => {
      const isHidden = sf.visibility === 'hidden';
      sfMount.appendChild(
        el('article', { className: `niche-card${isHidden ? ' niche-card--hidden' : ''}` }, [
          el('div', { className: 'niche-card__top' }, [
            el('span', { className: 'vbadge', text: sf.badge || 'CHANNEL' }),
            el('span', { className: `vbadge ${isHidden ? 'vbadge--danger' : 'vbadge--ok'}`, text: isHidden ? 'HIDDEN' : 'VISIBLE' })
          ]),
          el('h3', { text: sf.name }),
          el('p', { className: 'vmuted', text: `${sf.subtitle || ''} • ${sf.url || ''}` }),
          el('div', { className: 'vactions' }, [
            el('button', { type: 'button', className: 'vbtn vbtn--primary vbtn--sm', text: 'Edit Storefront', onClick: () => openStoreEditor('storefront', sf) }),
            el('button', {
              type: 'button', className: 'vbtn vbtn--sm', text: isHidden ? 'Unhide' : 'Hide',
              onClick: async () => {
                await api(`/api/admin/store/storefronts/${encodeURIComponent(sf.id)}`, { method: 'PUT', json: { visibility: isHidden ? 'visible' : 'hidden' } });
                toast(isHidden ? 'Storefront visible live.' : 'Storefront hidden.');
                await loadCmsData();
              }
            }),
            el('button', {
              type: 'button', className: 'vbtn vbtn--danger vbtn--sm', text: 'Delete',
              onClick: async () => {
                if (!global.confirm(`Delete storefront "${sf.name}"?`)) return;
                await api(`/api/admin/store/storefronts/${encodeURIComponent(sf.id)}`, { method: 'DELETE' });
                toast('Storefront deleted.');
                await loadCmsData();
              }
            })
          ])
        ])
      );
    });

    prodMount.textContent = '';
    (cat.products || []).forEach((p) => {
      const isHidden = p.visibility === 'hidden';
      prodMount.appendChild(
        el('article', { className: `niche-card${isHidden ? ' niche-card--hidden' : ''}` }, [
          el('div', { className: 'niche-card__top' }, [
            el('span', { className: 'vbadge', text: `${p.sku || 'SKU'} // ${p.priceLabel || ''}` }),
            el('span', { className: `vbadge ${isHidden ? 'vbadge--danger' : 'vbadge--ok'}`, text: isHidden ? 'HIDDEN' : 'VISIBLE' })
          ]),
          el('h3', { text: p.name }),
          el('p', { className: 'vmuted', text: p.summary || p.tier || '' }),
          p.image ? el('div', { className: 'niche-card__media' }, [el('img', { src: `/${p.image}`, alt: p.name, className: 'niche-card__thumb' })]) : null,
          el('div', { className: 'vactions' }, [
            el('button', { type: 'button', className: 'vbtn vbtn--primary vbtn--sm', text: 'Edit / Image', onClick: () => openStoreEditor('product', p) }),
            el('button', {
              type: 'button', className: 'vbtn vbtn--sm', text: isHidden ? 'Unhide' : 'Hide',
              onClick: async () => {
                await api(`/api/admin/store/products/${encodeURIComponent(p.id)}`, { method: 'PUT', json: { visibility: isHidden ? 'visible' : 'hidden' } });
                toast(isHidden ? 'Product visible live.' : 'Product hidden.');
                await loadCmsData();
              }
            }),
            el('button', {
              type: 'button', className: 'vbtn vbtn--danger vbtn--sm', text: 'Delete',
              onClick: async () => {
                if (!global.confirm(`Delete store product "${p.name}"?`)) return;
                await api(`/api/admin/store/products/${encodeURIComponent(p.id)}`, { method: 'DELETE' });
                toast('Store product deleted.');
                await loadCmsData();
              }
            })
          ])
        ])
      );
    });
  }

  function openStoreEditor(kind, item) {
    const isProd = kind === 'product';
    const isEdit = Boolean(item);
    $('st-kind').value = kind;
    $('st-id').value = isEdit ? item.id : '';
    $('store-ed-title').textContent = isEdit
      ? `EDIT ${isProd ? 'STORE PRODUCT' : 'STOREFRONT'} // ${item.name}`
      : `ADD NEW ${isProd ? 'STORE PRODUCT' : 'STOREFRONT CHANNEL'}`;

    $('st-code-label').textContent = isProd ? 'SKU Tag' : 'Channel Badge';
    $('st-sub-label').textContent = isProd ? 'License Tier' : 'Subtitle';
    $('st-status-label').textContent = isProd ? 'Price / Edition Label' : 'Status Tag';

    $('st-name').value = isEdit ? (item.name || '') : '';
    $('st-code').value = isEdit ? (isProd ? (item.sku || '') : (item.badge || '')) : (isProd ? 'FS-NEW-01' : 'OFFICIAL CHANNEL');
    $('st-sub').value = isEdit ? (isProd ? (item.tier || '') : (item.subtitle || '')) : '';
    $('st-status').value = isEdit ? (isProd ? (item.priceLabel || '') : (item.status || '')) : (isProd ? 'Pro Edition' : 'VERIFIED STOREFRONT');
    $('st-vis').value = isEdit ? (item.visibility || 'visible') : 'visible';
    $('st-url').value = isEdit ? (isProd ? (item.storeUrl || '') : (item.url || '')) : 'https://';
    $('st-cta').value = isEdit ? (isProd ? (item.storeName || '') : (item.ctaLabel || '')) : (isProd ? 'Official Store' : 'Open Storefront');
    $('st-desc').value = isEdit ? (isProd ? (item.summary || '') : (item.description || '')) : '';

    if (isProd) {
      $('st-prod-extra').removeAttribute('hidden');
      $('st-features-wrap').removeAttribute('hidden');
      $('st-cat').value = isEdit ? (item.category || 'software') : 'software';
      $('st-cat-lbl').value = isEdit ? (item.categoryLabel || '') : 'Software';
      $('st-delivery').value = isEdit ? (item.delivery || '') : 'Instant Digital Download';
      $('st-features').value = isEdit ? (item.features || []).join('\n') : '';
      if (isEdit) {
        $('st-img-wrap').removeAttribute('hidden');
        renderStoreProdImage(item);
      } else {
        $('st-img-wrap').setAttribute('hidden', '');
      }
    } else {
      $('st-prod-extra').setAttribute('hidden', '');
      $('st-features-wrap').setAttribute('hidden', '');
      $('st-img-wrap').setAttribute('hidden', '');
    }

    $('store-editor-modal').removeAttribute('hidden');
  }

  function renderStoreProdImage(prod) {
    const prev = $('st-img-preview');
    prev.textContent = '';
    if (prod && prod.image) {
      prev.appendChild(el('div', { className: 'media-tile' }, [el('img', { src: `/${prod.image}`, alt: prod.name })]));
      $('st-img-clear-btn').removeAttribute('hidden');
    } else {
      $('st-img-clear-btn').setAttribute('hidden', '');
    }
  }

  function closeStoreEditor() {
    $('store-editor-modal').setAttribute('hidden', '');
  }

  async function saveStoreEditor(evt) {
    evt.preventDefault();
    const kind = $('st-kind').value;
    const id = $('st-id').value;
    const isProd = kind === 'product';
    const payload = isProd
      ? {
          name: $('st-name').value,
          sku: $('st-code').value,
          tier: $('st-sub').value,
          priceLabel: $('st-status').value,
          visibility: $('st-vis').value,
          category: $('st-cat').value,
          categoryLabel: $('st-cat-lbl').value,
          delivery: $('st-delivery').value,
          storeUrl: $('st-url').value,
          storeName: $('st-cta').value,
          summary: $('st-desc').value,
          features: $('st-features').value
        }
      : {
          name: $('st-name').value,
          badge: $('st-code').value,
          subtitle: $('st-sub').value,
          status: $('st-status').value,
          visibility: $('st-vis').value,
          url: $('st-url').value,
          ctaLabel: $('st-cta').value,
          description: $('st-desc').value
        };

    const base = isProd ? '/api/admin/store/products' : '/api/admin/store/storefronts';
    try {
      if (id) {
        await api(`${base}/${encodeURIComponent(id)}`, { method: 'PUT', json: payload });
        toast(`${isProd ? 'Store product' : 'Storefront'} updated live!`);
        await loadCmsData();
        closeStoreEditor();
      } else {
        const res = await api(base, { method: 'POST', json: payload });
        toast(`${isProd ? 'Store product' : 'Storefront'} published live!`);
        await loadCmsData();
        if (isProd && res.product) openStoreEditor('product', res.product);
        else closeStoreEditor();
      }
    } catch (err) {
      toast(`Store save failed: ${err.message}`);
    }
  }

  /* ---------- Settings, Deep Security Details & 2FA ---------- */
  function hydrateSettings() {
    const s = state.cms.settings || {};
    $('set-theme').value = s.theme || 'ice';
    $('set-fx').value = s.fxMode || 'holo';
    $('set-sfx').value = s.sfxProfile || 'loud';
    if ($('set-ip-display')) $('set-ip-display').value = s.publicIpDisplay || 'full';
    const vol = typeof s.sfxVolume === 'number' ? s.sfxVolume : 0.78;
    $('set-sfx-vol').value = String(vol);
    $('set-sfx-vol-label').textContent = `${Math.round(vol * 100)}%`;
  }

  async function saveSettings() {
    try {
      await api('/api/admin/settings', {
        method: 'PUT',
        json: {
          theme: $('set-theme').value,
          fxMode: $('set-fx').value,
          sfxProfile: $('set-sfx').value,
          sfxVolume: Number($('set-sfx-vol').value),
          publicIpDisplay: $('set-ip-display') ? $('set-ip-display').value : 'full'
        }
      });
      toast('Live Theme (Site + 3D Earth Background), FX & Sound updated!');
      await loadCmsData();
    } catch (err) {
      toast(`Settings error: ${err.message}`);
    }
  }

  function renderSecurityDetails() {
    const grid = $('sec-detail-grid');
    if (!grid) return;
    grid.textContent = '';
    const sec = state.cms.security || {};
    [
      ['Active Crypto Suite', sec.cryptoSuite || 'AES-256-GCM + scrypt'],
      ['Hosting & Cloudflare Status', sec.hostingCompatibility || 'VERIFIED'],
      ['Active Vault Sessions', String(sec.activeSessions ?? 1)],
      ['Auto DB Recovery Snapshots', `${sec.dbSnapshots ?? 0} stored locally`],
      ['Uploaded Verified Media', `${sec.uploadedMediaFiles ?? 0} files`],
      ['Logged Visits / Unique IPs', `${sec.totalVisitsLogged ?? 0} visits / ${sec.uniqueVisitorsLogged ?? 0} nodes`]
    ].forEach(([lbl, val]) => {
      grid.appendChild(
        el('div', { className: 'stat-box' }, [
          el('div', { className: 'stat-box__lbl', text: lbl }),
          el('div', { className: 'vmuted mt-sm', text: val })
        ])
      );
    });
  }

  async function loadTotpPanel() {
    try {
      const info = await api('/api/admin/security/totp');
      $('totp-secret-code').textContent = info.secret;
      const badge = $('totp-status-badge');
      badge.textContent = info.totpEnabled ? '2FA ACTIVE' : '2FA OFF';
      badge.className = `vbadge ${info.totpEnabled ? 'vbadge--ok' : 'vbadge--warn'}`;
      if (info.totpEnabled) {
        $('totp-setup-box').setAttribute('hidden', '');
        $('totp-disable-box').removeAttribute('hidden');
      } else {
        $('totp-setup-box').removeAttribute('hidden');
        $('totp-disable-box').setAttribute('hidden', '');
      }
    } catch (_e) {
      // ignore
    }
  }

  function renderAuditLog() {
    const mount = $('audit-log-table');
    mount.textContent = '';
    const logs = (state.cms.security && state.cms.security.auditLog) || [];
    if (!logs.length) {
      mount.appendChild(el('p', { className: 'vmuted', text: 'No security events logged yet.' }));
      return;
    }
    logs.forEach((entry) => {
      mount.appendChild(
        el('div', { className: 'audit-row' }, [
          el('span', { text: entry.ts || '' }),
          el('span', { text: entry.event || '' }),
          el('span', { text: entry.ip || '' }),
          el('span', { text: entry.detail || '' })
        ])
      );
    });
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    $('vault-auth-form').addEventListener('submit', handleAuthSubmit);
    $('biodata-form').addEventListener('submit', saveBioData);
    $('bio-social-add-btn').addEventListener('click', () => addSocialRow('bio-socials-editor'));
    $('bio-social-save-btn').addEventListener('click', () => saveBioData(null));
    $('footer-social-add-btn').addEventListener('click', () => addSocialRow('footer-socials-editor'));
    if ($('footer-social-copy-to-bio-btn')) {
      $('footer-social-copy-to-bio-btn').addEventListener('click', () => {
        const items = collectSocialEditor('footer-socials-editor');
        renderSocialEditor('bio-socials-editor', items);
        toast(`Copied ${items.length} social icon(s) into BIO DATA editor. Click Save Bio Data to publish there too!`);
      });
    }
    if ($('bio-social-copy-to-footer-btn')) {
      $('bio-social-copy-to-footer-btn').addEventListener('click', () => {
        const items = collectSocialEditor('bio-socials-editor');
        renderSocialEditor('footer-socials-editor', items);
        toast(`Copied ${items.length} social icon(s) into Website Footer editor. Open Footer/Socials & click Save to publish!`);
      });
    }
    $('sitecontent-form').addEventListener('submit', saveSiteContent);
    if ($('cyberdeck-form')) {
      $('cyberdeck-form').addEventListener('submit', saveCyberdeckPage);
    }
    if ($('cd-wp-add-btn')) {
      $('cd-wp-add-btn').addEventListener('click', () => {
        $('cd-wallpapers-editor').appendChild(createCyberdeckWpRow({
          badge: `THEME 0${$('cd-wallpapers-editor').children.length + 1}`,
          tag: 'CUSTOM',
          title: 'New CyberDeckOS Wallpaper',
          image: 'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg'
        }));
      });
    }
    if ($('cd-ver-add-btn')) {
      $('cd-ver-add-btn').addEventListener('click', () => {
        $('cd-versions-editor').appendChild(createCyberdeckVerRow({
          version: 'v2.x.x',
          title: 'New Milestone Release',
          summary: 'Describe improvements in this version.'
        }));
      });
    }
    $('sc-page-select').addEventListener('change', (e) => {
      storeFormIntoPage(siteDraftPage);
      siteDraftPage = e.target.value;
      loadPageIntoForm(siteDraftPage);
    });

    $('vault-logout-btn').addEventListener('click', async () => {
      await api('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
      state.authenticated = false;
      state.csrfToken = '';
      toast('Vault locked cleanly.');
      await checkAuthStatus();
    });

    $('dismiss-recovery-btn').addEventListener('click', () => $('recovery-banner').setAttribute('hidden', ''));

    // Main Workspace Tabs
    document.querySelectorAll('[data-vtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.vtab;
        document.querySelectorAll('[data-vtab]').forEach((b) => b.classList.toggle('is-active', b === btn));
        ['niches', 'appearance', 'security'].forEach((id) => {
          const panel = $(`tab-${id}`);
          if (id === target) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', '');
        });
      });
    });

    // Per-Page Sub-Tabs inside Tab 01
    document.querySelectorAll('[data-page-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pageTab = btn.dataset.pageTab;
        document.querySelectorAll('[data-page-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const viewFor =
          state.pageTab === 'biodata' ? 'biodata'
          : state.pageTab === 'cyberdeck' ? 'cyberdeck'
          : (state.pageTab === 'sitecontent' || state.pageTab === 'socials') ? 'sitecontent'
          : state.pageTab === 'store' ? 'store'
          : 'niches';
        ['niches', 'store', 'biodata', 'sitecontent', 'cyberdeck'].forEach((v) => {
          const view = $(`page-${v}-view`);
          if (!view) return;
          if (v === viewFor) view.removeAttribute('hidden');
          else view.setAttribute('hidden', '');
        });
        if (viewFor === 'niches') renderNiches();
        if (viewFor === 'store') renderStoreManager();
        if (state.pageTab === 'socials' && $('footer-socials-panel')) {
          $('footer-socials-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    document.querySelectorAll('[data-cms-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.cmsFilter;
        document.querySelectorAll('[data-cms-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderNiches();
      });
    });

    $('cms-cat-filter').addEventListener('change', (e) => {
      state.catFilter = e.target.value;
      renderNiches();
    });

    $('cms-search').addEventListener('input', (e) => {
      state.search = e.target.value.trim();
      renderNiches();
    });

    $('cms-new-btn').addEventListener('click', () => openEditor(null));
    $('editor-close-btn').addEventListener('click', closeEditor);
    $('ed-save-draft-btn').addEventListener('click', () => saveEditor('draft'));
    $('niche-editor-form').addEventListener('submit', (e) => {
      e.preventDefault();
      saveEditor('published');
    });
    $('ed-media-upload-btn').addEventListener('click', () => handleMediaUpload());

    const dropzone = $('ed-media-dropzone');
    if (dropzone) {
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('is-dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleMediaUpload(e.dataTransfer.files);
        }
      });
    }

    $('store-new-sf-btn').addEventListener('click', () => openStoreEditor('storefront', null));
    $('store-new-prod-btn').addEventListener('click', () => openStoreEditor('product', null));
    $('store-ed-close-btn').addEventListener('click', closeStoreEditor);
    $('store-editor-form').addEventListener('submit', saveStoreEditor);
    $('st-img-upload-btn').addEventListener('click', async () => {
      const id = $('st-id').value;
      const f = $('st-img-file').files && $('st-img-file').files[0];
      if (!id || !f) { toast('Select an image file first.'); return; }
      try {
        toast('Uploading product image...');
        const buf = await f.arrayBuffer();
        const res = await api(`/api/admin/store/products/${encodeURIComponent(id)}/media`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: buf
        });
        $('st-img-file').value = '';
        toast('Product image uploaded live!');
        await loadCmsData();
        renderStoreProdImage(res.product);
      } catch (err) {
        toast(`Upload blocked: ${err.message}`);
      }
    });
    $('st-img-clear-btn').addEventListener('click', async () => {
      const id = $('st-id').value;
      if (!id) return;
      const res = await api(`/api/admin/store/products/${encodeURIComponent(id)}/media`, { method: 'DELETE' });
      toast('Product image removed.');
      await loadCmsData();
      renderStoreProdImage(res.product);
    });

    $('set-sfx-vol').addEventListener('input', (e) => {
      $('set-sfx-vol-label').textContent = `${Math.round(Number(e.target.value) * 100)}%`;
    });
    $('test-sfx-btn').addEventListener('click', () => testAdminSfx($('set-sfx').value, Number($('set-sfx-vol').value)));
    $('save-settings-btn').addEventListener('click', saveSettings);

    $('enable-totp-btn').addEventListener('click', async () => {
      try {
        await api('/api/admin/security/totp', { method: 'POST', json: { enable: true, code: $('totp-verify-code').value.trim() } });
        $('totp-verify-code').value = '';
        toast('RFC 6238 Authenticator 2FA enabled!');
        await loadCmsData();
      } catch (err) {
        toast(`2FA Error: ${err.message}`);
      }
    });

    $('disable-totp-btn').addEventListener('click', async () => {
      try {
        await api('/api/admin/security/totp', { method: 'POST', json: { enable: false, passphrase: $('totp-disable-pass').value } });
        $('totp-disable-pass').value = '';
        toast('2FA disabled.');
        await loadCmsData();
      } catch (err) {
        toast(`Error: ${err.message}`);
      }
    });

    $('sync-hosting-btn').addEventListener('click', async () => {
      const logBox = $('sync-hosting-log');
      try {
        toast('Rebuilding standalone WEB-DOMAIN-HOSTING-PACKAGE/...');
        const res = await api('/api/admin/sync-hosting', { method: 'POST' });
        logBox.textContent = res.log || 'Hosting package rebuilt cleanly.';
        logBox.removeAttribute('hidden');
        toast('Hosting package synced!');
        await loadCmsData();
      } catch (err) {
        toast(`Sync error: ${err.message}`);
      }
    });

    $('refresh-audit-btn').addEventListener('click', loadCmsData);

    global.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('niche-editor-modal').hasAttribute('hidden')) closeEditor();
        if (!$('store-editor-modal').hasAttribute('hidden')) closeStoreEditor();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    checkAuthStatus().catch((err) => {
      $('auth-feedback').textContent = `Server connection error: ${err.message}`;
    });
  });
})(window);
