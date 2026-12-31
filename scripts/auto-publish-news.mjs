#!/usr/bin/env node
/**
 * FuturisticSoftwares — 24/7 Automated Copyright-Safe Tech & Cyber News Publisher
 * ===============================================================================
 * - Runs automatically via GitHub Actions (twice daily = 8-10 original posts/day)
 *   or locally via FS-VAULT Studio / `node scripts/auto-publish-news.mjs`.
 * - Strictly COPYRIGHT-SAFE: fetches ONLY public headline/URL/date metadata from
 *   authoritative feeds (CISA KEV, Hacker News API, security/tech RSS metadata),
 *   NEVER copies full articles or third-party copyrighted photos.
 * - Composes 100% original analytical micro-blog commentary (using optional
 *   GEMINI_API_KEY / OPENAI_API_KEY if provided in Secrets, or the built-in
 *   zero-key WhiteHatDev original analytical synthesis engine).
 * - Assigns owned FuturisticSoftwares original 4K cover artwork (zero copyright risk).
 * - Writes assets/data/news-auto-feed.json & assets/data/news-auto-feed.js without
 *   ever overwriting manual FS-VAULT Studio CMS posts in cms-published.js.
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

const argCountMatch = process.argv.find((a) => /^--count=\d+$/i.test(a));
const POSTS_PER_RUN = Math.max(
  1,
  Math.min(10, Number(argCountMatch ? argCountMatch.split('=')[1] : (process.env.AUTO_NEWS_COUNT || 5)))
);
const MAX_STORED_AUTO_POSTS = 80;
const FETCH_TIMEOUT_MS = 14000;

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
  'Tech News': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cobalt-orbital.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-neon-tokyo.jpg'
  ],
  'Micro-Blog': [
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-obsidian-gold.jpg',
    'assets/image-assets/cyberdeck-wallpapers/cyberdeck-cryo-earth.jpg'
  ]
};

function cleanText(val, maxLen = 240) {
  return String(val || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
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
        'User-Agent': 'FuturisticSoftwares-NewsBot/1.0 (+https://futuristicsoftwares.github.io/news.html)',
        'Accept': accept
      }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.text();
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Feed Harvesters (Metadata ONLY: Headline + Link + Date + Public Facts) ---------- */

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

function parseRssMetadata(xml, sourceName, defaultCat) {
  const items = [];
  const itemRe = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null && items.length < 10) {
    const blk = m[1];
    const titleM = blk.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkM = blk.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || blk.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const dateM = blk.match(/<(?:pubDate|published|updated)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated)>/i);
    const title = cleanText(titleM ? titleM[1] : '', 160);
    const link = safeHttpsUrl(cleanText(linkM ? linkM[1] : '', 320));
    if (title.length < 14 || !link) continue;
    let host = '';
    try { host = new URL(link).hostname.replace(/^www\./i, ''); } catch (_e) { /* ignore */ }
    const pubMs = dateM ? Date.parse(cleanText(dateM[1], 64)) : NaN;
    items.push({
      sourceName,
      sourceHost: host || sourceName,
      rawTitle: title,
      url: link,
      publishedAt: Number.isFinite(pubMs) ? new Date(pubMs).toISOString() : new Date().toISOString(),
      hintCategory: defaultCat,
      meta: {}
    });
  }
  return items;
}

async function fetchRssSource(url, sourceName, defaultCat) {
  const xml = await fetchWithTimeout(url, 'application/rss+xml, application/atom+xml, application/xml, text/xml');
  return parseRssMetadata(xml, sourceName, defaultCat);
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
  if (/\b(ai|llm|openai|anthropic|gemini|claude|gpt|deepseek|nvidia|gpu|neural|model|copilot|agentic|python|rust|linux|kernel|docker|kubernetes|browser|open[- ]?source|github|software|developer|coding)\b/i.test(t)) {
    return 'AI & Software';
  }
  if (/\b(elon musk|bill gates|sam altman|mark zuckerberg|jensen huang|tim cook|satya nadella|tesla|spacex|xai|starlink|microsoft|apple|google|meta|amazon|semiconductor|chip|quantum|robot|hardware)\b/i.test(t)) {
    return 'Tech News';
  }
  return item.hintCategory || 'Tech News';
}

function extractTags(item, category) {
  const t = String(item.rawTitle || '').toLowerCase();
  const tags = new Set([category]);
  const kwMap = [
    ['ransomware', 'Ransomware'],
    ['phishing', 'Phishing'],
    ['zero-day', 'Zero-Day'],
    ['0-day', 'Zero-Day'],
    ['cve-', 'CVE'],
    ['malware', 'Malware'],
    ['linux', 'Linux'],
    ['kernel', 'Kernel'],
    ['ai', 'AI'],
    ['llm', 'LLM'],
    ['openai', 'OpenAI'],
    ['gemini', 'Gemini'],
    ['nvidia', 'NVIDIA'],
    ['cloud', 'Cloud'],
    ['windows', 'Windows'],
    ['android', 'Android'],
    ['apple', 'Apple'],
    ['chrome', 'Browser'],
    ['firefox', 'Browser'],
    ['musk', 'Tech Leaders'],
    ['gates', 'Tech Leaders'],
    ['spacex', 'SpaceTech'],
    ['starlink', 'Starlink'],
    ['quantum', 'Quantum'],
    ['open source', 'Open Source'],
    ['python', 'Python'],
    ['rust', 'Rust'],
    ['ddos', 'DDoS'],
    ['breach', 'Data Breach'],
    ['botnet', 'Botnet']
  ];
  for (const [needle, label] of kwMap) {
    if (t.includes(needle)) tags.add(label);
    if (tags.size >= 5) break;
  }
  if (item.meta?.cve) tags.add(item.meta.cve);
  tags.add('Auto Wire');
  return [...tags].slice(0, 6);
}

/* ---------- Optional AI Original Micro-Blog Composer (Strictly Optional Secret) ---------- */

async function tryAiOriginalRewrite(item, category) {
  const geminiKey = String(process.env.GEMINI_API_KEY || '').trim();
  const openaiKey = String(process.env.OPENAI_API_KEY || '').trim();
  if (!geminiKey && !openaiKey) return null;

  const prompt = [
    'You are the lead white-hat cybersecurity & technology editor for FuturisticSoftwares.',
    'Write a 100% ORIGINAL, copyright-safe analytical micro-blog post based ONLY on this factual headline metadata.',
    'Do NOT copy sentences from external news sites. Provide fresh technical insight, practical defensive takeaways, and developer context.',
    `Headline metadata: ${item.rawTitle}`,
    `Source domain: ${item.sourceHost}`,
    `Category: ${category}`,
    item.meta?.cve ? `CVE: ${item.meta.cve} (${item.meta.vendor} ${item.meta.product})` : '',
    'Return strict JSON with keys: "title" (concise original headline <=120 chars), "excerpt" (<=220 chars), "content" (3 crisp paragraphs separated by double newlines, ~180-240 words total).'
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
  } catch (_e) {
    // Gracefully fall back to deterministic zero-key original synthesis
  }
  return null;
}

/* ---------- Deterministic Zero-Key Copyright-Safe Original Commentary Engine ---------- */

function composeDeterministicOriginalPost(item, category) {
  const cleanHead = item.rawTitle;
  const host = item.sourceHost || 'verified public advisory';
  const dateLabel = new Date(item.publishedAt || Date.now()).toISOString().slice(0, 10);

  if (category === 'Zero-Day & Advisories' && item.meta?.cve) {
    const { cve, vendor, product, dueDate, ransomwareUse } = item.meta;
    const title = `Advisory Brief: ${cve} Impacts ${vendor} ${product} — Patch & Mitigation Checklist`;
    const excerpt = `CISA added ${cve} (${vendor} ${product}) to the Known Exploited Vulnerabilities catalog. Defenders should prioritize inventory triage, edge containment, and rapid patching before ${dueDate || 'exposure escalates'}.`;
    const content = [
      `Security monitoring has flagged active exploitation linked to ${cve} affecting ${vendor} ${product}, recorded in the public CISA Known Exploited Vulnerabilities catalog on ${dateLabel}. Known ransomware campaign association is currently listed as: ${ransomwareUse || 'Under Review'}.`,
      `When a vulnerability enters active exploitation, automated scanning infrastructure typically probes exposed internet-facing instances within hours. Engineering and SOC teams running ${vendor} software should immediately confirm asset versions, review reverse-proxy and firewall logs for anomalous requests, and verify that administrative interfaces are isolated behind VPN or zero-trust access gates.`,
      `Recommended defensive sequence: apply the official vendor security patch or documented workaround prior to the ${dueDate || 'earliest maintenance window'}, rotate any credentials exposed to affected services, and preserve immutable SHA-256 audit logs if suspicious activity is observed. Use the reference link below to inspect the official NVD record directly.`
    ].join('\n\n');
    return { title: cleanText(title, 150), excerpt: cleanText(excerpt, 280), content };
  }

  const angles = {
    'Cyber Attacks': {
      prefix: 'Threat Brief',
      p1: `Fresh security reporting surfaced via ${host} on ${dateLabel} highlights an evolving attack development tracked under: "${cleanHead}". Incidents of this profile reinforce how quickly threat actors pivot toward unpatched services, misconfigured edge gateways, and weak credential boundaries.`,
      p2: `From a defensive architecture standpoint, security teams should treat newly reported attack patterns as immediate triggers for proactive posture validation. Verify that inbound firewall rules remain default-deny, confirm multi-factor authentication is enforced on all remote management portals, and audit outbound DNS and TLS logs for unfamiliar command-and-control destinations.`,
      p3: `Maintain offline immutable backups, document any suspicious IPs or behavioral indicators with verifiable timestamps, and review the original external source link below for full primary reporting.`
    },
    'Cyber Crime': {
      prefix: 'Cyber Crime Watch',
      p1: `A notable cyber-crime update indexed via ${host} (${dateLabel}) draws attention to: "${cleanHead}". Financially motivated threat networks continue refining social engineering, credential harvesting, and infrastructure laundering to maximize reach while evading legacy blocklists.`,
      p2: `Citizens, developers, and enterprise operators reduce exposure dramatically by migrating away from reusable passwords toward hardware-backed FIDO2 passkeys, inspecting domain authenticity before authenticating, and segregating high-trust administrative sessions inside hardened browser profiles.`,
      p3: `If your organization encounters related fraud or intrusion activity, preserve raw headers and transaction hashes cleanly before escalating to your national CERT or authorized cybercrime unit. Full primary coverage is linked via the reference source below.`
    },
    'Zero-Day & Advisories': {
      prefix: 'Security Advisory',
      p1: `New vulnerability intelligence noted via ${host} (${dateLabel}) centers on: "${cleanHead}". Timely awareness of newly disclosed flaws is critical because weaponized proof-of-concept exploits routinely outpace standard monthly patch cycles.`,
      p2: `System administrators should map affected packages across bare-metal hosts, containers, and virtual machines immediately. Where an upstream fix is pending, apply compensating defenses including strict WAF filtering, AppArmor/SELinux confinement, and least-privilege network segmentation.`,
      p3: `Track upstream vendor release notes directly through the primary reference source linked below and verify package checksums before deploying updates into production.`
    },
    'AI & Software': {
      prefix: 'AI & Engineering Desk',
      p1: `In developer and AI infrastructure news highlighted on ${host} (${dateLabel}), engineers are closely examining: "${cleanHead}". Rapid iteration across model architectures, local runtimes, and modern software toolchains continues to reshape how teams build and secure applications.`,
      p2: `For builders evaluating new AI or software capabilities, the core engineering trade-offs remain latency, privacy boundary control, supply-chain auditability, and deterministic fallback behavior. Running sensitive workflows locally or behind strict zero-leak policies helps organizations adopt cutting-edge tooling without sacrificing data sovereignty.`,
      p3: `Follow the primary reference link below to inspect the complete upstream announcement, benchmarks, or technical repository directly.`
    },
    'Tech News': {
      prefix: 'Tech Dispatch',
      p1: `Key technology coverage tracked via ${host} (${dateLabel}) focuses on: "${cleanHead}". Shifts across major tech platforms, hardware ecosystems, and global connectivity infrastructure carry direct implications for software builders and security architects alike.`,
      p2: `Monitoring platform and hardware transitions early allows independent developers to adapt deployment pipelines, optimize performance across emerging architectures, and anticipate new privacy or interoperability standards before they become mandatory.`,
      p3: `Explore the original external source via the reference link below for the complete primary report, and check back on the FuturisticSoftwares News Desk for continuous daily tech and security briefings.`
    }
  };

  const pack = angles[category] || angles['Tech News'];
  const title = cleanHead.length > 108 ? `${pack.prefix}: ${cleanHead.slice(0, 105)}…` : `${pack.prefix}: ${cleanHead}`;
  const excerpt = `WhiteHatDev analysis on "${cleanHead}" (via ${host}) — key technical context, defensive takeaways, and primary source reference.`;
  const content = [pack.p1, pack.p2, pack.p3].join('\n\n');
  return { title: cleanText(title, 150), excerpt: cleanText(excerpt, 280), content };
}

/* ---------- Storage & Deduplication Helpers ---------- */

function readExistingAutoFeed() {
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

function pickCoverImage(category, seedIdx) {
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
    ' * FuturisticSoftwares — 24/7 Automated Copyright-Safe News & Micro-Blog Feed',
    ' * Generated automatically by scripts/auto-publish-news.mjs (GitHub Actions).',
    ' * Strictly original commentary + verified reference links + owned cover art.',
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
  console.log(`[AUTO-NEWS] Starting copyright-safe news run (target=${POSTS_PER_RUN} new posts)...`);

  const sources = [
    { name: 'CISA KEV', fn: fetchCisaKevItems },
    { name: 'Hacker News API', fn: fetchHackerNewsItems },
    { name: 'BleepingComputer RSS', fn: () => fetchRssSource('https://www.bleepingcomputer.com/feed/', 'BleepingComputer', 'Cyber Attacks') },
    { name: 'The Hacker News RSS', fn: () => fetchRssSource('https://feeds.feedburner.com/TheHackersNews', 'The Hacker News', 'Cyber Attacks') },
    { name: 'KrebsOnSecurity RSS', fn: () => fetchRssSource('https://krebsonsecurity.com/feed/', 'KrebsOnSecurity', 'Cyber Crime') },
    { name: 'Ars Technica RSS', fn: () => fetchRssSource('https://feeds.arstechnica.com/arstechnica/technology-lab', 'Ars Technica', 'Tech News') }
  ];

  const settled = await Promise.allSettled(sources.map((s) => s.fn()));
  const harvested = [];
  settled.forEach((res, i) => {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      console.log(`  [OK] ${sources[i].name}: ${res.value.length} metadata items`);
      harvested.push(...res.value);
    } else {
      console.warn(`  [SKIP] ${sources[i].name}: ${res.reason?.message || 'unavailable'}`);
    }
  });

  if (!harvested.length) {
    console.error('[AUTO-NEWS] No upstream sources reachable in this run. Keeping existing feed untouched.');
    process.exit(0);
  }

  const existingFeed = readExistingAutoFeed();
  const manualPosts = readExistingManualPosts();

  const seenUrls = new Set();
  const seenKeys = new Set();
  [...existingFeed.posts, ...manualPosts].forEach((p) => {
    if (p?.externalUrl) seenUrls.add(String(p.externalUrl).toLowerCase());
    if (p?.sourceTitleKey) seenKeys.add(p.sourceTitleKey);
    if (p?.title) seenKeys.add(normalizeDedupKey(p.title));
    if (p?.slug) seenKeys.add(normalizeDedupKey(p.slug));
  });

  // Balance selection across categories so every daily batch has rich topic variety!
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
    candidates.push({ ...item, category: classifyTopic(item), sourceTitleKey: tKey });
  }

  // Round-robin pick by category for balanced Tech + Cyber Crime + Attacks + Zero-Day + AI coverage
  const buckets = new Map();
  candidates.forEach((c) => {
    if (!buckets.has(c.category)) buckets.set(c.category, []);
    buckets.get(c.category).push(c);
  });
  const selected = [];
  const catOrder = ['Cyber Attacks', 'Zero-Day & Advisories', 'Cyber Crime', 'AI & Software', 'Tech News', 'Micro-Blog'];
  let round = 0;
  while (selected.length < POSTS_PER_RUN && round < 12) {
    let addedInRound = 0;
    for (const cat of catOrder) {
      if (selected.length >= POSTS_PER_RUN) break;
      const arr = buckets.get(cat);
      if (arr && arr.length) {
        selected.push(arr.shift());
        addedInRound += 1;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  if (!selected.length) {
    console.log('[AUTO-NEWS] All harvested headlines are already published. Zero duplicates added.');
    process.exit(0);
  }

  const createdPosts = [];
  for (let i = 0; i < selected.length; i += 1) {
    const item = selected[i];
    const aiWritten = await tryAiOriginalRewrite(item, item.category);
    const composed = aiWritten || composeDeterministicOriginalPost(item, item.category);
    const words = composed.content.split(/\s+/).filter(Boolean).length;
    const slug = `auto-${slugify(composed.title).slice(0, 56)}-${crypto.createHash('sha1').update(item.url).digest('hex').slice(0, 6)}`;
    // Space timestamps slightly by a few minutes so chronological stream ordering looks natural
    const postTs = new Date(Date.now() - i * 4 * 60 * 1000).toISOString();

    createdPosts.push({
      id: `auto-${Date.now().toString(36)}-${i}-${crypto.randomBytes(2).toString('hex')}`,
      slug,
      title: composed.title,
      category: item.category,
      status: 'published',
      featured: false,
      autoPublished: true,
      author: 'WhiteHatDev // Auto Cyber & Tech Desk',
      publishedAt: postTs,
      readTime: `${Math.max(2, Math.round(words / 170))} min read`,
      coverImage: pickCoverImage(item.category, existingFeed.posts.length + i),
      excerpt: composed.excerpt,
      content: composed.content,
      tags: extractTags(item, item.category),
      externalUrl: item.url,
      sourceName: item.sourceName,
      sourceTitleKey: item.sourceTitleKey,
      createdAt: postTs,
      updatedAt: postTs
    });
  }

  const merged = [...createdPosts, ...existingFeed.posts].slice(0, MAX_STORED_AUTO_POSTS);
  const nextFeed = {
    updatedAt: startedAt,
    totalGenerated: Number(existingFeed.totalGenerated || existingFeed.posts.length) + createdPosts.length,
    schedule: '2x daily (01:00 & 13:00 UTC • 8-10 original posts/day)',
    posts: merged
  };

  writeAutoFeedFiles(nextFeed);
  console.log(`[AUTO-NEWS] Published ${createdPosts.length} new copyright-safe original posts (total archived=${merged.length}).`);
  createdPosts.forEach((p, idx) => console.log(`  ${idx + 1}. [${p.category}] ${p.title}`));
}

main().catch((err) => {
  console.error('[AUTO-NEWS] Fatal error:', err?.message || err);
  process.exit(1);
});
