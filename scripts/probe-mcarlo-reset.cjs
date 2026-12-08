// scripts/probe-mcarlo-reset.cjs
// Verify the new reset button: start throwing, wait for some points,
// click reset, verify HUD goes to 0/0/0.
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

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));

    await (await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="进入蒙特卡洛 π模块"]')
    )).asElement().click();
    await new Promise(r => setTimeout(r, 2000));

    // Click start
    await (await page.evaluateHandle(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) if (el.textContent?.trim() === '开始投掷') return el;
      return null;
    })).asElement().click();

    // Let it accumulate ~4s @ 200/s = ~800 points
    await new Promise(r => setTimeout(r, 4000));

    const before = await page.evaluate(() => {
      const hud = document.querySelector('.mcpi-hud');
      const m = hud?.textContent.match(/总次数\s+(\S+)/);
      return m ? m[1] : '(no match)';
    });
    console.log('total before reset:', before);
    await page.screenshot({ path: 'snap-mc-reset-before.png' });

    // Click reset
    await (await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="重置投掷数据"]')
    )).asElement().click();
    await new Promise(r => setTimeout(r, 300));

    const after = await page.evaluate(() => {
      const hud = document.querySelector('.mcpi-hud');
      const m = hud?.textContent.match(/总次数\s+(\S+)/);
      return m ? m[1] : '(no match)';
    });
    console.log('total after reset:', after);
    await page.screenshot({ path: 'snap-mc-reset-after.png' });

    // Confirm start/stop button is still showing "停止投掷" (still running)
    const btnText = await page.evaluate(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) {
        const t = el.textContent?.trim();
        if (t === '开始投掷' || t === '停止投掷') return t;
      }
      return null;
    });
    console.log('start button text after reset:', btnText);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('PROBE FAILED:', e); process.exit(1); });