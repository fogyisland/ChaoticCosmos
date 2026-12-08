// scripts/polish.mjs
// 给 12 个独立单页工具注入统一的「Polish Layer」视觉增强层。
// 幂等：重复运行会先移除旧层再注入新层，因此可随时重跑更新。
// 根目录 HTML 仍是唯一编辑源；build 前的 sync-tools.mjs 会把增强后的
// 版本同步到 public/tools/。
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const FILES = [
  'pi.html', 'fractal.html', 'universe25.html', 'skincare.html', 'meteor.html', 'kitchen.html',
  'sunlight.html', 'senses.html', 'illusion.html', 'lab.html', 'micro.html', 'phonics.html',
];

const CSS = `
/* ===== POLISH:LAYER (auto-injected by scripts/polish.mjs) ===== */
:root{
  --pl-accent:#ff2d55;
  --pl-accent-2:#7c5cff;
  --pl-cyan:#39e0ff;
  --pl-shadow:0 22px 60px -30px rgba(0,0,0,.95);
}
html{scrollbar-color:rgba(255,255,255,.18) transparent}
body::after{
  content:"";
  position:fixed;
  inset:-25%;
  z-index:0;
  pointer-events:none;
  background:
    radial-gradient(ellipse 38% 30% at 14% 6%, rgba(124,92,255,.20), transparent 72%),
    radial-gradient(ellipse 32% 28% at 86% 94%, rgba(57,224,255,.13), transparent 72%),
    radial-gradient(ellipse 26% 22% at 72% 8%, rgba(255,45,85,.12), transparent 72%);
  animation:pl-aurora 26s ease-in-out infinite alternate;
}
@keyframes pl-aurora{
  from{transform:translate3d(-2%,-1%,0) scale(1)}
  to{transform:translate3d(2%,1.5%,0) scale(1.1)}
}
.app{position:relative;z-index:1;isolation:isolate;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}
html,body{overscroll-behavior-y:contain;-webkit-tap-highlight-color:transparent}
button,input[type=range],.chip,.reagent,.act,.freq,.letter,.tabs button{touch-action:manipulation}

/* Elevated glass surfaces with gradient hairline */
.panel{
  position:relative;
  background:
    linear-gradient(158deg, rgba(255,255,255,.07), rgba(255,255,255,.012) 46%),
    rgba(15,15,23,.76);
  border:1px solid rgba(255,255,255,.11);
  box-shadow:var(--pl-shadow), inset 0 1px 0 rgba(255,255,255,.07);
  -webkit-backdrop-filter:blur(16px) saturate(150%);
  backdrop-filter:blur(16px) saturate(150%);
}
.panel::before{
  content:"";
  position:absolute;
  inset:0;
  border-radius:inherit;
  padding:1px;
  pointer-events:none;
  opacity:.75;
  background:linear-gradient(135deg,rgba(255,255,255,.18),transparent 28%,transparent 72%,rgba(124,92,255,.20));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;
  mask-composite:exclude;
}

/* Section headings with accent rail */
.panel h2,.panel h1{position:relative;padding-left:12px;color:#f2f3f8;font-weight:700}
.panel h2::before{
  content:"";
  position:absolute;
  left:0;
  top:50%;
  transform:translateY(-50%);
  width:3px;
  height:13px;
  border-radius:3px;
  background:linear-gradient(180deg,var(--pl-accent),var(--pl-accent-2));
  box-shadow:0 0 12px rgba(255,45,85,.55);
}

/* Tactile controls */
.chip,.reagent,.act,.freq,.letter,.tabs button,.cell,.target{
  transition:transform .2s cubic-bezier(.2,.9,.25,1.3),box-shadow .2s,border-color .2s,background .2s,opacity .2s;
  cursor:pointer;
}
.chip:hover,.reagent:hover,.act:hover,.freq:hover,.letter:hover,.tabs button:hover{
  transform:translateY(-2px);
  box-shadow:0 12px 24px -12px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.16);
}
.chip:active,.reagent:active,.act:active,.freq:active,.letter:active,.tabs button:active{transform:scale(.94)}
.act.primary,.chip.on,.reagent.on,.freq.on,.letter.on,.tabs button.active{
  box-shadow:0 10px 26px -12px rgba(255,45,85,.9),0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.25);
}
input[type=range]::-webkit-slider-thumb{
  box-shadow:0 0 0 4px rgba(255,45,85,.15),0 0 16px rgba(255,45,85,.6)!important;
}
input[type=range]::-moz-range-thumb{
  box-shadow:0 0 0 4px rgba(255,45,85,.15),0 0 16px rgba(255,45,85,.6)!important;
}

/* Numeric display glow */
.big,.pi-value,.freq-big,.score b,.name{font-variant-numeric:tabular-nums;text-shadow:0 0 30px rgba(124,92,255,.38)}

/* Accessible focus + refined scrollbar */
:focus-visible{outline:2px solid var(--pl-cyan)!important;outline-offset:3px!important}
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,.16);border-radius:99px}
::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.30)}

/* Entrance choreography */
@keyframes pl-rise{from{opacity:0;transform:translateY(16px) scale(.99)}to{opacity:1;transform:none}}
header,.tabs,.panel{animation:pl-rise .55s cubic-bezier(.2,.8,.2,1) both}
.panel:nth-of-type(2){animation-delay:.07s}
.panel:nth-of-type(3){animation-delay:.13s}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
/* ===== END POLISH:LAYER ===== */
`;

const JS = `
<!-- POLISH:JS:START -->
<script>
(function(){
  'use strict';
  if(window.__polishReady)return;
  window.__polishReady=true;
  var st=document.createElement('style');
  st.textContent='@keyframes pl-ripple{to{transform:scale(1);opacity:0}}';
  document.head.appendChild(st);
  document.addEventListener('pointerdown',function(e){
    var t=e.target&&e.target.closest?e.target.closest('.act.primary,.chip,.reagent,.tabs button'):null;
    if(!t)return;
    var rect=t.getBoundingClientRect();
    var size=Math.max(rect.width,rect.height)*2.4;
    var r=document.createElement('span');
    r.style.cssText='position:absolute;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.30);transform:scale(0);animation:pl-ripple .55s ease-out forwards;z-index:0';
    r.style.width=size+'px';r.style.height=size+'px';
    r.style.left=(e.clientX-rect.left-size/2)+'px';
    r.style.top=(e.clientY-rect.top-size/2)+'px';
    if(getComputedStyle(t).position==='static')t.style.position='relative';
    var prev=t.style.overflow;
    t.style.overflow='hidden';
    t.appendChild(r);
    setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);t.style.overflow=prev;},620);
  });
})();
</script>
<!-- POLISH:JS:END -->
`;

let count = 0;
for (const name of FILES) {
  const path = join(ROOT, name);
  let html = readFileSync(path, 'utf8');

  // Remove any previous injection (idempotent).
  html = html.replace(/<!-- POLISH:JS:START -->[\s\S]*?<!-- POLISH:JS:END -->\s*/g, '');
  html = html.replace(/\/\* ===== POLISH:LAYER[\s\S]*?\/\* ===== END POLISH:LAYER ===== \*\/\s*/g, '');

  if (!html.includes('</style>') || !html.includes('</body>')) {
    throw new Error(`${name}: missing </style> or </body>`);
  }
  html = html.replace('</style>', CSS + '\n</style>');
  html = html.replace('</body>', JS + '\n</body>');
  writeFileSync(path, html);
  count++;
}

console.log(`✅ Polish Layer 已注入 ${count} 个独立工具页`);
