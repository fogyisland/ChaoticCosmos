// Open the unpacked xhs zip via local http and capture console + render state.
import puppeteer from 'puppeteer-core';

const URL = 'http://localhost:8123/index.html';
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=swiftshader'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  const logs = [];
  const pageErrs = [];
  page.on('console', (m) => logs.push({ t: m.type(), x: m.text() }));
  page.on('pageerror', (e) => pageErrs.push(String(e)));
  page.on('requestfailed', (r) => pageErrs.push('requestfailed: ' + r.url() + ' ' + (r.failure()?.errorText || '')));
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 15000 });
  // wait for React + WebGL init
  await new Promise((r) => setTimeout(r, 5000));
  const snap = await page.evaluate(() => {
    const root = document.getElementById('root');
    const c = document.querySelector('canvas');
    const pixels = (() => {
      if (!c) return null;
      try {
        // Sample center pixel via offscreen canvas (avoid WebGL readPixels sync issues)
        const off = document.createElement('canvas');
        off.width = c.width; off.height = c.height;
        const ctx = off.getContext('2d');
        ctx.drawImage(c, 0, 0);
        const d = ctx.getImageData(c.width / 2 | 0, c.height / 2 | 0, 1, 1).data;
        return [d[0], d[1], d[2], d[3]];
      } catch (e) { return 'err:' + e.message; }
    })();
    return {
      hasRoot: !!root,
      rootChildren: root?.childElementCount ?? 0,
      rootInnerLen: root?.innerHTML?.length ?? 0,
      canvasW: c?.width, canvasH: c?.height,
      glOk: !!(c && (c.getContext('webgl2') || c.getContext('webgl'))),
      centerPixel: pixels,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      title: document.title,
    };
  });
  console.log('=== snapshot ===');
  console.log(JSON.stringify(snap, null, 2));
  console.log('\n=== console ===');
  for (const l of logs) console.log(`[${l.t}] ${l.x}`);
  console.log('\n=== page errors ===');
  if (pageErrs.length === 0) console.log('(none)');
  else for (const e of pageErrs) console.log(e);
  const out = 'xhs-preview/xhs-probe-' + Date.now() + '.png';
  await page.screenshot({ path: out, fullPage: false });
  console.log('\nscreenshot:', out);
} finally {
  await browser.close();
}