// vibecomos/xiaohongshu/build.mjs
//
// 一键打包小红书小工具 zip:
//   1) 在根目录跑 vite build 生成 dist/
//   2) 用 Python (pack.py) 把 dist/ 打成 zip — 用正斜杠路径
//      (PowerShell Compress-Archive 会用 \\ ,被小红书校验拒绝)
//   3) 沙箱符号扫描 (复用根目录的 sandbox-check.mjs)
//   4) 显示大小 + 结构摘要
//
// 用法:从根目录跑 npm run build:xhs,或直接 node xiaohongshu/build.mjs

import { execSync } from 'node:child_process';
import { existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const DIST = join(ROOT, 'dist');
const OUT = join(HERE, 'vibecomos-xhs-tool.zip');
const SANDBOX = join(ROOT, 'scripts', 'sandbox-check.mjs');
const LIMIT_BYTES = 2 * 1024 * 1024; // 小红书规范:总包 < 2MB

function step(n, total, msg) {
  console.log(`\n[${n}/${total}] ${msg}`);
}

function main() {
  step(1, 4, 'vite build (root)');
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
  if (!existsSync(DIST)) {
    console.error('ERROR dist/ not produced -- vite build failed?');
    process.exit(1);
  }

  step(2, 4, 'pack dist/ -> zip (forward slashes via Python)');
  execSync(
    `python "${join(HERE, 'pack.py').replace(/\\/g, '/')}" "${DIST}" "${OUT}"`,
    { stdio: 'inherit', shell: true },
  );

  step(3, 4, 'sandbox check (scan dist/)');
  execSync(`node "${SANDBOX}"`, { stdio: 'inherit', cwd: ROOT });

  step(4, 4, 'summary');
  const sz = statSync(OUT).size;
  const distSz = sumDirSize(DIST);
  console.log(`  zip:        ${OUT}`);
  console.log(`  zip size:   ${(sz / 1024).toFixed(1)} KB`);
  console.log(`  dist size:  ${(distSz / 1024 / 1024).toFixed(2)} MB (uncompressed)`);
  console.log(`  entries:    ${countEntries(DIST)} files`);

  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('ERROR dist/index.html missing');
    process.exit(3);
  }
  if (sz > LIMIT_BYTES) {
    console.warn(`\nWARN zip > 2 MB (xhs limit < 2 MB), upload may be rejected`);
    process.exit(2);
  }
  console.log('\nready for xhs upload');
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
