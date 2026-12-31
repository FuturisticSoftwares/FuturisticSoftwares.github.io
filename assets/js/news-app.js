/* ============================================================================
 * FuturisticSoftwares — WordPress-Style Cyber Crime, Attacks & Tech News Engine
 * Strictly DOM-safe (zero innerHTML, CSP-enforced, HTTPS/relative URL guarded)
 * Hydrates /news.html from window.FS_CMS_PUBLISHED.newsBlog (Published Posts Only)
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
      publishedAt: '2026-12-31T08:30:00Z',
      readTime: '5 min read',
      coverImage: 'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cyber-crimson.jpg',
      excerpt: 'Unpatched VPN gateways, stale edge proxies, and flat internal VLANs remain the #1 initial access vector for organized ransomware operators.',
      content: 'Across enterprise and public-sector incident-response telemetry, initial access brokers continue to target exposed edge appliances within hours of CVE publication.\n\nEffective resilience requires default-deny egress controls, immutable offline backups, continuous passive exposure auditing, and SHA-256 evidence preservation.',
      tags: ['Ransomware', 'Incident Response', 'Blue Team']
    }
  ];

  const state = {
    category: 'all',
    tag: '',
    search: '',
    template: '',
    tickerIdx: 0,
    tickerTimer: null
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
    return 'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg';
  }

  function safeHref(url) {
    const s = String(url || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    return '';
  }

  function formatDate(iso) {
    const d = new Date(iso || Date.now());
    if (Number.isNaN(d.getTime())) return 'Recent';
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function catBadgeClass(cat) {
    const low = String(cat || '').toLowerCase();
    if (low.includes('crime')) return 'wp-post-cat wp-post-cat--crime';
    if (low.includes('attack') || low.includes('zero-day')) return 'wp-post-cat wp-post-cat--attack';
    if (low.includes('micro')) return 'wp-post-cat wp-post-cat--micro';
    return 'wp-post-cat';
  }

  function getNewsData() {
    const pub = global.FS_CMS_PUBLISHED && global.FS_CMS_PUBLISHED.newsBlog;
    const autoFeed = global.FS_AUTO_NEWS_FEED && Array.isArray(global.FS_AUTO_NEWS_FEED.posts)
      ? global.FS_AUTO_NEWS_FEED.posts
      : [];
    const manualPosts = (pub && Array.isArray(pub.posts) ? pub.posts : FALLBACK_POSTS)
      .filter((p) => p && p.status !== 'draft');

    // Merge manual FS-VAULT CMS posts + 24/7 GitHub Actions auto-published posts cleanly (zero duplicates!)
    const seen = new Set();
    const merged = [];
    const pushPost = (p) => {
      if (!p || p.status === 'draft' || !p.title) return;
      const key = String(p.slug || p.id || p.title).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(p);
    };
    manualPosts.forEach(pushPost);
    autoFeed.forEach(pushPost);
    merged.sort((a, b) => Date.parse(b.publishedAt || b.createdAt || 0) - Date.parse(a.publishedAt || a.createdAt || 0));

    const catSet = new Set(
      (pub && Array.isArray(pub.categories) && pub.categories.length)
        ? pub.categories
        : ['Cyber Crime', 'Cyber Attacks', 'Tech News', 'AI & Software', 'Zero-Day & Advisories', 'Micro-Blog']
    );
    merged.forEach((p) => { if (p.category) catSet.add(p.category); });

    return {
      settings: (pub && pub.settings) || {
        headline: 'Cyber Crime, Cyber Attacks & Tech Intelligence',
        subheadline: 'Independent security briefings, live cyber-crime analysis, defensive software engineering notes, and developer micro-blog updates.',
        template: 'magazine',
        showBreakingTicker: true,
        authorName: 'WhiteHatDev | FuturisticSoftwares',
        authorBio: 'White-hat security developer, systems architect & digital forensics engineer publishing timely advisories on cyber crime, threat defense, AI, and modern software.'
      },
      categories: [...catSet],
      posts: merged,
      autoCount: autoFeed.length,
      autoUpdatedAt: global.FS_AUTO_NEWS_FEED?.updatedAt || ''
    };
  }

  async function refreshLiveAutoFeedZeroCache() {
    try {
      const resp = await fetch(`assets/data/news-auto-feed.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && Array.isArray(data.posts)) {
        global.FS_AUTO_NEWS_FEED = data;
        renderAll();
      }
    } catch (_e) { /* bundled JS fallback already rendered */ }
  }

  function openArticleReader(post) {
    const dlg = document.getElementById('wp-reader-dialog');
    const bodyMount = document.getElementById('wp-reader-body');
    const headTag = document.getElementById('wp-reader-cat');
    if (!dlg || !bodyMount || !post) return;

    if (headTag) headTag.textContent = `${String(post.category || 'NEWS').toUpperCase()} // ${formatDate(post.publishedAt)}`;
    bodyMount.textContent = '';

    const cover = safeImg(post.coverImage);
    if (cover) {
      bodyMount.appendChild(el('img', { src: cover, alt: post.title, className: 'wp-reader__cover' }));
    }

    bodyMount.appendChild(
      el('div', { className: 'wp-post-meta' }, [
        el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
        el('span', { text: `By ${post.author || 'WhiteHatDev'}` }),
        el('span', { text: `• ${formatDate(post.publishedAt)}` }),
        el('span', { text: `• ${post.readTime || '3 min read'}` })
      ])
    );

    bodyMount.appendChild(el('h2', { className: 'wp-reader__title', text: post.title }));

    const paras = String(post.content || post.excerpt || '')
      .split(/\n{2,}/)
      .map((s) => s.trim())
      .filter(Boolean);
    const contentDiv = el('div', { className: 'wp-reader__content' });
    paras.forEach((p) => contentDiv.appendChild(el('p', { text: p })));
    bodyMount.appendChild(contentDiv);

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

    const actions = el('div', { className: 'hud-btn-row mt-md' }, [
      el('button', {
        type: 'button',
        className: 'hud-btn hud-btn--ghost hud-btn--sm',
        text: 'Copy Article Link',
        onClick: () => {
          const shareUrl = `${global.location.origin}${global.location.pathname}#post=${encodeURIComponent(post.slug || post.id)}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).catch(() => {});
          }
          if (global.FS_HUD && global.FS_HUD.showToast) {
            global.FS_HUD.showToast('Article link copied to clipboard!');
          }
        }
      })
    ]);
    const ext = safeHref(post.externalUrl);
    if (ext) {
      actions.appendChild(
        el('a', {
          href: ext,
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'hud-btn hud-btn--primary hud-btn--sm',
          text: 'Open Reference Source ↗'
        })
      );
    }
    bodyMount.appendChild(actions);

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
      btn.textContent = `[${p.category || 'NEWS'}] ${p.title}`;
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
    return el('article', { className: 'wp-hero-post' }, [
      el('div', { className: 'wp-hero-post__media', onClick: () => openArticleReader(post) }, [
        el('img', { src: img, alt: post.title, loading: 'eager', decoding: 'async' }),
        el('span', { className: 'wp-hero-post__badge', text: `FEATURED // ${post.category || 'NEWS'}` })
      ]),
      el('div', { className: 'wp-hero-post__body' }, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
          el('span', { text: formatDate(post.publishedAt) }),
          el('span', { text: `• ${post.readTime || '4 min read'}` })
        ]),
        el('h2', { className: 'wp-hero-post__title' }, [
          el('button', { type: 'button', text: post.title, onClick: () => openArticleReader(post) })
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
          el('span', { className: 'wp-post-meta', text: `By ${post.author || 'WhiteHatDev'}` }),
          el('button', { type: 'button', className: 'wp-read-btn', text: 'Read Full Article →', onClick: () => openArticleReader(post) })
        ])
      ])
    ]);
  }

  function renderArticleCard(post) {
    const img = safeImg(post.coverImage);
    return el('article', { className: 'wp-card' }, [
      el('div', { className: 'wp-card__media', onClick: () => openArticleReader(post) }, [
        el('img', { src: img, alt: post.title, loading: 'lazy', decoding: 'async' })
      ]),
      el('div', { className: 'wp-card__body' }, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Tech News' }),
          el('span', { text: formatDate(post.publishedAt) })
        ]),
        el('h3', { className: 'wp-card__title' }, [
          el('button', { type: 'button', text: post.title, onClick: () => openArticleReader(post) })
        ]),
        el('p', { className: 'wp-card__excerpt', text: post.excerpt || '' }),
        el('div', { className: 'wp-card__foot' }, [
          el('span', { text: post.readTime || '3 min read' }),
          el('button', { type: 'button', className: 'wp-read-btn', text: 'Read →', onClick: () => openArticleReader(post) })
        ])
      ])
    ]);
  }

  function renderStreamItem(post) {
    const img = safeImg(post.coverImage);
    return el('article', { className: 'wp-stream-item' }, [
      el('div', { className: 'wp-stream-item__media', onClick: () => openArticleReader(post) }, [
        el('img', { src: img, alt: post.title, loading: 'lazy', decoding: 'async' })
      ]),
      el('div', {}, [
        el('div', { className: 'wp-post-meta' }, [
          el('span', { className: catBadgeClass(post.category), text: post.category || 'Micro-Blog' }),
          el('span', { text: formatDate(post.publishedAt) }),
          el('span', { text: `• ${post.readTime || '2 min read'}` }),
          el('span', { text: `• By ${post.author || 'WhiteHatDev'}` })
        ]),
        el('h3', { className: 'wp-stream-item__title' }, [
          el('button', { type: 'button', text: post.title, onClick: () => openArticleReader(post) })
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
          el('button', { type: 'button', className: 'wp-read-btn', text: 'Open Post →', onClick: () => openArticleReader(post) })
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
    if (dateEl) dateEl.textContent = `EDITION // ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase()}`;
    if (countEl) countEl.textContent = `${posts.length} PUBLISHED DISPATCHES${data.autoCount ? ` • 24/7 AUTO-WIRE ACTIVE (${data.autoCount})` : ''}`;

    renderBreakingTicker(posts, set.showBreakingTicker !== false);

    // Category tabs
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

    // Template switcher buttons
    document.querySelectorAll('[data-wp-template]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-wp-template') === activeTpl);
    });

    const layoutEl = document.getElementById('wp-layout');
    if (layoutEl) layoutEl.classList.toggle('is-full-grid', activeTpl === 'grid');

    // Filter posts
    const q = String(state.search || '').trim().toLowerCase();
    const filtered = posts.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.tag && !(Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase() === state.tag.toLowerCase()))) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.excerpt} ${p.content} ${(p.tags || []).join(' ')}`.toLowerCase();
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
        // Magazine Classic: Featured Hero Lead + 2-Col Editorial Grid
        const featured = filtered.find((p) => p.featured) || filtered[0];
        const rest = filtered.filter((p) => p.id !== featured.id);
        mainCol.appendChild(renderHeroCard(featured));
        if (rest.length) {
          const grid = el('div', { className: 'wp-posts-grid' });
          rest.forEach((p) => grid.appendChild(renderArticleCard(p)));
          mainCol.appendChild(grid);
        }
      }
    }

    // Sidebar Widgets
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
      posts.slice(0, 5).forEach((p, i) => {
        sideLatest.appendChild(
          el('div', { className: 'wp-latest-item' }, [
            el('span', { className: 'wp-latest-item__num', text: String(i + 1).padStart(2, '0') }),
            el('button', {
              type: 'button',
              className: 'wp-latest-item__btn',
              text: p.title,
              onClick: () => openArticleReader(p)
            })
          ])
        );
      });
    }

    const sideTags = document.getElementById('wp-side-tags');
    if (sideTags) {
      sideTags.textContent = '';
      const tagSet = new Set();
      posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
      [...tagSet].slice(0, 18).forEach((t) => {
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  global.addEventListener('fs:cms-updated', renderAll);
})(window);
