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
import { GUIDES_NICHE_1 } from '../assets/data/guides-niche-1.mjs';
import { GUIDES_NICHE_2 } from '../assets/data/guides-niche-2.mjs';
import { GUIDES_NICHE_3 } from '../assets/data/guides-niche-3.mjs';
import { GUIDES_NICHE_4 } from '../assets/data/guides-niche-4.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function resolveSiteBaseOrigin() {
  if (process.env.SITE_BASE_ORIGIN && /^https:\/\//i.test(process.env.SITE_BASE_ORIGIN.trim())) {
    return process.env.SITE_BASE_ORIGIN.trim().replace(/\/+$/, '');
  }
  try {
    const cnamePath = path.join(ROOT, 'CNAME');
    if (fs.existsSync(cnamePath)) {
      const dom = fs.readFileSync(cnamePath, 'utf8').trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
      if (dom && dom.includes('.')) return `https://${dom}`;
    }
  } catch (_e) { /* default */ }
  return 'https://futuristicsoftwares.github.io';
}

const BASE_ORIGIN = resolveSiteBaseOrigin();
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
            <li><a href="${prefix}guides/index.html">03 // 25 Original Defense Guides</a></li>
            <li><a href="${prefix}news.html">04 // Breaking Wire &amp; Tutorials</a></li>
            <li><a href="${prefix}stats.html">05 // Telemetry &amp; Wall of Fame</a></li>
            <li><a href="${prefix}defense.html">06 // Zero-Leak Defense</a></li>
            <li><a href="${prefix}terminal.html">07 // 300-Quest TerminalDeck Arena</a></li>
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

function buildDefensiveTakeawaysHtml(post) {
  const cat = String(post.category || '').toLowerCase();
  const title = String(post.title || '');
  const isAi = /ai|llm|nvidia|openai|anthropic|claude|model|gpu/i.test(`${cat} ${title}`);
  const isRansom = /ransom|crime|phish|breach|attack|cve|advisory|patch|spyware|shiny|security/i.test(`${cat} ${title}`);
  const bullets = isAi
    ? [
        '<strong>Audit Model &amp; API Boundaries:</strong> Never send confidential customer databases, production API tokens, or incident logs into unmanaged external AI prompts; isolate sensitive triage inside local or zero-retention inference endpoints.',
        '<strong>Enforce Output Sanitization &amp; Strict Permissions:</strong> Treat every AI-generated command, query, or HTML snippet as untrusted input — run least-privilege sandboxes and strict Content-Security-Policy (CSP) guards before execution.',
        '<strong>Maintain Verifiable Provenance:</strong> Keep human engineering sign-off and SHA-256 artifact checksums across CI/CD pipelines so automated AI tooling never pushes unreviewed security regressions.',
        '<strong>Monitor Egress &amp; Dependency Supply Chains:</strong> Pin Python/Node package lockfiles by hash and log outbound server requests to detect poisoned SDK updates early.'
      ]
    : (isRansom
      ? [
          '<strong>Prioritize Patching &amp; Attack-Surface Reduction:</strong> Apply vendor security updates immediately on internet-facing edge appliances, web servers, and identity providers — and close unnecessary management ports (SSH/RDP/DB) behind VPN allowlists.',
          '<strong>Verify 3-2-1 Immutable Offline Backups:</strong> Confirm at least one encrypted backup copy (such as Restic or Object-Lock WORM storage) sits completely offline so extortion or wiper malware cannot destroy recovery points.',
          '<strong>Enforce Phishing-Resistant FIDO2 / Passkey MFA:</strong> Migrate administrator, domain registrar, and financial accounts off SMS codes onto hardware security keys or platform Passkeys to neutralize credential replay.',
          '<strong>Preserve Tamper-Evident Logs for Incident Triage:</strong> Retain centralized authentication, DNS, and kernel <code>auditd</code> telemetry (and seal IOCs locally in <a href="../guides/offline-encrypted-threat-notes-incident-runbooks-cybernotes.html">CYBERNOTES</a>) so response teams can trace root causes rapidly.'
        ]
      : [
          '<strong>Apply Least-Privilege Architecture:</strong> Segment production workloads, run containers non-root with read-only filesystems, and isolate public web tiers from internal databases.',
          '<strong>Harden Edge Transport &amp; DNS Security:</strong> Enforce HTTPS with HSTS, Cloudflare Full (Strict) TLS, strict CSP headers, and DNS SPF/DKIM/DMARC <code>p=reject</code> to protect brand trust.',
          '<strong>Verify Builds &amp; Dependencies Continuously:</strong> Pin immutable release hashes, audit third-party libraries for CVEs, and run automated pre-commit secret-scanning checks.',
          '<strong>Practice Hands-On Defensive Drills:</strong> Reinforce incident response readiness regularly with our <a href="../guides/index.html">25 Original CyberDefense Field Guides</a> and the browser-sandboxed <a href="../terminal.html">TerminalDeck Defensive Training Arena</a>.'
        ]);

  return `
            <section class="wp-author-card mt-md" aria-label="WhiteHatDev Defensive Action Checklist">
              <span class="wp-author-card__kicker">WHITEHATDEV ENGINEERING BRIEF // PRACTICAL DEFENSIVE TAKEAWAYS</span>
              <h2>Actionable Defensive Checklist for Engineers &amp; Small Teams</h2>
              <p>
                Reading security headlines is only useful when translated into verifiable engineering controls. From an
                independent Linux and white-hat systems builder perspective at <strong>FuturisticSoftwares</strong>, here
                are four concrete defensive checks any developer, administrator, or small business team can apply today
                in response to developments like <em>${escHtml(title)}</em>:
              </p>
              <ul>
                ${bullets.map((b) => `<li>${b}</li>`).join('\n                ')}
              </ul>
              <p>
                Want step-by-step tested Linux commands and offline runbooks you can deploy in under ten minutes? Explore our
                <a href="../guides/index.html">25 Original Defensive Field Guides</a> or practice hands-on blue-team
                verification safely inside the <a href="../terminal.html">TerminalDeck Authorized Sandbox Arena</a>.
              </p>
            </section>`;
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
  const rawBodyWords = String(post.content || post.excerpt || '').trim().split(/\s+/).filter(Boolean).length;
  const bodyHtml = renderArticleMarkdownToHtml(post.content || post.excerpt || '') + (rawBodyWords < 460 ? buildDefensiveTakeawaysHtml(post) : '');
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

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13205">
  <link rel="stylesheet" href="../assets/css/base.css?v=13206">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13205">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13206">
  <link rel="stylesheet" href="../assets/css/news.css?v=13206">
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
              <a href="../terminal.html" class="hud-btn hud-btn--ghost hud-btn--sm">Practice in 300-Quest CTF Lab</a>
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
                <a class="wp-cat-row" href="../terminal.html"><span>300-Quest CTF Lab</span><span class="wp-cat-row__cnt">LAB</span></a>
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
  <script src="../assets/data/ctf-curriculum-100.js?v=13205" defer></script>
  <script src="../assets/data/pro-competition-arena.js?v=13206" defer></script>
  <script src="../assets/js/security-core.js?v=13205" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13206" defer></script>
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

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13205">
  <link rel="stylesheet" href="../assets/css/base.css?v=13206">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13205">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13206">
  <link rel="stylesheet" href="../assets/css/news.css?v=13206">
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

          <h2>5. Defensive Threat Model &amp; Verification Standards</h2>
          <p>
            Before any release of <strong>${escHtml(craft.title)}</strong> is packaged for distribution, our engineering
            pipeline executes a deterministic security verification checklist: strict input boundary sanitization,
            zero runtime eval or dynamic script sinks, full Content Security Policy (CSP) verification on web surfaces,
            and static secret-leak auditing so no API tokens, local paths, or debug artifacts ever ship in production builds.
          </p>
          <ul>
            <li><strong>Zero-Telemetry Execution:</strong> Operates cleanly offline or inside isolated developer sandboxes without phoning home to third-party analytics brokers.</li>
            <li><strong>Cryptographic Integrity:</strong> Release packages are verified with SHA-256 checksums that operators can audit independently inside our browser-RAM <a href="../security.html">Web Crypto Integrity Verifier</a>.</li>
            <li><strong>Least-Privilege Runtime:</strong> Avoids unnecessary elevated privileges, keeping filesystem, network, and browser API permissions scoped strictly to documented capabilities.</li>
          </ul>

          <h2>6. Practical Workflow Integration &amp; Companion Resources</h2>
          <p>
            Teams adopting <strong>${escHtml(craft.title)}</strong> typically pair it with hardened Debian/Ubuntu Linux
            workstations, firewall baseline rules, and encrypted offline engineering notes. To build a complete
            defensive environment around this software craft, explore our hands-on
            <a href="../guides/index.html">25 Original CyberDefense Field Guides</a>, review our
            <a href="../defense.html">Zero-Leak Architecture Standards</a>, or practice real-world configuration
            auditing safely inside the browser-sandboxed <a href="../terminal.html">TerminalDeck Training Arena</a>.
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
  <script src="../assets/data/ctf-curriculum-100.js?v=13205" defer></script>
  <script src="../assets/data/pro-competition-arena.js?v=13206" defer></script>
  <script src="../assets/js/security-core.js?v=13205" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13206" defer></script>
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

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13205">
  <link rel="stylesheet" href="../assets/css/base.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13205">
  <link rel="stylesheet" href="../assets/css/components.css?v=13186">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13205">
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
  <script src="../assets/data/ctf-curriculum-100.js?v=13205" defer></script>
  <script src="../assets/data/pro-competition-arena.js?v=13206" defer></script>
  <script src="../assets/js/security-core.js?v=13205" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13206" defer></script>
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

function renderGuideDetailHtml(guide, allGuides) {
  const canonicalUrl = `${BASE_ORIGIN}/guides/${guide.slug}.html`;
  const coverRel = `../${guide.coverImage}`;
  const ogImg = `${BASE_ORIGIN}/${guide.coverImage}`;
  const pubIso = guide.publishedAt || '2027-01-02T08:00:00Z';
  const pubNice = formatReadableDate(pubIso);
  const bodyHtml = renderArticleMarkdownToHtml(guide.content || guide.excerpt || '');
  const tags = Array.isArray(guide.tags) ? guide.tags : ['Cybersecurity', 'Linux', 'FuturisticSoftwares'];
  const sameNiche = allGuides.filter((g) => g.slug !== guide.slug && g.nicheKey === guide.nicheKey).slice(0, 4);
  const otherNiche = allGuides.filter((g) => g.slug !== guide.slug && g.nicheKey !== guide.nicheKey).slice(0, 2);
  const related = [...sameNiche, ...otherNiche];

  const ldJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: guide.title,
    description: guide.excerpt,
    image: ogImg,
    datePublished: pubIso,
    dateModified: pubIso,
    author: { '@type': 'Person', name: 'WhiteHatDev (Cabin Castle)', url: `${BASE_ORIGIN}/about.html` },
    publisher: {
      '@type': 'Organization',
      name: 'FuturisticSoftwares',
      logo: { '@type': 'ImageObject', url: `${BASE_ORIGIN}/assets/img/logo-mark.svg` }
    },
    mainEntityOfPage: canonicalUrl
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${escHtml(guide.title)} | FuturisticSoftwares Guides</title>
  <meta name="description" content="${escHtml((guide.excerpt || guide.title).slice(0, 160))}">
  <meta name="author" content="WhiteHatDev (Cabin Castle) — Team White Hat">
  <meta name="theme-color" content="#03070e">
  <link rel="canonical" href="${escHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Guides &amp; Cyber Feed" href="../rss.xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="FuturisticSoftwares">
  <meta property="og:title" content="${escHtml(guide.title)}">
  <meta property="og:description" content="${escHtml((guide.excerpt || guide.title).slice(0, 200))}">
  <meta property="og:url" content="${escHtml(canonicalUrl)}">
  <meta property="og:image" content="${escHtml(ogImg)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${ldJson}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap">

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13205">
  <link rel="stylesheet" href="../assets/css/base.css?v=13206">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13205">
  <link rel="stylesheet" href="../assets/css/components.css?v=13205">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13206">
  <link rel="stylesheet" href="../assets/css/news.css?v=13206">
  <link rel="stylesheet" href="../assets/css/universal-devices.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud-widgets.css?v=13205">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to guide content</a>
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
              <a href="index.html">Original Guides</a>
              <span aria-hidden="true">/</span>
              <span>${escHtml(guide.niche)}</span>
            </nav>

            <header class="wp-article-header">
              <div class="wp-badge-row">
                <span class="hud-tag hud-tag--accent">${escHtml(guide.niche)}</span>
                <span class="hud-tag hud-tag--emerald">${escHtml(guide.code)} • ${guide.readMinutes || 7} MIN READ</span>
                <span class="hud-tag hud-tag--amber">100% ORIGINAL FIELD GUIDE</span>
              </div>
              <h1 class="wp-article-title">${escHtml(guide.title)}</h1>
              <p class="wp-article-excerpt">${escHtml(guide.excerpt)}</p>
              <div class="wp-article-meta">
                <span>By <strong>WhiteHatDev (Cabin Castle)</strong> — Team White Hat</span>
                <span>•</span>
                <time datetime="${escHtml(pubIso)}">${escHtml(pubNice)}</time>
                <span>•</span>
                <span>Original 1200×630 HUD Artwork</span>
              </div>
            </header>

            <figure class="wp-article-cover">
              <img src="${escHtml(coverRel)}?v=13206" alt="${escHtml(guide.title)}" width="1200" height="630" fetchpriority="high" decoding="async">
            </figure>

            <div class="prose-hud wp-article-body">
              ${bodyHtml}
            </div>

            <div class="wp-article-tags mt-md">
              ${tags.map((t) => `<span class="hud-tag">${escHtml(t)}</span>`).join('\n              ')}
            </div>

            <aside class="wp-author-card mt-md" aria-label="Recommended Linux Hosting Partner">
              <span class="wp-author-card__kicker">RECOMMENDED INFRASTRUCTURE // OFFICIAL PARTNER</span>
              <strong>Host Your Secure Linux Site &amp; Custom .dev Domain on Hostinger</strong>
              <p>
                Ready to deploy your hardened Linux web app, static security blog, or custom <code>.dev</code> domain with free SSL and Cloudflare WAF? Launch on our official partner Hostinger using our studio referral link to support FuturisticSoftwares at no extra cost.
              </p>
              <div class="hud-btn-row mt-xs">
                <a href="https://www.hostinger.com/?REFERRALCODE=DPDCABINCEHM" target="_blank" rel="noopener noreferrer sponsored" class="hud-btn hud-btn--primary hud-btn--sm">Host Your Secure Linux Site on Hostinger →</a>
                <a href="../store.html" class="hud-btn hud-btn--ghost hud-btn--sm">Explore CYBERNOTES &amp; Studio Tools</a>
              </div>
            </aside>

            <div class="hud-btn-row mt-md">
              <a href="index.html" class="hud-btn hud-btn--primary hud-btn--sm">← All ${allGuides.length} Original Guides</a>
              <a href="../terminal.html" class="hud-btn hud-btn--ghost hud-btn--sm">Practice in 300-Quest TerminalDeck</a>
              <a href="../cyberdeckos.html" class="hud-btn hud-btn--ghost hud-btn--sm">Explore CyberDeckOS</a>
            </div>
          </article>

          <aside class="wp-sidebar" aria-label="Related guides and feeds">
            <section class="wp-widget">
              <h2 class="wp-widget__title">Related Field Guides</h2>
              <div class="wp-related-list">
                ${related.map((r) => `<a class="wp-related-item" href="${escHtml(r.slug)}.html"><strong>${escHtml(r.title)}</strong><span>${escHtml(r.niche)} • ${r.readMinutes || 7} min</span></a>`).join('\n                ')}
              </div>
            </section>
            <section class="wp-widget">
              <h2 class="wp-widget__title">Daily Cyber Defense Digest</h2>
              <div class="wp-digest-box">
                <p>Follow new CyberDeckOS hardening logs, TerminalDeck walkthroughs, and small-business ransomware guides via RSS 2.0.</p>
                <a href="../rss.xml" class="hud-btn hud-btn--primary hud-btn--sm">Subscribe via RSS 2.0 →</a>
                <a href="../about.html" class="hud-btn hud-btn--ghost hud-btn--sm">About WhiteHatDev (Since 2013)</a>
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
  <script src="../assets/data/ctf-curriculum-100.js?v=13205" defer></script>
  <script src="../assets/data/pro-competition-arena.js?v=13206" defer></script>
  <script src="../assets/js/security-core.js?v=13205" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13206" defer></script>
  <script src="../assets/js/network-telemetry.js?v=13205" defer></script>
  <script src="../assets/js/source-guard.js" defer></script>
</body>
</html>
`;
}

function renderGuidesIndexHtml(allGuides) {
  const canonicalUrl = `${BASE_ORIGIN}/guides/index.html`;
  const niches = [
    { key: 'defensive', id: 'niche-defensive', heading: 'Niche 01 // Learn Defensive Security & CYBERNOTES Field Labs (5 Guides)', desc: 'Ubuntu 24.04 auditd ransomware detection, zero-downtime UFW+Fail2Ban firewalls, WordPress/PHP backdoor defense, rootless Docker hardening & offline CYBERNOTES incident runbooks.' },
    { key: 'hardening', id: 'niche-hardening', heading: 'Niche 02 // CyberDeckOS Linux Hardening Diaries (7 Guides)', desc: 'Original terminal-recorded Debian kernel, KSPP sysctl, nftables Feodo C2, AppArmor, auditd, WireGuard & ZRAM/BFQ field diaries.' },
    { key: 'walkthrough', id: 'niche-walkthrough', heading: 'Niche 03 // TerminalDeck Defensive Quest Walkthroughs (7 Guides)', desc: 'Deep-dive defensive methodology for JWT auditing, CIDR subnet math, strict CSP, SPF/DKIM/DMARC, SUID/Cron audits, CVSS v3.1 & SSRF defense.' },
    { key: 'ransomware', id: 'niche-ransomware', heading: 'Niche 04 // Small Business & Local Linux Ransomware Defense (6 Guides)', desc: 'High-impact practical recovery guides for local retail, sari-sari stores, clinics & small offices — 10-minute POS backups, 3-2-1 WORM vaults, Cloudflare Free WAF, database hardening & Passkeys.' }
  ];

  const blocks = niches.map((n, nicheIdx) => {
    const items = allGuides.filter((g) => g.nicheKey === n.key);
    return `        <section id="${n.id}" class="mt-lg">
          <div class="hud-section-head">
            <div>
              <div class="hud-eyebrow">${escHtml(n.heading)}</div>
              <p class="hud-section-desc">${escHtml(n.desc)}</p>
            </div>
          </div>
          <div class="wof-grid mt-sm">
            ${items.map((g, itemIdx) => {
              const imgLoadAttr = nicheIdx === 0 && itemIdx === 0
                ? 'fetchpriority="high" decoding="async"'
                : (nicheIdx === 0 && itemIdx <= 2 ? 'decoding="async"' : 'loading="lazy" decoding="async"');
              return `<article class="wof-card">
              <a href="${escHtml(g.slug)}.html" class="wp-card-thumb-link">
                <img src="../${escHtml(g.coverImage)}?v=13206" alt="${escHtml(g.title)}" width="1200" height="630" ${imgLoadAttr} class="guide-cover-img">
              </a>
              <div class="wof-card__head">
                <span class="hud-tag hud-tag--accent">${escHtml(g.code)}</span>
                <span class="wof-card__rank-badge">${g.readMinutes || 7} MIN READ</span>
              </div>
              <h3 class="mt-xs mb-0"><a href="${escHtml(g.slug)}.html" class="wof-card__link">${escHtml(g.title)}</a></h3>
              <p class="wof-card__narrative">${escHtml(g.excerpt)}</p>
              <div class="wof-card__foot">
                <span>WhiteHatDev Original</span>
                <a href="${escHtml(g.slug)}.html" class="wof-card__link">Read Full Guide →</a>
              </div>
            </article>`;
            }).join('\n            ')}
          </div>
        </section>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${STRICT_CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${allGuides.length} Original Defensive Cybersecurity &amp; Linux Hardening Guides | FuturisticSoftwares</title>
  <meta name="description" content="${allGuides.length} 100%-original long-form guides authored by WhiteHatDev (Cabin Castle): Learn Defensive Security &amp; CYBERNOTES Labs, CyberDeckOS Hardening Diaries, TerminalDeck Walkthroughs, and Small Business Ransomware Defense.">
  <meta name="author" content="WhiteHatDev (Cabin Castle) — Team White Hat">
  <meta name="theme-color" content="#03070e">
  <link rel="canonical" href="${escHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Guides &amp; Cyber Feed" href="../rss.xml">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap">

  <link rel="stylesheet" href="../assets/css/tokens.css?v=13205">
  <link rel="stylesheet" href="../assets/css/base.css?v=13206">
  <link rel="stylesheet" href="../assets/css/hud.css?v=13205">
  <link rel="stylesheet" href="../assets/css/components.css?v=13205">
  <link rel="stylesheet" href="../assets/css/pages.css?v=13206">
  <link rel="stylesheet" href="../assets/css/news.css?v=13206">
  <link rel="stylesheet" href="../assets/css/universal-devices.css?v=13174">
  <link rel="stylesheet" href="../assets/css/hud-widgets.css?v=13205">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to ${allGuides.length} Original Defense Guides</a>
  <canvas id="holo-bg-canvas" aria-hidden="true"></canvas>

${buildSharedHeaderHtml('../', 'news')}

  <main id="main-content" class="site-main">
    <section class="page-banner">
      <div class="container">
        <div class="page-banner__box">
          <div class="hud-eyebrow">Learn Defensive Security // ${allGuides.length} Original 800-Word Guides • Zero Stock Images • 1200×630 Original WebP HUD Artwork</div>
          <h1>CyberDefense <span class="text-prism">Field Guides</span></h1>
          <p class="hud-section-desc">
            Every guide in this library is written from scratch by <strong>WhiteHatDev (Cabin Castle)</strong> using real
            <strong>CyberDeckOS</strong> terminal logs, <strong>CYBERNOTES</strong> defensive runbooks, <strong>TerminalDeck</strong> blue-team drills, and practical
            small-business ransomware defense playbooks — zero copied press releases, zero stock thumbnails.
          </p>
          <div class="hud-btn-row mt-md">
            <a href="#niche-defensive" class="hud-btn hud-btn--primary hud-btn--sm">01 // Learn Defensive Security (5)</a>
            <a href="#niche-hardening" class="hud-btn hud-btn--ghost hud-btn--sm">02 // CyberDeckOS Diaries (7)</a>
            <a href="#niche-walkthrough" class="hud-btn hud-btn--ghost hud-btn--sm">03 // TerminalDeck Walkthroughs (7)</a>
            <a href="#niche-ransomware" class="hud-btn hud-btn--ghost hud-btn--sm">04 // SMB Ransomware Defense (6)</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
${blocks}
      </div>
    </section>
  </main>

${buildSharedFooterHtml('../')}

  <script src="../assets/data/site-config.js" defer></script>
  <script src="../assets/data/cms-published.js?v=13186" defer></script>
  <script src="../assets/data/ctf-curriculum-100.js?v=13205" defer></script>
  <script src="../assets/data/pro-competition-arena.js?v=13206" defer></script>
  <script src="../assets/js/security-core.js?v=13205" defer></script>
  <script src="../assets/js/holo-engine.js" defer></script>
  <script src="../assets/js/hud-shell.js?v=13206" defer></script>
  <script src="../assets/js/network-telemetry.js?v=13205" defer></script>
  <script src="../assets/js/source-guard.js" defer></script>
</body>
</html>
`;
}

function writeSitemapXml(allPosts, crafts, allGuides = []) {
  const today = new Date().toISOString().slice(0, 10);
  const rootEntries = [
    ['/', today, 'daily', '1.0'],
    ['/guides/index.html', today, 'weekly', '0.98'],
    ['/news.html', today, 'hourly', '0.96'],
    ['/crafts/index.html', today, 'weekly', '0.95'],
    ['/gallery.html', today, 'weekly', '0.92'],
    ['/store.html', today, 'weekly', '0.90'],
    ['/cyberdeckos.html', today, 'weekly', '0.92'],
    ['/cyberdeckos-guide.html', today, 'weekly', '0.88'],
    ['/stats.html', today, 'monthly', '0.86'],
    ['/defense.html', today, 'monthly', '0.88'],
    ['/terminal.html', today, 'weekly', '0.90'],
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
  for (const g of allGuides) {
    urls.push(`  <url>\n    <loc>${BASE_ORIGIN}/guides/${escXml(g.slug)}.html</loc>\n    <lastmod>${toIsoDate(g.publishedAt)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.94</priority>\n  </url>`);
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

function writeRssXml(allPosts, allGuides = []) {
  const nowRfc = new Date().toUTCString();
  const combined = [
    ...allGuides.map((g) => ({
      title: g.title,
      link: `${BASE_ORIGIN}/guides/${g.slug}.html`,
      pubDate: new Date(g.publishedAt || Date.now()).toUTCString(),
      category: g.niche || 'Cybersecurity Guide',
      description: g.excerpt || g.title
    })),
    ...allPosts.slice(0, 25).map((p) => ({
      title: p.title,
      link: `${BASE_ORIGIN}/news/${p.slug}.html`,
      pubDate: new Date(p.publishedAt || Date.now()).toUTCString(),
      category: p.category || 'Cybersecurity',
      description: p.excerpt || p.title
    }))
  ];
  const items = combined.map((it) => `    <item>
      <title>${escXml(it.title)}</title>
      <link>${escXml(it.link)}</link>
      <guid isPermaLink="true">${escXml(it.link)}</guid>
      <pubDate>${escXml(it.pubDate)}</pubDate>
      <category>${escXml(it.category)}</category>
      <description>${escXml(it.description)}</description>
    </item>`).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FuturisticSoftwares — Defensive Linux Guides, TerminalDeck Walkthroughs &amp; Cyber Intel</title>
    <link>${BASE_ORIGIN}/guides/index.html</link>
    <atom:link href="${BASE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Original hands-on CyberDeckOS Linux hardening diaries, TerminalDeck defensive walkthroughs, small-business ransomware playbooks, and real-time threat briefings by WhiteHatDev (Cabin Castle).</description>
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

  const allGuides = [...GUIDES_NICHE_4, ...GUIDES_NICHE_1, ...GUIDES_NICHE_2, ...GUIDES_NICHE_3];
  const guidesDir = path.join(ROOT, 'guides');
  fs.mkdirSync(guidesDir, { recursive: true });
  fs.writeFileSync(path.join(guidesDir, 'index.html'), renderGuidesIndexHtml(allGuides), 'utf8');
  for (const g of allGuides) {
    fs.writeFileSync(path.join(guidesDir, `${g.slug}.html`), renderGuideDetailHtml(g, allGuides), 'utf8');
  }

  const crafts = loadProjectsCatalog().filter((c) => c && c.id);
  const craftsDir = path.join(ROOT, 'crafts');
  fs.mkdirSync(craftsDir, { recursive: true });
  fs.writeFileSync(path.join(craftsDir, 'index.html'), renderCraftsIndexHtml(crafts), 'utf8');
  for (const craft of crafts) {
    fs.writeFileSync(path.join(craftsDir, `${craft.id}.html`), renderCraftDetailHtml(craft, crafts), 'utf8');
  }

  updateNewsHtmlStaticIndex(merged);
  const sitemapCount = writeSitemapXml(merged, crafts, allGuides);
  writeRssXml(merged, allGuides);
  const robotsTxt = `# FuturisticSoftwares — Crawler & Google AdSense Directives\n# Allow search engines & Google AdSense Mediapartners full access to public editorial pages.\n\nUser-agent: Mediapartners-Google\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /backend/\nDisallow: /docs/\nDisallow: /.git/\n\nSitemap: ${BASE_ORIGIN}/sitemap.xml\n`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`BUILD_STATIC_OK GUIDES=${allGuides.length + 1} NEWS_PAGES=${merged.length} CRAFT_PAGES=${crafts.length + 1} SITEMAP_URLS=${sitemapCount} RSS=OK ORIGIN=${BASE_ORIGIN}`);
}

main();
