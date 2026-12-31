#!/usr/bin/env node
/**
 * FuturisticSoftwares — 24/7 Hourly Real-Time Copyright-Safe Tech & Cyber News Publisher (v2.0)
 * ==============================================================================================
 * - Runs automatically EVERY 1 HOUR via GitHub Actions (cron: `0 * * * *`) — zero manual clicks
 *   required, publishing fresh real-time tech, AI, billionaire & cybersecurity dispatches 24/7
 *   even while sleeping or when your PC is powered off.
 * - Strictly REAL-TIME & COPYRIGHT-SAFE:
 *   1. Harvests live breaking metadata (headline, link, exact publication timestamp) from 10
 *      authoritative real-time sources (CISA KEV, BleepingComputer, The Hacker News,
 *      KrebsOnSecurity, TechCrunch, The Verge, Ars Technica, Hacker News API, and Google News
 *      Real-Time Tech Leaders & Cyber Wires). NEVER copies full copyrighted articles.
 *   2. Matches each breaking story to its real-world subject (e.g., Elon Musk, Mark Zuckerberg,
 *      Bill Gates, Sam Altman, Jensen Huang, Tim Cook, Sundar Pichai, Jeff Bezos, Satya Nadella,
 *      SpaceX, OpenAI, NVIDIA, Meta, Apple, Microsoft, CISA, etc.) and fetches a license-verified
 *      Creative Commons / Public Domain photograph via Wikipedia & Wikimedia Commons API, saving
 *      it locally into `assets/uploads/news-media/` with verified magic bytes and full photo credit.
 *   3. Composes 100% original analytical commentary (optional GEMINI_API_KEY / OPENAI_API_KEY AI
 *      enhancement or built-in zero-key WhiteHatDev editorial synthesis engine).
 *   4. Writes `assets/data/news-auto-feed.json` & `assets/data/news-auto-feed.js` cleanly without
 *      ever overwriting manual FS-VAULT Studio CMS articles in `assets/data/cms-published.js`.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const AUTO_JSON_PATH = path.join(ROOT_DIR, 'assets', 'data', 'news-auto-feed.json');
const AUTO_JS_PATH = path.join(ROOT_DIR, 'assets', 'data', 'news-auto-feed.js');
const CMS_PUB_JSON_PATH = path.join(ROOT_DIR, 'assets', 'data', 'cms-public.json');
const NEWS_MEDIA_DIR = path.join(ROOT_DIR, 'assets', 'uploads', 'news-media');
const NEWS_MEDIA_MANIFEST = path.join(NEWS_MEDIA_DIR, 'credits.json');

const BOT_UA = 'FuturisticSoftwares-NewsBot/2.0 (https://futuristicsoftwares.github.io/news.html; whitehatdev@futuristicsoftwares.dev)';

const argCountMatch = process.argv.find((a) => /^--count=\d+$/i.test(a));
const HOURLY_BACKFILL = process.argv.includes('--hourly-backfill');
const RESET_AUTO = process.argv.includes('--reset-auto');
const FORCE_RUN = process.argv.includes('--force');

const POSTS_PER_RUN = Math.max(
  1,
  Math.min(12, Number(argCountMatch ? argCountMatch.split('=')[1] : (process.env.AUTO_NEWS_COUNT || 1)))
);
const MAX_STORED_AUTO_POSTS = 100;
const FETCH_TIMEOUT_MS = 14000;

/* ---------- Fallback Owned 4K FuturisticSoftwares Cover Art (100% Original) ---------- */
const OWNED_COVERS = {
  'Cyber Attacks': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cyber-crimson.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-solar-amber.jpg'
  ],
  'Cyber Crime': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-crimson-ultraviolet.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-neon-tokyo.jpg'
  ],
  'Zero-Day & Advisories': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-emerald-matrix.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-lockscreen-sleep.jpg'
  ],
  'AI & Software': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-titanium-light.jpg'
  ],
  'Tech Leaders': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-obsidian-gold.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cobalt-orbital.jpg'
  ],
  'Tech News': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cobalt-orbital.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-neon-tokyo.jpg'
  ],
  'Micro-Blog': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-obsidian-gold.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg'
  ]
};

/* ---------- Verified Real-World Entity -> Wikipedia / Wikimedia Commons Photo Map ---------- */
/* Checked in priority order: Tech Billionaires & Leaders first so face portraits match accurately! */
const ENTITY_PHOTO_RULES = [
  { label: 'Elon Musk', wiki: 'Elon_Musk', portrait: true, rx: /\b(elon musk|musk's|musk)\b/i },
  { label: 'Mark Zuckerberg', wiki: 'Mark_Zuckerberg', portrait: true, rx: /\b(mark zuckerberg|zuckerberg's|zuckerberg)\b/i },
  { label: 'Bill Gates', wiki: 'Bill_Gates', portrait: true, rx: /\b(bill gates|gates foundation)\b/i },
  { label: 'Sam Altman', wiki: 'Sam_Altman', portrait: true, rx: /\b(sam altman|altman's|altman)\b/i },
  { label: 'Jensen Huang', wiki: 'Jensen_Huang', portrait: true, rx: /\b(jensen huang)\b/i },
  { label: 'Tim Cook', wiki: 'Tim_Cook', portrait: true, rx: /\b(tim cook)\b/i },
  { label: 'Sundar Pichai', wiki: 'Sundar_Pichai', portrait: true, rx: /\b(sundar pichai|pichai)\b/i },
  { label: 'Jeff Bezos', wiki: 'Jeff_Bezos', portrait: true, rx: /\b(jeff bezos|bezos|blue origin)\b/i },
  { label: 'Satya Nadella', wiki: 'Satya_Nadella', portrait: true, rx: /\b(satya nadella|nadella)\b/i },
  { label: 'Dario Amodei', wiki: 'Dario_Amodei', portrait: true, rx: /\b(dario amodei)\b/i },
  { label: 'Demis Hassabis', wiki: 'Demis_Hassabis', portrait: true, rx: /\b(demis hassabis|deepmind)\b/i },
  { label: 'Linus Torvalds', wiki: 'Linus_Torvalds', portrait: true, rx: /\b(linus torvalds)\b/i },
  { label: 'Lisa Su', wiki: 'Lisa_Su', portrait: true, rx: /\b(lisa su)\b/i },
  { label: 'Pavel Durov', wiki: 'Pavel_Durov', portrait: true, rx: /\b(pavel durov|telegram ceo)\b/i },
  { label: 'Vitalik Buterin', wiki: 'Vitalik_Buterin', portrait: true, rx: /\b(vitalik buterin)\b/i },
  { label: 'Larry Ellison', wiki: 'Larry_Ellison', portrait: true, rx: /\b(larry ellison)\b/i },
  { label: 'Donald Trump', wiki: 'Donald_Trump', portrait: true, rx: /\b(donald trump|trump administration)\b/i },

  /* Major Tech Platforms, Space, Chips & Cyber Infrastructure */
  { label: 'xAI / Elon Musk', wiki: 'Elon_Musk', portrait: true, rx: /\b(xai|grok)\b/i },
  { label: 'SpaceX', wiki: 'SpaceX_Starship', portrait: false, rx: /\b(spacex|starship|falcon 9|starlink)\b/i },
  { label: 'Tesla', wiki: 'Tesla,_Inc.', portrait: false, rx: /\b(tesla|cybertruck|robotaxi|optimus)\b/i },
  { label: 'OpenAI', wiki: 'Sam_Altman', portrait: true, rx: /\b(openai|chatgpt|gpt-5|gpt-4|sora)\b/i },
  { label: 'Meta', wiki: 'Mark_Zuckerberg', portrait: true, rx: /\b(meta ai|meta platforms|meta's|facebook|instagram|whatsapp|threads|llama)\b/i },
  { label: 'NVIDIA', wiki: 'Jensen_Huang', portrait: true, rx: /\b(nvidia|blackwell|cuda|geforce|h100|h200)\b/i },
  { label: 'Apple', wiki: 'Apple_Park', portrait: false, rx: /\b(apple|iphone|ipad|macos|ios\s*\d|macbook|safari|vision pro)\b/i },
  { label: 'Google', wiki: 'Googleplex', portrait: false, rx: /\b(google|alphabet|android|chrome|gemini|youtube|waymo)\b/i },
  { label: 'Microsoft', wiki: 'Microsoft_Redmond_campus', portrait: false, rx: /\b(microsoft|windows\s*1[01]|azure|copilot|exchange server|sharepoint|github)\b/i },
  { label: 'Amazon / AWS', wiki: 'Amazon_Web_Services', portrait: false, rx: /\b(amazon|aws|alexa)\b/i },
  { label: 'Anthropic', wiki: 'Artificial_intelligence', portrait: false, rx: /\b(anthropic|claude)\b/i },
  { label: 'NSA', wiki: 'National_Security_Agency', portrait: false, rx: /\b(nsa|national security agency)\b/i },
  { label: 'FBI / Law Enforcement', wiki: 'J._Edgar_Hoover_Building', portrait: false, rx: /\b(fbi|doj|europol|interpol|arrest|seized|indict)\b/i },
  { label: 'CISA Advisory', wiki: 'Cybersecurity', portrait: false, rx: /\b(cisa|kev|cve-\d{4}-\d+|zero-day|0-day)\b/i },
  { label: 'Bitcoin / Crypto', wiki: 'Bitcoin', portrait: false, rx: /\b(bitcoin|ethereum|crypto|blockchain|wallet drain|defi)\b/i },
  { label: 'Quantum Computing', wiki: 'Quantum_computing', portrait: false, rx: /\b(quantum|qubit)\b/i },
  { label: 'Linux / Open Source', wiki: 'Server_room', portrait: false, rx: /\b(linux|ubuntu|debian|kernel|docker|kubernetes|open source|server)\b/i },
  { label: 'Ransomware / Data Center', wiki: 'Data_center', portrait: false, rx: /\b(ransomware|data breach|ddos|cyberattack|botnet|malware|hacker|phishing|vpn|firewall|router)\b/i },
  { label: 'NASA / Space Tech', wiki: 'International_Space_Station', portrait: false, rx: /\b(nasa|satellite|orbit|rocket|moon|mars)\b/i }
];

const SAFE_LICENSE_RE = /\b(CC0|Public domain|PD(?:-[A-Za-z0-9]+)?|CC[- ]BY(?:-SA)?(?:\s*[\d.]+)?|GFDL|GPL|MIT|FAL)\b/i;
const FORBIDDEN_LICENSE_RE = /\b(Non-free|Fair use|All rights reserved|Copyrighted free use|Restricted)\b/i;

function cleanText(val, maxLen = 240) {
  return String(val || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#8217;|&#x2019;/g, "'")
    .replace(/&#8216;|&#x2018;/g, "'")
    .replace(/&#8220;|&#8221;|&#x201c;|&#x201d;/g, '"')
    .replace(/&#8211;|&#8212;|&#x2013;|&#x2014;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) && code >= 32 && code <= 126 ? String.fromCharCode(code) : ' ';
    })
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function safeHttpsUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
  } catch (_e) { /* ignore */ }
  return '';
}

async function fetchWithTimeout(url, accept = 'application/json, application/xml, text/xml, */*') {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': BOT_UA,
        'Accept': accept
      }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchBinaryWithTimeout(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': BOT_UA }
    });
    if (!resp.ok) return null;
    const ct = String(resp.headers.get('content-type') || '').toLowerCase();
    const buf = Buffer.from(await resp.arrayBuffer());
    if (buf.length < 4096 || buf.length > 2.5 * 1024 * 1024) return null;
    // Strictly validate real raster binary magic bytes (JPEG, PNG, WebP)
    const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    const isWebp = buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
    if (!isJpg && !isPng && !isWebp) return null;
    const ext = isJpg ? 'jpg' : isPng ? 'png' : 'webp';
    return { buf, ext, ct };
  } catch (_e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Wikimedia Commons Verified CC/PD Entity Image Resolver & Local Cache ---------- */

function readMediaCreditsManifest() {
  try {
    if (fs.existsSync(NEWS_MEDIA_MANIFEST)) {
      const data = JSON.parse(fs.readFileSync(NEWS_MEDIA_MANIFEST, 'utf8'));
      if (data && typeof data === 'object') return data;
    }
  } catch (_e) { /* fresh */ }
  return {};
}

function writeMediaCreditsManifest(map) {
  try {
    fs.mkdirSync(NEWS_MEDIA_DIR, { recursive: true });
    const tmp = `${NEWS_MEDIA_MANIFEST}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(map, null, 2), 'utf8');
    fs.renameSync(tmp, NEWS_MEDIA_MANIFEST);
  } catch (_e) { /* ignore */ }
}

function detectStoryEntity(item) {
  const hay = `${item.rawTitle || ''} ${item.sourceName || ''}`;
  for (const rule of ENTITY_PHOTO_RULES) {
    if (rule.rx.test(hay)) {
      return rule;
    }
  }
  return null;
}

async function resolveEntityPhoto(entityRule, creditsCache) {
  if (!entityRule || !entityRule.wiki) return null;
  const slug = slugify(entityRule.wiki);
  if (!slug) return null;

  // Return cached verified local file immediately (zero redundant downloads!)
  const cached = creditsCache[slug];
  if (cached && cached.relPath && fs.existsSync(path.join(ROOT_DIR, cached.relPath))) {
    return {
      coverImage: cached.relPath,
      coverIsPortrait: Boolean(entityRule.portrait),
      imageCredit: cached.credit || `Photo: Wikimedia Commons (${cached.license || 'CC / Public Domain'})`,
      matchedEntity: entityRule.label
    };
  }

  try {
    const sumRaw = await fetchWithTimeout(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(entityRule.wiki)}`,
      'application/json'
    );
    const sum = JSON.parse(sumRaw);
    const origUrl = sum?.originalimage?.source || sum?.thumbnail?.source || '';
    if (!origUrl) return null;

    let fileName = '';
    try {
      fileName = decodeURIComponent(new URL(origUrl).pathname.split('/').pop() || '');
    } catch (_e) {
      return null;
    }
    if (!fileName || /\.(svg|ogg|ogv|webm|pdf|tif|tiff)$/i.test(fileName)) return null;

    const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(fileName)}&prop=imageinfo&iiprop=extmetadata|url|mime&iiurlwidth=800&format=json`;
    const metaRaw = await fetchWithTimeout(apiUrl, 'application/json');
    const metaJson = JSON.parse(metaRaw);
    const pages = Object.values(metaJson?.query?.pages || {});
    const ii = pages[0]?.imageinfo?.[0];
    if (!ii) return null;

    const license = cleanText(ii?.extmetadata?.LicenseShortName?.value || '', 48);
    if (!license || FORBIDDEN_LICENSE_RE.test(license) || !SAFE_LICENSE_RE.test(license)) {
      return null;
    }

    const artist = cleanText(ii?.extmetadata?.Artist?.value || '', 64);
    const downloadUrl = ii.thumburl || ii.url;
    if (!downloadUrl) return null;

    const img = await fetchBinaryWithTimeout(downloadUrl);
    if (!img) return null;

    fs.mkdirSync(NEWS_MEDIA_DIR, { recursive: true });
    const fileOut = `${slug}.${img.ext}`;
    const fullOut = path.join(NEWS_MEDIA_DIR, fileOut);
    const relPath = `assets/uploads/news-media/${fileOut}`;
    fs.writeFileSync(`${fullOut}.tmp`, img.buf);
    fs.renameSync(`${fullOut}.tmp`, fullOut);

    const credit = artist && !/unknown/i.test(artist)
      ? `Photo: ${artist} • Wikimedia Commons (${license})`
      : `Photo: Wikimedia Commons (${license})`;

    creditsCache[slug] = {
      relPath,
      label: entityRule.label,
      wiki: entityRule.wiki,
      license,
      artist,
      credit,
      cachedAt: new Date().toISOString()
    };
    writeMediaCreditsManifest(creditsCache);

    return {
      coverImage: relPath,
      coverIsPortrait: Boolean(entityRule.portrait),
      imageCredit: credit,
      matchedEntity: entityRule.label
    };
  } catch (_e) {
    return null;
  }
}

/* ---------- 10 Real-Time Feed Harvesters (Metadata ONLY: Headline + Link + Exact Timestamp) ---------- */

async function fetchCisaKevItems() {
  const raw = await fetchWithTimeout('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json', 'application/json');
  const data = JSON.parse(raw);
  const vulns = Array.isArray(data?.vulnerabilities) ? data.vulnerabilities : [];
  const recent = vulns
    .slice()
    .sort((a, b) => String(b.dateAdded || '').localeCompare(String(a.dateAdded || '')))
    .slice(0, 8);
  return recent.map((v) => ({
    sourceName: 'CISA KEV (Public Domain)',
    sourceHost: 'cisa.gov',
    rawTitle: cleanText(`${v.cveID}: ${v.vendorProject} ${v.product} — ${v.vulnerabilityName}`, 160),
    url: `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(v.cveID || '')}`,
    publishedAt: v.dateAdded ? new Date(`${v.dateAdded}T08:00:00Z`).toISOString() : new Date().toISOString(),
    hintCategory: 'Zero-Day & Advisories',
    meta: {
      cve: cleanText(v.cveID, 32),
      vendor: cleanText(v.vendorProject, 60),
      product: cleanText(v.product, 60),
      dueDate: cleanText(v.dueDate, 24),
      ransomwareUse: cleanText(v.knownRansomwareCampaignUse || 'Unknown', 32)
    }
  }));
}

async function fetchHackerNewsItems() {
  const raw = await fetchWithTimeout(
    'https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=points%3E50&hitsPerPage=24',
    'application/json'
  );
  const data = JSON.parse(raw);
  const hits = Array.isArray(data?.hits) ? data.hits : [];
  return hits
    .filter((h) => h && h.title && safeHttpsUrl(h.url))
    .slice(0, 14)
    .map((h) => {
      let host = 'news.ycombinator.com';
      try { host = new URL(h.url).hostname.replace(/^www\./i, ''); } catch (_e) { /* ignore */ }
      return {
        sourceName: `Hacker News (${host})`,
        sourceHost: host,
        rawTitle: cleanText(h.title, 160),
        url: safeHttpsUrl(h.url),
        publishedAt: h.created_at && Number.isFinite(Date.parse(h.created_at)) ? new Date(h.created_at).toISOString() : new Date().toISOString(),
        hintCategory: '',
        meta: { points: Number(h.points || 0), comments: Number(h.num_comments || 0) }
      };
    });
}

function parseRssMetadata(xml, sourceName, defaultCat, isGoogleNews = false) {
  const items = [];
  const itemRe = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let m;
  const maxTake = isGoogleNews ? 18 : 12;
  while ((m = itemRe.exec(xml)) !== null && items.length < maxTake) {
    const blk = m[1];
    const titleM = blk.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkM = blk.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || blk.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const dateM = blk.match(/<(?:pubDate|published|updated)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated)>/i);
    const srcM = blk.match(/<source[^>]*>([\s\S]*?)<\/source>/i);

    let title = cleanText(titleM ? titleM[1] : '', 180);
    const link = safeHttpsUrl(cleanText(linkM ? linkM[1] : '', 420));
    let actualSource = sourceName;
    let host = '';
    try { host = new URL(link).hostname.replace(/^www\./i, ''); } catch (_e) { /* ignore */ }

    if (isGoogleNews) {
      const pubName = cleanText(srcM ? srcM[1] : '', 60);
      const dashSplit = title.lastIndexOf(' - ');
      if (dashSplit > 18) {
        if (!pubName) actualSource = title.slice(dashSplit + 3).trim();
        else actualSource = pubName;
        title = title.slice(0, dashSplit).trim();
      } else if (pubName) {
        actualSource = pubName;
      }
      host = actualSource || 'Google News Wire';
    }

    if (title.length < 16 || !link) continue;
    const pubMs = dateM ? Date.parse(cleanText(dateM[1], 64)) : NaN;
    items.push({
      sourceName: actualSource,
      sourceHost: host || actualSource,
      rawTitle: title.slice(0, 160),
      url: link,
      publishedAt: Number.isFinite(pubMs) ? new Date(pubMs).toISOString() : new Date().toISOString(),
      hintCategory: defaultCat,
      meta: {}
    });
  }
  return items;
}

async function fetchRssSource(url, sourceName, defaultCat, isGoogleNews = false) {
  const xml = await fetchWithTimeout(url, 'application/rss+xml, application/atom+xml, application/xml, text/xml');
  return parseRssMetadata(xml, sourceName, defaultCat, isGoogleNews);
}

/* ---------- Topic & Category Classifier ---------- */

function classifyTopic(item) {
  const t = String(item.rawTitle || '').toLowerCase();
  if (item.hintCategory === 'Zero-Day & Advisories' || /\b(cve-\d{4}-\d+|zero[- ]?day|0[- ]?day|patch tuesday|critical flaw|rce|vulnerability|advisory|cisa)\b/i.test(t)) {
    return 'Zero-Day & Advisories';
  }
  if (/\b(ransomware|ddos|breach|hacked|cyberattack|cyber[- ]?attack|malware|trojan|botnet|backdoor|apt\d*|wiper|intrusion|exploit|data leak)\b/i.test(t)) {
    return 'Cyber Attacks';
  }
  if (/\b(scam|fraud|phishing|arrest|indict|seized|fbi|europol|interpol|darknet|dark web|crypto theft|drain|extortion|cybercrime|cyber[- ]?crime|identity theft)\b/i.test(t)) {
    return 'Cyber Crime';
  }
  if (/\b(elon musk|bill gates|sam altman|mark zuckerberg|jensen huang|tim cook|satya nadella|jeff bezos|sundar pichai|dario amodei|demis hassabis|pavel durov|lisa su)\b/i.test(t)) {
    return 'Tech Leaders';
  }
  if (/\b(ai|llm|openai|anthropic|gemini|claude|gpt|deepseek|nvidia|gpu|neural|model|copilot|agentic|python|rust|linux|kernel|docker|kubernetes|browser|open[- ]?source|github|software|developer|coding|xai|grok)\b/i.test(t)) {
    return 'AI & Software';
  }
  if (/\b(tesla|spacex|starlink|microsoft|apple|google|meta|amazon|semiconductor|chip|quantum|robot|hardware|satellite)\b/i.test(t)) {
    return 'Tech News';
  }
  return item.hintCategory || 'Tech News';
}

function extractTags(item, category, entityLabel) {
  const t = String(item.rawTitle || '').toLowerCase();
  const tags = new Set([category]);
  if (entityLabel) tags.add(entityLabel);
  const kwMap = [
    ['elon musk', 'Elon Musk'],
    ['zuckerberg', 'Mark Zuckerberg'],
    ['bill gates', 'Bill Gates'],
    ['sam altman', 'Sam Altman'],
    ['jensen huang', 'Jensen Huang'],
    ['tim cook', 'Tim Cook'],
    ['jeff bezos', 'Jeff Bezos'],
    ['pichai', 'Sundar Pichai'],
    ['ransomware', 'Ransomware'],
    ['phishing', 'Phishing'],
    ['zero-day', 'Zero-Day'],
    ['0-day', 'Zero-Day'],
    ['cve-', 'CVE'],
    ['malware', 'Malware'],
    ['linux', 'Linux'],
    ['ai', 'AI'],
    ['openai', 'OpenAI'],
    ['gemini', 'Gemini'],
    ['nvidia', 'NVIDIA'],
    ['spacex', 'SpaceX'],
    ['tesla', 'Tesla'],
    ['meta', 'Meta'],
    ['microsoft', 'Microsoft'],
    ['apple', 'Apple'],
    ['google', 'Google'],
    ['quantum', 'Quantum'],
    ['ddos', 'DDoS'],
    ['breach', 'Data Breach'],
    ['botnet', 'Botnet']
  ];
  for (const [needle, label] of kwMap) {
    if (t.includes(needle)) tags.add(label);
    if (tags.size >= 5) break;
  }
  if (item.meta?.cve) tags.add(item.meta.cve);
  tags.add('Real-Time Wire');
  return [...tags].slice(0, 6);
}

/* ---------- Optional AI Original Micro-Blog Composer (Strictly Optional Secret) ---------- */

async function tryAiOriginalRewrite(item, category, entityLabel) {
  const geminiKey = String(process.env.GEMINI_API_KEY || '').trim();
  const openaiKey = String(process.env.OPENAI_API_KEY || '').trim();
  if (!geminiKey && !openaiKey) return null;

  const prompt = [
    'You are the lead white-hat cybersecurity & technology editor for FuturisticSoftwares.',
    'Write a 100% ORIGINAL, deeply informative, copyright-safe article based ONLY on this factual breaking news metadata.',
    'Do NOT copy sentences from external news outlets. Deliver thorough technical explanation, strategic context, and actionable checklists.',
    `Headline metadata: ${item.rawTitle}`,
    `Source outlet: ${item.sourceName} (${item.sourceHost})`,
    `Category: ${category}`,
    entityLabel ? `Key subject: ${entityLabel}` : '',
    item.meta?.cve ? `CVE: ${item.meta.cve} (${item.meta.vendor} ${item.meta.product})` : '',
    'Return strict JSON with keys: "title" (concise original headline <=125 chars), "excerpt" (<=240 chars), "content" (450-580 words formatted with "## Section Heading" subheadings, clear paragraphs, and "- Bullet item" actionable checklist takeaways separated by double newlines).'
  ].filter(Boolean).join('\n');

  try {
    if (geminiKey) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 16000);
      try {
        const resp = await fetch(url, {
          method: 'POST',
          signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.55, responseMimeType: 'application/json' }
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const parsed = JSON.parse(txt);
          if (parsed && parsed.title && parsed.content && parsed.content.length > 120) {
            return {
              title: cleanText(parsed.title, 150),
              excerpt: cleanText(parsed.excerpt || parsed.content.slice(0, 210), 260),
              content: String(parsed.content).trim().slice(0, 3500)
            };
          }
        }
      } finally {
        clearTimeout(timer);
      }
    }
    if (openaiKey) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 16000);
      try {
        const resp = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${openaiKey}` },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            temperature: 0.55,
            response_format: { type: 'json_object' },
            messages: [{ role: 'user', content: prompt }]
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          const txt = data?.choices?.[0]?.message?.content || '';
          const parsed = JSON.parse(txt);
          if (parsed && parsed.title && parsed.content && parsed.content.length > 120) {
            return {
              title: cleanText(parsed.title, 150),
              excerpt: cleanText(parsed.excerpt || parsed.content.slice(0, 210), 260),
              content: String(parsed.content).trim().slice(0, 3500)
            };
          }
        }
      } finally {
        clearTimeout(timer);
      }
    }
  } catch (_e) { /* graceful fallback below */ }
  return null;
}

/* ---------- Deterministic Zero-Key Copyright-Safe Original Commentary Engine ---------- */

function formatUtcStamp(iso) {
  const d = new Date(iso || Date.now());
  if (Number.isNaN(d.getTime())) return 'today';
  return d.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
}

function composeDeterministicOriginalPost(item, category, entityLabel) {
  const cleanHead = item.rawTitle;
  const outlet = item.sourceName || item.sourceHost || 'verified public wire';
  const stamp = formatUtcStamp(item.publishedAt);

  if (category === 'Zero-Day & Advisories' && item.meta?.cve) {
    const { cve, vendor, product, dueDate, ransomwareUse } = item.meta;
    const title = `Advisory Brief: ${cve} Impacts ${vendor} ${product} — Patch & Mitigation Checklist`;
    const excerpt = `CISA added ${cve} (${vendor} ${product}) to the Known Exploited Vulnerabilities catalog. Defenders should prioritize inventory triage, edge containment, and rapid patching before ${dueDate || 'exposure escalates'}.`;
    const content = [
      `Real-time federal vulnerability telemetry recorded active exploitation linked to ${cve} affecting ${vendor} ${product}, indexed in the public CISA Known Exploited Vulnerabilities (KEV) catalog (${stamp}). Known ransomware campaign correlation is currently classified as: ${ransomwareUse || 'Under Active Review'}.`,
      `## Why This Vulnerability Requires Immediate Action`,
      `Once a security flaw reaches the CISA KEV registry, public proof-of-concept exploit chains and automated internet-wide scanners typically begin targeting exposed deployments within hours. Unpatched instances of ${vendor} ${product} sitting on perimeter networks or cloud subnets become high-value initial access entry points for opportunistic intrusion brokers and extortion groups.`,
      `## Defensive Architecture & Incident Triage`,
      `Security and infrastructure teams should immediately inventory every host, appliance, VM, and container running ${vendor} ${product}. Correlate reverse-proxy, WAF, and authentication logs around the disclosure window for anomalous outbound connections, unexpected administrative sessions, or newly created privileged accounts.`,
      `## Actionable Mitigation Checklist`,
      [
        `- Inventory all internal and internet-facing ${vendor} ${product} deployments and compare build versions against the vendor's patched release notes.`,
        `- Apply the official vendor security patch or documented compensating workaround ahead of the ${dueDate || 'earliest emergency maintenance window'}.`,
        `- Isolate administrative interfaces behind VPN, zero-trust identity proxies, or strict allowlisted IP rules with FIDO2 hardware MFA.`,
        `- Rotate API tokens, service credentials, and session signing keys if perimeter logs show unexplained access prior to patching.`,
        `- Preserve immutable SHA-256 timestamped evidence logs and inspect the official NVD vulnerability record via the reference link below.`
      ].join('\n')
    ].join('\n\n');
    return { title: cleanText(title, 150), excerpt: cleanText(excerpt, 280), content };
  }

  const subjectLine = entityLabel ? ` involving ${entityLabel}` : '';
  const subjectRef = entityLabel || 'leading technology and security ecosystems';
  const angles = {
    'Tech Leaders': {
      prefix: entityLabel ? `${entityLabel} Desk` : 'Tech Leaders Brief',
      lead: `Breaking real-time industry coverage tracked via ${outlet} (${stamp}) centers on a major development${subjectLine}: "${cleanHead}". Announcements and strategic pivots linked to ${subjectRef} consistently act as bellwethers for global AI infrastructure, cloud architecture, silicon investment, and platform governance.`,
      whyTitle: '## Why This Matters Across Tech & Engineering',
      whyBody: `Executive strategy shifts at tier-one technology companies rarely stay confined to headlines. Changes in compute allocation, open-versus-closed model licensing, product roadmaps, or regulatory posture quickly cascade into developer API pricing, enterprise cloud roadmaps, and hardware supply chains used by startups and independent studios worldwide.`,
      deepTitle: '## Strategic & Ecosystem Breakdown',
      deepBody: `For software architects, cybersecurity defenders, and founders following ${subjectRef}, the crucial signal lies in execution velocity and platform dependency risk. Building portable applications with clean abstraction layers, open data formats, and multi-provider fallback ensures your stack benefits from industry breakthroughs without exposing users to sudden policy or pricing shifts.`,
      checks: [
        `- Track official primary announcements and engineering blogs from ${subjectRef} rather than relying on secondhand social rumors.`,
        `- Review any third-party SDKs, cloud APIs, or model integrations in your stack that depend on platforms connected to this news.`,
        `- Keep local fallback workflows and open-standard exports ready so your projects stay resilient during rapid platform transitions.`,
        `- Open the verified primary reference link below to read the complete upstream reporting and full timeline.`
      ]
    },
    'Cyber Attacks': {
      prefix: 'Threat Brief',
      lead: `Real-time cybersecurity reporting surfaced via ${outlet} (${stamp}) highlights an active attack development${subjectLine}: "${cleanHead}". Live incidents of this profile reinforce how rapidly modern adversaries exploit exposed edge appliances, stale credentials, and unmonitored third-party integrations.`,
      whyTitle: '## Operational Risk & Attack Surface Analysis',
      whyBody: `Contemporary threat campaigns combine automated reconnaissance with targeted lateral movement. Even when an initial disclosure focuses on a single sector or vendor, copycat actors routinely repurpose the same exploitation playbook across smaller organizations, SaaS dashboards, and developer hosting environments within days.`,
      deepTitle: '## Defensive Architecture & Containment Strategy',
      deepBody: `Effective resilience relies on defense-in-depth rather than a single perimeter tool. Enforcing strict default-deny egress filtering, segregating administrative control planes from public web ports, and monitoring DNS/TLS telemetry for newly registered command-and-control domains significantly narrows the attacker's dwell window.`,
      checks: [
        `- Audit public-facing ports, reverse proxies, VPN gateways, and web portals for outdated firmware or unnecessary exposure.`,
        `- Enforce phishing-resistant MFA (FIDO2 / WebAuthn hardware keys) on every developer, hosting, DNS, and admin console.`,
        `- Verify that immutable offline backups exist and test restoration integrity on an isolated machine.`,
        `- Preserve raw request timestamps and SHA-256 hashes if suspicious telemetry appears, and review the primary security source linked below.`
      ]
    },
    'Cyber Crime': {
      prefix: 'Cyber Crime Watch',
      lead: `A breaking cyber-crime and enforcement update indexed via ${outlet} (${stamp}) draws attention to: "${cleanHead}". Organized fraud networks, credential harvesters, and extortion affiliates continuously adapt infrastructure and social-engineering lures to bypass traditional email and browser filters.`,
      whyTitle: '## How Threat Networks Monetize & Evade Detection',
      whyBody: `Modern cybercrime operates as a modular supply chain—separating phishing-kit authors, initial access brokers, residential-proxy operators, and money-laundering mules. Understanding these operational layers helps investigators, businesses, and everyday citizens recognize early warning signs before irreversible financial or identity loss occurs.`,
      deepTitle: '## Practical Protection & Lawful Reporting Posture',
      deepBody: `High-impact defense starts with eliminating single points of credential failure: unique password-manager credentials per service, hardened browser profiles stripped of untrusted extensions, and zero-trust verification of unexpected payment, login, or urgent support messages.`,
      checks: [
        `- Inspect exact domain spelling and TLS certificate authenticity before entering credentials or approving MFA prompts.`,
        `- Separate privileged administrative accounts and financial sessions into dedicated hardened browser profiles.`,
        `- Never execute unverified terminal commands, cracked installers, or browser scripts sent via unsolicited messages.`,
        `- Preserve full message headers, URLs, and cryptographic evidence before filing formal reports with national CERT or cybercrime authorities.`
      ]
    },
    'Zero-Day & Advisories': {
      prefix: 'Security Advisory',
      lead: `Fresh vulnerability intelligence reported via ${outlet} (${stamp}) centers on: "${cleanHead}". Rapid awareness of newly disclosed flaws gives defenders vital lead time before automated scanning bots weaponize proof-of-concept payloads across the public internet.`,
      whyTitle: '## Exploit Velocity & Patch Priority',
      whyBody: `The window between public vulnerability disclosure and mass exploitation has shrunk from weeks to mere hours. Treating critical advisories as immediate inventory exercises—rather than waiting for routine monthly maintenance—dramatically lowers incident-response cost and operational disruption.`,
      deepTitle: '## Compensating Controls While Patching',
      deepBody: `Where upstream vendor fixes are still propagating across Linux distributions or enterprise appliances, layering compensating defenses—strict WAF request filtering, AppArmor/SELinux process confinement, and least-privilege network segmentation—blocks exploit chains from escalating into host compromise.`,
      checks: [
        `- Map affected software versions across servers, developer laptops, containers, and edge devices immediately.`,
        `- Apply official signed vendor updates and verify cryptographic SHA-256 package checksums prior to deployment.`,
        `- Enable runtime containment (AppArmor, seccomp, non-root containers) to shrink post-exploitation blast radius.`,
        `- Consult the primary upstream advisory linked below for exact affected version ranges and vendor workarounds.`
      ]
    },
    'AI & Software': {
      prefix: 'AI & Engineering Desk',
      lead: `Live software and AI engineering coverage tracked via ${outlet} (${stamp}) examines${subjectLine}: "${cleanHead}". Continuous advances across frontier foundation models, quantized local inference, GPU silicon, and open-source runtimes are reshaping modern application engineering at historic speed.`,
      whyTitle: '## Real-World Impact for Developers & Builders',
      whyBody: `Evaluating new AI capabilities and developer tools goes far beyond benchmark scores. Production engineering teams must weigh inference latency, deterministic reliability, privacy boundaries, licensing clarity, and total compute cost before wiring new dependencies into customer-facing systems.`,
      deepTitle: '## Architecture, Privacy & Sovereignty Trade-Offs',
      deepBody: `Hybrid workflows—pairing local models for sensitive security, forensic, or personal data with carefully scoped cloud APIs for general tasks—allow teams to capture modern AI productivity while maintaining strict zero-leak data sovereignty and verifiable audit trails.`,
      checks: [
        `- Benchmark new models or frameworks against your own real workloads rather than synthetic marketing scores.`,
        `- Audit data-retention terms, telemetry defaults, and open-source license terms before deploying into production.`,
        `- Design modular provider interfaces so you can swap local or cloud backends without rewriting core application logic.`,
        `- Follow the primary reference source below to inspect upstream release notes, documentation, or benchmark datasets directly.`
      ]
    },
    'Tech News': {
      prefix: 'Tech Dispatch',
      lead: `Real-time technology reporting surfaced via ${outlet} (${stamp}) tracks a developing story${subjectLine}: "${cleanHead}". Shifts across consumer hardware, cloud infrastructure, space connectivity, and next-generation silicon increasingly intersect with software performance and digital privacy.`,
      whyTitle: '## Industry Context & Downstream Shifts',
      whyBody: `Hardware cycles, connectivity breakthroughs, and major platform updates set the operating constraints for the next three to five years of software design. Monitoring these trends early helps independent builders spot emerging niches, optimize cross-device compatibility, and adopt resilient architectures ahead of the curve.`,
      deepTitle: '## What Engineers & Power Users Should Watch Next',
      deepBody: `Pay close attention to open standards support, local repairability, energy efficiency, and long-term firmware security commitments. Products and platforms that pair strong hardware engineering with transparent security lifecycles consistently deliver the highest long-term value.`,
      checks: [
        `- Evaluate real-world specs, power draw, and long-term software update commitments before adopting new hardware.`,
        `- Check cross-platform compatibility across Linux, Windows, Android, and modern browser web standards.`,
        `- Watch for follow-up firmware advisories and developer SDK releases tied to this announcement.`,
        `- Click the primary reference link below to explore the complete upstream report and official technical details.`
      ]
    }
  };

  const pack = angles[category] || angles['Tech News'];
  const title = cleanHead.length > 108 ? `${pack.prefix}: ${cleanHead.slice(0, 105)}…` : `${pack.prefix}: ${cleanHead}`;
  const excerpt = `Real-time WhiteHatDev briefing on "${cleanHead}" (via ${outlet}) — full technical context, industry impact analysis, defensive checklist, and primary source link.`;
  const content = [
    pack.lead,
    pack.whyTitle,
    pack.whyBody,
    pack.deepTitle,
    pack.deepBody,
    '## Key Takeaways & Verification Checklist',
    pack.checks.join('\n')
  ].join('\n\n');
  return { title: cleanText(title, 150), excerpt: cleanText(excerpt, 280), content };
}

/* ---------- Storage & Deduplication Helpers ---------- */

function readExistingAutoFeed() {
  if (RESET_AUTO) {
    return { updatedAt: new Date().toISOString(), totalGenerated: 0, posts: [] };
  }
  try {
    if (fs.existsSync(AUTO_JSON_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(AUTO_JSON_PATH, 'utf8'));
      if (parsed && Array.isArray(parsed.posts)) return parsed;
    }
  } catch (_e) { /* fresh */ }
  return { updatedAt: new Date().toISOString(), totalGenerated: 0, posts: [] };
}

function readExistingManualPosts() {
  try {
    if (fs.existsSync(CMS_PUB_JSON_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(CMS_PUB_JSON_PATH, 'utf8'));
      if (parsed?.newsBlog?.posts && Array.isArray(parsed.newsBlog.posts)) {
        return parsed.newsBlog.posts;
      }
    }
  } catch (_e) { /* ignore */ }
  return [];
}

function normalizeDedupKey(str) {
  return String(str || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 64);
}

function pickFallbackCover(category, seedIdx) {
  const pool = OWNED_COVERS[category] || OWNED_COVERS['Tech News'];
  return pool[Math.abs(seedIdx) % pool.length];
}

function writeAutoFeedFiles(feedObj) {
  const jsonStr = JSON.stringify(feedObj, null, 2);
  const tmpJson = `${AUTO_JSON_PATH}.tmp`;
  fs.writeFileSync(tmpJson, jsonStr, 'utf8');
  fs.renameSync(tmpJson, AUTO_JSON_PATH);

  const jsStr = [
    '/* ============================================================================',
    ' * FuturisticSoftwares — 24/7 Hourly Real-Time Copyright-Safe News Feed (v2.0)',
    ' * Auto-published hourly by scripts/auto-publish-news.mjs via GitHub Actions.',
    ' * Original commentary + verified Wikimedia Commons CC/PD photos + source links.',
    ' * ============================================================================ */',
    '(function initAutoNewsFeed(global) {',
    "  'use strict';",
    `  global.FS_AUTO_NEWS_FEED = ${jsonStr};`,
    '})(window);',
    ''
  ].join('\n');
  const tmpJs = `${AUTO_JS_PATH}.tmp`;
  fs.writeFileSync(tmpJs, jsStr, 'utf8');
  fs.renameSync(tmpJs, AUTO_JS_PATH);
}

/* ---------- Main Pipeline ---------- */

async function main() {
  const startedAt = new Date().toISOString();
  console.log(`[AUTO-NEWS v2.0] Starting hourly real-time news cycle (target=${POSTS_PER_RUN}, backfill=${HOURLY_BACKFILL})...`);

  const existingFeed = readExistingAutoFeed();
  if (!FORCE_RUN && !HOURLY_BACKFILL && !RESET_AUTO && POSTS_PER_RUN === 1 && existingFeed.posts.length) {
    const newestMs = Date.parse(existingFeed.posts[0]?.publishedAt || 0);
    if (Number.isFinite(newestMs) && Date.now() - newestMs < 45 * 60 * 1000) {
      console.log('[AUTO-NEWS v2.0] Latest hourly dispatch was published <45 min ago. Skipping duplicate hourly burst.');
      process.exit(0);
    }
  }

  const sources = [
    {
      name: 'Google News — Tech Leaders & Billionaires',
      fn: () => fetchRssSource(
        'https://news.google.com/rss/search?q=(%22Elon+Musk%22+OR+%22Mark+Zuckerberg%22+OR+%22Bill+Gates%22+OR+%22Sam+Altman%22+OR+%22Jensen+Huang%22+OR+%22Tim+Cook%22+OR+%22Sundar+Pichai%22+OR+%22Jeff+Bezos%22+OR+%22Satya+Nadella%22)+when:2d&hl=en-US&gl=US&ceid=US:en',
        'Tech Leaders Wire',
        'Tech Leaders',
        true
      )
    },
    {
      name: 'Google News — Live Cyber & AI',
      fn: () => fetchRssSource(
        'https://news.google.com/rss/search?q=(cyberattack+OR+ransomware+OR+%22data+breach%22+OR+%22zero-day%22+OR+OpenAI+OR+SpaceX+OR+xAI+OR+NVIDIA)+when:2d&hl=en-US&gl=US&ceid=US:en',
        'Live Tech & Cyber Wire',
        'Cyber Attacks',
        true
      )
    },
    { name: 'CISA KEV', fn: fetchCisaKevItems },
    { name: 'BleepingComputer RSS', fn: () => fetchRssSource('https://www.bleepingcomputer.com/feed/', 'BleepingComputer', 'Cyber Attacks') },
    { name: 'The Hacker News RSS', fn: () => fetchRssSource('https://feeds.feedburner.com/TheHackersNews', 'The Hacker News', 'Cyber Attacks') },
    { name: 'KrebsOnSecurity RSS', fn: () => fetchRssSource('https://krebsonsecurity.com/feed/', 'KrebsOnSecurity', 'Cyber Crime') },
    { name: 'TechCrunch RSS', fn: () => fetchRssSource('https://techcrunch.com/feed/', 'TechCrunch', 'AI & Software') },
    { name: 'The Verge RSS', fn: () => fetchRssSource('https://www.theverge.com/rss/index.xml', 'The Verge', 'Tech News') },
    { name: 'Ars Technica RSS', fn: () => fetchRssSource('https://feeds.arstechnica.com/arstechnica/technology-lab', 'Ars Technica', 'Tech News') },
    { name: 'Hacker News API', fn: fetchHackerNewsItems }
  ];

  const settled = await Promise.allSettled(sources.map((s) => s.fn()));
  const harvested = [];
  settled.forEach((res, i) => {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      console.log(`  [OK] ${sources[i].name}: ${res.value.length} live items`);
      harvested.push(...res.value);
    } else {
      console.warn(`  [SKIP] ${sources[i].name}: ${res.reason?.message || 'unavailable'}`);
    }
  });

  if (!harvested.length) {
    console.error('[AUTO-NEWS v2.0] No upstream sources reachable in this cycle. Preserving existing feed.');
    process.exit(0);
  }

  const manualPosts = readExistingManualPosts();
  const seenUrls = new Set();
  const seenKeys = new Set();
  [...existingFeed.posts, ...manualPosts].forEach((p) => {
    if (p?.externalUrl) seenUrls.add(String(p.externalUrl).toLowerCase());
    if (p?.sourceTitleKey) seenKeys.add(p.sourceTitleKey);
    if (p?.title) seenKeys.add(normalizeDedupKey(p.title));
    if (p?.slug) seenKeys.add(normalizeDedupKey(p.slug));
  });

  // Sort harvested real-time items newest-first so EVERY run selects the freshest breaking headlines!
  harvested.sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));

  const candidates = [];
  const batchUrls = new Set();
  const batchKeys = new Set();
  for (const item of harvested) {
    const uKey = String(item.url || '').toLowerCase();
    const tKey = normalizeDedupKey(item.rawTitle);
    if (!uKey || !tKey || seenUrls.has(uKey) || seenKeys.has(tKey) || batchUrls.has(uKey) || batchKeys.has(tKey)) {
      continue;
    }
    batchUrls.add(uKey);
    batchKeys.add(tKey);
    const entityRule = detectStoryEntity(item);
    candidates.push({
      ...item,
      category: classifyTopic(item),
      entityRule,
      sourceTitleKey: tKey
    });
  }

  // Rotate category priority every hour so single-post hourly runs stay richly diverse across the day!
  const baseOrder = ['Tech Leaders', 'Cyber Attacks', 'AI & Software', 'Zero-Day & Advisories', 'Tech News', 'Cyber Crime'];
  const hourOffset = new Date().getUTCHours() % baseOrder.length;
  const catOrder = POSTS_PER_RUN === 1
    ? [...baseOrder.slice(hourOffset), ...baseOrder.slice(0, hourOffset)]
    : baseOrder;

  // Prefer stories with a recognized real-world entity (portrait/photo match) first inside each bucket
  const buckets = new Map();
  candidates.forEach((c) => {
    if (!buckets.has(c.category)) buckets.set(c.category, []);
    buckets.get(c.category).push(c);
  });
  buckets.forEach((arr) => {
    arr.sort((a, b) => {
      const aScore = (a.entityRule ? 2 : 0) + (a.entityRule?.portrait ? 1 : 0);
      const bScore = (b.entityRule ? 2 : 0) + (b.entityRule?.portrait ? 1 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0);
    });
  });

  // For multi-post runs, avoid repeating the exact same person/entity twice in the same batch when alternatives exist
  const selected = [];
  const usedBatchEntities = new Set();
  let round = 0;
  while (selected.length < POSTS_PER_RUN && round < 14) {
    let addedInRound = 0;
    for (const cat of catOrder) {
      if (selected.length >= POSTS_PER_RUN) break;
      const arr = buckets.get(cat);
      if (!arr || !arr.length) continue;
      let pickIdx = arr.findIndex((x) => !x.entityRule || !usedBatchEntities.has(x.entityRule.wiki));
      if (pickIdx < 0) pickIdx = 0;
      const [picked] = arr.splice(pickIdx, 1);
      if (picked.entityRule) usedBatchEntities.add(picked.entityRule.wiki);
      selected.push(picked);
      addedInRound += 1;
    }
    if (!addedInRound) break;
    round += 1;
  }

  if (!selected.length) {
    console.log('[AUTO-NEWS v2.0] All live headlines are already published. Zero duplicates added.');
    process.exit(0);
  }

  const creditsCache = readMediaCreditsManifest();
  const createdPosts = [];
  const nowMs = Date.now();

  for (let i = 0; i < selected.length; i += 1) {
    const item = selected[i];
    const entityLabel = item.entityRule?.label || '';
    const resolvedMedia = await resolveEntityPhoto(item.entityRule, creditsCache);

    const aiWritten = await tryAiOriginalRewrite(item, item.category, entityLabel);
    const composed = aiWritten || composeDeterministicOriginalPost(item, item.category, entityLabel);
    const words = composed.content.split(/\s+/).filter(Boolean).length;
    const slug = `auto-${slugify(composed.title).slice(0, 56)}-${crypto.createHash('sha1').update(item.url).digest('hex').slice(0, 6)}`;

    // Exact hourly incremental timestamps when seeding/backfilling, or exact current real-time timestamp on hourly cron!
    const postTs = HOURLY_BACKFILL
      ? new Date(nowMs - i * 60 * 60 * 1000).toISOString()
      : new Date(nowMs - i * 2 * 60 * 1000).toISOString();

    createdPosts.push({
      id: `auto-${Date.now().toString(36)}-${i}-${crypto.randomBytes(2).toString('hex')}`,
      slug,
      title: composed.title,
      category: item.category,
      status: 'published',
      featured: false,
      autoPublished: true,
      author: 'WhiteHatDev // Real-Time News Wire',
      publishedAt: postTs,
      sourcePublishedAt: item.publishedAt,
      readTime: `${Math.max(2, Math.round(words / 170))} min read`,
      coverImage: resolvedMedia ? resolvedMedia.coverImage : pickFallbackCover(item.category, existingFeed.posts.length + i),
      coverIsPortrait: Boolean(resolvedMedia?.coverIsPortrait),
      imageCredit: resolvedMedia ? resolvedMedia.imageCredit : 'Artwork: FuturisticSoftwares Original 4K Visual',
      matchedEntity: resolvedMedia?.matchedEntity || entityLabel || '',
      excerpt: composed.excerpt,
      content: composed.content,
      tags: extractTags(item, item.category, entityLabel),
      externalUrl: item.url,
      sourceName: item.sourceName,
      sourceTitleKey: item.sourceTitleKey,
      createdAt: postTs,
      updatedAt: postTs
    });
  }

  const merged = [...createdPosts, ...existingFeed.posts]
    .sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0))
    .slice(0, MAX_STORED_AUTO_POSTS);

  const nextFeed = {
    updatedAt: startedAt,
    totalGenerated: Number(existingFeed.totalGenerated || existingFeed.posts.length) + createdPosts.length,
    schedule: 'Hourly 24/7 Automated Wire (Every 1 Hour • 0 * * * * UTC)',
    posts: merged
  };

  writeAutoFeedFiles(nextFeed);
  console.log(`[AUTO-NEWS v2.0] Published ${createdPosts.length} real-time post(s) (total archived=${merged.length}):`);
  createdPosts.forEach((p, idx) => {
    console.log(`  ${idx + 1}. [${p.category}] ${p.title}`);
    console.log(`     TIME=${p.publishedAt} | ENTITY=${p.matchedEntity || 'General'} | IMG=${p.coverImage} | CREDIT=${p.imageCredit}`);
  });
}

main().catch((err) => {
  console.error('[AUTO-NEWS v2.0] Fatal error:', err?.message || err);
  process.exit(1);
});
