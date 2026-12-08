// scripts/probe-mcarlo-help.cjs
// Verify the mcarlo help modal opens with correct content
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

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));

    // Click mcarlo tab via aria-label
    const mcarloBtn = await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="进入蒙特卡洛 π模块"]')
    );
    const el = mcarloBtn.asElement();
    if (el) await el.click();
    await new Promise(r => setTimeout(r, 2000));

    // Click the "?" button (当前模块帮助)
    const helpBtn = await page.evaluateHandle(() => {
      return document.querySelector('button[aria-label="当前模块帮助"]');
    });
    const hb = helpBtn.asElement();
    if (hb) {
      await hb.click();
      console.log('clicked help');
    } else {
      console.log('help button not found');
    }
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: 'snap-mc-help.png' });

    // Dump the modal content
    const text = await page.evaluate(() => {
      const modal = document.querySelector('[role="dialog"]') || document.querySelector('.modal') || document.querySelector('.glass-panel');
      // Just grab body text from any visible glass panel
      return document.body.innerText.slice(0, 2000);
    });
    console.log('---modal text---');
    console.log(text);
    console.log('---end---');
    console.log('errors:', errs);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('PROBE FAILED:', e); process.exit(1); });