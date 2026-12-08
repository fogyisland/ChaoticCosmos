// vibecomos/scripts/publish-server.mjs
//
// 生成 Node.js + nginx 反向代理部署包到 publish/:
//   1) vite build → dist/
//   2) rm -rf publish/ + cp -r dist/* + cp serve.mjs → publish/
//   3) 大小 + 文件数报告
//
// deploy/ 提供 nginx 反向代理示例和 systemd unit。
//
// 用法:从根目录跑 npm run publish:server

import { execSync } from 'node:child_process';
import {
  existsSync, statSync, rmSync, mkdirSync, readdirSync,
  copyFileSync, writeFileSync,
} from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const DIST = join(ROOT, 'dist');
const PUBLISH = join(ROOT, 'publish');
const SERVER_SRC = join(HERE, 'serve.mjs');
const SERVER_DST = join(PUBLISH, 'server.mjs');

// publish/ 的 package.json —— 跟根目录的 dev/build 配置隔离,只关心生产 runtime
// server.mjs 零依赖,所以不需要 npm install;但 package.json 是 Node 应用的标配
// (npm start 入口 + engines + 元数据)。
const PACKAGE_JSON = JSON.stringify({
  name: 'vibecomos',
  version: '0.1.0',
  private: true,
  type: 'module',
  description: 'VibeCosmos production runtime (built from ./dist)',
  engines: { node: '>=18' },
  scripts: {
    start: 'PORT=8890 node server.mjs',
  },
}, null, 2) + '\n';

function step(n, total, msg) {
  console.log(`\n[${n}/${total}] ${msg}`);
}

function main() {
  step(1, 3, 'vite build');
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
  if (!existsSync(DIST)) {
    console.error('ERROR dist/ not produced -- vite build failed');
    process.exit(1);
  }

  step(2, 3, 'clean publish/ + copy dist/* + serve.mjs');
  rmSync(PUBLISH, { recursive: true, force: true });
  mkdirSync(PUBLISH);
  copyDir(DIST, PUBLISH);
  copyFileSync(SERVER_SRC, SERVER_DST);
  writeFileSync(join(PUBLISH, 'package.json'), PACKAGE_JSON);

  step(3, 3, 'summary');
  const distSz = sumDirSize(DIST);
  const fileCount = countEntries(PUBLISH);
  console.log(`  webroot:   ${PUBLISH}/`);
  console.log(`  index:     ${PUBLISH}/index.html`);
  console.log(`  assets:    ${PUBLISH}/assets/`);
  console.log(`  server:    ${PUBLISH}/server.mjs   (Node 18+ 零依赖)`);
  console.log(`  package:   ${PUBLISH}/package.json (npm start → port 8890)`);
  console.log(`  size:      ${(distSz / 1024 / 1024).toFixed(2)} MB (${fileCount} files)`);
  console.log(`  configs:   ${ROOT}/deploy/  (nginx.conf + systemd/vibecomos.service)`);

  if (!existsSync(join(PUBLISH, 'index.html'))) {
    console.error('ERROR publish/index.html missing');
    process.exit(3);
  }
  console.log('\n部署步骤见 deploy/README.md');
}

function copyDir(src, dst) {
  mkdirSync(dst, { recursive: true });
  for (const e of readdirSync(src, { withFileTypes: true })) {
    const s = join(src, e.name);
    const d = join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else copyFileSync(s, d);
  }
}

function sumDirSize(dir) {
  let total = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) total += sumDirSize(p);
    else total += statSync(p).size;
  }
  return total;
}

function countEntries(dir) {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) n += countEntries(join(dir, e.name));
    else n += 1;
  }
  return n;
}

main();