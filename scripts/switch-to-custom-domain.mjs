#!/usr/bin/env node
/**
 * FuturisticSoftwares — 1-Command Custom Domain Migration Helper (.dev / .com)
 * Usage:
 *   node scripts/switch-to-custom-domain.mjs futuristicsoftwares.dev
 *
 * Automatically:
 *   1. Writes root `CNAME` file for GitHub Pages custom domain binding
 *   2. Rebuilds all standalone Guides, News, Crafts, `sitemap.xml`, `rss.xml`, and `robots.txt`
 *      with canonicals pointing cleanly to `https://<your-domain>`
 *   3. Updates root HTML `<link rel="canonical">` and OpenGraph URLs from `futuristicsoftwares.github.io`
 *   4. Prints the exact Hostinger -> Cloudflare Free DNS + Google Search Console + AdSense steps
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const rawArg = String(process.argv[2] || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
if (!rawArg || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(rawArg)) {
  console.error('Usage: node scripts/switch-to-custom-domain.mjs futuristicsoftwares.dev');
  process.exit(1);
}

// 1. Write CNAME for GitHub Pages
fs.writeFileSync(path.join(ROOT, 'CNAME'), `${rawArg}\n`, 'utf8');
console.log(`[1/3] Wrote CNAME -> ${rawArg}`);

// 2. Update root HTML canonical / og:url references cleanly
const rootHtmls = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
let touched = 0;
for (const file of rootHtmls) {
  const full = path.join(ROOT, file);
  const src = fs.readFileSync(full, 'utf8');
  const next = src.replace(/https:\/\/futuristicsoftwares\.github\.io/gi, `https://${rawArg}`);
  if (next !== src) {
    fs.writeFileSync(full, next, 'utf8');
    touched += 1;
  }
}
console.log(`[2/3] Updated canonical/OG origin to https://${rawArg} across ${touched} root HTML pages`);

// 3. Rebuild static Guides, News, Crafts, sitemap.xml, rss.xml & robots.txt using new CNAME
execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-static-pages.mjs')], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, SITE_BASE_ORIGIN: `https://${rawArg}` }
});

console.log(`
[3/3] READY FOR https://${rawArg} DEPLOYMENT!
Next DNS & AdSense Steps:
  1. Buy ${rawArg} on Hostinger -> Add site to Cloudflare Free -> point Hostinger nameservers to Cloudflare.
  2. In Cloudflare DNS, add GitHub Pages 4 A records (@):
       185.199.108.153 | 185.199.109.153 | 185.199.110.153 | 185.199.111.153
     plus CNAME: www -> futuristicsoftwares.github.io (Gray cloud until Pages HTTPS verifies, then Orange cloud ON).
  3. Commit & push CNAME + rebuilt sitemap/pages -> GitHub Repo Settings -> Pages -> Enforce HTTPS ON.
  4. Verify https://${rawArg} in Google Search Console -> Submit https://${rawArg}/sitemap.xml.
  5. Wait 2-4 weeks for steady organic indexing -> Apply in Google AdSense -> add your real ca-pub ID & /ads.txt!
`);
