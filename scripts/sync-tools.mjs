// scripts/sync-tools.mjs
// 把根目录的独立单页工具同步到 public/tools/，让 `vite build` 把它们
// 原样复制到 dist/tools/。根目录文件仍是唯一编辑源（双击即可本地打开），
// 本脚本在每次 build 前运行，避免两份内容漂移。
import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, 'public', 'tools');
const EXCLUDE = new Set(['index.html']);

mkdirSync(OUT, { recursive: true });

const sources = readdirSync(ROOT)
  .filter((name) => name.endsWith('.html') && !EXCLUDE.has(name))
  .filter((name) => statSync(join(ROOT, name)).isFile());

for (const name of sources) {
  copyFileSync(join(ROOT, name), join(OUT, name));
}

console.log(`✅ 已同步 ${sources.length} 个独立工具页 → public/tools/`);
console.log('   ' + sources.join(', '));
