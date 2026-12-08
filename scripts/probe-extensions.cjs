// scripts/probe-extensions.cjs
// QA smoke test for the four extension features: parameter share buttons,
// cross-module camera handoff, ThreeBody chaos overlay, SolarSystem moon
// phase + atmosphere shaders. Collects pageerrors / console errors across
// every module and fails loudly on any runtime WebGL/GLSL problem.
const puppeteer = require('D:/小红书/vibecomos/node_modules/puppeteer-core');

const MODULES = [
  ['三体混沌', 'threebody'],
  ['太阳系', 'solar'],
  ['火箭评估', 'rocket'],
  ['鹊桥中继', 'queqiao'],
  ['星际穿越', 'interstellar'],
  ['蒙特卡洛 π', 'mcarlo'],
  ['割圆求 π', 'polygonpi'],
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--use-gl=swiftshader', '--disable-dev-shm-usage'],
  });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const url = m.location()?.url || '';
        if (url.includes('favicon') || m.text().includes('favicon')) return;
        errors.push(`console.error: ${m.text()} @ ${url}`);
      }
    });

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 1200));

    for (const [label, id] of MODULES) {
      const clicked = await page.evaluate((text) => {
        const btn = Array.from(document.querySelectorAll('nav button'))
          .find((b) => b.textContent && b.textContent.includes(text));
        if (!btn) return false;
        btn.click();
        return true;
      }, label);
      if (!clicked) {
        errors.push(`navigation button not found: ${label}`);
        continue;
      }
      // Rocket / Queqiao are large chunks; poll until the parameter panel
      // commits instead of assuming a fixed cold-start duration.
      let state = null;
      for (let attempt = 0; attempt < 15; attempt++) {
        await new Promise((r) => setTimeout(r, 1000));
        state = await page.evaluate(() => ({
          ready: !!Array.from(document.querySelectorAll('button'))
            .find((b) => b.textContent.includes('导出')),
        }));
        if (state.ready) break;
      }

      state = await page.evaluate(() => ({
        canvas: document.querySelectorAll('canvas').length,
        exportBtn: !!Array.from(document.querySelectorAll('button'))
          .find((b) => b.textContent.includes('导出')),
        importBtn: !!Array.from(document.querySelectorAll('button'))
          .find((b) => b.textContent.includes('导入')),
        chaosPanel: !!Array.from(document.querySelectorAll('div'))
          .find((d) => d.textContent && d.textContent.includes('📈 混沌分析')),
      }));
      console.log(id, JSON.stringify(state));
      if (!state.exportBtn || !state.importBtn) {
        errors.push(`${id}: parameter share buttons missing`);
      }
      if (id === 'threebody' && !state.chaosPanel) {
        errors.push('threebody: chaos overlay missing');
      }
      if (id === 'threebody') await page.screenshot({ path: 'snap-ext-threebody.png' });
      if (id === 'solar') await page.screenshot({ path: 'snap-ext-solar.png' });
    }
  } finally {
    await browser.close();
  }

  if (errors.length) {
    console.error('\n❌ Runtime errors:\n' + errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('\n✅ Extension smoke test passed — no runtime errors.');
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
