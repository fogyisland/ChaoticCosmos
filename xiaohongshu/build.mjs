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
import { existsSync, statSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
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
  step(1, 5, 'vite build (root, XHS_BUILD=1 -> singlefile classic script)');
  execSync('npm run build', {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, XHS_BUILD: '1' },
  });
  if (!existsSync(DIST)) {
    console.error('ERROR dist/ not produced -- vite build failed?');
    process.exit(1);
  }

  step(2, 5, 'strip ESM artifacts from dist/index.html (xhs CSP compliance)');
  stripEsmArtifacts();

  step(3, 5, 'pack dist/ -> zip (forward slashes via Python)');
  execSync(
    `python "${join(HERE, 'pack.py').replace(/\\/g, '/')}" "${DIST}" "${OUT}"`,
    { stdio: 'inherit', shell: true },
  );

  step(4, 5, 'sandbox check (scan dist/)');
  execSync(`node "${SANDBOX}"`, { stdio: 'inherit', cwd: ROOT });

  step(5, 5, 'summary');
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

// vite-plugin-singlefile 把 JS bundle 作为 `<script type="module">` 内联在 <head>。
// 但 xhs 容器 CSP 禁止两类脚本（zip-artifact-spec §3）：
//   1. `type="module"` (module 脚本) — 相对 import 在 zip 离线加载里解析不可靠
//   2. 内联 `<script>...</script>` — script-src 不含 unsafe-inline
// 解决方案：把 inlined JS 抽到独立的 main.js，HTML 用 `<script src="./main.js">`
// 引用。引用位置放在 `</body>` 之前 — 经典脚本同步执行，等到那时 `<div id="root">`
// 已经解析完，React 直接挂载。
// 此外清理 Vite 注入的 module-only 产物：modulepreload 兼容垫片 IIFE、import.meta.url。
function stripEsmArtifacts() {
  const htmlPath = join(DIST, 'index.html');
  const jsPath = join(DIST, 'main.js');
  let html = readFileSync(htmlPath, 'utf8');
  const before = html.length;

  // 1. 取出 inlined module script 整段。注意：用贪婪 `[\s\S]*`（不是 ?），
  //    因为 vite 内嵌的 React 源码里包含字面量 `<\/script>`（在字符串里转义），
  //    非贪婪会在第一个这样的字面量处截断；Vite 输出里只有一个真 `</script>` 收尾。
  const scriptRe = /<script\s+type="module"[^>]*>([\s\S]*)<\/script>/;
  const m = html.match(scriptRe);
  if (!m) {
    console.log('  no inline module script found, skipping');
    return;
  }
  let body = m[1];

  // 2. 砍掉 vite 的 modulepreload 兼容垫片 IIFE（只在 module 上下文有意义）
  body = body.replace(
    /\(function\(\)\{const e=document\.createElement\("link"\)\.relList;[\s\S]*?\}\)\(\);/,
    '',
  );

  // 3. 11 处 import.meta.url 全部替换为空串（xhs 包内不引用任何资产 URL）
  let metaUrlCount = 0;
  body = body.replace(/import\.meta\.url/g, () => { metaUrlCount++; return '""'; });

  // 4. 写到独立 main.js — xhs CSP 要求外置 JS，不能内联
  writeFileSync(jsPath, body);

  // 5. 从 HTML 删掉原 <script type="module" ...> 整段
  html = html.replace(scriptRe, '');

  // 6. 也清掉 <link rel="modulepreload">（Vite 注入）
  html = html.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '');

  // 7. 插一个 `<script src="./main.js"></script>` 到 </body> 之前
  const newScriptTag = `<script src="./main.js"></script>`;
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${newScriptTag}</body>`);
  } else {
    html += newScriptTag;
  }

  writeFileSync(htmlPath, html);
  const saved = before - html.length;
  console.log(`  rewrote ${htmlPath} + wrote ${jsPath}`);
  console.log(`  · extracted ${body.length} bytes of JS → main.js`);
  console.log(`  · dropped type="module", replaced with <script src="./main.js">`);
  console.log(`  · removed modulepreload polyfill IIFE`);
  console.log(`  · replaced ${metaUrlCount} import.meta.url occurrences with ""`);
  console.log(`  · HTML net change: ${saved >= 0 ? '-' : '+'}${Math.abs(saved)} bytes`);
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
