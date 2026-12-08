// scripts/probe-mcarlo.js
// Verify MonteCarloPI module: click the mcarlo tab, screenshot initial
// state, click 开始投掷, wait for throws to accumulate, screenshot
// running state.
const puppeteer = require('D:/小红书/vibecomos/node_modules/puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--use-gl=swiftshader', '--disable-dev-shm-usage'],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.setCacheEnabled(false);
    const errs = [];
    page.on('pageerror', (e) => errs.push('pageerror: ' + String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('favicon')) {
        errs.push('console.error: ' + m.text());
      }
    });

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: 'snap-mc-1-landing.png' });

    // Debug: dump all button aria-labels
    const labels = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('button[aria-label]')).map(b => b.getAttribute('aria-label'));
    });
    console.log('buttons:', JSON.stringify(labels));

    // Click 蒙特卡洛 π tab via aria-label (cards have aria-label="进入{label}模块")
    const mcarloBtn = await page.evaluateHandle(() => {
      return document.querySelector('button[aria-label="进入蒙特卡洛 π模块"]');
    });
    const el = mcarloBtn.asElement();
    if (el) {
      await el.click();
      console.log('clicked mcarlo tab');
    } else {
      console.log('mcarlo tab not found');
    }
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'snap-mc-2-idle.png' });

    // Click "开始投掷" button
    const startBtn = await page.evaluateHandle(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) {
        const t = el.textContent?.trim();
        if (t === '开始投掷' || t === '停止投掷') return el;
      }
      return null;
    });
    if (startBtn) {
      await startBtn.asElement().click();
      console.log('clicked start');
    } else {
      console.log('start button not found');
    }

    // Wait for ~3000 points to accumulate (default 200/s, so 15s)
    await new Promise(r => setTimeout(r, 5000));
    await page.screenshot({ path: 'snap-mc-3-running.png' });

    // Inspect the HUD content via DOM
    const stats = await page.evaluate(() => {
      const hud = document.querySelector('.mcpi-hud');
      return {
        hudText: hud ? hud.textContent.replace(/\s+/g, ' ').trim() : '(no hud)',
        hudExists: !!hud,
      };
    });
    console.log('stats:', JSON.stringify(stats));

    // Find throw rate slider and bump to 1000 if possible (skip if too complex)
    // Just take final screenshot
    await new Promise(r => setTimeout(r, 3000));
    await page.screenshot({ path: 'snap-mc-4-more.png' });

    // Click stop
    const stopBtn = await page.evaluateHandle(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) {
        if (el.textContent?.trim() === '停止投掷') return el;
      }
      return null;
    });
    if (stopBtn) {
      await stopBtn.asElement().click();
      console.log('clicked stop');
    }
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: 'snap-mc-5-stopped.png' });

    console.log('errors:', errs.length === 0 ? '(none)' : errs);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('PROBE FAILED:', e); process.exit(1); });