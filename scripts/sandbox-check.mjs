// 简单粗暴的沙箱合规扫描：
// 在产物 dist/ 中搜索禁用符号：eval(、new Worker(、WebAssembly、new Function(
// 用法：node scripts/sandbox-check.mjs
// 前提：先 npm run build

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const FORBIDDEN = [
  { re: /\beval\s*\(/g, label: 'eval(' },
  { re: /\bnew\s+Function\s*\(/g, label: 'new Function(' },
  { re: /\bnew\s+Worker\s*\(/g, label: 'new Worker(' },
  { re: /\bnew\s+SharedWorker\s*\(/g, label: 'new SharedWorker(' },
  { re: /\bWebAssembly\b/g, label: 'WebAssembly' },
];
const SCAN_EXT = new Set(['.js', '.mjs', '.html', '.css']);

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, files);
    else if (SCAN_EXT.has(extname(p))) files.push(p);
  }
  return files;
}

try {
  statSync(DIST);
} catch {
  console.error(`❌ ${DIST}/ 不存在，请先 npm run build`);
  process.exit(1);
}

const files = walk(DIST);
let violations = 0;
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const { re, label } of FORBIDDEN) {
    const m = text.match(re);
    if (m) {
      violations += m.length;
      console.log(`⚠️  ${f}: 出现 ${m.length} 次 "${label}"`);
    }
  }
}

if (violations === 0) {
  console.log(`✅ 沙箱合规扫描通过（扫描 ${files.length} 个文件）`);
  process.exit(0);
} else {
  console.error(`❌ 共 ${violations} 处疑似违规，请改写或确认是注释/字面量`);
  process.exit(2);
}
