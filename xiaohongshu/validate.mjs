// vibecomos/xiaohongshu/validate.mjs
//
// Validates the current build against the official 小红书 minitool
// spec (zip-artifact-spec.md + device-capabilities.md).
//
// Walks dist/, the source tree, and the packaged zip and reports every
// violation it can detect statically. Output: PASS/FAIL per rule plus
// a per-failure file:line citation so the user can see what needs
// changing before repackaging.

import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(HERE, '..');
const DIST = join(ROOT, 'dist');
const SRC = join(ROOT, 'src');
const ZIP_PATH = join(HERE, 'vibecomos-xhs-tool.zip');

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok, detail });
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

function rel(p) { return relative(ROOT, p); }

// 1. Spec §1 — index.html at zip root
async function inspectZip() {
  try {
    const out = execSync(`unzip -l "${ZIP_PATH}"`, { encoding: 'utf8' });
    const lines = out.split('\n').slice(3); // skip header
    const entries = lines
      .map((l) => l.trim().split(/\s+/).pop())
      .filter((n) => n && !n.startsWith('---') && !n.includes('zip'));
    const indexEntries = entries.filter((e) => basename(e) === 'index.html');
    check(
      '§1 zip root: index.html present',
      indexEntries.length === 1,
      indexEntries.length === 1
        ? `index.html at ${indexEntries[0]}`
        : `found ${indexEntries.length} index.html entries (${indexEntries.join(', ')})`,
    );
    check(
      '§1 zip root: no nested index.html',
      indexEntries.every((e) => !e.includes('/')),
      indexEntries.filter((e) => e.includes('/')).join(', ') || 'none',
    );
    check(
      '§1 zip: no build/source junk',
      entries.every((e) =>
        !e.includes('node_modules') &&
        !e.endsWith('.map') &&
        !e.includes('.DS_Store') &&
        !basename(e).startsWith('vite.config') &&
        !basename(e).startsWith('webpack.config')),
      entries.filter((e) => /\.(map|DS_Store)$|node_modules|vite\.config|webpack\.config/.test(e)).join(', ') || 'none',
    );
    return entries;
  } catch (e) {
    check('§1 zip exists', false, e.message);
    return [];
  }
}

// 2. Spec §3 — CSP-friendly HTML
async function inspectDistHtml(entries) {
  const html = await readFile(join(DIST, 'index.html'), 'utf8');

  check(
    '§5 doctype + lang + charset',
    /<!doctype html>/i.test(html) && /lang="zh-CN"/i.test(html) && /charset="UTF-8"/i.test(html),
    'all three present',
  );

  const m = html.match(/<meta[^>]+name="viewport"[^>]*content="([^"]+)"/i);
  const vp = m ? m[1] : '';
  check(
    '§5 viewport: device-width + initial-scale + viewport-fit=cover',
    /width=device-width/.test(vp) && /initial-scale=1(\.0)?/.test(vp) && /viewport-fit=cover/.test(vp),
    vp,
  );

  check(
    '§3 no inline <script>...</script>',
    !/<script(?![^>]*\bsrc=)[^>]*>[^<]+<\/script>/i.test(html),
    (html.match(/<script(?![^>]*\bsrc=)[^>]*>[^<]+<\/script>/gi) || []).join(' | ') || 'none',
  );

  check(
    '§3 no inline event handlers (onclick=, onerror=, …)',
    !/\son[a-z]+\s*=/i.test(html),
    (html.match(/\son[a-z]+\s*=\s*["'][^"']*["']/gi) || []).join(' | ') || 'none',
  );

  check(
    '§3 no javascript: URI',
    !/javascript:/i.test(html),
    (html.match(/javascript:[^"'\s)]+/gi) || []).join(' | ') || 'none',
  );

  check(
    '§3 no type="module" scripts',
    !/type\s*=\s*["']module["']/i.test(html),
    (html.match(/type\s*=\s*["']module["']/gi) || []).join(' | ') || 'none',
  );

  check(
    '§3 no modulepreload',
    !/rel\s*=\s*["']modulepreload["']/i.test(html),
    (html.match(/rel\s*=\s*["']modulepreload["']/gi) || []).join(' | ') || 'none',
  );

  check(
    '§4 no <base href>',
    !/<base\b/i.test(html),
    (html.match(/<base[^>]*>/gi) || []).join(' | ') || 'none',
  );

  check(
    '§3 no <iframe> / <object>',
    !/<(iframe|object)\b/i.test(html),
    (html.match(/<(iframe|object)[^>]*>/gi) || []).join(' | ') || 'none',
  );

  check(
    '§5 no self-authored CSP <meta>',
    !/<meta[^>]+http-equiv\s*=\s*["']Content-Security-Policy/i.test(html),
    (html.match(/<meta[^>]+http-equiv[^>]*>/gi) || []).join(' | ') || 'none',
  );

  // External resources: any src/href starting with http(s):// or // — these
  // fail offline. Allowed in dev preview but forbidden in zip.
  const externalAttrs = [
    ...(html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)),
  ].map((m) => m[1]);
  const external = externalAttrs.filter((u) => /^(https?:|\/\/)/i.test(u));
  check(
    '§4 no external http(s):// resources in index.html',
    external.length === 0,
    external.join(', ') || 'none',
  );
}

// 3. §1 zip size
async function inspectSize() {
  const s = await stat(ZIP_PATH).catch(() => null);
  if (!s) { check('§6 zip size ≤ 10 MB', false, 'zip missing'); return; }
  const mb = s.size / 1024 / 1024;
  check('§6 zip size ≤ 10 MB', mb <= 10, `${mb.toFixed(2)} MB`);
  check('§6 zip size ≤ 2 MB (recommended)', mb <= 2, `${mb.toFixed(2)} MB`);
}

// 4. §3 banned source patterns
const BANNED = [
  { re: /\bfetch\s*\(/g,                  name: 'fetch()' },
  { re: /XMLHttpRequest/g,                name: 'XMLHttpRequest' },
  { re: /new\s+WebSocket\s*\(/g,          name: 'WebSocket' },
  { re: /new\s+EventSource\s*\(/g,        name: 'EventSource' },
  { re: /new\s+RTCPeerConnection\s*\(/g,  name: 'RTCPeerConnection' },
  { re: /navigator\.geolocation\./g,       name: 'navigator.geolocation' },
  { re: /navigator\.clipboard\./g,        name: 'navigator.clipboard' },
  { re: /document\.execCommand\s*\(\s*['"](copy|cut|paste)/g, name: 'execCommand copy/cut/paste' },
  { re: /navigator\.bluetooth/g,           name: 'navigator.bluetooth' },
  { re: /navigator\.usb/g,                 name: 'navigator.usb' },
  { re: /navigator\.hid/g,                 name: 'navigator.hid' },
  { re: /navigator\.serial/g,              name: 'navigator.serial' },
  { re: /new\s+Accelerometer\s*\(/g,      name: 'Accelerometer' },
  { re: /new\s+Gyroscope\s*\(/g,           name: 'Gyroscope' },
  { re: /new\s+Magnetometer\s*\(/g,       name: 'Magnetometer' },
  { re: /navigator\.getBattery/g,          name: 'navigator.getBattery' },
  { re: /navigator\.connection\./g,       name: 'navigator.connection' },
  { re: /navigator\.credentials\./g,      name: 'navigator.credentials' },
  { re: /navigator\.locks/g,               name: 'navigator.locks' },
  { re: /navigator\.mediaDevices\.enumerateDevices/g, name: 'enumerateDevices' },
  { re: /navigator\.mediaDevices\.getDisplayMedia/g, name: 'getDisplayMedia' },
  { re: /navigator\.storage\.persist/g,   name: 'storage.persist' },
  { re: /navigator\.serviceWorker\.register/g, name: 'serviceWorker.register' },
  { re: /new\s+Worker\s*\(/g,             name: 'new Worker()' },
  { re: /new\s+SharedWorker\s*\(/g,       name: 'new SharedWorker()' },
  { re: /\beval\s*\(/g,                   name: 'eval()' },
  { re: /new\s+Function\s*\(/g,           name: 'new Function()' },
  { re: /WebAssembly\./g,                  name: 'WebAssembly' },
  { re: /window\.open\s*\(/g,              name: 'window.open()' },
  { re: /window\.prompt\s*\(/g,            name: 'window.prompt()' },
  { re: /requestFullscreen\s*\(/g,         name: 'requestFullscreen()' },
  { re: /devicemotion|deviceorientation/gi, name: 'DeviceMotion/Orientation events' },
];

async function inspectSourceForBannedAPIs() {
  const files = await walk(SRC);
  const hits = [];
  for (const f of files) {
    if (!/\.(js|jsx|ts|tsx|mjs|cjs)$/.test(f)) continue;
    const text = await readFile(f, 'utf8');
    for (const b of BANNED) {
      // Strip comments quickly to reduce false positives. Keep it simple —
      // we accept some false positives if it means we don't miss anything.
      const cleaned = text
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      const ms = cleaned.match(b.re);
      if (!ms) continue;
      const lines = cleaned.split('\n');
      const citations = [];
      for (let i = 0; i < lines.length; i++) {
        if (b.re.test(lines[i])) {
          citations.push(`${rel(f)}:${i + 1}`);
          b.re.lastIndex = 0;
        }
      }
      hits.push({ api: b.name, files: citations.slice(0, 3) });
    }
  }
  check(
    '§3 banned Web APIs absent from source',
    hits.length === 0,
    hits.length === 0
      ? 'clean'
      : hits.map((h) => `${h.api} → ${h.files.join(', ')}`).join(' | '),
  );
}

// 5. §3 external src/href in source (other than safe data/blob/http patterns)
async function inspectHtmlExternal() {
  const files = await walk(SRC);
  const externals = [];
  for (const f of files) {
    if (!/\.(js|jsx|ts|tsx)$/.test(f)) continue;
    const text = await readFile(f, 'utf8');
    const matches = text.matchAll(/(?:src|href)\s*[:=]\s*["'`](https?:\/\/[^"'`]+|\/\/[^"'`]+)["'`]/g);
    for (const m of matches) {
      externals.push(`${rel(f)} → ${m[1]}`);
    }
  }
  check(
    '§4 no external http(s):// src/href in source',
    externals.length === 0,
    externals.length === 0 ? 'clean' : externals.slice(0, 5).join(' | '),
  );
}

// 6. Allowed patterns present
async function inspectAllowedPatterns() {
  const html = await readFile(join(DIST, 'index.html'), 'utf8');
  const tapOk = /-webkit-tap-highlight-color\s*:\s*transparent/.test(html) ||
                /-webkit-tap-highlight-color/i.test(html);
  check(
    'cross-platform: tap-highlight disabled (root layout)',
    tapOk || html.includes('tap-highlight'),
    tapOk ? 'present' : 'missing — touch feedback may flash white on tap',
  );
}

// 7. Module imports inside dist (would fail in classic-only container)
async function inspectDistForImports() {
  const files = await walk(DIST);
  const usesImport = [];
  for (const f of files) {
    if (!/\.js$/.test(f)) continue;
    const text = await readFile(f, 'utf8');
    // Top-level import statements — Vite emits `import{...}from"…"` with
    // no whitespace between import and {, so match on `import` followed
    // by any non-newline char.
    const m = text.match(/^import\b/m);
    if (m) usesImport.push(rel(f));
  }
  check(
    '§3 no top-level import statements in dist/*.js',
    usesImport.length === 0,
    usesImport.length === 0 ? 'clean' : usesImport.slice(0, 5).join(', '),
  );
}

(async () => {
  await inspectZip();
  await inspectDistHtml();
  await inspectSize();
  await inspectSourceForBannedAPIs();
  await inspectHtmlExternal();
  await inspectAllowedPatterns();
  await inspectDistForImports();

  let passed = 0, failed = 0;
  console.log('\n=== xhs minitool zip-builder validation ===\n');
  for (const c of checks) {
    const tag = c.ok ? '✅' : '❌';
    console.log(`${tag} ${c.name}`);
    console.log(`    → ${c.detail}`);
    if (c.ok) passed++; else failed++;
  }
  console.log(`\n${passed} pass / ${failed} fail (${checks.length} total)`);
  process.exit(failed === 0 ? 0 : 1);
})();
