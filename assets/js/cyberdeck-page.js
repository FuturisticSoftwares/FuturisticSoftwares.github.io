/* ============================================================================
 * FuturisticSoftwares — CyberDeckOS Showcase Page CMS Hydrator
 * Strictly DOM-safe (zero innerHTML, CSP-enforced, HTTPS/relative URL guarded)
 * Hydrates /cyberdeckos.html from window.FS_CMS_PUBLISHED.cyberdeckPage
 * ============================================================================ */
(function initCyberdeckPage(global) {
  'use strict';
  const SEC = global.FS_SECURITY;
  if (!SEC) return;

  function safeHref(url, fallback) {
    const s = String(url || '').trim();
    if (!s) return fallback;
    if (/^https:\/\//i.test(s) || /^[a-zA-Z0-9._/-]+(#[a-zA-Z0-9_-]+)?$/.test(s)) return s;
    return fallback;
  }

  function safeImg(src) {
    const s = String(src || '').trim();
    if (/^https:\/\//i.test(s) || /^assets\/[a-zA-Z0-9._/-]+$/.test(s)) return s;
    return 'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg';
  }

  function setText(id, val) {
    const node = document.getElementById(id);
    if (node && val) node.textContent = String(val);
  }

  function setLink(id, href, label) {
    const a = document.getElementById(id);
    if (!a) return;
    if (href) {
      const clean = safeHref(href, '#');
      a.setAttribute('href', clean);
      if (!/^https?:\/\//i.test(clean)) {
        a.removeAttribute('target');
        a.removeAttribute('rel');
      }
    }
    if (label) a.textContent = String(label);
  }

  let changelogBound = false;
  function bindChangelogAccordion() {
    if (changelogBound) return;
    const acc = document.getElementById('cd-changelog-accordion');
    const toggleAllBtn = document.getElementById('cd-changelog-toggle-all');
    if (!acc || !toggleAllBtn) return;
    changelogBound = true;

    const getItems = () => Array.from(acc.querySelectorAll(':scope > details'));
    function syncToggleLabel() {
      const items = getItems();
      const allOpen = items.length > 0 && items.every((d) => d.open);
      toggleAllBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
      toggleAllBtn.textContent = allOpen ? 'Collapse All Versions' : 'Expand All Versions';
    }

    toggleAllBtn.addEventListener('click', () => {
      const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
      getItems().forEach((d) => { d.open = expand; });
      syncToggleLabel();
    });

    acc.addEventListener('toggle', syncToggleLabel, { capture: true });
    syncToggleLabel();
  }

  function hydrate() {
    bindChangelogAccordion();
    const CMS = global.FS_CMS_PUBLISHED || {};
    const CD = CMS.cyberdeckPage;
    if (!CD || typeof CD !== 'object') return;
    if (CD.topbarTag) setText('cd-topbar-tag', CD.topbarTag);

    if (CD.hero) {
      setText('cd-hero-eyebrow', CD.hero.eyebrow);
      setText('cd-hero-head', CD.hero.headline);
      setText('cd-hero-accent', CD.hero.headlineAccent);
      setText('cd-hero-desc', CD.hero.description);
      setLink('cd-hero-dl-btn', CD.hero.downloadUrl, CD.hero.downloadLabel);
      setLink('cd-latest-dl-btn', CD.latestRelease?.downloadUrl || CD.hero.downloadUrl, CD.latestRelease?.downloadLabel || CD.hero.downloadLabel);
      setLink('cd-hero-repo-btn', CD.hero.repoUrl, CD.hero.repoLabel);
      setLink('cd-hero-guide-btn', '#install-guide', CD.hero.guideLabel);
    }

    if (CD.mission) {
      setText('cd-mission-eyebrow', CD.mission.eyebrow);
      setText('cd-mission-heading', CD.mission.heading);
      setText('cd-mission-desc', CD.mission.description);
      setText('cd-mission-badge', CD.mission.badge);
    }

    if (CD.security) {
      setText('cd-sec-eyebrow', CD.security.eyebrow);
      setText('cd-sec-heading', CD.security.heading);
      setText('cd-sec-desc', CD.security.description);
      setText('cd-sec-badge', CD.security.badge);

      const secGrid = document.getElementById('cd-security-grid');
      if (secGrid && Array.isArray(CD.security.pillars) && CD.security.pillars.length) {
        secGrid.textContent = '';
        CD.security.pillars.forEach((p) => {
          const card = SEC.el('article', { className: 'hud-panel' }, [
            SEC.el('div', { className: 'hud-panel__bar' }, [
              SEC.el('span', { text: p.code || 'SECURITY LAYER' }),
              SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: p.tag || 'HARDENED' })
            ]),
            SEC.el('h3', { className: 'mt-sm', text: p.title || '' }),
            SEC.el('p', { className: 'mb-0', text: p.body || '' })
          ]);
          secGrid.appendChild(card);
        });
      }
    }

    // Version-by-Version Release Timeline (STRICT LATEST-ONLY DOWNLOADABLE)
    const verGrid = document.getElementById('cd-versions-grid');
    if (verGrid && Array.isArray(CD.versions) && CD.versions.length) {
      verGrid.textContent = '';
      const lr = CD.latestRelease || {};
      CD.versions.forEach((v, idx) => {
        const isLatest = idx === 0;
        if (isLatest) {
          const card = SEC.el('article', { className: 'hud-panel hud-panel--prism' }, [
            SEC.el('div', { className: 'hud-panel__bar' }, [
              SEC.el('span', { text: `${lr.version || v.version} (CURRENT LATEST RELEASE)` }),
              SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: 'DOWNLOAD ACTIVE' })
            ]),
            SEC.el('h3', { className: 'mt-sm', text: `CyberDeckOS PROFESSIONAL ${lr.version || v.version} — ${lr.codename || v.title}` }),
            SEC.el('p', { text: lr.summary || v.summary || '' }),
            SEC.el('p', { className: 'mt-sm' }, [
              SEC.el('strong', { text: 'Verified Build: ' }),
              SEC.el('code', { text: `CyberDeckOS.iso (${lr.sizeLabel || 'Hybrid BIOS + UEFI'})` }),
              document.createElement('br'),
              SEC.el('strong', { text: 'SHA-256: ' }),
              SEC.el('code', { text: lr.sha256 || 'Verify in GitHub Releases' })
            ]),
            SEC.el('div', { className: 'hud-btn-row mt-sm' }, [
              SEC.el('a', {
                className: 'hud-btn hud-btn--primary',
                href: safeHref(lr.downloadUrl || CD.hero?.downloadUrl, 'https://github.com/FuturisticSoftwares/CyberDeckOS/releases/latest'),
                target: '_blank',
                rel: 'noopener noreferrer',
                text: lr.downloadLabel || `Download Latest ISO (${lr.version || v.version})`
              }),
              SEC.el('a', {
                className: 'hud-btn hud-btn--ghost',
                href: safeHref(lr.verifyUrl || CD.hero?.repoUrl, 'https://github.com/FuturisticSoftwares/CyberDeckOS'),
                target: '_blank',
                rel: 'noopener noreferrer',
                text: lr.verifyLabel || 'Verify SHA-256 & Repo'
              })
            ])
          ]);
          verGrid.appendChild(card);
        } else {
          const card = SEC.el('article', { className: 'hud-panel' }, [
            SEC.el('div', { className: 'hud-panel__bar' }, [
              SEC.el('span', { text: `${v.version} — ${v.title}` }),
              SEC.el('span', { className: 'hud-tag', text: 'ARCHIVED • NOT DOWNLOADABLE' })
            ]),
            SEC.el('p', { className: 'mt-sm mb-0', text: v.summary || '' })
          ]);
          verGrid.appendChild(card);
        }
      });
    }

    // 4K Wallpapers & Built-In Themes Showcase
    const wpGrid = document.getElementById('cd-wallpapers-grid');
    if (wpGrid && Array.isArray(CD.wallpapers) && CD.wallpapers.length) {
      wpGrid.textContent = '';
      CD.wallpapers.forEach((w) => {
        const img = SEC.el('img', {
          className: 'store-demo-img',
          src: safeImg(w.image),
          alt: `${w.title || 'CyberDeckOS'} 4K Wallpaper`,
          loading: 'lazy'
        });
        const card = SEC.el('article', { className: 'hud-panel' }, [
          SEC.el('div', { className: 'hud-panel__bar' }, [
            SEC.el('span', { text: w.badge || 'THEME' }),
            SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: w.tag || 'CYBERDECK' })
          ]),
          SEC.el('div', { className: 'store-demo-media-wrap mt-sm' }, [img]),
          SEC.el('h3', { className: 'mt-sm mb-0', text: w.title || '' })
        ]);
        wpGrid.appendChild(card);
      });
    }

    // Install Steps & Operator Commands
    if (CD.installGuide) {
      const renderList = (id, items) => {
        const list = document.getElementById(id);
        if (!list || !Array.isArray(items) || !items.length) return;
        list.textContent = '';
        items.forEach((txt) => {
          list.appendChild(SEC.el('li', { text: txt }));
        });
      };
      renderList('cd-vm-steps', CD.installGuide.vmSteps);
      renderList('cd-pc-steps', CD.installGuide.pcSteps);
      renderList('cd-op-commands', CD.installGuide.commands);
    }

    // Ecosystem Repositories / Modules — Editable & Direct GitHub Link Lock Control!
    const ecoPanel = document.getElementById('cd-ecosystem-panel');
    if (ecoPanel && CD.ecosystem && typeof CD.ecosystem === 'object') {
      const eco = CD.ecosystem;
      if (eco.visible === false) {
        ecoPanel.setAttribute('hidden', '');
      } else {
        ecoPanel.removeAttribute('hidden');
        setText('cd-eco-title', eco.heading);
        setText('cd-eco-badge', eco.badge);
        setText('cd-eco-desc', eco.description);
        const listEl = document.getElementById('cd-eco-items');
        if (listEl && Array.isArray(eco.items)) {
          listEl.textContent = '';
          const allowLinks = Boolean(eco.allowDirectLinks);
          eco.items.forEach((it) => {
            if (!it || !it.name) return;
            const href = (allowLinks && it.linkEnabled && it.url) ? safeHref(it.url, '') : '';
            if (href) {
              listEl.appendChild(
                SEC.el('a', {
                  className: 'hud-btn hud-btn--ghost',
                  href,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  text: `${it.name} ↗`
                })
              );
            } else {
              listEl.appendChild(
                SEC.el('span', {
                  className: 'hud-btn hud-btn--ghost hud-btn--locked',
                  'aria-disabled': 'true',
                  title: 'Direct repository link disabled by owner',
                  text: it.name
                })
              );
            }
          });
        }
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrate);
  } else {
    hydrate();
  }
  global.addEventListener('fs:cms-updated', hydrate);
})(window);
