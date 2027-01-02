/* ============================================================================
 * FuturisticSoftwares — WordPress-Style Real-Time Cyber & Tech News Engine (v2.2)
 * Strictly DOM-safe (zero innerHTML, CSP-enforced, HTTPS/relative URL guarded)
 * Features:
 * - 100% Own-Brand Editorial Experience (Zero external news publisher links!)
 * - Full-Face Portrait Framing (blurred studio backdrop + object-fit: contain —
 *   NEVER half-face cropped!) across Hero, Grid Cards, Stream & Article Reader
 * - Full Date + Exact Time + Live Relative Age badges on every card & reader
 * - Structured long-form article rendering (## Headings, - Bullet checklists, Intel Strip)
 * - Continue Reading related articles + Randomized Suggested Partner Ads inside
 *   every opened article (shuffled Seeed Studio & Hostinger official referral cards)
 * - Silent 5-minute background live feed sync (zero manual refresh needed)
 * ============================================================================ */
(function initNewsApp(global) {
  'use strict';

  const FALLBACK_POSTS = [
    {
      id: 'news-fallback-1',
      slug: 'ransomware-double-extortion-defense-architecture-2026',
      title: 'How Modern Ransomware Syndicates Exploit Exposed Edge Appliances — And the 4-Layer Defense That Stops Them',
      category: 'Cyber Attacks',
      status: 'published',
      featured: true,
      author: 'WhiteHatDev // FuturisticSoftwares',
      publishedAt: '2026-12-30T12:30:00Z',
      readTime: '6 min read',
      coverImage: 'assets/uploads/news-media/cyberwarfare.jpg',
      coverIsPortrait: false,
      excerpt: 'Unpatched VPN gateways, stale edge proxies, and flat internal VLANs remain the #1 initial access vector for organized ransomware operators.',
      content: 'Across enterprise and public-sector incident-response telemetry, initial access brokers continue to target exposed edge appliances within hours of CVE publication.\n\n## Defensive 4-Layer Architecture\n\nEffective resilience requires default-deny egress controls, immutable offline backups, continuous passive exposure auditing, and SHA-256 evidence preservation.',
      tags: ['Ransomware', 'Incident Response', 'Blue Team']
    }
  ];

  const state = {
    category: 'all',
    tag: '',
    search: '',
    template: '',
    tickerIdx: 0,
    tickerTimer: null,
    livePollTimer: null
  };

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

  function safeImg(src) {
    const s = String(src || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^assets\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(s)) return s;
    return 'assets/uploads/news-media/cyberwarfare.jpg';
  }

  function safeHref(url) {
    const s = String(url || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    return '';
  }

  function formatDateTime(iso) {
    const d = new Date(iso || Date.now());
    if (Number.isNaN(d.getTime())) return 'Recent';
    const datePart = d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    const timePart = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return `${datePart} • ${timePart}`;
  }

  function formatRelativeAge(iso) {
    const ms = Date.parse(iso || '');
    if (!Number.isFinite(ms)) return '';
    const diffSec = Math.floor((Date.now() - ms) / 1000);
    if (diffSec < 0) return 'Today';
    if (diffSec < 90) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    const days = Math.floor(diffSec / 86400);
    if (days <= 14) return `${days}d ago`;
    return '';
  }

  function catBadgeClass(cat) {
    const low = String(cat || '').toLowerCase();
    if (low.includes('crime')) return 'wp-post-cat wp-post-cat--crime';
    if (low.includes('attack') || low.includes('zero-day')) return 'wp-post-cat wp-post-cat--attack';
    if (low.includes('leader')) return 'wp-post-cat wp-post-cat--leader';
    if (low.includes('micro')) return 'wp-post-cat wp-post-cat--micro';
    return 'wp-post-cat';
  }

  /* Builds crisp media frame: full-face blurred-studio portrait frame for portraits, crisp cover for landscapes! */
  function buildCoverMediaNodes(post, imgSrc, loadingMode, extraOverlayNodes) {
    const altText = post.matchedEntity ? `${post.matchedEntity} — ${post.title}` : post.title;
    const nodes = [];
    if (post.coverIsPortrait) {
      nodes.push(el('img', {
        src: imgSrc,
        alt: '',
        'aria-hidden': 'true',
        className: 'wp-portrait-bg',
        loading: loadingMode,
        decoding: 'async'
      }));
      nodes.push(el('img', {
        src: imgSrc,
        alt: altText,
        className: 'wp-portrait-fg',
        loading: loadingMode,
        decoding: 'async'
      }));
    } else {
      nodes.push(el('img', {
        src: imgSrc,
        alt: altText,
        loading: loadingMode,
        decoding: 'async'
      }));
    }
    if (Array.isArray(extraOverlayNodes)) {
      extraOverlayNodes.forEach((n) => { if (n) nodes.push(n); });
    }
    return nodes;
  }

  function getNewsData() {
    const pub = global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.newsBlog;
    const evergreenFeed = global.FS_EVERGREEN_TUTORIALS && Array.isArray(global.FS_EVERGREEN_TUTORIALS.posts)
      ? global.FS_EVERGREEN_TUTORIALS.posts
      : [];
    const autoFeed = global.FS_AUTO_NEWS_FEED && Array.isArray(global.FS_AUTO_NEWS_FEED.posts)
      ? global.FS_AUTO_NEWS_FEED.posts
      : [];
    const manualPosts = (pub && Array.isArray(pub.posts) ? pub.posts : FALLBACK_POSTS)
      .filter((p) => p && p.status !== 'draft');

    const seen = new Set();
    const merged = [];
    const pushPost = (p) => {
      if (!p || p.status === 'draft' || !p.title) return;
      const slugVal = String(p.slug || p.id || p.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);
      if (!slugVal || seen.has(slugVal)) return;
      seen.add(slugVal);
      merged.push({ ...p, slug: slugVal, pageUrl: `news/${slugVal}.html` });
    };
    evergreenFeed.forEach(pushPost);
    autoFeed.forEach(pushPost);
    manualPosts.forEach(pushPost);
    merged.sort((a, b) => Date.parse(b.publishedAt || b.createdAt || 0) - Date.parse(a.publishedAt || a.createdAt || 0));

    const catSet = new Set([
      'Linux Tutorials',
      'Tool Guides',
      'AI Security',
      'Future Tech',
      ...((pub && Array.isArray(pub.categories) && pub.categories.length)
        ? pub.categories
        : ['Tech Leaders', 'Cyber Attacks', 'Cyber Crime', 'Zero-Day & Advisories', 'AI & Software', 'Tech News', 'Micro-Blog'])
    ]);
    merged.forEach((p) => { if (p.category) catSet.add(p.category); });

    return {
      settings: (pub && pub.settings) || {
        headline: 'Defensive Linux Tutorials, Cyber Attacks & Tech Intelligence',
        subheadline: 'Original hands-on Linux hardening tutorials, ethical tool comparisons, AI security engineering, and hourly real-time cyber threat briefings.',
        template: 'magazine',
        showBreakingTicker: true,
        authorName: 'WhiteHatDev (Cabin Castle) | FuturisticSoftwares',
        authorBio: 'Lead white-hat security developer, Linux systems architect & digital forensics engineer behind CyberDeckOS and CYBERNOTES.'
      },
      categories: [...catSet],
      posts: merged,
      autoCount: autoFeed.length,
      evergreenCount: evergreenFeed.length,
      autoUpdatedAt: global.FS_AUTO_NEWS_FEED?.updatedAt || ''
    };
  }

  async function refreshLiveAutoFeedZeroCache() {
    try {
      const resp = await fetch(`assets/data/news-auto-feed.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && Array.isArray(data.posts)) {
        const prevTop = global.FS_AUTO_NEWS_FEED?.posts?.[0]?.id || '';
        const nextTop = data.posts?.[0]?.id || '';
        const prevLen = global.FS_AUTO_NEWS_FEED?.posts?.length || 0;
        global.FS_AUTO_NEWS_FEED = data;
        if (nextTop !== prevTop || data.posts.length !== prevLen) {
          renderAll();
        }
      }
    } catch (_e) { /* bundled JS fallback already rendered */ }
  }

  /* ---------- Randomized Suggested Partner Ads Engine (Shown at Bottom of Opened Articles) ---------- */

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function trackAdEvent(adId, eventType) {
    try {
      if (!adId || typeof fetch !== 'function') return;
      const payload = JSON.stringify({
        adId: String(adId),
        event: eventType,
        page: 'news-reader',
        ts: new Date().toISOString()
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/public/ad-event', new Blob([payload], { type: 'application/json' }));
      } else {
        fetch('/api/public/ad-event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(() => {});
      }
    } catch (_e) { /* non-fatal */ }
  }

  function pickRandomizedArticleAds(count = 2) {
    const raw = (global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.brandAds && Array.isArray(global.FS_CMS_PUBLISHED.brandAds.campaigns))
      ? global.FS_CMS_PUBLISHED.brandAds.campaigns
      : [];

    const active = raw.filter((c) => {
      if (!c || c.status !== 'active' || c.hidden === true || c.isHouseSlot === true) return false;
      if (!safeHref(c.destinationUrl)) return false;
      if (c.countdownEnabled && c.expiresAt) {
        const exp = Date.parse(c.expiresAt);
        if (Number.isFinite(exp) && Date.now() >= exp) return false;
      }
      return true;
    });

    if (!active.length) return [];

    const seeedPool = shuffleArray(active.filter((c) => /seeed/i.test(String(c.brandName || ''))));
    const hostingerPool = shuffleArray(active.filter((c) => /hostinger/i.test(String(c.brandName || ''))));
    const otherPool = shuffleArray(active.filter((c) => !/seeed|hostinger/i.test(String(c.brandName || ''))));

    const picked = [];
    const usedIds = new Set();
    const takeFrom = (pool) => {
      for (const item of pool) {
        if (!usedIds.has(item.id)) {
          usedIds.add(item.id);
          picked.push(item);
          return true;
        }
      }
      return false;
    };

    if (Math.random() < 0.5) {
      takeFrom(seeedPool);
      takeFrom(hostingerPool);
    } else {
      takeFrom(hostingerPool);
      takeFrom(seeedPool);
    }
    const remainder = shuffleArray([...seeedPool, ...hostingerPool, ...otherPool]);
    while (picked.length < count && remainder.length) {
      const next = remainder.shift();
      if (next && !usedIds.has(next.id)) {
        usedIds.add(next.id);
        picked.push(next);
      }
    }
    return picked.slice(0, count);
  }

  function buildSuggestedAdsSection() {
    const ads = pickRandomizedArticleAds(2);
    if (!ads.length) return null;

    const grid = el('div', { className: 'wp-reader-ads__grid' });
    ads.forEach((ad) => {
      const dest = safeHref(ad.destinationUrl);
      const imgSrc = safeImg(ad.bannerUrl || ad.logoUrl);
      const card = el('a', {
        href: dest,
        target: '_blank',
        rel: 'noopener noreferrer sponsored',
        className: 'wp-reader-ad-card',
        onClick: () => trackAdEvent(ad.id, 'click')
      }, [
        el('div', { className: 'wp-reader-ad-card__media' }, [
          el('img', { src: imgSrc, alt: ad.headline || ad.brandName || 'Partner Offer', loading: 'lazy', decoding: 'async' }),
          el('span', { className: 'wp-reader-ad-card__pill', text: ad.tier || 'PARTNER AD' })
        ]),
        el('div', { className: 'wp-reader-ad-card__body' }, [
          el('div', { className: 'wp-reader-ad-card__meta' }, [
            el('span', { className: 'wp-reader-ad-card__brand', text: ad.brandName || 'Official Partner' }),
            ad.referralBadge ? el('span', { className: 'wp-reader-ad-card__ref', text: ad.referralBadge }) : null
          ]),
          el('h4', { className: 'wp-reader-ad-card__title', text: ad.headline || ad.brandName || 'Official Offer' }),
          el('p', { className: 'wp-reader-ad-card__desc', text: String(ad.description || '').slice(0, 145) }),
          el('span', { className: 'wp-reader-ad-card__cta', text: ad.ctaLabel || 'Explore Offer ↗' })
        ])
      ]);
      grid.appendChild(card);
    });

    return el('section', { className: 'wp-reader-ads', 'aria-label': 'Recommended Partner Offers' }, [
      el('div', { className: 'wp-reader-ads__head' }, [
        el('span', { className: 'wp-reader-ads__kicker', text: 'RECOMMENDED FOR YOU // OFFICIAL PARTNER OFFERS' }),
        el('span', { className: 'wp-reader-ads__tag', text: 'SPONSORED • ROTATING' })
      ]),
      grid
    ]);
  }

  /* ---------- Structured Rich Article Body Renderer (Zero innerHTML) ---------- */

  function renderStructuredArticleBody(post) {
    const contentDiv = el('div', { className: 'wp-reader__content' });
    const raw = String(post.content || post.excerpt || '').replace(/\r\n/g, '\n').trim();
    const codeRe = /```[a-z0-9_-]*\n([\s\S]*?)```/gi;
    let lastIdx = 0;
    let match;
    let hasHeading = false;
    let blockCount = 0;

    const pushProse = (seg) => {
      const blocks = seg.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);
      blocks.forEach((blk) => {
        blockCount += 1;
        if (blk.startsWith('## ')) {
          hasHeading = true;
          contentDiv.appendChild(el('h3', { className: 'wp-reader__h3', text: blk.replace(/^##\s+/, '') }));
          return;
        }
        if (blk.startsWith('### ')) {
          contentDiv.appendChild(el('h4', { className: 'wp-reader__h4', text: blk.replace(/^###\s+/, '') }));
          return;
        }
        const lines = blk.split(/\n/).map((l) => l.trim()).filter(Boolean);
        const isBulletList = lines.length > 0 && lines.every((l) => /^[-•*]\s+/.test(l));
        if (isBulletList) {
          const ul = el('ul', { className: 'wp-reader__list' });
          lines.forEach((l) => {
            ul.appendChild(el('li', { text: l.replace(/^[-•*]\s+/, '') }));
          });
          contentDiv.appendChild(ul);
          return;
        }
        contentDiv.appendChild(el('p', { text: blk }));
      });
    };

    while ((match = codeRe.exec(raw)) !== null) {
      if (match.index > lastIdx) pushProse(raw.slice(lastIdx, match.index));
      const pre = el('pre', { className: 'wp-reader__code', tabindex: '0', role: 'region', 'aria-label': 'Code example' }, [
        el('code', { text: match[1].replace(/\n$/, '') })
      ]);
      contentDiv.appendChild(pre);
      lastIdx = codeRe.lastIndex;
    }
    if (lastIdx < raw.length) pushProse(raw.slice(lastIdx));

    if (!hasHeading && blockCount <= 3) {
      contentDiv.appendChild(el('h3', { className: 'wp-reader__h3', text: 'Key Operational Takeaways' }));
      const ul = el('ul', { className: 'wp-reader__list' }, [
        el('li', { text: `Primary Focus: ${post.category || 'Technology & Security'} — tagged across ${(post.tags || ['FuturisticSoftwares']).slice(0, 4).join(', ')}.` }),
        el('li', { text: 'Apply defense-in-depth engineering principles: verify software checksums, enforce least-privilege controls, and monitor telemetry continuously.' }),
        el('li', { text: 'Open the permanent standalone URL below to bookmark or share this FuturisticSoftwares technical briefing.' })
      ]);
      contentDiv.appendChild(ul);
    }

    return contentDiv;
  }

  function buildRelatedDispatches(currentPost, allPosts) {
    const others = (allPosts || []).filter((p) => p && p.id !== currentPost.id);
    if (!others.length) return null;
    const sameCat = others.filter((p) => p.category === currentPost.category);
    const diffCat = others.filter((p) => p.category !== currentPost.category);
    const picks = [...sameCat.slice(0, 2), ...diffCat].slice(0, 3);
    if (!picks.length) return null;

    const list = el('div', { className: 'wp-reader-related__grid' });
    picks.forEach((p) => {
      list.appendChild(
        el('button', {
          type: 'button',
          className: 'wp-reader-related__card',
          onClick: () => openArticleReader(p)
        }, [
          el('span', { className: catBadgeClass(p.category), text: p.category || 'News' }),
          el('strong', { className: 'wp-reader-related__title', text: p.title }),
          el('span', { className: 'wp-reader-related__time', text: formatDateTime(p.publishedAt) })
        ])
      );
    });

    return el('section', { className: 'wp-reader-related', 'aria-label': 'Continue Reading' }, [
      el('div', { className: 'wp-reader-related__head', text: 'CONTINUE READING // RELATED DISPATCHES' }),
      list
    ]);
  }

  function openArticleReader(post) {
    const dlg = document.getElementById('wp-reader-dialog');
    const bodyMount = document.getElementById('wp-reader-body');
    const headTag = document.getElementById('wp-reader-cat');
    if (!dlg || !bodyMount || !post) return;

    const allPosts = getNewsData().posts;
    const relAge = formatRelativeAge(post.publishedAt);
    if (headTag) {
      headTag.textContent = `${String(post.category || 'NEWS').toUpperCase()} // ${formatDateTime(post.publishedAt)}${relAge ? ` (${relAge})` : ''}`;
    }
    bodyMount.textContent = '';

    const cover = safeImg(post.coverImage);
    if (cover) {
      const stage = el(
        'div',
        { className: `wp-reader__media-stage${post.coverIsPortrait ? ' wp-media--portrait' : ''}` },
        buildCoverMediaNodes(post, cover, 'eager', [])
      );
      const fig = el('figure', { className: 'wp-reader__figure' }, [
        stage,
        post.imageCredit
          ? el('figcaption', { className: 'wp-reader__credit', text: post.imageCredit })
          : null
      ]);
      bodyMount.appendChild(fig);
    }

    bodyMount.appendChild(
      el('div', { className: 'wp-post-meta' }, [
        el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
        post.matchedEntity ? el('span', { className: 'wp-entity-chip', text: post.matchedEntity }) : null,
        el('span', { text: `By ${post.author || 'WhiteHatDev // FuturisticSoftwares'}` }),
        el('span', { text: `• ${formatDateTime(post.publishedAt)}`, title: post.publishedAt || '' }),
        relAge ? el('span', { className: 'wp-age-pill', text: relAge }) : null,
        el('span', { text: `• ${post.readTime || '4 min read'}` })
      ])
    );

    bodyMount.appendChild(el('h2', { className: 'wp-reader__title', text: post.title }));

    // Quick Intel Summary Strip (100% Own-Brand Desk — zero external publisher names!)
    const intelItems = [
      ['PUBLISHED', formatDateTime(post.publishedAt)],
      ['NICHE', post.category || 'Tech News'],
      post.matchedEntity ? ['SUBJECT', post.matchedEntity] : null,
      ['DESK', 'FuturisticSoftwares Editorial'],
      ['READ TIME', post.readTime || '4 min read']
    ].filter(Boolean);
    const intelBar = el('div', { className: 'wp-reader-intel' });
    intelItems.forEach(([k, v]) => {
      intelBar.appendChild(
        el('div', { className: 'wp-reader-intel__cell' }, [
          el('span', { className: 'wp-reader-intel__k', text: k }),
          el('strong', { className: 'wp-reader-intel__v', text: v })
        ])
      );
    });
    bodyMount.appendChild(intelBar);

    // Rich structured article content (headings, paragraphs, checklists)
    bodyMount.appendChild(renderStructuredArticleBody(post));

    const tags = Array.isArray(post.tags) ? post.tags : [];
    if (tags.length) {
      const tagBar = el('div', { className: 'wp-tags-row mt-md' });
      tags.forEach((t) => {
        tagBar.appendChild(
          el('button', {
            type: 'button',
            className: 'wp-tag-pill',
            text: `#${t}`,
            onClick: () => {
              state.tag = t;
              state.category = 'all';
              if (dlg.open) dlg.close();
              renderAll();
            }
          })
        );
      });
      bodyMount.appendChild(tagBar);
    }

    // Strictly on-site actions + Standalone Permanent URL (Zero external news publisher redirects!)
    const permanentPath = post.pageUrl || `news/${encodeURIComponent(post.slug || post.id)}.html`;
    const actions = el('div', { className: 'hud-btn-row mt-md' }, [
      el('a', {
        href: permanentPath,
        className: 'hud-btn hud-btn--primary hud-btn--sm',
        text: 'Open Standalone Article Page →'
      }),
      el('button', {
        type: 'button',
        className: 'hud-btn hud-btn--ghost hud-btn--sm',
        text: 'Copy Permanent URL',
        onClick: () => {
          const shareUrl = `${global.location.origin}/${permanentPath.replace(/^\/+/, '')}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).catch(() => {});
          }
          if (global.FS_HUD && global.FS_HUD.showToast) {
            global.FS_HUD.showToast('Permanent article URL copied to clipboard!');
          }
        }
      }),
      el('a', {
        href: 'terminal.html',
        className: 'hud-btn hud-btn--ghost hud-btn--sm',
        text: '100-Quest CTF Lab →'
      })
    ]);
    bodyMount.appendChild(actions);

    const relatedSec = buildRelatedDispatches(post, allPosts);
    if (relatedSec) bodyMount.appendChild(relatedSec);

    const adsSec = buildSuggestedAdsSection();
    if (adsSec) bodyMount.appendChild(adsSec);

    const scrollWrap = dlg.querySelector('.wp-reader__scroll');
    if (scrollWrap) scrollWrap.scrollTop = 0;

    try {
      global.history.replaceState(null, '', `#post=${encodeURIComponent(post.slug || post.id)}`);
    } catch (_e) { /* ignore */ }

    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function renderBreakingTicker(posts, showTicker) {
    const wrap = document.getElementById('wp-ticker-wrap');
    const btn = document.getElementById('wp-ticker-headline');
    if (!wrap || !btn) return;
    if (!showTicker || !posts.length) {
      wrap.setAttribute('hidden', '');
      return;
    }
    wrap.removeAttribute('hidden');
    const paint = () => {
      const p = posts[state.tickerIdx % posts.length];
      if (!p) return;
      const age = formatRelativeAge(p.publishedAt);
      btn.textContent = `[${p.category || 'NEWS'}${age ? ` • ${age}` : ''}] ${p.title}`;
      btn.onclick = () => openArticleReader(p);
    };
    paint();
    const prevBtn = document.getElementById('wp-ticker-prev');
    const nextBtn = document.getElementById('wp-ticker-next');
    if (prevBtn) {
      prevBtn.onclick = () => {
        state.tickerIdx = (state.tickerIdx - 1 + posts.length) % posts.length;
        paint();
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        state.tickerIdx = (state.tickerIdx + 1) % posts.length;
        paint();
      };
    }
    if (state.tickerTimer) clearInterval(state.tickerTimer);
    if (posts.length > 1) {
      state.tickerTimer = setInterval(() => {
        if (document.visibilityState === 'visible') {
          state.tickerIdx = (state.tickerIdx + 1) % posts.length;
          paint();
        }
      }, 6500);
    }
  }

  function renderHeroCard(post) {
    const img = safeImg(post.coverImage);
    const relAge = formatRelativeAge(post.publishedAt);
    return el('article', { className: 'wp-hero-post' }, [
      el(
        'div',
        {
          className: `wp-hero-post__media${post.coverIsPortrait ? ' wp-media--portrait' : ''}`,
          onClick: () => openArticleReader(post)
        },
        buildCoverMediaNodes(post, img, 'eager', [
          el('span', { className: 'wp-hero-post__badge', text: `LATEST LEAD // ${post.category || 'NEWS'}` }),
          post.matchedEntity ? el('span', { className: 'wp-media-entity-badge', text: post.matchedEntity }) : null
        ])
      ),
      el('div', { className: 'wp-hero-post__body' }, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
          el('span', { text: formatDateTime(post.publishedAt), title: post.publishedAt || '' }),
          relAge ? el('span', { className: 'wp-age-pill', text: relAge }) : null
        ]),
        el('h2', { className: 'wp-hero-post__title' }, [
          el('a', { href: post.pageUrl || `news/${post.slug}.html`, text: post.title })
        ]),
        el('p', { className: 'wp-hero-post__excerpt', text: post.excerpt || '' }),
        Array.isArray(post.tags) && post.tags.length
          ? el('div', { className: 'wp-tags-row' }, post.tags.slice(0, 4).map((t) =>
              el('button', {
                type: 'button',
                className: 'wp-tag-pill',
                text: `#${t}`,
                onClick: () => { state.tag = t; state.category = 'all'; renderAll(); }
              })
            ))
          : null,
        el('div', { className: 'wp-hero-post__foot' }, [
          el('span', { className: 'wp-post-meta', text: `WhiteHatDev Editorial • ${post.readTime || '5 min read'}` }),
          el('div', { className: 'hud-btn-row' }, [
            el('a', { href: post.pageUrl || `news/${post.slug}.html`, className: 'wp-read-btn', text: 'Full Page →' }),
            el('button', { type: 'button', className: 'wp-read-btn', text: 'Quick Read', onClick: () => openArticleReader(post) })
          ])
        ])
      ])
    ]);
  }

  function renderArticleCard(post) {
    const img = safeImg(post.coverImage);
    const relAge = formatRelativeAge(post.publishedAt);
    return el('article', { className: 'wp-card' }, [
      el(
        'div',
        {
          className: `wp-card__media${post.coverIsPortrait ? ' wp-media--portrait' : ''}`,
          onClick: () => openArticleReader(post)
        },
        buildCoverMediaNodes(post, img, 'lazy', [
          post.matchedEntity ? el('span', { className: 'wp-media-entity-badge', text: post.matchedEntity }) : null
        ])
      ),
      el('div', { className: 'wp-card__body' }, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
          el('span', { text: formatDateTime(post.publishedAt), title: post.publishedAt || '' }),
          relAge ? el('span', { className: 'wp-age-pill', text: relAge }) : null
        ]),
        el('h3', { className: 'wp-card__title' }, [
          el('a', { href: post.pageUrl || `news/${post.slug}.html`, text: post.title })
        ]),
        el('p', { className: 'wp-card__excerpt', text: post.excerpt || '' }),
        el('div', { className: 'wp-card__foot' }, [
          el('span', { text: `${post.readTime || '5 min read'}` }),
          el('div', { className: 'hud-btn-row' }, [
            el('a', { href: post.pageUrl || `news/${post.slug}.html`, className: 'wp-read-link', text: 'Open →' }),
            el('button', { type: 'button', className: 'wp-read-btn', text: 'Quick Read', onClick: () => openArticleReader(post) })
          ])
        ])
      ])
    ]);
  }

  function renderStreamItem(post) {
    const img = safeImg(post.coverImage);
    const relAge = formatRelativeAge(post.publishedAt);
    return el('article', { className: 'wp-stream-item' }, [
      el(
        'div',
        {
          className: `wp-stream-item__media${post.coverIsPortrait ? ' wp-media--portrait' : ''}`,
          onClick: () => openArticleReader(post)
        },
        buildCoverMediaNodes(post, img, 'lazy', [])
      ),
      el('div', {}, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Micro-Blog' }),
          post.matchedEntity ? el('span', { className: 'wp-entity-chip', text: post.matchedEntity }) : null,
          el('span', { text: formatDateTime(post.publishedAt), title: post.publishedAt || '' }),
          relAge ? el('span', { className: 'wp-age-pill', text: relAge }) : null,
          el('span', { text: `• ${post.readTime || '4 min read'}` })
        ]),
        el('h3', { className: 'wp-stream-item__title' }, [
          el('a', { href: post.pageUrl || `news/${post.slug}.html`, text: post.title })
        ]),
        el('p', { className: 'wp-card__excerpt', text: post.excerpt || '' }),
        el('div', { className: 'wp-hero-post__foot mt-sm' }, [
          el('div', { className: 'wp-tags-row' }, (post.tags || []).slice(0, 4).map((t) =>
            el('button', {
              type: 'button',
              className: 'wp-tag-pill',
              text: `#${t}`,
              onClick: () => { state.tag = t; state.category = 'all'; renderAll(); }
            })
          )),
          el('div', { className: 'hud-btn-row' }, [
            el('a', { href: post.pageUrl || `news/${post.slug}.html`, className: 'wp-read-link', text: 'Full Page →' }),
            el('button', { type: 'button', className: 'wp-read-btn', text: 'Quick Read', onClick: () => openArticleReader(post) })
          ])
        ])
      ])
    ]);
  }

  function renderAll() {
    const data = getNewsData();
    const set = data.settings || {};
    const posts = data.posts || [];
    const activeTpl = state.template || set.template || 'magazine';

    const headEl = document.getElementById('wp-masthead-title');
    const subEl = document.getElementById('wp-masthead-sub');
    const dateEl = document.getElementById('wp-masthead-date');
    const countEl = document.getElementById('wp-masthead-count');
    if (headEl) headEl.textContent = set.headline || 'Cyber Crime, Cyber Attacks & Tech Intelligence';
    if (subEl) subEl.textContent = set.subheadline || '';
    if (dateEl) {
      const nowStr = new Date().toLocaleString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true
      }).toUpperCase();
      dateEl.textContent = `LIVE EDITION // ${nowStr}`;
    }
    if (countEl) {
      const updLabel = data.autoUpdatedAt ? ` • LAST SYNC ${formatDateTime(data.autoUpdatedAt)}` : '';
      countEl.textContent = `${posts.length} ORIGINAL DISPATCHES • HOURLY 24/7 EDITORIAL WIRE (${data.autoCount})${updLabel}`;
    }

    renderBreakingTicker(posts, set.showBreakingTicker !== false);

    const tabsEl = document.getElementById('wp-cat-tabs');
    if (tabsEl) {
      tabsEl.textContent = '';
      ['all', ...data.categories].forEach((cat) => {
        const label = cat === 'all' ? 'All News' : cat;
        tabsEl.appendChild(
          el('button', {
            type: 'button',
            className: `wp-cat-tab${state.category === cat && !state.tag ? ' is-active' : ''}`,
            text: label,
            onClick: () => {
              state.category = cat;
              state.tag = '';
              renderAll();
            }
          })
        );
      });
    }

    document.querySelectorAll('[data-wp-template]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-wp-template') === activeTpl);
    });

    const layoutEl = document.getElementById('wp-layout');
    if (layoutEl) layoutEl.classList.toggle('is-full-grid', activeTpl === 'grid');

    const q = String(state.search || '').trim().toLowerCase();
    const filtered = posts.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.tag && !(Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase() === state.tag.toLowerCase()))) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.matchedEntity || ''} ${p.excerpt} ${p.content} ${(p.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const mainCol = document.getElementById('wp-main-col');
    if (mainCol) {
      mainCol.textContent = '';
      if (state.tag) {
        mainCol.appendChild(
          el('div', { className: 'wp-ticker-wrap' }, [
            el('span', { className: 'wp-post-cat', text: `FILTERED BY TAG: #${state.tag}` }),
            el('button', {
              type: 'button',
              className: 'wp-read-btn',
              text: 'Clear Tag ×',
              onClick: () => { state.tag = ''; renderAll(); }
            })
          ])
        );
      }
      if (!filtered.length) {
        mainCol.appendChild(
          el('div', { className: 'hud-panel' }, [
            el('h3', { text: 'No matching articles found' }),
            el('p', { className: 'mb-0', text: 'Try clearing your search or switching to "All News".' })
          ])
        );
      } else if (activeTpl === 'stream') {
        const list = el('div', { className: 'wp-stream-list' });
        filtered.forEach((p) => list.appendChild(renderStreamItem(p)));
        mainCol.appendChild(list);
      } else if (activeTpl === 'grid') {
        const grid = el('div', { className: 'wp-posts-grid wp-posts-grid--3' });
        filtered.forEach((p) => grid.appendChild(renderArticleCard(p)));
        mainCol.appendChild(grid);
      } else {
        const featured = filtered[0];
        const rest = filtered.slice(1);
        mainCol.appendChild(renderHeroCard(featured));
        if (rest.length) {
          const grid = el('div', { className: 'wp-posts-grid' });
          rest.forEach((p) => grid.appendChild(renderArticleCard(p)));
          mainCol.appendChild(grid);
        }
      }
    }

    const sidebar = document.getElementById('wp-sidebar');
    if (sidebar) {
      sidebar.hidden = activeTpl === 'grid';
    }
    const sideCats = document.getElementById('wp-side-categories');
    if (sideCats) {
      sideCats.textContent = '';
      data.categories.forEach((c) => {
        const cnt = posts.filter((p) => p.category === c).length;
        if (!cnt) return;
        sideCats.appendChild(
          el('button', {
            type: 'button',
            className: `wp-cat-row${state.category === c ? ' is-active' : ''}`,
            onClick: () => { state.category = c; state.tag = ''; renderAll(); }
          }, [
            el('span', { text: c }),
            el('span', { className: 'wp-cat-row__cnt', text: String(cnt) })
          ])
        );
      });
    }

    const sideLatest = document.getElementById('wp-side-latest');
    if (sideLatest) {
      sideLatest.textContent = '';
      posts.slice(0, 6).forEach((p, i) => {
        sideLatest.appendChild(
          el('div', { className: 'wp-latest-item' }, [
            el('span', { className: 'wp-latest-item__num', text: String(i + 1).padStart(2, '0') }),
            el('div', { className: 'wp-latest-item__body' }, [
              el('button', {
                type: 'button',
                className: 'wp-latest-item__btn',
                text: p.title,
                onClick: () => openArticleReader(p)
              }),
              el('span', { className: 'wp-latest-item__time', text: formatDateTime(p.publishedAt) })
            ])
          ])
        );
      });
    }

    const sideTags = document.getElementById('wp-side-tags');
    if (sideTags) {
      sideTags.textContent = '';
      const tagSet = new Set();
      posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
      [...tagSet].slice(0, 20).forEach((t) => {
        sideTags.appendChild(
          el('button', {
            type: 'button',
            className: 'wp-tag-pill',
            text: `#${t}`,
            onClick: () => { state.tag = t; state.category = 'all'; renderAll(); }
          })
        );
      });
    }

    const authorName = document.getElementById('wp-author-name');
    const authorBio = document.getElementById('wp-author-bio');
    if (authorName) authorName.textContent = set.authorName || 'WhiteHatDev | FuturisticSoftwares';
    if (authorBio) authorBio.textContent = set.authorBio || '';
  }

  function bindEvents() {
    document.querySelectorAll('[data-wp-template]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.template = btn.getAttribute('data-wp-template') || 'magazine';
        renderAll();
      });
    });
    const searchEl = document.getElementById('wp-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderAll();
      });
    }
    const dlg = document.getElementById('wp-reader-dialog');
    const closeBtn = document.getElementById('wp-reader-close');
    if (closeBtn && dlg) {
      closeBtn.addEventListener('click', () => { if (dlg.open) dlg.close(); });
    }
    if (dlg) {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    }
  }

  function checkDeepLinkPost() {
    const m = String(global.location.hash || '').match(/post=([^&]+)/);
    if (!m) return;
    const slug = decodeURIComponent(m[1]).toLowerCase();
    const posts = getNewsData().posts;
    const hit = posts.find((p) => String(p.slug || '').toLowerCase() === slug || String(p.id || '').toLowerCase() === slug);
    if (hit) openArticleReader(hit);
  }

  function init() {
    bindEvents();
    renderAll();
    checkDeepLinkPost();
    refreshLiveAutoFeedZeroCache();
    if (state.livePollTimer) clearInterval(state.livePollTimer);
    state.livePollTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshLiveAutoFeedZeroCache();
      }
    }, 5 * 60 * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  global.addEventListener('fs:cms-updated', renderAll);
})(window);
