/* ============================================================================
 * FuturisticSoftwares — Storefronts Hub & Software Catalog Renderer
 * Safe outbound storefront routing with zero payment or credential exposure.
 * ============================================================================ */

(function initStoreApp(global) {
  'use strict';

  const SEC = global.FS_SECURITY;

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
    return { storefronts, products, studioMediaVisibility };
  }

  function applyStudioMediaVisibility(vis) {
    const sec = document.getElementById('store-studio-media-section');
    if (!sec) return;
    const v = vis || {};
    const setVis = (id, show) => {
      const node = document.getElementById(id);
      if (!node) return;
      if (show) node.removeAttribute('hidden');
      else node.setAttribute('hidden', '');
    };
    const showReel = v.showDemoReel !== false;
    const showCd = v.showBannerCyberDeck !== false;
    const showTd = v.showBannerTerminalDeck !== false;
    const showW3 = v.showBannerWorld3D !== false;
    const showBanners = showCd || showTd || showW3;
    const showLogos = v.showBrandLogos !== false;
    const showIcons = v.showHudIconPack !== false;
    const showAccordions = showLogos || showIcons;
    const showAny = (v.showSection !== false) && (showReel || showBanners || showAccordions);

    setVis('store-studio-media-section', showAny);
    setVis('store-media-demo-reel', showReel);
    setVis('store-media-banner-cyberdeck', showCd);
    setVis('store-media-banner-terminaldeck', showTd);
    setVis('store-media-banner-world3d', showW3);
    setVis('store-media-banners-pile', showBanners);
    setVis('store-media-top-grid', showReel || showBanners);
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
      applyStudioMediaVisibility(storeData.studioMediaVisibility);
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
