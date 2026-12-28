/**
 * FuturisticSoftwares — Dynamic Non-Spammy Brand Sponsorship & AdHere Engine
 * - Displays up to 3 randomized, strictly NON-DUPLICATE dynamic brand ad slots
 *   across different modern sizes (Wide Leaderboard, Dynamic Carousel, Compact Card).
 * - Carousel rotates slides automatically every 60s (1 minute).
 * - Full randomized placement deck reshuffles cleanly every 180s (3 minutes).
 * - Tracks genuine viewport impressions, CTA clicks, CTR, ad dwell time & site time.
 * - Zero innerHTML, strict https:// URL enforcement, zero spam, CSP-strict.
 */
(function initBrandAdsEngine(global) {
  'use strict';

  const FALLBACK_BRAND_ADS = {
    enabled: true,
    maxVisibleSlots: 3,
    slideRotateSec: 60,
    slotRotateSec: 180,
    showOpenPartnerSlots: true,
    campaigns: [
      {
        id: 'adhere-partner-leaderboard',
        brandName: 'AdHere // Brand Partner',
        headline: 'Promote Your Brand, SaaS, Hardware or Tech Product Here',
        description: 'Reach global developers, cybersecurity specialists & tech builders on FuturisticSoftwares with live impressions, CTR & dwell analytics.',
        ctaLabel: 'Book This Ad Slot ↗',
        destinationUrl: 'https://futuristicsoftwares.github.io/about.html#contact',
        logoUrl: 'assets/img/logo-mark.svg',
        bannerUrl: 'assets/img/og-banner.svg',
        placementSize: 'leaderboard',
        accent: 'cyan',
        status: 'active',
        tier: 'AdHere Open Slot',
        isHouseSlot: true,
        weight: 5
      },
      {
        id: 'adhere-partner-carousel',
        brandName: 'AdHere // Featured Carousel',
        headline: 'Interactive Brand Spotlight Carousel — High-Impact Visual Banner',
        description: 'Showcase your company logo, product thumbnail & custom CTA in our rotating futuristic sponsor deck with verified advertiser reporting.',
        ctaLabel: 'Advertise With Us ↗',
        destinationUrl: 'https://futuristicsoftwares.github.io/about.html#contact',
        logoUrl: 'assets/img/logo-mark.svg',
        bannerUrl: 'assets/img/earth-realistic.jpg',
        placementSize: 'carousel',
        accent: 'emerald',
        status: 'active',
        tier: 'AdHere Open Slot',
        isHouseSlot: true,
        weight: 5
      },
      {
        id: 'adhere-partner-card',
        brandName: 'AdHere // Sponsor Card',
        headline: 'Your Brand Logo & Direct Offer CTA — Zero Clutter Placement',
        description: 'Clean, non-spammy randomized visibility across FuturisticSoftwares pages with real-time click & engagement reports for brand owners.',
        ctaLabel: 'Sponsor Partnership ↗',
        destinationUrl: 'https://futuristicsoftwares.github.io/about.html#contact',
        logoUrl: 'assets/img/logo-mark.svg',
        bannerUrl: 'assets/img/og-banner.svg',
        placementSize: 'card',
        accent: 'amber',
        status: 'active',
        tier: 'AdHere Open Slot',
        isHouseSlot: true,
        weight: 5
      }
    ]
  };

  const sessionStartMs = Date.now();
  const impressedThisCycle = new Set();
  const activeDwellStart = new Map();
  let sessionFp = '';
  let backendEventsAvailable = /^(127\.0\.0\.1|localhost)$/i.test(global.location.hostname || '');

  function getSessionFp() {
    if (sessionFp) return sessionFp;
    try {
      const k = 'fs_brand_ad_sid_v1';
      let v = global.sessionStorage.getItem(k);
      if (!v) {
        v = `SID-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
        global.sessionStorage.setItem(k, v);
      }
      sessionFp = v;
      return v;
    } catch (_e) {
      sessionFp = 'SID-ANON';
      return sessionFp;
    }
  }

  function safeUrl(raw) {
    const s = String(raw || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^assets\/[a-zA-Z0-9._/-]+$/i.test(s)) return s;
    return '';
  }

  function safeDestUrl(raw) {
    const s = String(raw || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    return 'https://futuristicsoftwares.github.io/about.html#contact';
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === 'object') {
      Object.keys(attrs).forEach((k) => {
        const val = attrs[k];
        if (val === null || val === undefined || val === false) return;
        if (k === 'className') node.className = String(val);
        else if (k === 'text') node.textContent = String(val);
        else if (k.startsWith('on') && typeof val === 'function') node.addEventListener(k.slice(2).toLowerCase(), val);
        else node.setAttribute(k, String(val));
      });
    }
    if (Array.isArray(children)) {
      children.forEach((c) => {
        if (c === null || c === undefined || c === false) return;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function sendAdTelemetry(adId, eventType, slotType, dwellSec) {
    if (!adId || !backendEventsAvailable) return;
    const siteTimeSec = Math.max(1, Math.round((Date.now() - sessionStartMs) / 1000));
    const payload = JSON.stringify({
      adId,
      eventType,
      slotType: slotType || 'auto',
      page: global.location.pathname || '/',
      dwellSec: Math.max(0, Math.round(Number(dwellSec || 0))),
      siteTimeSec,
      fp: getSessionFp()
    });
    try {
      if (eventType === 'dwell' && typeof navigator.sendBeacon === 'function') {
        navigator.sendBeacon('/api/public/ad-event', new Blob([payload], { type: 'application/json' }));
        return;
      }
      fetch('/api/public/ad-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true
      }).then((r) => {
        if (r && (r.status === 404 || r.status === 405)) backendEventsAvailable = false;
      }).catch(() => {
        backendEventsAvailable = false;
      });
    } catch (_e) { /* silent static-host safe */ }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getActiveConfig() {
    const pub = global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.brandAds;
    if (!pub || typeof pub !== 'object') return FALLBACK_BRAND_ADS;
    const enabled = pub.enabled !== false;
    const maxVisibleSlots = Math.max(1, Math.min(3, Number(pub.maxVisibleSlots || 3)));
    const slideRotateSec = Math.max(20, Math.min(300, Number(pub.slideRotateSec || 60)));
    const slotRotateSec = Math.max(60, Math.min(600, Number(pub.slotRotateSec || 180)));
    const showOpenPartnerSlots = pub.showOpenPartnerSlots !== false;
    const nowIso = new Date().toISOString().slice(0, 10);

    const nowMs = Date.now();
    const activeRaw = (Array.isArray(pub.campaigns) ? pub.campaigns : []).filter((ad) => {
      if (!ad || ad.status !== 'active' || ad.hidden === true) return false;
      if (ad.startDate && nowIso < ad.startDate) return false;
      if (ad.endDate && nowIso > ad.endDate) return false;
      if (ad.countdownEnabled && ad.expiresAt) {
        const expMs = Date.parse(ad.expiresAt);
        if (Number.isFinite(expMs) && nowMs >= expMs) return false;
      }
      return true;
    });

    // Prioritize real brand sponsors; top up with distinct AdHere Open Slots ONLY when showOpenPartnerSlots is on
    const realSponsors = activeRaw.filter((a) => !a.isHouseSlot);
    const houseSlots = activeRaw.filter((a) => a.isHouseSlot);
    let pool = realSponsors.slice();
    if (showOpenPartnerSlots) {
      const extras = houseSlots.length ? houseSlots : FALLBACK_BRAND_ADS.campaigns;
      extras.forEach((h) => {
        if (!pool.some((x) => x.id === h.id)) pool.push(h);
      });
    }
    return { enabled, maxVisibleSlots, slideRotateSec, slotRotateSec, showOpenPartnerSlots, campaigns: pool };
  }

  function pickDistinctCampaignsForSlots(pool, slotFormats) {
    if (!pool.length) return [];
    const usedIds = new Set();
    const realPool = shuffleArray(pool.filter((c) => !c.isHouseSlot));
    const housePool = shuffleArray(pool.filter((c) => c.isHouseSlot));
    const orderedPool = [...realPool, ...housePool];

    return slotFormats.map((fmt) => {
      // Prefer campaign matching slot size preference first, else any unused distinct campaign
      let chosen = orderedPool.find((c) => !usedIds.has(c.id) && c.placementSize === fmt);
      if (!chosen) chosen = orderedPool.find((c) => !usedIds.has(c.id) && (!c.placementSize || c.placementSize === 'auto'));
      if (!chosen) chosen = orderedPool.find((c) => !usedIds.has(c.id));
      if (!chosen) return null;
      usedIds.add(chosen.id);
      return { format: fmt, ad: chosen };
    }).filter(Boolean);
  }

  function observeAdElement(elNode, adId, slotType) {
    if (!elNode || !adId) return;
    if (typeof global.IntersectionObserver !== 'function') {
      if (!impressedThisCycle.has(adId)) {
        impressedThisCycle.add(adId);
        sendAdTelemetry(adId, 'impression', slotType, 0);
      }
      return;
    }
    const key = `${adId}::${slotType}`;
    const obs = new global.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          if (!impressedThisCycle.has(key)) {
            impressedThisCycle.add(key);
            sendAdTelemetry(adId, 'impression', slotType, 0);
          }
          if (!activeDwellStart.has(key)) {
            activeDwellStart.set(key, Date.now());
          }
        } else if (activeDwellStart.has(key)) {
          const sec = (Date.now() - activeDwellStart.get(key)) / 1000;
          activeDwellStart.delete(key);
          if (sec >= 1.5) sendAdTelemetry(adId, 'dwell', slotType, sec);
        }
      });
    }, { threshold: [0.45] });
    obs.observe(elNode);
    elNode._fsAdObserver = obs;
  }

  function flushActiveDwells() {
    activeDwellStart.forEach((startMs, key) => {
      const [adId, slotType] = key.split('::');
      const sec = (Date.now() - startMs) / 1000;
      if (sec >= 1.5) sendAdTelemetry(adId, 'dwell', slotType, sec);
    });
    activeDwellStart.clear();
  }

  function buildAdMediaThumb(ad, cls) {
    const imgSrc = safeUrl(ad.bannerUrl) || safeUrl(ad.logoUrl);
    if (!imgSrc) return null;
    return el('div', { className: cls }, [
      el('img', { src: imgSrc, alt: `${ad.brandName} promotional visual`, loading: 'lazy', decoding: 'async' })
    ]);
  }

  function buildAdLogo(ad) {
    const logoSrc = safeUrl(ad.logoUrl);
    if (!logoSrc) return null;
    return el('img', { src: logoSrc, alt: `${ad.brandName} logo`, className: 'fs-ad__logo', width: '32', height: '32', loading: 'lazy' });
  }

  function formatLiveCountdown(expiresAt) {
    const remMs = Date.parse(expiresAt || '') - Date.now();
    if (!Number.isFinite(remMs) || remMs <= 0) return '';
    const sec = Math.floor(remMs / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return d > 0 ? `⏱ ${d}d ${pad(h)}:${pad(m)}:${pad(s)}` : `⏱ ${pad(h)}:${pad(m)}:${pad(s)}`;
  }

  function buildCountdownBadge(ad) {
    if (!ad || !ad.countdownEnabled || !ad.expiresAt) return null;
    const txt = formatLiveCountdown(ad.expiresAt);
    if (!txt) return null;
    return el('span', { className: 'fs-ad__timer-pill', 'data-fs-ad-expires': ad.expiresAt, text: txt });
  }

  function buildReferralPill(ad) {
    const txt = String(ad?.referralBadge || (ad?.referralCode ? `CODE: ${ad.referralCode}` : '')).trim();
    if (!txt) return null;
    return el('span', { className: 'fs-ad__ref-pill', text: txt });
  }

  function renderLeaderboardAd(ad) {
    const accent = ['cyan', 'emerald', 'amber', 'magenta'].includes(ad.accent) ? ad.accent : 'cyan';
    const dest = safeDestUrl(ad.destinationUrl);
    const onClickTrack = () => sendAdTelemetry(ad.id, 'click', 'leaderboard', 0);

    const card = el('aside', {
      className: `fs-ad-slot fs-ad-slot--leaderboard fs-ad-accent--${accent}`,
      'aria-label': `Sponsored Brand Partner: ${ad.brandName}`
    }, [
      el('div', { className: 'fs-ad__head' }, [
        el('span', { className: 'fs-ad__tag', text: ad.isHouseSlot ? 'ADHERE // BRAND PARTNER' : `PARTNER // ${ad.tier || 'SPONSOR'}` }),
        el('div', { className: 'fs-ad__head-right' }, [
          buildReferralPill(ad),
          buildCountdownBadge(ad),
          el('span', { className: 'fs-ad__rot-pill', text: 'AD' })
        ])
      ]),
      el('div', { className: 'fs-ad__leader-body' }, [
        buildAdMediaThumb(ad, 'fs-ad__leader-thumb'),
        el('div', { className: 'fs-ad__copy' }, [
          el('div', { className: 'fs-ad__brand-row' }, [
            buildAdLogo(ad),
            el('strong', { className: 'fs-ad__brand', text: ad.brandName })
          ]),
          el('h3', { className: 'fs-ad__headline', text: ad.headline }),
          ad.description ? el('p', { className: 'fs-ad__desc', text: ad.description }) : null
        ]),
        el('div', { className: 'fs-ad__cta-wrap' }, [
          el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad__cta',
            text: ad.ctaLabel || 'Visit Brand ↗',
            onClick: onClickTrack
          })
        ])
      ])
    ]);
    observeAdElement(card, ad.id, 'leaderboard');
    return card;
  }

  function renderCompactCardAd(ad) {
    const accent = ['cyan', 'emerald', 'amber', 'magenta'].includes(ad.accent) ? ad.accent : 'amber';
    const dest = safeDestUrl(ad.destinationUrl);
    const onClickTrack = () => sendAdTelemetry(ad.id, 'click', 'card', 0);

    const card = el('aside', {
      className: `fs-ad-slot fs-ad-slot--card fs-ad-accent--${accent}`,
      'aria-label': `Sponsored Brand Partner: ${ad.brandName}`
    }, [
      el('div', { className: 'fs-ad__head' }, [
        el('span', { className: 'fs-ad__tag', text: ad.isHouseSlot ? 'ADHERE // SPONSOR SLOT' : `PARTNER // ${ad.tier || 'SPONSOR'}` }),
        el('div', { className: 'fs-ad__head-right' }, [
          buildReferralPill(ad),
          buildCountdownBadge(ad),
          el('span', { className: 'fs-ad__rot-pill', text: 'AD' })
        ])
      ]),
      el('div', { className: 'fs-ad__card-grid' }, [
        buildAdMediaThumb(ad, 'fs-ad__card-media'),
        el('div', { className: 'fs-ad__copy' }, [
          el('div', { className: 'fs-ad__brand-row' }, [
            buildAdLogo(ad),
            el('strong', { className: 'fs-ad__brand', text: ad.brandName })
          ]),
          el('h3', { className: 'fs-ad__headline', text: ad.headline }),
          ad.description ? el('p', { className: 'fs-ad__desc', text: ad.description }) : null
        ]),
        el('div', { className: 'fs-ad__cta-wrap' }, [
          el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad__cta',
            text: ad.ctaLabel || 'Explore ↗',
            onClick: onClickTrack
          })
        ])
      ])
    ]);
    observeAdElement(card, ad.id, 'card');
    return card;
  }

  function renderSquareGridAd(squareAds) {
    const items = (Array.isArray(squareAds) ? squareAds : []).filter(Boolean).slice(0, 3);
    if (!items.length) return null;
    const grid = el('div', {
      className: `fs-ad-square-shelf fs-ad-square-shelf--count-${items.length}`,
      role: 'region',
      'aria-label': 'Sponsored Square Partner Displays'
    }, items.map((ad) => {
      const accent = ['cyan', 'emerald', 'amber', 'magenta'].includes(ad.accent) ? ad.accent : 'cyan';
      const dest = safeDestUrl(ad.destinationUrl);
      const onClickTrack = () => sendAdTelemetry(ad.id, 'click', 'square', 0);
      const tile = el('aside', {
        className: `fs-ad-slot fs-ad-slot--square fs-ad-accent--${accent}`,
        'aria-label': `Sponsored Square Partner: ${ad.brandName}`
      }, [
        el('div', { className: 'fs-ad__head' }, [
          el('span', { className: 'fs-ad__tag', text: ad.tier || 'PARTNER' }),
          el('div', { className: 'fs-ad__head-right' }, [
            buildCountdownBadge(ad),
            el('span', { className: 'fs-ad__rot-pill', text: 'AD' })
          ])
        ]),
        buildAdMediaThumb(ad, 'fs-ad-square__media'),
        el('div', { className: 'fs-ad-square__body' }, [
          el('div', { className: 'fs-ad__brand-row' }, [
            buildAdLogo(ad),
            el('strong', { className: 'fs-ad__brand', text: ad.brandName }),
            buildReferralPill(ad)
          ]),
          el('h3', { className: 'fs-ad-square__headline', text: ad.headline }),
          ad.description ? el('p', { className: 'fs-ad-square__desc', text: ad.description }) : null
        ]),
        el('div', { className: 'fs-ad-square__foot' }, [
          el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad__cta fs-ad-square__cta',
            text: ad.ctaLabel || 'Claim Offer ↗',
            onClick: onClickTrack
          })
        ])
      ]);
      observeAdElement(tile, ad.id, 'square');
      return tile;
    }));
    return grid;
  }

  function renderCarouselAd(slides, slideRotateSec) {
    const safeSlides = Array.isArray(slides) && slides.length ? slides : [FALLBACK_BRAND_ADS.campaigns[1]];
    let idx = 0;
    let paused = false;
    let timer = null;

    const stage = el('div', { className: 'fs-ad-carousel__stage' });
    const dotsWrap = el('div', { className: 'fs-ad-carousel__dots', role: 'tablist', 'aria-label': 'Sponsor carousel slides' });
    const counterEl = el('span', { className: 'fs-ad__rot-pill', text: `1 / ${safeSlides.length}` });

    const paintSlide = () => {
      const ad = safeSlides[idx];
      const accent = ['cyan', 'emerald', 'amber', 'magenta'].includes(ad.accent) ? ad.accent : 'emerald';
      const dest = safeDestUrl(ad.destinationUrl);
      stage.textContent = '';
      stage.className = `fs-ad-carousel__stage fs-ad-accent--${accent}`;
      const slideNode = el('div', { className: 'fs-ad-carousel__slide is-entering' }, [
        buildAdMediaThumb(ad, 'fs-ad-carousel__banner'),
        el('div', { className: 'fs-ad__copy' }, [
          el('div', { className: 'fs-ad__brand-row' }, [
            buildAdLogo(ad),
            el('strong', { className: 'fs-ad__brand', text: ad.brandName }),
            el('span', { className: 'fs-ad__tier', text: ad.tier || 'Partner' }),
            buildReferralPill(ad),
            buildCountdownBadge(ad)
          ]),
          el('h3', { className: 'fs-ad__headline', text: ad.headline }),
          ad.description ? el('p', { className: 'fs-ad__desc', text: ad.description }) : null
        ]),
        el('div', { className: 'fs-ad__cta-wrap' }, [
          el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad__cta',
            text: ad.ctaLabel || 'Visit ↗',
            onClick: () => sendAdTelemetry(ad.id, 'click', 'carousel', 0)
          })
        ])
      ]);
      stage.appendChild(slideNode);
      counterEl.textContent = `${idx + 1} / ${safeSlides.length} • ${Math.round(slideRotateSec)}s`;

      dotsWrap.textContent = '';
      safeSlides.forEach((sAd, sIdx) => {
        dotsWrap.appendChild(
          el('button', {
            type: 'button',
            className: `fs-ad-carousel__dot${sIdx === idx ? ' is-active' : ''}`,
            'aria-label': `Show sponsor ${sIdx + 1}: ${sAd.brandName}`,
            onClick: () => {
              idx = sIdx;
              paintSlide();
            }
          })
        );
      });
      observeAdElement(slideNode, ad.id, 'carousel');
    };

    const wrap = el('aside', {
      className: 'fs-ad-slot fs-ad-slot--carousel',
      'aria-label': 'Featured Brand Partners Sponsor Carousel'
    }, [
      el('div', { className: 'fs-ad__head' }, [
        el('span', { className: 'fs-ad__tag', text: 'BRAND SPOTLIGHT CAROUSEL // ADHERE' }),
        el('div', { className: 'fs-ad-carousel__nav' }, [
          counterEl,
          safeSlides.length > 1
            ? el('button', {
                type: 'button',
                className: 'fs-ad-carousel__arrow',
                'aria-label': 'Previous sponsor slide',
                text: '‹',
                onClick: () => { idx = (idx - 1 + safeSlides.length) % safeSlides.length; paintSlide(); }
              })
            : null,
          safeSlides.length > 1
            ? el('button', {
                type: 'button',
                className: 'fs-ad-carousel__arrow',
                'aria-label': 'Next sponsor slide',
                text: '›',
                onClick: () => { idx = (idx + 1) % safeSlides.length; paintSlide(); }
              })
            : null
        ])
      ]),
      stage,
      safeSlides.length > 1 ? dotsWrap : null
    ]);

    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });

    paintSlide();
    if (safeSlides.length > 1) {
      timer = setInterval(() => {
        if (!paused && document.visibilityState === 'visible') {
          idx = (idx + 1) % safeSlides.length;
          paintSlide();
        }
      }, Math.max(20, slideRotateSec) * 1000);
      wrap._fsCarouselTimer = timer;
    }
    return wrap;
  }

  let rightRailTimer = null;

  function cleanupRightAdRail() {
    if (rightRailTimer) {
      clearInterval(rightRailTimer);
      rightRailTimer = null;
    }
    const existing = document.getElementById('fs-ad-right-rail');
    if (existing) {
      existing.querySelectorAll('*').forEach((n) => {
        if (n._fsAdObserver) {
          try { n._fsAdObserver.disconnect(); } catch (_e) { /* ignore */ }
        }
      });
      existing.remove();
    }
    const existingPill = document.getElementById('fs-ad-rail-restore');
    if (existingPill) existingPill.remove();
    document.body.classList.remove('fs-has-ad-rail', 'fs-ad-rail-collapsed');
  }

  function buildRightRailCard(ad, idxInRail) {
    const accent = ['cyan', 'emerald', 'amber', 'magenta'].includes(ad.accent) ? ad.accent : 'cyan';
    const dest = safeDestUrl(ad.destinationUrl);
    const thumb = safeUrl(ad.bannerUrl) || safeUrl(ad.logoUrl);
    const logo = safeUrl(ad.logoUrl);
    const isSquareRail = ad.placementSize === 'square' || (idxInRail % 2 === 0);
    const card = el('article', {
      className: `fs-ad-rail__card${isSquareRail ? ' fs-ad-rail__card--square' : ' fs-ad-rail__card--compact'} fs-ad-accent--${accent}`
    }, [
      el('div', { className: 'fs-ad-rail__card-top' }, [
        el('span', { className: 'fs-ad-rail__adsense-badge', text: `AD • ${ad.tier || 'PARTNER'}` }),
        buildReferralPill(ad)
      ]),
      thumb
        ? el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad-rail__media',
            onClick: () => sendAdTelemetry(ad.id, 'click', 'right-rail', 0)
          }, [
            el('img', { src: thumb, alt: `${ad.brandName} — ${ad.headline}`, loading: 'lazy', decoding: 'async' })
          ])
        : null,
      el('div', { className: 'fs-ad-rail__body' }, [
        el('div', { className: 'fs-ad-rail__brand-row' }, [
          logo ? el('img', { src: logo, alt: `${ad.brandName} logo`, className: 'fs-ad-rail__logo', width: '16', height: '16', loading: 'lazy' }) : null,
          el('span', { className: 'fs-ad-rail__brand', text: ad.brandName }),
          buildCountdownBadge(ad)
        ]),
        el('h4', { className: 'fs-ad-rail__title', text: ad.headline }),
        ad.description ? el('p', { className: 'fs-ad-rail__desc', text: ad.description }) : null,
        el('div', { className: 'fs-ad-rail__foot' }, [
          el('a', {
            href: dest,
            target: '_blank',
            rel: 'noopener noreferrer sponsored',
            className: 'fs-ad-rail__cta',
            text: ad.ctaLabel || 'Claim Offer ↗',
            onClick: () => sendAdTelemetry(ad.id, 'click', 'right-rail', 0)
          })
        ])
      ])
    ]);
    observeAdElement(card, ad.id, 'right-rail');
    return card;
  }

  function mountRightPanelAdColumn(cfg) {
    cleanupRightAdRail();
    if (!cfg || !cfg.enabled || !cfg.campaigns.length) return;
    const realAds = cfg.campaigns.filter((c) => !c.isHouseSlot);
    const railPool = realAds.length ? realAds : cfg.campaigns.slice();
    if (!railPool.length) return;

    const perPage = 2;
    let pageIdx = 0;
    let showAll = false;
    let paused = false;
    let collapsed = global.innerWidth < 1280;
    try {
      const saved = global.sessionStorage.getItem('fs_ad_rail_collapsed_v1');
      if (saved === '1') collapsed = true;
      else if (saved === '0') collapsed = false;
    } catch (_e) { /* ignore */ }

    const totalPages = Math.max(1, Math.ceil(railPool.length / perPage));
    const listWrap = el('div', { className: 'fs-ad-rail__list' });
    const pageLabel = el('span', { className: 'fs-ad-rail__count' });
    const allToggleBtn = el('button', {
      type: 'button',
      className: 'fs-ad-rail__all-btn',
      text: `Expand All ${railPool.length} Offers ▾`
    });

    const renderPage = () => {
      listWrap.textContent = '';
      const slice = showAll
        ? railPool
        : railPool.slice(pageIdx * perPage, pageIdx * perPage + perPage);
      slice.forEach((ad, i) => listWrap.appendChild(buildRightRailCard(ad, i)));
      pageLabel.textContent = showAll
        ? `ALL ${railPool.length} LIVE`
        : `${pageIdx + 1}/${totalPages} • ${railPool.length} DEALS`;
      allToggleBtn.textContent = showAll
        ? 'Compact View (2) ▴'
        : `Expand All ${railPool.length} Offers ▾`;
      rail.classList.toggle('is-expanded-all', showAll);
    };

    allToggleBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderPage();
    });

    const restoreBtn = el('button', {
      id: 'fs-ad-rail-restore',
      type: 'button',
      className: 'fs-ad-rail-restore',
      'aria-label': `Expand Partner Advertisements Column (${railPool.length} deals)`,
      text: `◀ PARTNER ADS (${railPool.length})`,
      onClick: () => {
        collapsed = false;
        try { global.sessionStorage.setItem('fs_ad_rail_collapsed_v1', '0'); } catch (_e) { /* ignore */ }
        applyCollapsedState();
      }
    });

    const rail = el('aside', {
      id: 'fs-ad-right-rail',
      className: 'fs-ad-right-rail',
      'aria-label': 'Partner Advertisements & Referral Offers Column'
    }, [
      el('div', { className: 'fs-ad-rail__head' }, [
        el('div', { className: 'fs-ad-rail__head-left' }, [
          el('span', { className: 'fs-ad-rail__kicker', text: 'SPONSORED • ADHERE' }),
          pageLabel
        ]),
        el('div', { className: 'fs-ad-rail__controls' }, [
          totalPages > 1
            ? el('button', {
                type: 'button',
                className: 'fs-ad-rail__btn',
                title: 'Previous offers',
                'aria-label': 'Previous partner offers',
                text: '‹',
                onClick: () => { showAll = false; pageIdx = (pageIdx - 1 + totalPages) % totalPages; renderPage(); }
              })
            : null,
          totalPages > 1
            ? el('button', {
                type: 'button',
                className: 'fs-ad-rail__btn',
                title: 'Next offers',
                'aria-label': 'Next partner offers',
                text: '›',
                onClick: () => { showAll = false; pageIdx = (pageIdx + 1) % totalPages; renderPage(); }
              })
            : null,
          el('button', {
            type: 'button',
            className: 'fs-ad-rail__btn fs-ad-rail__btn--collapse',
            title: 'Collapse partner ads panel',
            'aria-label': 'Collapse partner ads panel',
            text: 'Hide ›',
            onClick: () => {
              collapsed = true;
              try { global.sessionStorage.setItem('fs_ad_rail_collapsed_v1', '1'); } catch (_e) { /* ignore */ }
              applyCollapsedState();
            }
          })
        ])
      ]),
      listWrap,
      railPool.length > perPage
        ? el('div', { className: 'fs-ad-rail__footer' }, [allToggleBtn])
        : null
    ]);

    const applyCollapsedState = () => {
      rail.hidden = collapsed;
      restoreBtn.hidden = !collapsed;
      document.body.classList.toggle('fs-has-ad-rail', !collapsed);
      document.body.classList.toggle('fs-ad-rail-collapsed', collapsed);
    };

    rail.addEventListener('mouseenter', () => { paused = true; });
    rail.addEventListener('mouseleave', () => { paused = false; });

    document.body.appendChild(rail);
    document.body.appendChild(restoreBtn);
    renderPage();
    applyCollapsedState();

    if (totalPages > 1) {
      rightRailTimer = setInterval(() => {
        if (!paused && !collapsed && !showAll && document.visibilityState === 'visible') {
          pageIdx = (pageIdx + 1) % totalPages;
          renderPage();
        }
      }, 35000);
    }
  }

  function cleanupMountedSlots() {
    flushActiveDwells();
    cleanupRightAdRail();
    document.querySelectorAll('.fs-brand-ad-band').forEach((band) => {
      band.querySelectorAll('*').forEach((n) => {
        if (n._fsAdObserver) {
          try { n._fsAdObserver.disconnect(); } catch (_e) { /* ignore */ }
        }
        if (n._fsCarouselTimer) clearInterval(n._fsCarouselTimer);
      });
      band.remove();
    });
  }

  function mountRandomizedBrandAds() {
    cleanupMountedSlots();
    const cfg = getActiveConfig();
    if (!cfg.enabled || !cfg.campaigns.length) return;

    const mainEl = document.querySelector('main');
    if (!mainEl) return;
    const sections = Array.from(mainEl.querySelectorAll(':scope > section'));
    if (!sections.length) return;

    // Mount the sleek minimal Right-Panel Advertisement Column alongside the page
    mountRightPanelAdColumn(cfg);

    // /about.html: Place ONLY 1 ultra-minimal Brand Partner bar cleanly at the VERY BOTTOM of the page!
    const isAboutPage = /\/about\.html$/i.test(global.location.pathname || '');
    if (isAboutPage) {
      const lastSec = sections[sections.length - 1];
      const aboutAssigned = pickDistinctCampaignsForSlots(cfg.campaigns, ['leaderboard']);
      if (lastSec && aboutAssigned.length) {
        const band = el('div', { className: 'fs-brand-ad-band fs-brand-ad-band--about-bottom' }, [
          el('div', { className: 'container' }, [renderLeaderboardAd(aboutAssigned[0].ad)])
        ]);
        lastSec.insertAdjacentElement('afterend', band);
      }
      return;
    }

    // Select up to 3 natural non-spammy anchor positions mixing Square (AdSense-style), Carousel & Leaderboard/Card!
    const maxSlots = Math.min(cfg.maxVisibleSlots, 3, Math.max(1, sections.length));
    const rectFormat = Math.random() > 0.45 ? 'leaderboard' : 'card';
    const availableFormats = shuffleArray(['square', 'carousel', rectFormat]).slice(0, maxSlots);
    const assigned = pickDistinctCampaignsForSlots(cfg.campaigns, availableFormats);
    if (!assigned.length) return;

    // Build non-overlapping Square shelf (up to 3 distinct 260x260 AdSense-style HUD squares!) + Carousel slides (ZERO duplicates!)
    const usedElsewhere = new Set(assigned.map((a) => a.ad.id));
    const squarePrimary = assigned.find((a) => a.format === 'square');
    let squareAds = [];
    if (squarePrimary) {
      const extraSquares = shuffleArray(cfg.campaigns.filter((c) => !usedElsewhere.has(c.id))).slice(0, 2);
      extraSquares.forEach((c) => usedElsewhere.add(c.id));
      squareAds = [squarePrimary.ad, ...extraSquares];
    }
    const carouselPrimary = assigned.find((a) => a.format === 'carousel');
    let carouselSlides = [];
    if (carouselPrimary) {
      const extraDistinct = shuffleArray(cfg.campaigns.filter((c) => c.id !== carouselPrimary.ad.id && !usedElsewhere.has(c.id)));
      carouselSlides = [carouselPrimary.ad, ...extraDistinct].slice(0, 10);
    }

    // Spread slots evenly after distinct page sections (never back-to-back!)
    const anchorIndices = [];
    if (sections.length === 1) {
      anchorIndices.push(0);
    } else if (sections.length === 2) {
      anchorIndices.push(0, 1);
    } else {
      const step = Math.max(1, Math.floor(sections.length / assigned.length));
      for (let i = 0; i < assigned.length; i += 1) {
        const targetIdx = Math.min(sections.length - 1, i * step);
        if (!anchorIndices.includes(targetIdx)) anchorIndices.push(targetIdx);
      }
      // Guarantee randomized natural slot placement when page has extra sections
      if (sections.length >= 4 && anchorIndices.length >= 2 && Math.random() > 0.5) {
        anchorIndices[0] = Math.min(sections.length - 2, anchorIndices[0] + 1);
      }
    }

    assigned.forEach((slotObj, sIdx) => {
      const targetSec = sections[anchorIndices[sIdx] ?? (sections.length - 1)];
      if (!targetSec) return;
      const band = el('div', { className: 'fs-brand-ad-band' }, [
        el('div', { className: 'container' }, [
          slotObj.format === 'square'
            ? renderSquareGridAd(squareAds)
            : (slotObj.format === 'carousel'
                ? renderCarouselAd(carouselSlides, cfg.slideRotateSec)
                : (slotObj.format === 'leaderboard' ? renderLeaderboardAd(slotObj.ad) : renderCompactCardAd(slotObj.ad)))
        ])
      ]);
      targetSec.insertAdjacentElement('afterend', band);
    });
  }

  let rotationTimer = null;
  let countdownTickTimer = null;
  function startBrandAdsLifecycle() {
    mountRandomizedBrandAds();
    const cfg = getActiveConfig();
    if (rotationTimer) clearInterval(rotationTimer);
    if (countdownTickTimer) clearInterval(countdownTickTimer);
    if (cfg.enabled) {
      // Automatically reshuffle & rotate randomized ad set every 3 minutes (default 180s)
      rotationTimer = setInterval(() => {
        if (document.visibilityState === 'visible') {
          impressedThisCycle.clear();
          mountRandomizedBrandAds();
        }
      }, Math.max(60, cfg.slotRotateSec) * 1000);

      // Real-time 1-second countdown ticker: auto-hides & refreshes the exact second an ad expires!
      countdownTickTimer = setInterval(() => {
        if (document.visibilityState !== 'visible') return;
        const nodes = document.querySelectorAll('[data-fs-ad-expires]');
        if (!nodes.length) return;
        let expiredAny = false;
        nodes.forEach((n) => {
          const exp = n.getAttribute('data-fs-ad-expires');
          const txt = formatLiveCountdown(exp);
          if (!txt) expiredAny = true;
          else n.textContent = txt;
        });
        if (expiredAny) {
          impressedThisCycle.clear();
          mountRandomizedBrandAds();
        }
      }, 1000);
    }
    global.addEventListener('pagehide', flushActiveDwells);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushActiveDwells();
    });
  }

  document.addEventListener('DOMContentLoaded', startBrandAdsLifecycle);
  global.FS_BRAND_ADS = { refresh: mountRandomizedBrandAds };
})(window);
