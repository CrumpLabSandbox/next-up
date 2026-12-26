// Serves the built viewer plus live runs, for playing from a phone (see "Play from your phone" in README).
// Unlike the dev server it sends a small minified build, compresses, and lets the viewer fetch only
// new timeline bytes. It listens on this Mac only; `tailscale serve` makes it reachable on your tailnet.
//   npm run live            (builds, then serves http://127.0.0.1:5180)
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const RUNS = at('../runs'), DIST = at('../dist-live');
const PORT = Number(process.env.PORT ?? 5180);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.jsonl': 'application/x-ndjson', '.md': 'text/markdown', '.wasm': 'application/wasm',
  '.jpg': 'image/jpeg', '.png': 'image/png',
};
const PACK = new Set(['.html', '.js', '.mjs', '.css', '.json', '.jsonl', '.md', '.wasm']);

const json = (res, code, body) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };

function runIndex() {
  return readdirSync(RUNS)
    .filter((d) => !d.startsWith('_') && existsSync(join(RUNS, d, 'run.json')))
    .map((d) => JSON.parse(readFileSync(join(RUNS, d, 'run.json'), 'utf8')))
    .sort((a, b) => String(b.created).localeCompare(String(a.created)));
}

function sendFile(req, res, root, rel, cache) {
  const file = normalize(join(root, rel));
  if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  const size = statSync(file).size, ext = extname(file);
  const head = { 'Content-Type': TYPES[ext] ?? 'application/octet-stream', 'Cache-Control': cache };
  const from = /^bytes=(\d+)-$/.exec(req.headers.range ?? '')?.[1];
  if (from !== undefined) {
    if (Number(from) >= size) { res.writeHead(416, { ...head, 'Content-Range': `bytes */${size}` }); res.end(); return; }
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${from}-${size - 1}/${size}`, 'Content-Length': size - Number(from) });
    createReadStream(file, { start: Number(from), end: size - 1 }).pipe(res);
  } else if (PACK.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
    res.writeHead(200, { ...head, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
    createReadStream(file).pipe(createGzip()).pipe(res);
  } else {
    res.writeHead(200, { ...head, 'Content-Length': size });
    createReadStream(file).pipe(res);
  }
}

/** Same contract as the dev server's /api/input in viewer/vite.config.ts. */
function takeMove(req, res) {
  // Only pages served from here may submit moves, not other sites open in the same browser.
  const origin = req.headers.origin;
  if (origin && URL.parse(origin)?.host !== req.headers.host) return json(res, 403, { error: 'wrong origin' });
  let body = '';
  req.on('data', (d) => { body += d; if (body.length > 20_000) req.destroy(); });
  req.on('end', () => {
    try {
      const { run, turn, action, thought, role = 'wanderer' } = JSON.parse(body);
      if (typeof run !== 'string' || !/^[\w-]+$/.test(run)) return json(res, 400, { error: 'bad run' });
      if (!/^(wanderer|narrator|designer|gamemaster)$/.test(role)) return json(res, 400, { error: 'bad role' });
      const dir = join(RUNS, run);
      const { awaiting } = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'));
      if (!awaiting || awaiting.turn !== turn || (awaiting.role ?? 'wanderer') !== role) return json(res, 409, { error: 'not waiting for that turn' });
      const text = String(action ?? '').trim().slice(0, 500);
      if (!text) return json(res, 400, { error: 'empty move' });
      mkdirSync(join(dir, 'input'), { recursive: true });
      writeFileSync(join(dir, 'input', `turn-${String(turn).padStart(3, '0')}-${role}.json`),
        JSON.stringify({ action: text, thought: String(thought ?? '').slice(0, 500), via: 'viewer' }));
      json(res, 200, { ok: true });
    } catch (err) { json(res, 500, { error: String(err.message) }); }
  });
}

createServer((req, res) => {
  try {
    const path = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if (path === '/api/input' && req.method === 'POST') return takeMove(req, res);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    if (path === '/runs/index.json') return json(res, 200, runIndex());
    if (path.startsWith('/runs/')) return sendFile(req, res, RUNS, path.slice(6), path.endsWith('.jpg') ? 'private, max-age=3600' : 'no-store');
    sendFile(req, res, DIST, path === '/' ? 'index.html' : path.slice(1), path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache');
  } catch (err) { if (!res.headersSent) res.writeHead(400); res.end(String(err.message)); }
}).listen(PORT, '127.0.0.1', () => console.log(`next-up live: http://127.0.0.1:${PORT}`));
