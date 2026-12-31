#!/usr/bin/env node
/**
 * FuturisticSoftwares — 24/7 Hourly Real-Time Original Tech & Cyber News Publisher (v2.2)
 * =======================================================================================
 * - Runs automatically EVERY 1 HOUR via GitHub Actions (cron: `0 * * * *`) — zero manual clicks
 *   required, publishing fresh original tech, AI, tech-leader & cybersecurity briefings 24/7.
 * - 100% ORIGINAL & COPYRIGHT-SAFE:
 *   1. Monitors 10 live breaking wires for factual topic & event discovery only (NEVER copies
 *      external prose, NEVER exposes third-party publisher links or pushes visitors off-site).
 *   2. Matches every article to its exact real-world subject (Elon Musk, Mark Zuckerberg,
 *      Bill Gates, Jensen Huang, Sam Altman, Jeff Bezos, Dario Amodei, Tim Cook, Sundar Pichai,
 *      Satya Nadella, Googleplex, SpaceX, NSA Fort Meade, FBI HQ, Data Center, Cyber Ops Center,
 *      Supercomputer, Microchip, DEF CON, Raspberry Pi, etc.) using Wikipedia's `pilicense=free`
 *      API + Wikimedia Commons license verification (`CC0` / `Public domain` / `CC BY` / `CC BY-SA`).
 *   3. Measures real pixel dimensions to flag vertical portraits accurately (`coverIsPortrait`)
 *      so faces are ALWAYS displayed in full (never half-face cropped!).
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

const BOT_UA = 'FuturisticSoftwares-NewsBot/2.2 (https://futuristicsoftwares.github.io/news.html; whitehatdev@futuristicsoftwares.dev)';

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

/* ---------- Verified Free-Licensed Real-World Entity -> Wikipedia Photo Rules ---------- */
/* Every Wikipedia title below has been verified to provide a real CC/PD raster photograph (no SVG icons!). */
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
  { label: 'Dario Amodei', wiki: 'Dario_Amodei', portrait: true, rx: /\b(dario amodei|anthropic|claude)\b/i },
  { label: 'Demis Hassabis', wiki: 'Demis_Hassabis', portrait: true, rx: /\b(demis hassabis|deepmind)\b/i },
  { label: 'Linus Torvalds', wiki: 'Linus_Torvalds', portrait: true, rx: /\b(linus torvalds)\b/i },
  { label: 'Lisa Su', wiki: 'Lisa_Su', portrait: true, rx: /\b(lisa su|amd)\b/i },
  { label: 'Pavel Durov', wiki: 'Pavel_Durov', portrait: true, rx: /\b(pavel durov|telegram ceo)\b/i },
  { label: 'Vitalik Buterin', wiki: 'Vitalik_Buterin', portrait: true, rx: /\b(vitalik buterin|ethereum)\b/i },
  { label: 'Larry Ellison', wiki: 'Larry_Ellison', portrait: true, rx: /\b(larry ellison|oracle)\b/i },

  /* Major Tech Platforms, Government Security, Hardware & Infrastructure (Verified Real Photographs!) */
  { label: 'xAI / Elon Musk', wiki: 'Elon_Musk', portrait: true, rx: /\b(xai|grok)\b/i },
  { label: 'SpaceX', wiki: 'SpaceX_Starship', portrait: false, rx: /\b(spacex|starship|falcon 9|starlink)\b/i },
  { label: 'OpenAI', wiki: 'Sam_Altman', portrait: true, rx: /\b(openai|chatgpt|gpt-5|gpt-4|sora)\b/i },
  { label: 'Meta', wiki: 'Mark_Zuckerberg', portrait: true, rx: /\b(meta ai|meta platforms|meta's|facebook|instagram|whatsapp|threads|llama)\b/i },
  { label: 'NVIDIA', wiki: 'Jensen_Huang', portrait: true, rx: /\b(nvidia|blackwell|cuda|geforce|h100|h200)\b/i },
  { label: 'Google', wiki: 'Googleplex', portrait: false, rx: /\b(google|alphabet|android|chrome|gemini|youtube|waymo)\b/i },
  { label: 'Apple', wiki: 'Apple_Park', portrait: false, rx: /\b(apple|iphone|ipad|macos|ios\s*\d|macbook|safari|vision pro)\b/i },
  { label: 'Microsoft', wiki: 'Satya_Nadella', portrait: true, rx: /\b(microsoft|windows\s*1[01]|azure|copilot|exchange server|sharepoint|github)\b/i },
  { label: 'NSA / Intelligence', wiki: 'Fort_Meade', portrait: false, rx: /\b(nsa|national security agency|cryptographic|encryption|post-quantum)\b/i },
  { label: 'FBI / Cyber Enforcement', wiki: 'J._Edgar_Hoover_Building', portrait: false, rx: /\b(fbi|doj|europol|interpol|arrest|seized|indict|law enforcement)\b/i },
  { label: 'Quantum Computing', wiki: 'Quantum_computing', portrait: true, rx: /\b(quantum|qubit)\b/i },
  { label: 'CISA / Infrastructure', wiki: 'Utah_Data_Center', portrait: false, rx: /\b(cisa|kev|cve-\d{4}-\d+|zero-day|0-day|trellix|fortinet|ivanti|cisco|palo alto)\b/i },
  { label: 'Edge Hardware / IoT', wiki: 'Raspberry_Pi', portrait: false, rx: /\b(raspberry pi|arm64|single-board|sbc|lora|meshtastic|esp32|iot)\b/i },
  { label: 'Microchips & Silicon', wiki: 'Integrated_circuit', portrait: false, rx: /\b(chip|semiconductor|tsmc|intel|silicon|processor|cpu|memory|dram)\b/i },
  { label: 'AI Supercomputing', wiki: 'Supercomputer', portrait: false, rx: /\b(ai|llm|supercomputer|gpu|neural|model|agentic|inference|training)\b/i },
  { label: 'Enterprise Data Center', wiki: 'Server_room', portrait: false, rx: /\b(data breach|stole customer|zoho|cloud|server|database|ransomware|backup)\b/i },
  { label: 'Cyber Defense Ops', wiki: 'Cyberwarfare', portrait: false, rx: /\b(cyberattack|cyber-attack|hacked|malware|spyware|botnet|ddos|apt\d*|phishing|exploit|trojan)\b/i },
  { label: 'Security Operations', wiki: 'Network_operations_center', portrait: false, rx: /\b(network|router|firewall|vpn|dns|proxy|telemetry|monitoring)\b/i },
  { label: 'Security Research', wiki: 'DEF_CON', portrait: false, rx: /\b(krebs|researcher|ctf|security|hacker|def con|vulnerability)\b/i }
];

/* Category-level verified real Wikimedia Commons fallback photography (ZERO abstract wallpapers!) */
const CATEGORY_REAL_PHOTO_FALLBACKS = {
  'Tech Leaders': [
    { label: 'AI & Silicon Leadership', wiki: 'Supercomputer', portrait: false },
    { label: 'Silicon Valley Tech', wiki: 'Googleplex', portrait: false }
  ],
  'Cyber Attacks': [
    { label: 'Cyber Defense Operations', wiki: 'Cyberwarfare', portrait: false },
    { label: 'Enterprise Server Infrastructure', wiki: 'Server_room', portrait: false }
  ],
  'Cyber Crime': [
    { label: 'Cyber Enforcement & Forensics', wiki: 'J._Edgar_Hoover_Building', portrait: false },
    { label: 'Security Research Operations', wiki: 'DEF_CON', portrait: false }
  ],
  'Zero-Day & Advisories': [
    { label: 'Critical Infrastructure Defense', wiki: 'Utah_Data_Center', portrait: false },
    { label: 'Cryptographic Engineering', wiki: 'Cryptography', portrait: false }
  ],
  'AI & Software': [
    { label: 'AI Compute Infrastructure', wiki: 'Supercomputer', portrait: false },
    { label: 'Semiconductor Engineering', wiki: 'Integrated_circuit', portrait: false }
  ],
  'Tech News': [
    { label: 'Network Operations Center', wiki: 'Network_operations_center', portrait: false },
    { label: 'Silicon Microelectronics', wiki: 'Integrated_circuit', portrait: false }
  ],
  'Micro-Blog': [
    { label: 'Security Operations', wiki: 'DEF_CON', portrait: false },
    { label: 'Network Defense', wiki: 'Network_operations_center', portrait: false }
  ]
};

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
    const buf = Buffer.from(await resp.arrayBuffer());
    if (buf.length < 4096 || buf.length > 2.8 * 1024 * 1024) return null;
    const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    const isWebp = buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
    if (!isJpg && !isPng && !isWebp) return null;
    const ext = isJpg ? 'jpg' : isPng ? 'png' : 'webp';
    return { buf, ext };
  } catch (_e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Verified Free-Licensed Wikipedia / Wikimedia Commons Photo Engine ---------- */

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
  const hay = `${item.rawTitle || ''}`;
  for (const rule of ENTITY_PHOTO_RULES) {
    if (rule.rx.test(hay)) {
      return rule;
    }
  }
  return null;
}

export async function resolveWikipediaRealPhoto(rule, creditsCache) {
  if (!rule || !rule.wiki) return null;
  const slug = slugify(rule.wiki);
  if (!slug) return null;

  const cached = creditsCache[slug];
  if (cached && cached.relPath && fs.existsSync(path.join(ROOT_DIR, cached.relPath))) {
    const measuredPortrait = typeof cached.isPortrait === 'boolean'
      ? cached.isPortrait
      : Boolean(rule.portrait);
    return {
      coverImage: cached.relPath,
      coverIsPortrait: measuredPortrait,
      imageCredit: cached.credit || `Photo: Wikimedia Commons (${cached.license || 'CC / Public Domain'})`,
      matchedEntity: rule.label
    };
  }

  try {
    // Uses Wikipedia's fast `pilicense=free` pageimages API (guaranteed free-licensed photo + real pixel width/height!)
    const wpUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(rule.wiki)}&prop=pageimages&pithumbsize=960&pilicense=free&format=json`;
    const wpRaw = await fetchWithTimeout(wpUrl, 'application/json');
    const wpJson = JSON.parse(wpRaw);
    const wpPage = Object.values(wpJson?.query?.pages || {})[0];
    const thumb = wpPage?.thumbnail;
    const fileName = String(wpPage?.pageimage || '').trim();
    if (!thumb?.source || !fileName || /\.(svg|ogg|ogv|webm|pdf|tif|tiff)$/i.test(fileName)) {
      return null;
    }

    // Verify exact Wikimedia Commons license & artist attribution
    let license = 'CC / Public Domain';
    let artist = '';
    let downloadUrl = thumb.source;
    const width = Number(thumb.width || 0);
    const height = Number(thumb.height || 0);

    try {
      const cmUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(fileName)}&prop=imageinfo&iiprop=extmetadata|url|size|mime&iiurlwidth=960&format=json`;
      const cmRaw = await fetchWithTimeout(cmUrl, 'application/json');
      const cmJson = JSON.parse(cmRaw);
      const ii = Object.values(cmJson?.query?.pages || {})[0]?.imageinfo?.[0];
      if (ii) {
        const lic = cleanText(ii?.extmetadata?.LicenseShortName?.value || '', 48);
        if (lic && (FORBIDDEN_LICENSE_RE.test(lic) || !SAFE_LICENSE_RE.test(lic))) {
          return null;
        }
        if (lic) license = lic;
        artist = cleanText(ii?.extmetadata?.Artist?.value || '', 64);
        if (ii.thumburl) downloadUrl = ii.thumburl;
      }
    } catch (_e) { /* Wikipedia pilicense=free already verified free license */ }

    const img = await fetchBinaryWithTimeout(downloadUrl);
    if (!img) return null;

    fs.mkdirSync(NEWS_MEDIA_DIR, { recursive: true });
    const fileOut = `${slug}.${img.ext}`;
    const fullOut = path.join(NEWS_MEDIA_DIR, fileOut);
    const relPath = `assets/uploads/news-media/${fileOut}`;
    fs.writeFileSync(`${fullOut}.tmp`, img.buf);
    fs.renameSync(`${fullOut}.tmp`, fullOut);

    // Automatically detect portrait geometry (`width / height < 1.05`) OR explicit human-face portrait flag!
    const isPortrait = Boolean(rule.portrait) || (width > 0 && height > 0 && width / height < 1.05);
    const credit = artist && !/unknown/i.test(artist)
      ? `Photo: ${artist} • Wikimedia Commons (${license})`
      : `Photo: Wikimedia Commons (${license})`;

    creditsCache[slug] = {
      relPath,
      label: rule.label,
      wiki: rule.wiki,
      width,
      height,
      isPortrait,
      license,
      artist,
      credit,
      cachedAt: new Date().toISOString()
    };
    writeMediaCreditsManifest(creditsCache);

    return {
      coverImage: relPath,
      coverIsPortrait: isPortrait,
      imageCredit: credit,
      matchedEntity: rule.label
    };
  } catch (_e) {
    return null;
  }
}

async function resolveBestRealPhoto(entityRule, category, seedIdx, creditsCache) {
  // Stage 1: Exact story entity photo (person portrait or real campus/hardware/infrastructure photo)
  if (entityRule) {
    const hit = await resolveWikipediaRealPhoto(entityRule, creditsCache);
    if (hit) return hit;
  }
  // Stage 2: Category-specific real Wikimedia Commons photograph (zero abstract wallpapers!)
  const pool = CATEGORY_REAL_PHOTO_FALLBACKS[category] || CATEGORY_REAL_PHOTO_FALLBACKS['Tech News'];
  for (let offset = 0; offset < pool.length; offset += 1) {
    const candidate = pool[(Math.abs(seedIdx) + offset) % pool.length];
    const hit = await resolveWikipediaRealPhoto(candidate, creditsCache);
    if (hit) return hit;
  }
  // Stage 3: Emergency offline fallback only if completely disconnected from internet
  return {
    coverImage: 'assets/uploads/news-media/cyberwarfare.jpg',
    coverIsPortrait: false,
    imageCredit: 'Photo: Wikimedia Commons (Public Domain)',
    matchedEntity: category || 'Tech Intelligence'
  };
}

/* ---------- 10 Real-Time Topic Harvesters (Topic/Fact Discovery ONLY — No Outbound Publisher Links) ---------- */

async function fetchCisaKevItems() {
  const raw = await fetchWithTimeout('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json', 'application/json');
  const data = JSON.parse(raw);
  const vulns = Array.isArray(data?.vulnerabilities) ? data.vulnerabilities : [];
  const recent = vulns
    .slice()
    .sort((a, b) => String(b.dateAdded || '').localeCompare(String(a.dateAdded || '')))
    .slice(0, 8);
  return recent.map((v) => ({
    rawTitle: cleanText(`${v.cveID}: ${v.vendorProject} ${v.product} — ${v.vulnerabilityName}`, 160),
    dedupSeed: `cisa:${v.cveID}`,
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
    .map((h) => ({
      rawTitle: cleanText(h.title, 160),
      dedupSeed: safeHttpsUrl(h.url),
      publishedAt: h.created_at && Number.isFinite(Date.parse(h.created_at)) ? new Date(h.created_at).toISOString() : new Date().toISOString(),
      hintCategory: '',
      meta: { points: Number(h.points || 0) }
    }));
}

function parseRssMetadata(xml, defaultCat, isGoogleNews = false) {
  const items = [];
  const itemRe = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let m;
  const maxTake = isGoogleNews ? 18 : 12;
  while ((m = itemRe.exec(xml)) !== null && items.length < maxTake) {
    const blk = m[1];
    const titleM = blk.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkM = blk.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || blk.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const dateM = blk.match(/<(?:pubDate|published|updated)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated)>/i);

    let title = cleanText(titleM ? titleM[1] : '', 180);
    const link = safeHttpsUrl(cleanText(linkM ? linkM[1] : '', 420));

    if (isGoogleNews) {
      const dashSplit = title.lastIndexOf(' - ');
      if (dashSplit > 18) title = title.slice(0, dashSplit).trim();
    }
    if (title.length < 16 || !link) continue;
    // Skip self-referential anniversary / website birthday chatter
    if (/\bhappy\s+\d+(?:st|nd|rd|th)?\s+birthday\b/i.test(title)) continue;

    const pubMs = dateM ? Date.parse(cleanText(dateM[1], 64)) : NaN;
    items.push({
      rawTitle: title.slice(0, 160),
      dedupSeed: link,
      publishedAt: Number.isFinite(pubMs) ? new Date(pubMs).toISOString() : new Date().toISOString(),
      hintCategory: defaultCat,
      meta: {}
    });
  }
  return items;
}

async function fetchRssSource(url, defaultCat, isGoogleNews = false) {
  const xml = await fetchWithTimeout(url, 'application/rss+xml, application/atom+xml, application/xml, text/xml');
  return parseRssMetadata(xml, defaultCat, isGoogleNews);
}

/* ---------- Topic & Category Classifier ---------- */

function classifyTopic(item) {
  const t = String(item.rawTitle || '').toLowerCase();
  if (item.hintCategory === 'Zero-Day & Advisories' || /\b(cve-\d{4}-\d+|zero[- ]?day|0[- ]?day|patch tuesday|critical flaw|rce|vulnerability|advisory|cisa)\b/i.test(t)) {
    return 'Zero-Day & Advisories';
  }
  if (/\b(ransomware|ddos|breach|hacked|cyberattack|cyber[- ]?attack|malware|trojan|botnet|backdoor|apt\d*|wiper|intrusion|exploit|data leak|stole customer)\b/i.test(t)) {
    return 'Cyber Attacks';
  }
  if (/\b(scam|fraud|phishing|arrest|indict|seized|fbi|europol|interpol|darknet|dark web|crypto theft|drain|extortion|cybercrime|cyber[- ]?crime|identity theft|spyware)\b/i.test(t)) {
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
    ['spyware', 'Spyware'],
    ['linux', 'Linux'],
    ['ai', 'AI'],
    ['openai', 'OpenAI'],
    ['anthropic', 'Anthropic'],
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
  tags.add('FuturisticSoftwares Desk');
  return [...tags].slice(0, 6);
}

/* ---------- Optional AI Original Article Composer (Zero Third-Party Website Mentions!) ---------- */

async function tryAiOriginalRewrite(item, category, entityLabel) {
  const geminiKey = String(process.env.GEMINI_API_KEY || '').trim();
  const openaiKey = String(process.env.OPENAI_API_KEY || '').trim();
  if (!geminiKey && !openaiKey) return null;

  const prompt = [
    'You are the lead white-hat cybersecurity & technology editor for FuturisticSoftwares.',
    'Write a 100% ORIGINAL, deeply informative, copyright-safe article for our own news desk based on this breaking topic.',
    'RULES: Do NOT mention external media websites or news publishers, do NOT include external URLs, and do NOT copy any external text. Write fully original analysis for FuturisticSoftwares readers.',
    `Topic: ${item.rawTitle}`,
    `Category: ${category}`,
    entityLabel ? `Key subject: ${entityLabel}` : '',
    item.meta?.cve ? `CVE: ${item.meta.cve} (${item.meta.vendor} ${item.meta.product})` : '',
    'Return strict JSON with keys: "title" (original editorial headline <=125 chars), "excerpt" (<=240 chars), "content" (450-580 words formatted with "## Section Heading" subheadings, informative paragraphs, and "- Bullet item" actionable checklist takeaways separated by double newlines).'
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
          if (parsed && parsed.title && parsed.content && parsed.content.length > 160) {
            return {
              title: cleanText(parsed.title, 150),
              excerpt: cleanText(parsed.excerpt || parsed.content.slice(0, 210), 260),
              content: String(parsed.content).trim().slice(0, 3800)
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
          if (parsed && parsed.title && parsed.content && parsed.content.length > 160) {
            return {
              title: cleanText(parsed.title, 150),
              excerpt: cleanText(parsed.excerpt || parsed.content.slice(0, 210), 260),
              content: String(parsed.content).trim().slice(0, 3800)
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

/* ---------- 100% Original Own-Brand Long-Form Analytical Commentary Engine ---------- */

function formatUtcStamp(iso) {
  const d = new Date(iso || Date.now());
  if (Number.isNaN(d.getTime())) return 'today';
  return d.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
}

function composeDeterministicOriginalPost(item, category, entityLabel) {
  const cleanHead = item.rawTitle;
  const stamp = formatUtcStamp(item.publishedAt);

  if (category === 'Zero-Day & Advisories' && item.meta?.cve) {
    const { cve, vendor, product, dueDate, ransomwareUse } = item.meta;
    const title = `Security Advisory: ${cve} Impacts ${vendor} ${product} — Defensive Patch & Containment Guide`;
    const excerpt = `Active exploitation telemetry has been recorded for ${cve} affecting ${vendor} ${product}. Review full inventory triage steps, edge containment rules, and patching priorities before ${dueDate || 'exposure widens'}.`;
    const content = [
      `FuturisticSoftwares threat intelligence monitoring flagged active in-the-wild exploitation involving ${cve} in ${vendor} ${product} (${stamp}). Current ransomware campaign correlation is tracked as: ${ransomwareUse || 'Under Active Review'}.`,
      `## Why This Vulnerability Demands Immediate Triage`,
      `Once a flaw enters active exploitation, automated scanning infrastructure routinely sweeps public IPv4 and IPv6 blocks within hours looking for unpatched instances of ${vendor} ${product}. Exposed administrative consoles, perimeter appliances, and cloud workloads become prime initial access vectors for opportunistic intrusion brokers.`,
      `## Defensive Architecture & Containment Strategy`,
      `Engineering and SOC teams running ${vendor} deployments should immediately audit every production host, virtual machine, and container. Inspect reverse-proxy, WAF, and authentication logs around the disclosure window for unexpected privileged sessions, anomalous outbound traffic, or newly created service accounts.`,
      `## Actionable Patch & Verification Checklist`,
      [
        `- Inventory all internal and internet-facing ${vendor} ${product} nodes and compare exact build versions against official vendor security releases.`,
        `- Deploy the signed vendor security update or compensating mitigation ahead of the ${dueDate || 'earliest emergency maintenance window'}.`,
        `- Isolate management interfaces behind VPN, zero-trust identity proxies, or allowlisted loopback/bastion controls protected by hardware FIDO2 MFA.`,
        `- Rotate exposed API keys, service credentials, and session secrets if perimeter telemetry shows suspicious pre-patch probes.`,
        `- Preserve immutable SHA-256 timestamped logs inside an offline forensic archive for compliance and incident escalation.`
      ].join('\n')
    ].join('\n\n');
    return { title: cleanText(title, 150), excerpt: cleanText(excerpt, 280), content };
  }

  const subjectLine = entityLabel ? ` centered on ${entityLabel}` : '';
  const subjectRef = entityLabel || 'modern technology and security infrastructure';
  const angles = {
    'Tech Leaders': {
      prefix: entityLabel ? `${entityLabel} Analysis` : 'Tech Leaders Analysis',
      lead: `FuturisticSoftwares Editorial Desk (${stamp}) tracks a major executive and industry development${subjectLine}: "${cleanHead}". Strategic moves involving ${subjectRef} consistently act as high-signal indicators for global AI compute investment, cloud platform direction, semiconductor supply chains, and digital governance.`,
      whyTitle: '## Why This Development Matters Across Tech & Engineering',
      whyBody: `Leadership pivots at tier-one technology firms quickly reshape downstream engineering realities. Adjustments in AI infrastructure spend, open-versus-closed model licensing, chip supply priorities, or platform policy cascade directly into cloud API pricing, startup roadmaps, and developer ecosystems worldwide.`,
      deepTitle: '## Strategic & Architectural Breakdown',
      deepBody: `For independent developers, enterprise architects, and cybersecurity operators monitoring ${subjectRef}, the core takeaway is platform resilience. Designing modular systems with clean abstraction boundaries, open data formats, and local fallback execution lets teams harness breakthroughs while remaining insulated from sudden vendor or policy shifts.`,
      checks: [
        `- Audit your production stack for single-vendor lock-in tied to major cloud, silicon, or AI API ecosystems.`,
        `- Maintain portable configuration schemas and open-standard backups so services can migrate cleanly across providers.`,
        `- Track official technical specifications and SDK release notes rather than reacting to unverified social commentary.`,
        `- Follow the FuturisticSoftwares News Desk hourly briefings for ongoing engineering and security impact analysis.`
      ]
    },
    'Cyber Attacks': {
      prefix: 'Threat Intelligence',
      lead: `FuturisticSoftwares Threat Desk (${stamp}) examines an active cybersecurity incident${subjectLine}: "${cleanHead}". Real-world intrusions of this profile demonstrate how rapidly modern threat actors capitalize on exposed perimeter services, compromised employee accounts, and misconfigured cloud boundaries.`,
      whyTitle: '## Operational Risk & Attack Surface Analysis',
      whyBody: `Modern intrusion campaigns pair automated internet-wide reconnaissance with quiet credential harvesting and lateral movement. Even when a breach initially targets a specific vendor or enterprise software stack, copycat operators rapidly recycle the same intrusion playbook against smaller businesses, web hosts, and developer portals.`,
      deepTitle: '## Defense-in-Depth Containment Architecture',
      deepBody: `Stopping high-velocity intrusions requires layered isolation rather than relying on a single perimeter device. Default-deny outbound firewall rules, strict privilege separation, origin-bound authentication, and continuous DNS/TLS anomaly monitoring dramatically compress attacker dwell time.`,
      checks: [
        `- Audit all internet-facing web portals, VPN gateways, SSH ports, and cloud storage buckets for stale credentials or unnecessary exposure.`,
        `- Enforce phishing-resistant FIDO2 / WebAuthn hardware security keys on every developer, hosting, DNS, and admin account.`,
        `- Verify immutable offline backups on an isolated test machine so ransomware or destructive wipers cannot halt recovery.`,
        `- Record raw request telemetry and cryptographic SHA-256 hashes immediately whenever anomalous access patterns appear.`
      ]
    },
    'Cyber Crime': {
      prefix: 'Cyber Crime Intelligence',
      lead: `FuturisticSoftwares Investigations Desk (${stamp}) reviews an emerging cyber-crime development${subjectLine}: "${cleanHead}". Financially motivated syndicates and spyware operators continually evolve credential-harvesting infrastructure, mobile exploits, and social-engineering campaigns to evade conventional detection.`,
      whyTitle: '## How Threat Networks Operate & Evade Legacy Filters',
      whyBody: `Contemporary cybercrime functions as a specialized underground marketplace separating spyware developers, initial-access brokers, residential-proxy networks, and fraud affiliates. Recognizing these operational chains equips defenders, enterprises, and everyday users to interrupt compromise before irreversible identity or financial damage occurs.`,
      deepTitle: '## Practical Personal & Organizational Hardening',
      deepBody: `Eliminating single points of credential failure stops the vast majority of opportunistic campaigns: unique password-manager credentials per site, strict browser extension hygiene, hardened DNS filtering, and clean separation between daily browsing and privileged administrative work.`,
      checks: [
        `- Verify exact domain spelling and TLS certificate validity before signing in or approving multi-factor authentication prompts.`,
        `- Isolate sensitive financial, government, and developer accounts inside dedicated hardened browser profiles.`,
        `- Never run unverified scripts, cracked utilities, or urgent remote-support commands delivered via unsolicited messages.`,
        `- Preserve complete forensic artifacts, timestamps, and hashes cleanly before submitting incident dossiers to authorized cybercrime units.`
      ]
    },
    'Zero-Day & Advisories': {
      prefix: 'Security Advisory',
      lead: `FuturisticSoftwares Advisory Desk (${stamp}) analyzes urgent vulnerability intelligence${subjectLine}: "${cleanHead}". Early visibility into cryptographic weaknesses, kernel flaws, and zero-day disclosures gives defensive teams crucial hours to harden assets ahead of mass scanning.`,
      whyTitle: '## Exploit Velocity & Immediate Patch Priority',
      whyBody: `The gap between vulnerability disclosure and automated weaponization now averages hours rather than weeks. Treating high-severity advisories as immediate inventory and containment exercises prevents small software flaws from escalating into full network breaches.`,
      deepTitle: '## Compensating Controls While Updates Roll Out',
      deepBody: `Where upstream patches or protocol transitions require staged testing, layering compensating controls—strict WAF rules, AppArmor/SELinux process confinement, modern post-quantum-ready TLS cipher suites, and zero-trust network segmentation—substantially cuts operational exposure.`,
      checks: [
        `- Map affected libraries, cryptographic algorithms, and server packages across bare-metal hosts, VMs, and containers.`,
        `- Deploy signed official updates promptly and validate SHA-256 checksums before pushing into production.`,
        `- Enforce runtime sandboxing (AppArmor, seccomp, non-root execution) to contain potential memory-corruption payloads.`,
        `- Document every completed mitigation inside your organization's security audit trail.`
      ]
    },
    'AI & Software': {
      prefix: 'AI & Engineering Desk',
      lead: `FuturisticSoftwares Engineering Desk (${stamp}) breaks down a major AI and software milestone${subjectLine}: "${cleanHead}". Rapid breakthroughs across frontier models, inference silicon, local runtimes, and open-source frameworks continue transforming how production software is built and secured.`,
      whyTitle: '## Real-World Impact for Developers & Security Architects',
      whyBody: `Adopting modern AI and developer platforms requires looking beyond headline benchmarks. Engineering leaders must carefully balance latency, deterministic reliability, data privacy boundaries, licensing clarity, and long-term compute economics before committing production workloads.`,
      deepTitle: '## Privacy Sovereignty & Hybrid Architecture Strategy',
      deepBody: `Combining offline local models for confidential logs, security analysis, and private codebases with modular cloud APIs for non-sensitive workloads delivers modern AI speed without compromising zero-leak security standards.`,
      checks: [
        `- Benchmark emerging models and SDKs directly against your own production tasks rather than synthetic marketing charts.`,
        `- Inspect telemetry defaults, data-retention terms, and dependency supply chains before installing new toolchains.`,
        `- Keep provider layers swappable behind clean internal interfaces to stay agile as AI ecosystems evolve.`,
        `- Explore FuturisticSoftwares tools and CyberDeckOS workflows for privacy-first local AI and security operations.`
      ]
    },
    'Tech News': {
      prefix: 'Tech Intelligence',
      lead: `FuturisticSoftwares Tech Desk (${stamp}) covers a notable technology industry story${subjectLine}: "${cleanHead}". Shifts across space infrastructure, semiconductor engineering, consumer platforms, and global connectivity increasingly shape software architecture and digital resilience.`,
      whyTitle: '## Industry Context & Downstream Engineering Shifts',
      whyBody: `Hardware generations, orbital connectivity networks, and platform economics establish the baseline constraints for the next half-decade of software design. Tracking these milestones closely helps builders anticipate emerging platforms, optimize cross-device performance, and adopt durable open standards early.`,
      deepTitle: '## Key Factors for Builders & Power Users to Watch',
      deepBody: `Long-term value consistently favors ecosystems combining strong hardware efficiency, transparent firmware security updates, local interoperability, and developer-friendly documentation.`,
      checks: [
        `- Evaluate real-world energy efficiency, hardware longevity, and multi-year firmware security commitments before investing.`,
        `- Prioritize cross-platform standards spanning Linux, Windows, Android, and modern responsive web browsers.`,
        `- Watch for follow-up developer SDKs, API updates, and hardware compatibility advisories tied to this shift.`,
        `- Bookmark the FuturisticSoftwares News Desk for continuous hourly technology and cybersecurity intelligence.`
      ]
    }
  };

  const pack = angles[category] || angles['Tech News'];
  const title = cleanHead.length > 108 ? `${pack.prefix}: ${cleanHead.slice(0, 105)}…` : `${pack.prefix}: ${cleanHead}`;
  const excerpt = `Original FuturisticSoftwares briefing on "${cleanHead}" — technical deep-dive, industry impact analysis, and actionable security checklist.`;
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

function sha1Short(str) {
  return crypto.createHash('sha1').update(String(str || '')).digest('hex').slice(0, 12);
}

function writeAutoFeedFiles(feedObj) {
  const jsonStr = JSON.stringify(feedObj, null, 2);
  const tmpJson = `${AUTO_JSON_PATH}.tmp`;
  fs.writeFileSync(tmpJson, jsonStr, 'utf8');
  fs.renameSync(tmpJson, AUTO_JSON_PATH);

  const jsStr = [
    '/* ============================================================================',
    ' * FuturisticSoftwares — 24/7 Hourly Real-Time Original News Feed (v2.2)',
    ' * Auto-published hourly by scripts/auto-publish-news.mjs via GitHub Actions.',
    ' * 100% original commentary + verified Wikimedia Commons CC/PD real photos.',
    ' * Zero third-party outbound article links — keeps readers 100% on-site.',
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
  console.log(`[AUTO-NEWS v2.2] Starting hourly real-time original news cycle (target=${POSTS_PER_RUN}, backfill=${HOURLY_BACKFILL})...`);

  const existingFeed = readExistingAutoFeed();
  if (!FORCE_RUN && !HOURLY_BACKFILL && !RESET_AUTO && POSTS_PER_RUN === 1 && existingFeed.posts.length) {
    const newestMs = Date.parse(existingFeed.posts[0]?.publishedAt || 0);
    if (Number.isFinite(newestMs) && Date.now() - newestMs < 45 * 60 * 1000) {
      console.log('[AUTO-NEWS v2.2] Latest hourly dispatch was published <45 min ago. Skipping duplicate burst.');
      process.exit(0);
    }
  }

  const sources = [
    {
      name: 'Tech Leaders Wire',
      fn: () => fetchRssSource(
        'https://news.google.com/rss/search?q=(%22Elon+Musk%22+OR+%22Mark+Zuckerberg%22+OR+%22Bill+Gates%22+OR+%22Sam+Altman%22+OR+%22Jensen+Huang%22+OR+%22Tim+Cook%22+OR+%22Sundar+Pichai%22+OR+%22Jeff+Bezos%22+OR+%22Satya+Nadella%22)+when:2d&hl=en-US&gl=US&ceid=US:en',
        'Tech Leaders',
        true
      )
    },
    {
      name: 'Live Cyber & AI Wire',
      fn: () => fetchRssSource(
        'https://news.google.com/rss/search?q=(cyberattack+OR+ransomware+OR+%22data+breach%22+OR+%22zero-day%22+OR+OpenAI+OR+SpaceX+OR+xAI+OR+NVIDIA)+when:2d&hl=en-US&gl=US&ceid=US:en',
        'Cyber Attacks',
        true
      )
    },
    { name: 'CISA KEV', fn: fetchCisaKevItems },
    { name: 'Security Wire A', fn: () => fetchRssSource('https://www.bleepingcomputer.com/feed/', 'Cyber Attacks') },
    { name: 'Security Wire B', fn: () => fetchRssSource('https://feeds.feedburner.com/TheHackersNews', 'Cyber Attacks') },
    { name: 'Cybercrime Wire', fn: () => fetchRssSource('https://krebsonsecurity.com/feed/', 'Cyber Crime') },
    { name: 'AI & Startup Wire', fn: () => fetchRssSource('https://techcrunch.com/feed/', 'AI & Software') },
    { name: 'Consumer Tech Wire', fn: () => fetchRssSource('https://www.theverge.com/rss/index.xml', 'Tech News') },
    { name: 'Engineering Wire', fn: () => fetchRssSource('https://feeds.arstechnica.com/arstechnica/technology-lab', 'Tech News') },
    { name: 'Developer Wire', fn: fetchHackerNewsItems }
  ];

  const settled = await Promise.allSettled(sources.map((s) => s.fn()));
  const harvested = [];
  settled.forEach((res, i) => {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      console.log(`  [OK] ${sources[i].name}: ${res.value.length} topics`);
      harvested.push(...res.value);
    } else {
      console.warn(`  [SKIP] ${sources[i].name}: ${res.reason?.message || 'unavailable'}`);
    }
  });

  if (!harvested.length) {
    console.error('[AUTO-NEWS v2.2] No upstream wires reachable in this cycle. Preserving existing feed.');
    process.exit(0);
  }

  const manualPosts = readExistingManualPosts();
  const seenHashes = new Set();
  const seenKeys = new Set();
  [...existingFeed.posts, ...manualPosts].forEach((p) => {
    if (p?.dedupHash) seenHashes.add(p.dedupHash);
    if (p?.sourceTitleKey) seenKeys.add(p.sourceTitleKey);
    if (p?.title) seenKeys.add(normalizeDedupKey(p.title));
    if (p?.slug) seenKeys.add(normalizeDedupKey(p.slug));
  });

  harvested.sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));

  const candidates = [];
  const batchHashes = new Set();
  const batchKeys = new Set();
  for (const item of harvested) {
    const dHash = sha1Short(item.dedupSeed || item.rawTitle);
    const tKey = normalizeDedupKey(item.rawTitle);
    if (!tKey || seenHashes.has(dHash) || seenKeys.has(tKey) || batchHashes.has(dHash) || batchKeys.has(tKey)) {
      continue;
    }
    batchHashes.add(dHash);
    batchKeys.add(tKey);
    const entityRule = detectStoryEntity(item);
    candidates.push({
      ...item,
      dedupHash: dHash,
      category: classifyTopic(item),
      entityRule,
      sourceTitleKey: tKey
    });
  }

  const baseOrder = ['Tech Leaders', 'Cyber Attacks', 'AI & Software', 'Zero-Day & Advisories', 'Tech News', 'Cyber Crime'];
  const hourOffset = new Date().getUTCHours() % baseOrder.length;
  const catOrder = POSTS_PER_RUN === 1
    ? [...baseOrder.slice(hourOffset), ...baseOrder.slice(0, hourOffset)]
    : baseOrder;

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
    console.log('[AUTO-NEWS v2.2] All live topics already published. Zero duplicates added.');
    process.exit(0);
  }

  const creditsCache = readMediaCreditsManifest();
  const createdPosts = [];
  const nowMs = Date.now();

  for (let i = 0; i < selected.length; i += 1) {
    const item = selected[i];
    const entityLabel = item.entityRule?.label || '';
    const resolvedMedia = await resolveBestRealPhoto(item.entityRule, item.category, existingFeed.posts.length + i, creditsCache);

    const aiWritten = await tryAiOriginalRewrite(item, item.category, entityLabel);
    const composed = aiWritten || composeDeterministicOriginalPost(item, item.category, entityLabel);
    const words = composed.content.split(/\s+/).filter(Boolean).length;
    const slug = `auto-${slugify(composed.title).slice(0, 56)}-${item.dedupHash.slice(0, 6)}`;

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
      author: 'WhiteHatDev // FuturisticSoftwares Editorial',
      publishedAt: postTs,
      readTime: `${Math.max(3, Math.round(words / 160))} min read`,
      coverImage: resolvedMedia.coverImage,
      coverIsPortrait: Boolean(resolvedMedia.coverIsPortrait),
      imageCredit: resolvedMedia.imageCredit,
      matchedEntity: resolvedMedia.matchedEntity || entityLabel || '',
      excerpt: composed.excerpt,
      content: composed.content,
      tags: extractTags(item, item.category, entityLabel),
      dedupHash: item.dedupHash,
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
    schedule: 'Hourly 24/7 Original Editorial Wire (Every 1 Hour • 0 * * * * UTC)',
    posts: merged
  };

  writeAutoFeedFiles(nextFeed);
  console.log(`[AUTO-NEWS v2.2] Published ${createdPosts.length} original real-time post(s) (total archived=${merged.length}):`);
  createdPosts.forEach((p, idx) => {
    console.log(`  ${idx + 1}. [${p.category}] ${p.title}`);
    console.log(`     TIME=${p.publishedAt} | PORTRAIT=${p.coverIsPortrait} | IMG=${p.coverImage} | CREDIT=${p.imageCredit}`);
  });
}

const isDirectCli = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectCli) {
  main().catch((err) => {
    console.error('[AUTO-NEWS v2.2] Fatal error:', err?.message || err);
    process.exit(1);
  });
}
