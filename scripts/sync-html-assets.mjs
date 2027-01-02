#!/usr/bin/env node
import fs from 'node:fs';

const rootHtmls = [
  '404.html', 'about.html', 'contact.html', 'cyberdeckos-guide.html',
  'cyberdeckos-release.html', 'cyberdeckos.html', 'defense.html',
  'gallery.html', 'index.html', 'news.html', 'privacy-policy.html',
  'security.html', 'stats.html', 'store.html', 'terminal.html', 'terms.html'
];

let updated = 0;
for (const f of rootHtmls) {
  if (!fs.existsSync(f)) continue;
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace(/tokens\.css(\?v=\d+)?/g, 'tokens.css?v=13205');
  c = c.replace(/base\.css(\?v=\d+)?/g, 'base.css?v=13206');
  c = c.replace(/hud\.css(\?v=\d+)?/g, 'hud.css?v=13205');
  c = c.replace(/components\.css(\?v=\d+)?/g, 'components.css?v=13205');
  c = c.replace(/hud-widgets\.css(\?v=\d+)?/g, 'hud-widgets.css?v=13205');
  c = c.replace(/pages\.css(\?v=\d+)?/g, 'pages.css?v=13206');
  c = c.replace(/news\.css(\?v=\d+)?/g, 'news.css?v=13206');
  c = c.replace(/security-core\.js(\?v=\d+)?/g, 'security-core.js?v=13205');
  c = c.replace(/hud-shell\.js(\?v=\d+)?/g, 'hud-shell.js?v=13206');
  c = c.replace(/network-telemetry\.js(\?v=\d+)?/g, 'network-telemetry.js?v=13205');
  c = c.replace(/world-ops\.js(\?v=\d+)?/g, 'world-ops.js?v=13205');
  c = c.replace(/ctf-curriculum-100\.js(\?v=\d+)?/g, 'ctf-curriculum-100.js?v=13205');
  c = c.replace(/evergreen-tutorials\.js(\?v=\d+)?/g, 'evergreen-tutorials.js?v=13205');
  c = c.replace(/news-app\.js(\?v=\d+)?/g, 'news-app.js?v=13205');
  c = c.replace(/gallery-app\.js(\?v=\d+)?/g, 'gallery-app.js?v=13205');
  c = c.replace(/href="about\.html#contact-sector">Contact/g, 'href="contact.html">Contact');
  if (!c.includes('href="guides/index.html"') && c.includes('href="news.html">News</a>')) {
    c = c.replace('href="news.html">News</a>', 'href="news.html">News</a>\n        <a href="guides/index.html">Guides</a>');
  }

  if (!c.includes('pro-competition-arena.js') && c.includes('assets/js/hud-shell.js')) {
    c = c.replace(
      /(<script\s+src="assets\/js\/hud-shell\.js\?v=13206"\s+defer><\/script>)/,
      '<script src="assets/data/pro-competition-arena.js?v=13206" defer></script>\n  $1'
    );
  }
  c = c.replace(/pro-competition-arena\.js(\?v=\d+)?/g, 'pro-competition-arena.js?v=13207');
  c = c.replace(/brand-ads\.js(\?v=\d+)?/g, 'brand-ads.js?v=13207');

  if (!c.includes('ctf-curriculum-100.js') && c.includes('assets/js/hud-shell.js')) {
    c = c.replace(
      /(<script\s+src="assets\/js\/hud-shell\.js\?v=13206"\s+defer><\/script>)/,
      '<script src="assets/data/ctf-curriculum-100.js?v=13205" defer></script>\n  $1'
    );
  }

  if (f === 'news.html') {
    if (!c.includes('evergreen-tutorials.js') && c.includes('assets/js/news-app.js')) {
      c = c.replace(
        /(<script\s+src="assets\/js\/news-app\.js\?v=13205"\s+defer><\/script>)/,
        '<script src="assets/data/evergreen-tutorials.js?v=13205" defer></script>\n  $1'
      );
    }
    if (!c.includes('rss.xml') && c.includes('manifest.webmanifest')) {
      c = c.replace(
        /(<link rel="manifest" href="manifest\.webmanifest">)/,
        '$1\n  <link rel="alternate" type="application/rss+xml" title="FuturisticSoftwares Cyber &amp; Tech Feed" href="rss.xml">'
      );
    }
    if (!c.includes('Daily Cyber Defense Digest') && c.includes('Editorial Desk')) {
      c = c.replace(
        /(<section class="wp-widget">\s*<h2 class="wp-widget__title">Editorial Desk<\/h2>)/,
        '<section class="wp-widget">\n              <h2 class="wp-widget__title">Daily Cyber Defense Digest</h2>\n              <div class="wp-digest-box">\n                <p>Get every new Linux hardening guide, AI security briefing, and active cyber attack analysis via RSS 2.0 or our editorial desk.</p>\n                <a href="rss.xml" class="hud-btn hud-btn--primary hud-btn--sm">Subscribe via RSS 2.0 →</a>\n                <a href="contact.html" class="hud-btn hud-btn--ghost hud-btn--sm">Contact Editorial Desk</a>\n              </div>\n            </section>\n\n            $1'
      );
    }
  }
  fs.writeFileSync(f, c, 'utf8');
  updated += 1;
}
console.log('SYNCED_ROOT_HTML_FILES=' + updated);
