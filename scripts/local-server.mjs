/**
 * FuturisticSoftwares — Zero-Dependency Hardened Localhost Preview Server
 * Owner: Cabin Castle | Developer: Team White Hat x PinoyUnknown
 *
 * Usage: node scripts/local-server.mjs [port]
 * Default URL: http://127.0.0.1:8765 (also accessible at http://localhost:8765)
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const HOST = '127.0.0.1';
const PORT = Number(process.argv[2] || process.env.PORT || 8765);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2'
};

// Mirror production .htaccess protections even during local preview
const BLOCKED_SEGMENTS = new Set([
  '.git',
  '.github',
  'backups',
  'WEB-DOMAIN-HOSTING-PACKAGE',
  'scripts',
  'docs',
  'node_modules'
]);

const BLOCKED_EXTENSIONS = new Set([
  '.env', '.key', '.pem', '.p12', '.pfx', '.db', '.sqlite', '.sqlite3', '.sql', '.ps1', '.sh', '.bak', '.log', '.md'
]);

const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), microphone=(), payment=(), usb=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Cache-Control': 'no-store'
};

function send404(res) {
  const custom404 = path.join(ROOT_DIR, '404.html');
  fs.readFile(custom404, (err, content) => {
    if (err) {
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Sector Not Found');
      return;
    }
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(content);
  });
}

function isPathBlocked(relPath) {
  const normalized = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!normalized) return false;
  const segments = normalized.split('/');

  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (seg === '..' || seg === '.') return true;
    if (i === 0 && BLOCKED_SEGMENTS.has(seg)) return true;
    if (seg.startsWith('.') && seg !== '.well-known') return true;
  }

  const ext = path.extname(normalized).toLowerCase();
  if (BLOCKED_EXTENSIONS.has(ext)) return true;
  return false;
}

const server = http.createServer((req, res) => {
  if (!req.method || !['GET', 'HEAD'].includes(req.method.toUpperCase())) {
    res.writeHead(405, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('405 Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    pathname = decodeURIComponent(new URL(req.url || '/', `http://${HOST}:${PORT}`).pathname);
  } catch (_e) {
    res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('400 Bad Request');
    return;
  }

  const targetRel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  if (isPathBlocked(targetRel)) {
    send404(res);
    return;
  }

  const fullPath = path.resolve(ROOT_DIR, targetRel);
  if (!fullPath.startsWith(ROOT_DIR)) {
    send404(res);
    return;
  }

  fs.stat(fullPath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      send404(res);
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': contentType });

    if (req.method.toUpperCase() === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(fullPath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500, SECURITY_HEADERS);
      res.end();
    });
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log('============================================================');
  console.log('  FUTURISTICSOFTWARES // LOCALHOST PREVIEW SERVER ONLINE');
  console.log('============================================================');
  console.log(`  Preview URL : http://127.0.0.1:${PORT}/`);
  console.log(`  Localhost   : http://localhost:${PORT}/`);
  console.log('  Security    : Local mirror headers + dotfile/backup shield');
  console.log('  Press Ctrl+C to stop the preview server.');
  console.log('============================================================');
});
