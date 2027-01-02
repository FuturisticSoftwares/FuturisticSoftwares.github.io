#!/usr/bin/env node
/**
 * FuturisticSoftwares — Static Multi-Page Blog, Crafts, Sitemap & RSS Builder (v1.0)
 * ==================================================================================
 * Generates 100% standalone, crawlable, strict-CSP, Google AdSense-compliant HTML pages:
 *  1. `news/<slug>.html` for EVERY Evergreen Tutorial (15) + Hourly Breaking Wire dispatch + CMS post
 *  2. `crafts/index.html` + `crafts/<id>.html` for ALL 8 Software Crafts (500+ words each!)
 *  3. Updates pre-rendered crawlable archive links inside `news.html` so bots index every URL without JS
 *  4. Regenerates `sitemap.xml` (55+ indexable URLs) & `rss.xml` (RSS 2.0 feed for return traffic)
 *
 * Wired directly into `.github/workflows/auto-news-publisher.yml` so EVERY hourly auto-news
 * dispatch automatically builds its own `/news/<slug>.html` page + updates `sitemap.xml` & `rss.xml`!
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const BASE_ORIGIN = 'https://futuristicsoftwares.github.io';
const STRICT_CSP = "default-src 'self'; script-src 'self'; worker-src 'self' blob:; child-src 'self' blob:; frame-src 'self' https:; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com https://tiles.openfreemap.org; img-src 'self' data: blob: https: https://server.arcgisonline.com https://tile.openstreetmap.org https://tiles.openfreemap.org https://tilecache.rainviewer.com https://images.data.gov.sg; media-src 'self' blob: https:; connect-src 'self' https://server.arcgisonline.com https://tile.openstreetmap.org https://tiles.openfreemap.org https://api.wheretheiss.at https://nominatim.openstreetmap.org https://earthquake.usgs.gov https://eonet.gsfc.nasa.gov https://tilecache.rainviewer.com https://images.data.gov.sg https://api.data.gov.sg https://api.rainviewer.com https://celestrak.org https://isc.sans.edu https://api.ransomware.live https://feodotracker.abuse.ch https://ipwho.is https://*.workers.dev https://*.trycloudflare.com https://en.wikipedia.org https://hn.algolia.com https://api.github.com https://router.project-osrm.org https://dns.google https://api.open-meteo.com https://stat.ripe.net https://internetdb.shodan.io https://onionoo.torproject.org https://api.llama.fi https://data.austintexas.gov https://data.calgary.ca https://epic.gsfc.nasa.gov https://r.jina.ai https://api.duckduckgo.com https://www.youtube.com https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; form-action 'self' mailto:;";

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function formatReadableDate(iso) {
  const d = new Date(iso || Date.now());
  if (Number.isNaN(d.getTime())) return 'January 2, 2027';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function toIsoDate(iso) {
  const d = new Date(iso || Date.now());
  if (Number.isNaN(d.getTime())) return '2027-01-02';
  return d.toISOString().slice(0, 10);
}

function readJsonSafe(relPath, fallback) {
  try {
    const full = path.join(ROOT, relPath);
    if (fs.existsSync(full)) return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (_e) { /* fallback */ }
  return fallback;
}

function loadProjectsCatalog() {
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets', 'data', 'projects.js'), 'utf8'), sandbox);
    if (Array.isArray(sandbox.window.FS_PROJECTS)) return sandbox.window.FS_PROJECTS;
  } catch (_e) { /* ignore */ }
  return [];
}

function renderInlineMarkdown(text) {
  let s = escHtml(text);
  // Safe inline code (`...`)
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Safe bold (**...**)
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Safe internal relative links only ([label](../foo.html))
  s = s.replace(/\[([^\]]+)\]\(((?:\.\.\/|[a-z0-9/_-]+\.html)(?:#[a-z0-9_-]+)?)\)/gi, '<a href="$2">$1</a>');
  return s;
}

function renderArticleMarkdownToHtml(rawContent) {
  const src = String(rawContent || '').replace(/\r\n/g, '\n').trim();
  const out = [];
  const codeRegex = /```([a-z0-9_-]*)\n([\s\S]*?)```/gi;
  let lastIdx = 0;
  let m;

  const pushProseSegment = (seg) => {
    const blocks = seg.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    for (const blk of blocks) {
      if (blk.startsWith('## ')) {
        out.push(`<h2>${renderInlineMarkdown(blk.slice(3).trim())}</h2>`);
      } else if (blk.startsWith('### ')) {
        out.push(`<h3>${renderInlineMarkdown(blk.slice(4).trim())}</h3>`);
      } else {
        const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length && lines.every((l) => /^[-•*]\s+/.test(l))) {
          const items = lines.map((l) => `<li>${renderInlineMarkdown(l.replace(/^[-•*]\s+/, ''))}</li>`).join('\n');
          out.push(`<ul>\n${items}\n</ul>`);
        } else if (lines.length && lines.every((l) => /^\d+\.\s+/.test(l))) {
          const items = lines.map((l) => `<li>${renderInlineMarkdown(l.replace(/^\d+\.\s+/, ''))}</li>`).join('\n');
          out.push(`<ol>\n${items}\n</ol>`);
        } else {
          out.push(`<p>${renderInlineMarkdown(lines.join(' '))}</p>`);
        }
      }
    }
  };

  while ((m = codeRegex.exec(src)) !== null) {
    if (m.index > lastIdx) pushProseSegment(src.slice(lastIdx, m.index));
    const lang = escHtml(m[1] || 'text');
    const code = escHtml(m[2].replace(/\n$/, ''));
    out.push(`<pre class="wp-article-code" role="region" aria-label="${lang} code example" tabindex="0"><code>${code}</code></pre>`);
    lastIdx = codeRegex.lastIndex;
  }
  if (lastIdx < src.length) pushProseSegment(src.slice(lastIdx));

  return out.join('\n          ');
}

function buildSharedHeaderHtml(prefix, activePage) {
  const nav = [
    ['index.html', '01', 'Command Deck', activePage === 'index'],
    ['gallery.html', '02', 'Crafts &amp; Gallery', activePage === 'crafts'],
    ['store.html', '03', 'Store', activePage === 'store'],
    ['security.html', '04', 'Security', activePage === 'security'],
    ['about.html', '05', 'About', activePage === 'about'],
    ['cyberdeckos.html', '06', 'CyberDeckOS', activePage === 'cyberdeckos'],
    ['news.html', '07', 'News', activePage === 'news']
  ].map(([href, code, label, cur]) =>
    `        <a class="hud-nav__link" href="${prefix}${href}"${cur ? ' aria-current="page"' : ''}><span class="hud-nav__code">${code}</span> ${label}</a>`
  ).join('\n');

  return `  <div class="hud-topbar" role="region" aria-label="System telemetry status">
    <div class="container hud-topbar__inner">
      <div class="hud-topbar__group">
        <button type="button" class="hud-pill hud-pill--shield" data-open-security>
          <span class="hud-diode" aria-hidden="true"></span>
          <span>SHIELD: ZERO-LEAK</span>
        </button>
        <span id="hud-stardate-clock" class="hud-topbar__hide-sm">SYS // SYNCING UTC</span>
        <span id="hud-fps-readout" class="hud-topbar__hide-sm">60 FPS</span>
      </div>
      <div class="hud-topbar__group">
        <span class="hud-topbar__hide-sm">FUTURISTICSOFTWARES // ORIGINAL CYBER DEFENSE PUBLICATION</span>
      </div>
    </div>
    <div id="hud-scroll-gauge" class="hud-scroll-gauge" aria-hidden="true"></div>
  </div>

  <header class="hud-header">
    <div class="container hud-header__inner">
      <a class="hud-brand" href="${prefix}index.html">
        <img class="hud-brand__logo" src="${prefix}assets/img/logo-mark.svg" alt="FuturisticSoftwares HUD emblem" width="38" height="38">
        <span class="hud-brand__text">
          <span class="hud-brand__name">FuturisticSoftwares</span>
          <span class="hud-brand__sub">White Hat Developer</span>
        </span>
      </a>

      <nav id="hud-primary-nav" class="hud-nav" aria-label="Primary navigation">
${nav}
        <button type="button" class="hud-nav__link hud-nav__link--navshare" data-open-navshare aria-label="Open GPS Voice Navigator and Live Location Share"><span class="hud-nav__code">08</span> Nav &amp; Share</button>
      </nav>

      <div class="hud-header__actions">
        <button type="button" id="hud-menu-toggle" class="hud-menu-toggle" aria-expanded="false" aria-controls="hud-primary-nav" aria-label="Toggle navigation menu">≡</button>
      </div>
    </div>
  </header>`;
}

function buildSharedFooterHtml(prefix) {
  return `  <footer class="hud-footer">
    <div class="container">
      <div class="hud-footer__grid">
        <div>
          <a class="hud-brand" href="${prefix}index.html">
            <img class="hud-brand__logo" src="${prefix}assets/img/logo-mark.svg" alt="FuturisticSoftwares HUD emblem" width="36" height="36">
            <span class="hud-brand__text">
              <span class="hud-brand__name">FuturisticSoftwares</span>
              <span class="hud-brand__sub">White Hat Developer</span>
            </span>
          </a>
          <p class="mt-sm mb-0">
            Independent full-package software developer studio crafting Websites, Desktop Software, Mobile Apps &amp;
            Defensive Security Guides — <strong>Team White Hat (WhiteHatDev)</strong> (Owner: <strong>Cabin Castle</strong>).
          </p>
          <div class="hud-social-strip" data-hud-social-mount aria-label="Official FuturisticSoftwares social links"></div>
        </div>
        <div>
          <div class="hud-footer__heading">Navigation Sectors</div>
          <ul class="hud-footer__list">
            <li><a href="${prefix}index.html">01 // Command Deck</a></li>
            <li><a href="${prefix}crafts/index.html">02 // Crafts &amp; Blueprints</a></li>
            <li><a href="${prefix}news.html">03 // News &amp; Linux Tutorials</a></li>
            <li><a href="${prefix}stats.html">04 // Telemetry &amp; Stats</a></li>
            <li><a href="${prefix}defense.html">05 // Zero-Leak Defense</a></li>
            <li><a href="${prefix}terminal.html">06 // TerminalDeck CTF Lab</a></li>
          </ul>
        </div>
        <div>
          <div class="hud-footer__heading">Trust &amp; Legal</div>
          <ul class="hud-footer__list">
            <li><a href="${prefix}about.html">About FuturisticSoftwares</a></li>
            <li><a href="${prefix}contact.html">Contact &amp; Disclosure</a></li>
            <li><a href="${prefix}privacy-policy.html">Privacy Policy</a></li>
            <li><a href="${prefix}terms.html">Terms of Service</a></li>
            <li><a href="${prefix}security.html">Security Posture &amp; Audit</a></li>
          </ul>
        </div>
        <div>
          <div class="hud-footer__heading">Feeds &amp; Controls</div>
          <ul class="hud-footer__list">
            <li><a href="${prefix}rss.xml">RSS 2.0 Cyber &amp; Tutorials Feed</a></li>
            <li><a href="${prefix}sitemap.xml">XML Sitemap Index</a></li>
            <li><a href="${prefix}.well-known/security.txt">RFC 9116 security.txt</a></li>
            <li><button type="button" class="hud-pill mt-xs" data-open-command>Open Command Deck [Ctrl+K]</button></li>
            <li><button type="button" class="hud-pill mt-xs" data-reset-consent>Cookie / Privacy Settings</button></li>
          </ul>
        </div>
      </div>
      <div class="hud-footer__bottom">
        <span>© 2013 - 2026 FuturisticSoftwares • Owned by Cabin Castle • Engineered by Team White Hat.</span>
        <span>BUILD FS-OS REV 5.1 // STANDALONE STATIC EDITION</span>
      </div>
    </div>
  </footer>`;
}

function renderStandaloneNewsHtml(post, allPosts) {
  const slug = post.slug;
  const canonicalUrl = `${BASE_ORIGIN}/news/${slug}.html`;
  const coverRel = /^assets\//.test(String(post.coverImage || ''))
    ? `../${post.coverImage}`
    : '../assets/uploads/news-media/cyberwarfare.jpg';
  const ogImg = /^assets\//.test(String(post.coverImage || ''))
    ? `${BASE_ORIGIN}/${post.coverImage}`
    : `${BASE_ORIGIN}/assets/uploads/news-media/cyberwarfare.jpg`;
  const pubIso = post.publishedAt || '2027-01-02T00:00:00Z';
  const pubNice = formatReadableDate(pubIso);
  const authorName = post.author || 'WhiteHatDev (Cabin Castle) — FuturisticSoftwares';
  const bodyHtml = renderArticleMarkdownToHtml(post.content || post.excerpt || '');
  const tags = Array.isArray(post.tags) ? post.tags : ['Cybersecurity', 'FuturisticSoftwares'];

  const related = allPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1) - (b.category === post.category ? -1 : 1))
    .slice(0, 5);

  const ldJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': post.category && /tutorial|guide|ai security/i.test(post.category) ? 'TechArticle' : 'NewsArticle',
    headline: post.title,
    description: post.excerpt || post.title,
    image: ogImg,
    datePublished: pubIso,
    dateModified: pubIso,
    author: {
      '@type': 'Person',
      name: 'WhiteHatDev (Cabin Castle)',
      url: `${BASE_ORIGIN}/about.html`
    },
    publisher: {
      '@type': 'Organization',
      name: 'FuturisticSoftwares',
      logo: { '@type': 'ImageObject', url: `${BASE_ORIGIN}/assets/img/logo-mark.svg` }
    },
    mainEntityOfPage: canonicalUrl
  });

  const mediaInner = post.coverIsPortrait
    ? `<img src="${escHtml(coverRel)}" alt="" aria-hidden="true" class="wp-portrait-bg" width="960" height="540" fetchpriority="high">
              <img src="${escHtml(coverRel)}" alt="${escHtml(post.title)}" class="wp-portrait-fg" width="960" height="540" fetchpriority="high">`
    : `<img src="${escHtml(coverRel)}" alt="${escHtml(post.title)}" width="960" height="540" fetchpriority="high">`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${escHtml(post.title)} | FuturisticSoftwares</title>
  <meta name="description" content="${escHtml((post.excerpt || post.title).slice(0, 160))}">
  <meta name="author" content="WhiteHatDev (Cabin Castle) — Team White Hat">
  <meta name="theme-color" content="#03070e">
  <link rel="canonical" href="${escHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Cyber &amp; Tech Feed" href="../rss.xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="FuturisticSoftwares">
  <meta property="og:title" content="${escHtml(post.title)}">
  <meta property="og:description" content="${escHtml((post.excerpt || post.title).slice(0, 200))}">
  <meta property="og:url" content="${escHtml(canonicalUrl)}">
  <meta property="og:image" content="${escHtml(ogImg)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${ldJson}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap">

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13202">
  <link rel="stylesheet" href="../assets/css/base.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13202">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13202">
  <link rel="stylesheet" href="../assets/css/news.css?v=13202">
  <link rel="stylesheet" href="../assets/css/universal-devices.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud-widgets.css?v=13174">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to article content</a>
  <canvas id="holo-bg-canvas" aria-hidden="true"></canvas>

${buildSharedHeaderHtml('../', 'news')}

  <main id="main-content" class="site-main wp-news-main">
    <section class="section">
      <div class="container">
        <div class="wp-article-shell">
          <article class="wp-article-card">
            <nav class="wp-article-breadcrumb" aria-label="Breadcrumb">
              <a href="../index.html">Home</a>
              <span aria-hidden="true">/</span>
              <a href="../news.html">News &amp; Tutorials</a>
              <span aria-hidden="true">/</span>
              <span>${escHtml(post.category || 'Security')}</span>
            </nav>

            <div class="wp-post-meta">
              <span class="wp-post-cat">${escHtml(post.category || 'Cyber Defense')}</span>
              ${post.matchedEntity ? `<span class="wp-entity-chip">${escHtml(post.matchedEntity)}</span>` : ''}
              <span>By ${escHtml(authorName)}</span>
              <span>• <time datetime="${escHtml(pubIso)}">${escHtml(pubNice)}</time></span>
              <span>• ${escHtml(post.readTime || '6 min read')}</span>
            </div>

            <h1 class="wp-article-h1">${escHtml(post.title)}</h1>
            <p class="wp-article-lead">${escHtml(post.excerpt || '')}</p>

            <figure class="wp-article-hero">
              <div class="wp-article-hero__frame${post.coverIsPortrait ? ' wp-media--portrait' : ''}">
                ${mediaInner}
              </div>
              <figcaption class="wp-reader__credit">${escHtml(post.imageCredit || 'Photo: Wikimedia Commons (CC / Public Domain) — FuturisticSoftwares Editorial')}</figcaption>
            </figure>

            <div class="wp-article-body">
              ${bodyHtml}
            </div>

            <div class="wp-tags-row mt-md" aria-label="Article topics">
              ${tags.map((t) => `<a class="wp-tag-pill" href="../news.html">#${escHtml(t)}</a>`).join('\n              ')}
            </div>

            <aside class="wp-author-card" aria-label="Author biography">
              <span class="wp-author-card__kicker">ABOUT THE AUTHOR // INDEPENDENT WHITE-HAT DEVELOPER</span>
              <strong>Written by WhiteHatDev (Cabin Castle) — Lead Developer of CyberDeckOS, CYBERNOTES &amp; FuturisticSoftwares</strong>
              <p>
                WhiteHatDev is an independent software developer, Linux systems engineer, and defensive cybersecurity
                builder leading <strong>Team White Hat</strong> at FuturisticSoftwares since 2013. Every tutorial and
                threat briefing published here focuses strictly on practical defensive hardening, incident triage, and
                reproducible engineering. Have a technical correction or question? Reach out on our
                <a href="../contact.html">Contact &amp; Disclosure Page</a>.
              </p>
            </aside>

            <div class="hud-btn-row mt-md">
              <a href="../news.html" class="hud-btn hud-btn--primary hud-btn--sm">← Back to All News &amp; Tutorials</a>
              <a href="../crafts/index.html" class="hud-btn hud-btn--ghost hud-btn--sm">Explore 8 Craft Blueprints</a>
              <a href="../terminal.html" class="hud-btn hud-btn--ghost hud-btn--sm">Practice in 100-Quest CTF Lab</a>
            </div>
          </article>

          <aside class="wp-sidebar" aria-label="Article sidebar">
            <section class="wp-widget">
              <h2 class="wp-widget__title">Daily Cyber Defense Digest</h2>
              <div class="wp-digest-box">
                <p>Get every new Linux hardening guide, AI security briefing, and breaking cyber attack analysis via RSS 2.0 or our editorial desk.</p>
                <a href="../rss.xml" class="hud-btn hud-btn--primary hud-btn--sm">Subscribe via RSS 2.0 →</a>
                <a href="../contact.html" class="hud-btn hud-btn--ghost hud-btn--sm">Request Email Digest</a>
              </div>
            </section>

            <section class="wp-widget">
              <h2 class="wp-widget__title">Continue Reading</h2>
              <div class="wp-latest-list">
                ${related.map((r, i) => `<div class="wp-latest-item">
                  <span class="wp-latest-item__num">${String(i + 1).padStart(2, '0')}</span>
                  <div class="wp-latest-item__body">
                    <a class="wp-latest-item__link" href="${escHtml(r.slug)}.html">${escHtml(r.title)}</a>
                    <span class="wp-latest-item__time">${escHtml(r.category || 'Security')} • ${escHtml(formatReadableDate(r.publishedAt))}</span>
                  </div>
                </div>`).join('\n                ')}
              </div>
            </section>

            <section class="wp-widget">
              <h2 class="wp-widget__title">Explore Architecture</h2>
              <div class="wp-cat-list">
                <a class="wp-cat-row" href="../defense.html"><span>Zero-Leak Defense Guide</span><span class="wp-cat-row__cnt">CSP</span></a>
                <a class="wp-cat-row" href="../stats.html"><span>60 FPS Telemetry &amp; CWV</span><span class="wp-cat-row__cnt">PERF</span></a>
                <a class="wp-cat-row" href="../terminal.html"><span>100-Quest CTF Lab</span><span class="wp-cat-row__cnt">LAB</span></a>
                <a class="wp-cat-row" href="../cyberdeckos.html"><span>CyberDeckOS Workstation</span><span class="wp-cat-row__cnt">OS</span></a>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </section>
  </main>

${buildSharedFooterHtml('../')}

  <script src="../assets/data/site-config.js" defer></script>
  <script src="../assets/data/cms-published.js?v=13186" defer></script>
  <script src="../assets/data/ctf-curriculum-100.js?v=13202" defer></script>
  <script src="../assets/js/security-core.js?v=13202" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13202" defer></script>
  <script src="../assets/js/source-guard.js" defer></script>
</body>
</html>
`;
}

function renderCraftDetailHtml(craft, allCrafts) {
  const canonicalUrl = `${BASE_ORIGIN}/crafts/${craft.id}.html`;
  const stackList = (craft.stack || []).map((s) => `<span class="hud-tag hud-tag--accent">${escHtml(s)}</span>`).join('\n              ');
  const highlights = (craft.highlights || []).map((h) => `<li>${escHtml(h)}</li>`).join('\n            ');
  const others = allCrafts.filter((c) => c.id !== craft.id).slice(0, 4);
  const metrics = craft.metrics || { speed: '98%', security: '100%', stability: '98%' };

  const ldJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: craft.title,
    applicationCategory: craft.categoryLabel || 'SecurityApplication',
    operatingSystem: craft.platform || 'Cross-Platform',
    description: craft.summary,
    softwareVersion: craft.status || '2026',
    author: { '@type': 'Person', name: 'WhiteHatDev (Cabin Castle)' },
    url: canonicalUrl
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${escHtml(craft.title)} (${escHtml(craft.code)}) — Engineering Blueprint | FuturisticSoftwares</title>
  <meta name="description" content="${escHtml((craft.summary || craft.subtitle || craft.title).slice(0, 160))}">
  <meta name="author" content="WhiteHatDev (Cabin Castle) — Team White Hat">
  <meta name="theme-color" content="#03070e">
  <link rel="canonical" href="${escHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Cyber &amp; Tech Feed" href="../rss.xml">
  <script type="application/ld+json">${ldJson}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap">

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13202">
  <link rel="stylesheet" href="../assets/css/base.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13202">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13202">
  <link rel="stylesheet" href="../assets/css/news.css?v=13202">
  <link rel="stylesheet" href="../assets/css/universal-devices.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud-widgets.css?v=13174">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to software blueprint</a>
  <canvas id="holo-bg-canvas" aria-hidden="true"></canvas>

${buildSharedHeaderHtml('../', 'crafts')}

  <main id="main-content" class="site-main">
    <section class="page-banner">
      <div class="container">
        <div class="page-banner__box">
          <nav class="wp-article-breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="index.html">Crafts Directory</a>
            <span aria-hidden="true">/</span>
            <span>${escHtml(craft.code)}</span>
          </nav>
          <div class="hud-eyebrow">${escHtml(craft.code)} // ${escHtml(craft.categoryLabel)} • ${escHtml(craft.platform)} • ${escHtml(craft.status)}</div>
          <h1>${escHtml(craft.title)}</h1>
          <p class="hud-section-desc">${escHtml(craft.subtitle || '')}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <article class="hud-panel prose-hud">
          <div class="hud-panel__bar">
            <span>SOFTWARE BLUEPRINT &amp; ARCHITECTURE SPEC // RELEASE ${escHtml(craft.year || '2026')}</span>
            <span class="hud-tag hud-tag--emerald">SPEED ${escHtml(metrics.speed)} • SECURITY ${escHtml(metrics.security)} • STABILITY ${escHtml(metrics.stability)}</span>
          </div>

          <h2>1. Engineering Purpose &amp; Problem Solved</h2>
          <p>${escHtml(craft.summary || '')}</p>
          <p>
            Modern engineering teams and independent operators frequently struggle with heavy, telemetry-bloated utilities
            that demand cloud logins just to inspect local system posture or ship clean interfaces.
            <strong>${escHtml(craft.title)}</strong> was designed by <strong>WhiteHatDev (Cabin Castle)</strong> under
            <strong>Team White Hat</strong> to provide deterministic, offline-capable performance with transparent,
            auditable engineering defaults across <strong>${escHtml(craft.platform || 'Cross-Platform')}</strong> environments.
          </p>

          <h2>2. System Architecture &amp; Security Posture</h2>
          <p>${escHtml(craft.architecture || '')}</p>
          <p>
            Every release under the FuturisticSoftwares catalog enforces strict zero-leak engineering: zero hardcoded
            production secrets, minimal external dependencies, clean separation between untrusted input parsing and
            privileged execution layers, and reproducible SHA-256 verification before distribution. Operators can verify
            any downloaded release hash locally inside our <a href="../security.html">Web Crypto Security Portal</a>.
          </p>

          <h2>3. Key Verified Engineering Capabilities</h2>
          <ul>
            ${highlights}
          </ul>

          <h2>4. Technology Stack &amp; Operational Readiness</h2>
          <div class="holo-card__tags mb-md">
            ${stackList}
          </div>
          <p>
            <strong>${escHtml(craft.title)}</strong> (status: <strong>${escHtml(craft.status || 'STABLE')}</strong>,
            release cycle: <strong>${escHtml(craft.year || '2026')}</strong>) integrates naturally with our broader
            defensive Linux tutorials and <a href="../cyberdeckos.html">CyberDeckOS</a> workstation workflows. Whether
            deploying on a solo Linux laptop, a static Cloudflare-protected web host, or a small team staging box, the
            architecture keeps memory usage minimal and configuration completely under your control.
          </p>

          <aside class="wp-author-card" aria-label="Developer note">
            <span class="wp-author-card__kicker">ENGINEERED BY FUTURISTICSOFTWARES // TEAM WHITE HAT</span>
            <strong>Author &amp; Maintainer: WhiteHatDev (Cabin Castle)</strong>
            <p>
              Questions about licensing, custom enterprise builds, or defensive integration for
              <strong>${escHtml(craft.title)}</strong>? Explore our <a href="../store.html">Official Store</a> or
              contact our engineering desk directly at <a href="../contact.html">contact.html</a>.
            </p>
          </aside>

          <div class="hud-btn-row mt-md">
            <a href="index.html" class="hud-btn hud-btn--primary hud-btn--sm">← All 8 Craft Blueprints</a>
            <a href="../gallery.html?focus=${encodeURIComponent(craft.id)}" class="hud-btn hud-btn--ghost hud-btn--sm">Open Interactive CAD Inspector</a>
            <a href="../store.html" class="hud-btn hud-btn--ghost hud-btn--sm">Official Distribution Store</a>
          </div>
        </article>

        <section class="hud-panel mt-lg" aria-label="More Software Crafts">
          <div class="hud-panel__bar">
            <span>MORE SOFTWARE CRAFTS // EXPLORE BLUEPRINTS</span>
            <a href="index.html" class="hud-tag hud-tag--accent">VIEW ALL 8</a>
          </div>
          <div class="editorial-link-grid mt-sm">
            ${others.map((o) => `<a class="editorial-link-tile" href="${escHtml(o.id)}.html">
              <strong>${escHtml(o.code)} // ${escHtml(o.title)}</strong>
              <span>${escHtml(o.subtitle || o.categoryLabel)}</span>
            </a>`).join('\n            ')}
          </div>
        </section>
      </div>
    </section>
  </main>

${buildSharedFooterHtml('../')}

  <script src="../assets/data/site-config.js" defer></script>
  <script src="../assets/data/cms-published.js?v=13186" defer></script>
  <script src="../assets/data/ctf-curriculum-100.js?v=13202" defer></script>
  <script src="../assets/js/security-core.js?v=13202" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13202" defer></script>
  <script src="../assets/js/source-guard.js" defer></script>
</body>
</html>
`;
}

function renderCraftsIndexHtml(crafts) {
  const cards = crafts.map((c) => `          <article class="hud-panel">
            <div class="hud-panel__bar">
              <span>${escHtml(c.code)} // ${escHtml(c.categoryLabel)}</span>
              <span class="hud-tag hud-tag--emerald">${escHtml(c.status)}</span>
            </div>
            <h2><a href="${escHtml(c.id)}.html">${escHtml(c.title)}</a></h2>
            <p class="holo-card__subtitle">${escHtml(c.subtitle || '')}</p>
            <p>${escHtml(c.summary || '')}</p>
            <div class="holo-card__tags mb-sm">
              ${(c.stack || []).slice(0, 4).map((t) => `<span class="hud-tag">${escHtml(t)}</span>`).join(' ')}
            </div>
            <div class="hud-btn-row">
              <a href="${escHtml(c.id)}.html" class="hud-btn hud-btn--primary hud-btn--sm">Read Full Blueprint →</a>
              <a href="../gallery.html?focus=${encodeURIComponent(c.id)}" class="hud-btn hud-btn--ghost hud-btn--sm">CAD Inspector</a>
            </div>
          </article>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>Software Crafts &amp; Engineering Blueprints Directory (8 Builds) — FuturisticSoftwares</title>
  <meta name="description" content="Explore all 8 standalone FuturisticSoftwares engineering blueprints: Aegis Web Scanner, ChronoHUD Engine, SpectreNet VPN Firewall, PrismChrome Suite, OrbitAtlas, GhostOS, MailForge QA, and CyberCloud9.">
  <meta name="author" content="WhiteHatDev (Cabin Castle) — Team White Hat">
  <meta name="theme-color" content="#03070e">
  <link rel="canonical" href="${BASE_ORIGIN}/crafts/index.html">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Cyber &amp; Tech Feed" href="../rss.xml">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap">

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13202">
  <link rel="stylesheet" href="../assets/css/base.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13202">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13202">
  <link rel="stylesheet" href="../assets/css/universal-devices.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud-widgets.css?v=13174">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to Crafts Directory</a>
  <canvas id="holo-bg-canvas" aria-hidden="true"></canvas>

${buildSharedHeaderHtml('../', 'crafts')}

  <main id="main-content" class="site-main">
    <section class="page-banner">
      <div class="container">
        <div class="page-banner__box">
          <div class="hud-eyebrow">Engineering Catalog // 8 Standalone Software &amp; Security Blueprints</div>
          <h1>Software Crafts &amp; <span class="text-prism">Blueprints Directory</span></h1>
          <p class="hud-section-desc">
            Every flagship build engineered by <strong>WhiteHatDev (Cabin Castle)</strong> and
            <strong>Team White Hat</strong> has its own dedicated architectural dossier detailing system design,
            security model, release version, and defensive engineering principles.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
${cards}
        </div>
      </div>
    </section>
  </main>

${buildSharedFooterHtml('../')}

  <script src="../assets/data/site-config.js" defer></script>
  <script src="../assets/data/cms-published.js?v=13186" defer></script>
  <script src="../assets/data/ctf-curriculum-100.js?v=13202" defer></script>
  <script src="../assets/js/security-core.js?v=13202" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13202" defer></script>
  <script src="../assets/js/source-guard.js" defer></script>
</body>
</html>
`;
}

function updateNewsHtmlStaticIndex(allPosts) {
  const newsPath = path.join(ROOT, 'news.html');
  if (!fs.existsSync(newsPath)) return;
  let html = fs.readFileSync(newsPath, 'utf8');

  const itemsHtml = allPosts.map((p) => {
    const niceDate = formatReadableDate(p.publishedAt);
    return `            <li class="wp-static-archive__item">
              <a href="news/${escHtml(p.slug)}.html">${escHtml(p.title)}</a>
              <span class="wp-static-archive__meta">${escHtml(p.category || 'Security')} • ${escHtml(niceDate)} • ${escHtml(p.readTime || '5 min read')}</span>
            </li>`;
  }).join('\n');

  const archiveBlock = `<!-- STATIC_SEO_ARCHIVE_START -->
        <section id="wp-static-archive" class="wp-static-archive" aria-labelledby="wp-static-archive-heading">
          <div class="hud-panel__bar">
            <span id="wp-static-archive-heading">COMPLETE STANDALONE ARTICLE &amp; TUTORIAL DIRECTORY (${allPosts.length} INDEXABLE URLS)</span>
            <a href="rss.xml" class="hud-tag hud-tag--emerald">RSS 2.0 FEED</a>
          </div>
          <p class="mt-xs mb-0">
            Every evergreen Linux security tutorial, ethical tool review, AI defense guide, and hourly breaking dispatch
            is published on its own permanent, bookmarkable HTML URL:
          </p>
          <ul class="wp-static-archive__grid">
${itemsHtml}
          </ul>
        </section>
        <!-- STATIC_SEO_ARCHIVE_END -->`;

  if (html.includes('<!-- STATIC_SEO_ARCHIVE_START -->') && html.includes('<!-- STATIC_SEO_ARCHIVE_END -->')) {
    html = html.replace(/<!-- STATIC_SEO_ARCHIVE_START -->[\s\S]*?<!-- STATIC_SEO_ARCHIVE_END -->/, archiveBlock);
  } else {
    html = html.replace(
      /(<\/div>\s*<\/section>\s*<\/main>)/,
      `\n        ${archiveBlock}\n      </div>\n    </section>\n  </main>`
    );
  }

  fs.writeFileSync(newsPath, html, 'utf8');
}

function writeSitemapXml(allPosts, crafts) {
  const today = new Date().toISOString().slice(0, 10);
  const rootEntries = [
    ['/', today, 'daily', '1.0'],
    ['/news.html', today, 'hourly', '0.98'],
    ['/crafts/index.html', today, 'weekly', '0.95'],
    ['/gallery.html', today, 'weekly', '0.92'],
    ['/store.html', today, 'weekly', '0.90'],
    ['/cyberdeckos.html', today, 'weekly', '0.92'],
    ['/cyberdeckos-guide.html', today, 'weekly', '0.88'],
    ['/stats.html', today, 'monthly', '0.85'],
    ['/defense.html', today, 'monthly', '0.88'],
    ['/terminal.html', today, 'weekly', '0.88'],
    ['/about.html', today, 'monthly', '0.90'],
    ['/contact.html', today, 'monthly', '0.88'],
    ['/security.html', today, 'monthly', '0.85'],
    ['/privacy-policy.html', today, 'monthly', '0.65'],
    ['/terms.html', today, 'monthly', '0.65']
  ];

  const urls = [];
  for (const [p, mod, freq, prio] of rootEntries) {
    urls.push(`  <url>\n    <loc>${BASE_ORIGIN}${p}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`);
  }
  for (const c of crafts) {
    urls.push(`  <url>\n    <loc>${BASE_ORIGIN}/crafts/${escXml(c.id)}.html</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.86</priority>\n  </url>`);
  }
  for (const p of allPosts) {
    const mod = toIsoDate(p.publishedAt);
    const isEvergreen = /tutorial|guide|ai security/i.test(String(p.category || ''));
    urls.push(`  <url>\n    <loc>${BASE_ORIGIN}/news/${escXml(p.slug)}.html</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>${isEvergreen ? 'monthly' : 'weekly'}</changefreq>\n    <priority>${isEvergreen ? '0.92' : '0.82'}</priority>\n  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
  return urls.length;
}

function writeRssXml(allPosts) {
  const nowRfc = new Date().toUTCString();
  const items = allPosts.slice(0, 30).map((p) => {
    const link = `${BASE_ORIGIN}/news/${p.slug}.html`;
    const pubDate = new Date(p.publishedAt || Date.now()).toUTCString();
    return `    <item>
      <title>${escXml(p.title)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <pubDate>${escXml(pubDate)}</pubDate>
      <category>${escXml(p.category || 'Cybersecurity')}</category>
      <description>${escXml(p.excerpt || p.title)}</description>
    </item>`;
  }).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FuturisticSoftwares — Defensive Linux Tutorials &amp; Cyber Attack Intelligence</title>
    <link>${BASE_ORIGIN}/news.html</link>
    <atom:link href="${BASE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Original hands-on defensive Linux security tutorials, ethical tool reviews, AI security engineering, and real-time cyber threat briefings by WhiteHatDev (Team White Hat).</description>
    <language>en-us</language>
    <lastBuildDate>${escXml(nowRfc)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(ROOT, 'rss.xml'), rss, 'utf8');
}

function main() {
  const evergreen = readJsonSafe('assets/data/evergreen-tutorials.json', { posts: [] });
  const autoFeed = readJsonSafe('assets/data/news-auto-feed.json', { posts: [] });
  const cmsPub = readJsonSafe('assets/data/cms-public.json', {});
  const cmsPosts = Array.isArray(cmsPub?.newsBlog?.posts) ? cmsPub.newsBlog.posts : [];

  const merged = [];
  const seenSlugs = new Set();
  const addPost = (raw) => {
    if (!raw || raw.status === 'draft' || !raw.title) return;
    const slug = slugify(raw.slug || raw.id || raw.title);
    if (!slug || seenSlugs.has(slug)) return;
    seenSlugs.add(slug);
    merged.push({ ...raw, slug });
  };

  (evergreen.posts || []).forEach(addPost);
  (autoFeed.posts || []).forEach(addPost);
  cmsPosts.forEach(addPost);
  merged.sort((a, b) => Date.parse(b.publishedAt || b.createdAt || 0) - Date.parse(a.publishedAt || a.createdAt || 0));

  const newsDir = path.join(ROOT, 'news');
  fs.mkdirSync(newsDir, { recursive: true });
  for (const post of merged) {
    fs.writeFileSync(path.join(newsDir, `${post.slug}.html`), renderStandaloneNewsHtml(post, merged), 'utf8');
  }

  const crafts = loadProjectsCatalog().filter((c) => c && c.id);
  const craftsDir = path.join(ROOT, 'crafts');
  fs.mkdirSync(craftsDir, { recursive: true });
  fs.writeFileSync(path.join(craftsDir, 'index.html'), renderCraftsIndexHtml(crafts), 'utf8');
  for (const craft of crafts) {
    fs.writeFileSync(path.join(craftsDir, `${craft.id}.html`), renderCraftDetailHtml(craft, crafts), 'utf8');
  }

  updateNewsHtmlStaticIndex(merged);
  const sitemapCount = writeSitemapXml(merged, crafts);
  writeRssXml(merged);

  console.log(`BUILD_STATIC_OK NEWS_PAGES=${merged.length} CRAFT_PAGES=${crafts.length + 1} SITEMAP_URLS=${sitemapCount} RSS=OK`);
}

main();
