// vibecomos/scripts/serve.mjs
//
// 静态 SPA 服务器 —— 零依赖,只依赖 Node.js 18+ 内置 http。
// 用法:
//   node serve.mjs                       # 默认 3000 端口,服务 ./dist
//   PORT=8080 node serve.mjs             # 自定义端口
//   DIST=publish node serve.mjs          # 自定义静态根目录
//
// nginx 反向代理:
//   location / {
//       proxy_pass http://127.0.0.1:3000;
//       proxy_set_header Host $host;
//       proxy_set_header X-Real-IP $remote_addr;
//       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded-For;
//       proxy_set_header X-Forwarded-Proto $scheme;
//   }

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
// 默认服务 server.mjs 所在目录 —— deploy 时 index.html / assets/ 跟 server.mjs 同目录。
// 如需改路径,用 DIST=. (当前) 或 DIST=/var/www/foo (绝对路径)。
const ROOT = process.env.DIST
  ? resolve(process.env.DIST)
  : resolve(HERE);
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.mjs':  'text/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.webp': 'image/webp',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.otf':  'font/otf',
  '.txt':  'text/plain; charset=utf-8',
  '.map':  'application/json; charset=utf-8',
};

function mimeOf(file) {
  return MIME[extname(file).toLowerCase()] || 'application/octet-stream';
}

// 防止路径穿越 —— ../ 落到 ROOT 之外
function safeResolve(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  let p = normalize(decoded).replace(/^[/\\]+/, '');
  const full = resolve(ROOT, p);
  if (!full.startsWith(ROOT + sep) && full !== ROOT) {
    return null;
  }
  return full;
}

async function tryFile(path) {
  try {
    const s = await stat(path);
    if (s.isDirectory()) return tryFile(join(path, 'index.html'));
    return path;
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  // 健康检查端点 —— 给 nginx / 监控系统用
  if (req.url === '/_health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, root: ROOT, port: PORT }));
    return;
  }

  const target = safeResolve(req.url || '/');
  if (!target) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // 实际文件 → 直接返回;否则 SPA fallback 回 index.html
  let filePath = await tryFile(target);
  if (!filePath) filePath = await tryFile(join(ROOT, 'index.html'));
  if (!filePath) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  try {
    const data = await readFile(filePath);
    // 缓存策略:Vite 输出的 /assets/ 带 hash,永久缓存;index.html 不缓存
    if (filePath.includes(`${sep}assets${sep}`) || filePath.includes('/assets/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (filePath.endsWith('index.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
    res.setHeader('Content-Type', mimeOf(filePath));
    res.end(data);
  } catch (e) {
    console.error('[serve] read error:', filePath, e);
    res.writeHead(500);
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`vibecomos serving ${ROOT}`);
  console.log(`  → http://${HOST}:${PORT}`);
  console.log(`  → http://${HOST}:${PORT}/_health  (health check)`);
});