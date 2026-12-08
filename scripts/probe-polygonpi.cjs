// scripts/probe-polygonpi.cjs
// Verify the new 割圆求 π module:
//   1) tab appears in both nav + landing carousel
//   2) module loads with no console errors
//   3) clicking "开始逼近" advances n from 6 → 12 → 24 → ...
//   4) "停止" halts, "重置" returns n to 6 without clearing running state
//   5) help modal opens with the new 割圆 entry content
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
      const t = m.type();
      if (t === 'error' || t === 'warning') errs.push(`console.${t}: ${m.text()}`);
    });

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));

    // Tab presence (both nav + landing carousel)
    const inNav = await page.evaluate(() =>
      !!document.querySelector('button[aria-label="进入割圆求 π模块"]')
    );
    console.log('tab in DOM:', inNav);

    // Enter module via the landing carousel button (the navigation is on
    // a landing page until user clicks something).
    await (await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="进入割圆求 π模块"]')
    )).asElement().click();
    await new Promise(r => setTimeout(r, 1500));

    // HUD should now be on the page (class .polypi-hud)
    const hudPresent = await page.evaluate(() => !!document.querySelector('.polypi-hud'));
    console.log('HUD present:', hudPresent);

    // Initial n should be 6
    const n0 = await page.evaluate(() => {
      const m = document.querySelector('.polypi-hud')?.textContent.match(/边数\s+(\S+)/);
      return m ? m[1] : '(no match)';
    });
    console.log('initial n:', n0);
    await page.screenshot({ path: 'snap-polygonpi-initial.png' });

    // Click 开始逼近, let it run ~5s at default 800ms interval
    await (await page.evaluateHandle(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) if (el.textContent?.trim() === '开始逼近') return el;
      return null;
    })).asElement().click();
    await new Promise(r => setTimeout(r, 5000));

    const n1 = await page.evaluate(() => {
      const m = document.querySelector('.polypi-hud')?.textContent.match(/边数\s+(\S+)/);
      return m ? m[1] : '(no match)';
    });
    const piText = await page.evaluate(() => {
      const m = document.querySelector('.polypi-hud')?.textContent.match(/π 估算\s+([\d.]+)/);
      return m ? m[1] : '(no match)';
    });
    console.log('n after 5s @ 800ms interval:', n1, 'π =', piText);
    await page.screenshot({ path: 'snap-polygonpi-running.png' });

    // Stop
    await (await page.evaluateHandle(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) if (el.textContent?.trim() === '停止逼近') return el;
      return null;
    })).asElement().click();
    await new Promise(r => setTimeout(r, 200));
    const stoppedText = await page.evaluate(() => {
      const all = document.querySelectorAll('button');
      for (const el of all) {
        const t = el.textContent?.trim();
        if (t === '开始逼近' || t === '停止逼近') return t;
      }
      return null;
    });
    console.log('button after stop click:', stoppedText);

    // Reset → n should drop to 6, button should still say 开始逼近 (we stopped)
    await (await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="重置多边形"]')
    )).asElement().click();
    await new Promise(r => setTimeout(r, 200));
    const nAfterReset = await page.evaluate(() => {
      const m = document.querySelector('.polypi-hud')?.textContent.match(/边数\s+(\S+)/);
      return m ? m[1] : '(no match)';
    });
    console.log('n after reset:', nAfterReset);

    // Help modal opens with new entry content
    await (await page.evaluateHandle(() =>
      document.querySelector('button[aria-label="当前模块帮助"]')
    )).asElement().click();
    await new Promise(r => setTimeout(r, 700));
    const helpText = await page.evaluate(() => {
      const modal = document.querySelector('[role="dialog"]');
      return modal ? modal.textContent.slice(0, 300) : '(no modal)';
    });
    console.log('---help modal head---');
    console.log(helpText);
    console.log('---end---');

    console.log('errors:', errs);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('PROBE FAILED:', e); process.exit(1); });