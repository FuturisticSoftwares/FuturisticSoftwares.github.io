/* ============================================================================
 * FuturisticSoftwares — Storefronts Hub, Software Catalog & Studio Media Renderer
 * Safe outbound storefront routing + 100% CMS-editable Studio Media & Brand Packages.
 * Zero payment or credential exposure; strict DOM-builder (zero innerHTML).
 * ============================================================================ */

(function initStoreApp(global) {
  'use strict';

  const SEC = global.FS_SECURITY;

  const DEFAULT_STUDIO_MEDIA = {
    section: {
      visible: true,
      eyebrow: 'Official Studio Media & Brand Packages',
      heading: 'Demo Showcase Reel, Store Banners & HUD Icon/Logo Pack',
      badge: 'SVG + PNG + HD VIDEO',
      description: ''
    },
    demoReel: {
      visible: true,
      title: 'ECOSYSTEM HD DEMO REEL',
      badge: '720P',
      description: '',
      poster: 'assets/store-assets/store-hero-banner.png',
      videoWebm: 'assets/store-assets/futuristicsoftwares-ecosystem-demo.webm',
      videoMp4: 'assets/store-assets/futuristicsoftwares-ecosystem-demo.mp4',
      linkUrl: '',
      linkLabel: 'Open Full Showcase'
    },
    banners: [
      {
        id: 'banner-cyberdeck',
        visibilityKey: 'showBannerCyberDeck',
        visible: true,
        badge: 'CYBERDECK OS',
        accent: 'emerald',
        title: 'CyberDeckOS Pro',
        description: 'Bootable OSINT Linux OS • 4K themes, Conky HUD & CyberBrowser.',
        image: 'assets/store-assets/cyberdeckos-store-card.png',
        linkUrl: 'cyberdeckos.html',
        linkLabel: 'Explore CyberDeckOS'
      },
      {
        id: 'banner-terminaldeck',
        visibilityKey: 'showBannerTerminalDeck',
        visible: true,
        badge: 'TERMINALDECK',
        accent: 'accent',
        title: 'TerminalDeck & VirtualDisplay',
        description: 'Modular tiling HUD drawers, CyberKeyboard RGB & WebUI bridge.',
        image: 'assets/store-assets/terminaldeck-store-card.png',
        linkUrl: 'gallery.html',
        linkLabel: 'View Showcase'
      },
      {
        id: 'banner-world3d',
        visibilityKey: 'showBannerWorld3D',
        visible: true,
        badge: 'WORLD 3D',
        accent: 'emerald',
        title: "God's Eye Real 3D Earth",
        description: 'Live global cyber telemetry, orbital satellites & public rail navigator.',
        image: 'assets/store-assets/world-osint-3d-store-card.png',
        linkUrl: 'index.html',
        linkLabel: 'Open 3D Earth'
      }
    ],
    brandLogosSection: {
      visible: true,
      openByDefault: true,
      title: 'OFFICIAL ECOSYSTEM BRAND LOGOS (5 VECTOR SVG + PNG)',
      badge: '5 LOGOS',
      description: '',
      linkUrl: '',
      linkLabel: 'Download Logo Pack',
      items: [
        { id: 'logo-fs', visible: true, name: 'FuturisticSoftwares', image: 'assets/icon-logo-pack/brand-logos/logo-futuristicsoftwares.svg', description: 'Official FuturisticSoftwares studio mark', linkUrl: '' },
        { id: 'logo-cd', visible: true, name: 'CyberDeckOS', image: 'assets/icon-logo-pack/brand-logos/logo-cyberdeckos.svg', description: 'CyberDeckOS PROFESSIONAL emblem', linkUrl: 'cyberdeckos.html' },
        { id: 'logo-td', visible: true, name: 'TerminalDeck', image: 'assets/icon-logo-pack/brand-logos/logo-terminaldeck.svg', description: 'TerminalDeck core logo', linkUrl: '' },
        { id: 'logo-tdw', visible: true, name: 'TerminalDeck-WebUI', image: 'assets/icon-logo-pack/brand-logos/logo-terminaldeck-webui.svg', description: 'TerminalDeck-WebUI interface emblem', linkUrl: '' },
        { id: 'logo-tdp', visible: true, name: 'TerminalDeck-Python', image: 'assets/icon-logo-pack/brand-logos/logo-terminaldeck-python.svg', description: 'TerminalDeck-Python engine mark', linkUrl: '' }
      ]
    },
    hudIconsSection: {
      visible: true,
      openByDefault: false,
      title: 'TACTICAL WIREFRAME HUD ICON PACK (18 TRANSPARENT PNG + SVG)',
      badge: 'EXPAND 18 ICONS',
      description: '',
      linkUrl: '',
      linkLabel: 'Get HUD Icon Pack',
      items: [
        { id: 'icon-world3d', visible: true, name: 'WORLD 3D', image: 'assets/icon-logo-pack/hud-icons-png/hud-world-3d.png', description: '', linkUrl: '' },
        { id: 'icon-powershell', visible: true, name: 'PowerShell', image: 'assets/icon-logo-pack/hud-icons-png/hud-powershell-cli.png', description: '', linkUrl: '' },
        { id: 'icon-filesystem', visible: true, name: 'File System', image: 'assets/icon-logo-pack/hud-icons-png/hud-filesystem.png', description: '', linkUrl: '' },
        { id: 'icon-programs', visible: true, name: 'Programs', image: 'assets/icon-logo-pack/hud-icons-png/hud-programs.png', description: '', linkUrl: '' },
        { id: 'icon-netscan', visible: true, name: 'Net Scan', image: 'assets/icon-logo-pack/hud-icons-png/hud-net-scanner.png', description: '', linkUrl: '' },
        { id: 'icon-cyberpad', visible: true, name: 'CyberPad', image: 'assets/icon-logo-pack/hud-icons-png/hud-cyberpad.png', description: '', linkUrl: '' },
        { id: 'icon-scicalc', visible: true, name: 'Sci-Calc', image: 'assets/icon-logo-pack/hud-icons-png/hud-sci-calc.png', description: '', linkUrl: '' },
        { id: 'icon-taskmgr', visible: true, name: 'Task Mgr', image: 'assets/icon-logo-pack/hud-icons-png/hud-taskmgr.png', description: '', linkUrl: '' },
        { id: 'icon-display', visible: true, name: 'Display', image: 'assets/icon-logo-pack/hud-icons-png/hud-display-res.png', description: '', linkUrl: '' },
        { id: 'icon-sysmon', visible: true, name: 'SysMon', image: 'assets/icon-logo-pack/hud-icons-png/hud-sysmon.png', description: '', linkUrl: '' },
        { id: 'icon-threats', visible: true, name: 'Threats', image: 'assets/icon-logo-pack/hud-icons-png/hud-threats.png', description: '', linkUrl: '' },
        { id: 'icon-satellites', visible: true, name: 'Satellites', image: 'assets/icon-logo-pack/hud-icons-png/hud-satellites.png', description: '', linkUrl: '' },
        { id: 'icon-shield', visible: true, name: 'Shield', image: 'assets/icon-logo-pack/hud-icons-png/hud-shield.png', description: '', linkUrl: '' },
        { id: 'icon-cyberdeck', visible: true, name: 'CyberDeck', image: 'assets/icon-logo-pack/hud-icons-png/hud-start-os.png', description: '', linkUrl: '' },
        { id: 'icon-bgmedia', visible: true, name: 'BG Media', image: 'assets/icon-logo-pack/hud-icons-png/hud-bg-media.png', description: '', linkUrl: '' },
        { id: 'icon-lock', visible: true, name: 'OS Lock', image: 'assets/icon-logo-pack/hud-icons-png/hud-lock.png', description: '', linkUrl: '' },
        { id: 'icon-wifi', visible: true, name: 'Wi-Fi', image: 'assets/icon-logo-pack/hud-icons-png/hud-wifi.png', description: '', linkUrl: '' },
        { id: 'icon-audio', visible: true, name: 'Audio SFX', image: 'assets/icon-logo-pack/hud-icons-png/hud-volume.png', description: '', linkUrl: '' }
      ]
    }
  };

  function safeLink(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    const s = SEC.sanitizeUrl(trimmed);
    return s && s !== '#' ? s : '';
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || ''));
  }

  function buildSafeAnchor(href, className, text, title) {
    const attrs = { href, className, text };
    if (title) attrs.title = title;
    const a = SEC.el('a', attrs);
    if (!isExternalUrl(href)) {
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
    return a;
  }

  function getLiveStoreData() {
    const cmsStore = global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.storeCatalog;
    const baseStore = global.FS_STORE || { storefronts: [], products: [] };
    const storefronts = (cmsStore && Array.isArray(cmsStore.storefronts) ? cmsStore.storefronts : (baseStore.storefronts || []))
      .filter((sf) => sf && sf.visibility !== 'hidden');
    const products = (cmsStore && Array.isArray(cmsStore.products) ? cmsStore.products : (baseStore.products || []))
      .filter((p) => p && p.visibility !== 'hidden');
    const studioMediaVisibility = {
      showSection: true,
      showDemoReel: true,
      showBannerCyberDeck: true,
      showBannerTerminalDeck: true,
      showBannerWorld3D: true,
      showBrandLogos: true,
      showHudIconPack: true,
      ...((cmsStore && cmsStore.studioMediaVisibility) || {})
    };
    const rawCfg = (cmsStore && cmsStore.studioMediaConfig && typeof cmsStore.studioMediaConfig === 'object')
      ? cmsStore.studioMediaConfig
      : null;
    const studioMediaConfig = {
      section: { ...DEFAULT_STUDIO_MEDIA.section, ...((rawCfg && rawCfg.section) || {}) },
      demoReel: { ...DEFAULT_STUDIO_MEDIA.demoReel, ...((rawCfg && rawCfg.demoReel) || {}) },
      banners: rawCfg && Array.isArray(rawCfg.banners) ? rawCfg.banners : DEFAULT_STUDIO_MEDIA.banners,
      brandLogosSection: {
        ...DEFAULT_STUDIO_MEDIA.brandLogosSection,
        ...((rawCfg && rawCfg.brandLogosSection) || {}),
        items: rawCfg && rawCfg.brandLogosSection && Array.isArray(rawCfg.brandLogosSection.items)
          ? rawCfg.brandLogosSection.items
          : DEFAULT_STUDIO_MEDIA.brandLogosSection.items
      },
      hudIconsSection: {
        ...DEFAULT_STUDIO_MEDIA.hudIconsSection,
        ...((rawCfg && rawCfg.hudIconsSection) || {}),
        items: rawCfg && rawCfg.hudIconsSection && Array.isArray(rawCfg.hudIconsSection.items)
          ? rawCfg.hudIconsSection.items
          : DEFAULT_STUDIO_MEDIA.hudIconsSection.items
      }
    };
    return { storefronts, products, studioMediaVisibility, studioMediaConfig };
  }

  function renderStudioMediaSection(vis, cfg) {
    const sec = document.getElementById('store-studio-media-section');
    if (!sec) return;
    const v = vis || {};
    const c = cfg || DEFAULT_STUDIO_MEDIA;

    const setVis = (id, show) => {
      const node = document.getElementById(id);
      if (!node) return;
      if (show) node.removeAttribute('hidden');
      else node.setAttribute('hidden', '');
    };

    const masterVisible = (v.showSection !== false) && (!c.section || c.section.visible !== false);

    // Update section heading/eyebrow/description/badge
    const eyebrowEl = document.getElementById('store-media-eyebrow');
    if (eyebrowEl && c.section.eyebrow) eyebrowEl.textContent = c.section.eyebrow;
    const headingEl = document.getElementById('demo-assets-heading');
    if (headingEl && c.section.heading) headingEl.textContent = c.section.heading;
    const badgeEl = document.getElementById('store-media-sec-badge');
    if (badgeEl) {
      if (c.section.badge) {
        badgeEl.textContent = c.section.badge;
        badgeEl.removeAttribute('hidden');
      } else {
        badgeEl.setAttribute('hidden', '');
      }
    }
    const secDescEl = document.getElementById('store-media-sec-desc');
    if (secDescEl) {
      if (c.section.description) {
        secDescEl.textContent = c.section.description;
        secDescEl.removeAttribute('hidden');
      } else {
        secDescEl.textContent = '';
        secDescEl.setAttribute('hidden', '');
      }
    }

    // 1. Demo Showcase Reel Card
    const reelCfg = c.demoReel || DEFAULT_STUDIO_MEDIA.demoReel;
    const showReel = (v.showDemoReel !== false) && (reelCfg.visible !== false);
    const reelEl = document.getElementById('store-media-demo-reel');
    if (reelEl) {
      if (!showReel || !masterVisible) {
        const oldVid = reelEl.querySelector('video');
        if (oldVid && !oldVid.paused) {
          try { oldVid.pause(); } catch (_e) {}
        }
        reelEl.textContent = '';
      } else {
        reelEl.textContent = '';
        reelEl.appendChild(
          SEC.el('div', { className: 'hud-panel__bar' }, [
            SEC.el('span', { text: reelCfg.title || 'ECOSYSTEM HD DEMO REEL' }),
            ...(reelCfg.badge ? [SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: reelCfg.badge })] : [])
          ])
        );
        const safePoster = safeLink(reelCfg.poster);
        const safeWebm = safeLink(reelCfg.videoWebm);
        const safeMp4 = safeLink(reelCfg.videoMp4);
        const mediaWrap = SEC.el('div', { className: 'store-demo-media-wrap mt-xs' });
        if (safeWebm || safeMp4) {
          const videoAttrs = {
            className: 'store-demo-video',
            controls: '',
            muted: '',
            loop: '',
            playsinline: '',
            preload: 'metadata'
          };
          if (safePoster) videoAttrs.poster = safePoster;
          const sources = [];
          if (safeWebm) sources.push(SEC.el('source', { src: safeWebm, type: 'video/webm' }));
          if (safeMp4) sources.push(SEC.el('source', { src: safeMp4, type: 'video/mp4' }));
          mediaWrap.appendChild(SEC.el('video', videoAttrs, sources));
        } else if (safePoster) {
          mediaWrap.appendChild(
            SEC.el('img', {
              src: safePoster,
              alt: reelCfg.title || 'Studio Media Showcase',
              className: 'store-demo-video',
              loading: 'lazy'
            })
          );
        }
        reelEl.appendChild(mediaWrap);

        const safeReelHref = safeLink(reelCfg.linkUrl);
        if (reelCfg.description || safeReelHref) {
          const footChildren = [];
          if (reelCfg.description) {
            footChildren.push(SEC.el('p', { className: 'store-reel-card__desc', text: reelCfg.description }));
          }
          if (safeReelHref) {
            const lbl = reelCfg.linkLabel || 'Open Showcase';
            footChildren.push(
              buildSafeAnchor(
                safeReelHref,
                'hud-btn hud-btn--primary hud-btn--sm',
                isExternalUrl(safeReelHref) ? `${lbl} ↗` : lbl
              )
            );
          }
          reelEl.appendChild(SEC.el('div', { className: 'store-reel-card__foot' }, footChildren));
        }
      }
    }

    // 2. Dynamic Showcase Banner Cards
    const visibleBanners = (Array.isArray(c.banners) ? c.banners : []).filter((b) => {
      if (!b || b.visible === false) return false;
      if (b.visibilityKey && v[b.visibilityKey] === false) return false;
      return true;
    });
    const showBanners = visibleBanners.length > 0;
    const bannersPile = document.getElementById('store-media-banners-pile');
    if (bannersPile) {
      bannersPile.textContent = '';
      visibleBanners.forEach((b) => {
        const tagClass = b.accent === 'accent'
          ? 'hud-tag hud-tag--accent'
          : (b.accent === 'amber' ? 'hud-tag hud-tag--amber' : 'hud-tag hud-tag--emerald');
        const safeImg = safeLink(b.image);
        const safeHref = safeLink(b.linkUrl);
        const bodyChildren = [];
        if (b.badge) bodyChildren.push(SEC.el('span', { className: tagClass, text: b.badge }));
        bodyChildren.push(SEC.el('h3', { text: b.title || 'Studio Package' }));
        if (b.description) bodyChildren.push(SEC.el('p', { text: b.description }));
        if (safeHref) {
          const lbl = b.linkLabel || 'Open Link';
          bodyChildren.push(
            buildSafeAnchor(
              safeHref,
              'store-banner-mini__cta',
              isExternalUrl(safeHref) ? `${lbl} ↗` : `${lbl} →`
            )
          );
        }
        const cardChildren = [];
        if (safeImg) {
          cardChildren.push(
            SEC.el('img', {
              className: 'store-banner-mini__img',
              src: safeImg,
              alt: `${b.title || 'Studio Media'} showcase`,
              loading: 'lazy'
            })
          );
        }
        cardChildren.push(SEC.el('div', { className: 'store-banner-mini__body' }, bodyChildren));
        bannersPile.appendChild(
          SEC.el('article', { id: `store-media-${b.id}`, className: 'hud-panel store-banner-mini' }, cardChildren)
        );
      });
    }

    // 3. Official Ecosystem Brand Logos Drawer
    const logosSec = c.brandLogosSection || DEFAULT_STUDIO_MEDIA.brandLogosSection;
    const visibleLogos = (Array.isArray(logosSec.items) ? logosSec.items : []).filter((it) => it && it.visible !== false);
    const showLogos = (v.showBrandLogos !== false) && (logosSec.visible !== false) && (visibleLogos.length > 0 || Boolean(logosSec.description || logosSec.linkUrl));
    const logosDetails = document.getElementById('store-media-brand-logos');
    if (logosDetails && showLogos) {
      const wasOpen = logosDetails.hasAttribute('open');
      logosDetails.textContent = '';
      if (wasOpen || logosSec.openByDefault !== false) logosDetails.setAttribute('open', '');
      logosDetails.appendChild(
        SEC.el('summary', { className: 'store-mini-drawer__summary' }, [
          SEC.el('span', { text: logosSec.title || 'OFFICIAL ECOSYSTEM BRAND LOGOS' }),
          SEC.el('span', { className: 'hud-tag hud-tag--accent', text: logosSec.badge || `${visibleLogos.length} LOGOS` })
        ])
      );
      const packHref = safeLink(logosSec.linkUrl);
      if (logosSec.description || packHref) {
        const metaNodes = [];
        if (logosSec.description) metaNodes.push(SEC.el('p', { className: 'store-drawer-meta__desc', text: logosSec.description }));
        if (packHref) {
          const lbl = logosSec.linkLabel || 'Download Logo Pack';
          metaNodes.push(buildSafeAnchor(packHref, 'hud-btn hud-btn--ghost hud-btn--sm', isExternalUrl(packHref) ? `${lbl} ↗` : lbl));
        }
        logosDetails.appendChild(SEC.el('div', { className: 'store-drawer-meta' }, metaNodes));
      }
      if (visibleLogos.length) {
        logosDetails.appendChild(
          SEC.el(
            'div',
            { className: 'store-demo-logos-minimal mt-sm' },
            visibleLogos.map((lg) => {
              const safeImg = safeLink(lg.image);
              const itemHref = safeLink(lg.linkUrl);
              const inner = [];
              if (safeImg) inner.push(SEC.el('img', { src: safeImg, alt: `${lg.name} Logo`, loading: 'lazy' }));
              inner.push(SEC.el('span', { text: lg.name }));
              if (itemHref) {
                const a = SEC.el('a', {
                  href: itemHref,
                  className: 'store-logo-pill store-logo-pill--link',
                  title: lg.description || lg.name
                }, inner);
                if (!isExternalUrl(itemHref)) {
                  a.removeAttribute('target');
                  a.removeAttribute('rel');
                }
                return a;
              }
              return SEC.el('div', { className: 'store-logo-pill', title: lg.description || lg.name }, inner);
            })
          )
        );
      }
    }

    // 4. Tactical Wireframe HUD Icon Pack Drawer
    const iconsSec = c.hudIconsSection || DEFAULT_STUDIO_MEDIA.hudIconsSection;
    const visibleIcons = (Array.isArray(iconsSec.items) ? iconsSec.items : []).filter((it) => it && it.visible !== false);
    const showIcons = (v.showHudIconPack !== false) && (iconsSec.visible !== false) && (visibleIcons.length > 0 || Boolean(iconsSec.description || iconsSec.linkUrl));
    const iconsDetails = document.getElementById('store-media-hud-icons');
    if (iconsDetails && showIcons) {
      const wasOpen = iconsDetails.hasAttribute('open');
      iconsDetails.textContent = '';
      if (wasOpen || iconsSec.openByDefault === true) iconsDetails.setAttribute('open', '');
      iconsDetails.appendChild(
        SEC.el('summary', { className: 'store-mini-drawer__summary' }, [
          SEC.el('span', { text: iconsSec.title || 'TACTICAL WIREFRAME HUD ICON PACK' }),
          SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: iconsSec.badge || `EXPAND ${visibleIcons.length} ICONS` })
        ])
      );
      const packHref = safeLink(iconsSec.linkUrl);
      if (iconsSec.description || packHref) {
        const metaNodes = [];
        if (iconsSec.description) metaNodes.push(SEC.el('p', { className: 'store-drawer-meta__desc', text: iconsSec.description }));
        if (packHref) {
          const lbl = iconsSec.linkLabel || 'Get HUD Icon Pack';
          metaNodes.push(buildSafeAnchor(packHref, 'hud-btn hud-btn--ghost hud-btn--sm', isExternalUrl(packHref) ? `${lbl} ↗` : lbl));
        }
        iconsDetails.appendChild(SEC.el('div', { className: 'store-drawer-meta' }, metaNodes));
      }
      if (visibleIcons.length) {
        iconsDetails.appendChild(
          SEC.el(
            'div',
            { className: 'store-hud-icon-grid-minimal mt-sm' },
            visibleIcons.map((ic) => {
              const safeImg = safeLink(ic.image);
              const itemHref = safeLink(ic.linkUrl);
              const inner = [];
              if (safeImg) inner.push(SEC.el('img', { src: safeImg, alt: ic.name, loading: 'lazy' }));
              inner.push(SEC.el('span', { text: ic.name }));
              if (itemHref) {
                const a = SEC.el('a', {
                  href: itemHref,
                  className: 'store-hud-icon-mini store-hud-icon-mini--link',
                  title: ic.description || ic.name
                }, inner);
                if (!isExternalUrl(itemHref)) {
                  a.removeAttribute('target');
                  a.removeAttribute('rel');
                }
                return a;
              }
              return SEC.el('div', { className: 'store-hud-icon-mini', title: ic.description || ic.name }, inner);
            })
          )
        );
      }
    }

    const showAccordions = showLogos || showIcons;
    const showAny = masterVisible && (showReel || showBanners || showAccordions);

    setVis('store-studio-media-section', showAny);
    setVis('store-media-demo-reel', showReel);
    setVis('store-media-banners-pile', showBanners);
    setVis('store-media-top-grid', showReel || showBanners);
    const topGridEl = document.getElementById('store-media-top-grid');
    if (topGridEl) {
      topGridEl.classList.toggle('store-media-minimal-grid--single', showReel !== showBanners);
    }
    setVis('store-media-brand-logos', showLogos);
    setVis('store-media-hud-icons', showIcons);
    setVis('store-media-accordions', showAccordions);

    if (!showAny || !showReel) {
      const vid = sec.querySelector('video');
      if (vid && !vid.paused) {
        try { vid.pause(); } catch (_e) {}
      }
    }
  }

  function bootStore() {
    const channelsMount = document.getElementById('storefronts-grid');
    const productsMount = document.getElementById('store-products-grid');
    const filterBtns = Array.from(document.querySelectorAll('[data-store-filter]'));
    let activeCat = 'all';

    function renderAll() {
      const storeData = getLiveStoreData();
      renderStudioMediaSection(storeData.studioMediaVisibility, storeData.studioMediaConfig);
      if (channelsMount) {
        channelsMount.textContent = '';
        storeData.storefronts.forEach((sf) => {
          const card = SEC.el('article', { id: sf.id, className: 'hud-panel storefront-card storefront-card--mini' }, [
            SEC.el('div', { className: 'storefront-card__top' }, [
              SEC.el('div', { className: 'storefront-card__header' }, [
                SEC.el('span', { className: 'hud-tag hud-tag--accent', text: sf.badge }),
                SEC.el('span', { className: 'hud-tag hud-tag--emerald', text: sf.status })
              ]),
              SEC.el('h3', { text: sf.name, className: 'storefront-card__title' }),
              SEC.el('p', { className: 'storefront-card__desc', text: sf.subtitle || sf.description })
            ]),
            SEC.el('div', { className: 'storefront-card__foot' }, [
              SEC.el('a', {
                href: sf.url,
                className: 'hud-btn hud-btn--primary hud-btn--sm',
                text: `${sf.ctaLabel} ↗`
              })
            ])
          ]);
          channelsMount.appendChild(card);
        });
      }

      if (!productsMount) return;
      const items = storeData.products.filter((p) => activeCat === 'all' || p.category === activeCat);
      productsMount.textContent = '';

      items.forEach((prod) => {
        const cardChildren = [
          SEC.el('div', { className: 'store-mini-head' }, [
            SEC.el('span', { className: 'store-mini-sku', text: `${prod.sku} • ${prod.categoryLabel}` }),
            SEC.el('span', { className: 'store-product-card__price', text: prod.priceLabel })
          ])
        ];
        if (prod.image) {
          const safeImg = SEC.sanitizeUrl(prod.image);
          if (safeImg !== '#') {
            cardChildren.push(
              SEC.el('div', { className: 'store-mini-thumb' }, [
                SEC.el('img', { src: safeImg, alt: `${prod.name} preview`, className: 'holo-media-img', loading: 'lazy' })
              ])
            );
          }
        }
        const topChips = (prod.features || []).slice(0, 2);
        cardChildren.push(
          SEC.el('h3', { className: 'store-mini-title', text: prod.name }),
          SEC.el('p', { className: 'store-mini-meta', text: `${prod.tier} • ${prod.delivery}` }),
          SEC.el('p', { className: 'store-mini-summary', text: prod.summary }),
          ...(topChips.length ? [
            SEC.el('div', { className: 'store-mini-chips' }, topChips.map((f) => SEC.el('span', { className: 'store-mini-chip', text: f })))
          ] : []),
          SEC.el('div', { className: 'store-mini-actions' }, [
            SEC.el('a', {
              href: prod.storeUrl,
              className: 'hud-btn hud-btn--primary hud-btn--sm',
              text: prod.isInternal ? prod.storeName : `${prod.storeName} ↗`
            })
          ])
        );
        productsMount.appendChild(SEC.el('article', { id: prod.id, className: 'hud-panel store-product-card store-product-card--mini' }, cardChildren));
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.storeFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (global.FS_HUD) global.FS_HUD.playHudBeep(720, 0.05);
        renderAll();
      });
    });

    renderAll();
    global.addEventListener('fs:cms-updated', renderAll);
  }

  document.addEventListener('DOMContentLoaded', bootStore);
})(window);
