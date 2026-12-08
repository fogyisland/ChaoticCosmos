// scripts/probe-pi-standalone.cjs
// Verify the standalone pi.html page works on its own (no React/Vite module
// system): points accumulate, pi estimate converges, controls respond,
// canvas click adds a point, reset clears, no runtime errors.
const puppeteer = require('D:/小红书/vibecomos/node_modules/puppeteer-core');

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: !!ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' :: ' + detail : ''}`);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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
      if (m.type() === 'error' && !m.text().includes('favicon')) errors.push(m.text());
    });

    // Open via file:// — this is the real "double-click the HTML" scenario
    // and guarantees no dev-server scripts are injected.
    await page.goto('file:///D:/小红书/vibecomos/pi.html', { waitUntil: 'domcontentloaded' });
    await sleep(2600);

    const read = () => page.evaluate(() => ({
      pi: document.getElementById('piValue').textContent,
      total: document.getElementById('total').textContent.replace(/,/g, ''),
      inside: document.getElementById('inside').textContent.replace(/,/g, ''),
      error: document.getElementById('error').textContent,
      sigma: document.getElementById('sigma').textContent,
      canvases: document.querySelectorAll('canvas').length,
      scripts: document.querySelectorAll('script').length,
      external: Array.from(document.querySelectorAll('script[src],link[href]')).length,
    }));

    const first = await read();
    // Polish Layer adds one extra inline <script> (ripple feedback) — still
    // fully self-contained with zero external resources.
    check('页面独立加载（2 canvas / 内联脚本 / 0 外链）',
      first.canvases === 2 && first.scripts <= 2 && first.external === 0, JSON.stringify(first));
    check('投点自动累积', Number(first.total) > 0, `total=${first.total}`);
    check('π 估计已算出', /^3\./.test(first.pi), `pi=${first.pi}`);
    check('误差与理论波动已显示', first.error !== '—' && first.sigma !== '—',
      `err=${first.error} sigma=${first.sigma}`);

    await sleep(2200);
    const second = await read();
    check('投点数持续增长', Number(second.total) > Number(first.total),
      `${first.total} -> ${second.total}`);

    // Pause: total must stop growing.
    await page.click('#toggle');
    await sleep(700);
    const pausedA = await read();
    await sleep(900);
    const pausedB = await read();
    check('暂停后停止投点', pausedA.total === pausedB.total,
      `${pausedA.total} -> ${pausedB.total}`);
    check('暂停按钮文案切换', await page.$eval('#toggle', (b) => b.textContent.includes('继续')));

    // Manual canvas click adds exactly one point while paused.
    await page.click('#scatter');
    await sleep(200);
    const clicked = await read();
    check('点击画布手动投点', Number(clicked.total) === Number(pausedB.total) + 1,
      `${pausedB.total} -> ${clicked.total}`);

    // Rate / size sliders and colour switch.
    await page.$eval('#rate', (el) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, '1000');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.$eval('#size', (el) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, '5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.$eval('#distinguish', (el) => el.click());
    const labels = await page.evaluate(() => ({
      rate: document.getElementById('rateOut').textContent,
      size: document.getElementById('sizeOut').textContent,
      distinguish: document.getElementById('distinguish').checked,
    }));
    check('速率/点大小/配色控件响应',
      labels.rate.includes('1,000') && labels.size.includes('5') && labels.distinguish === false,
      JSON.stringify(labels));

    // Resume with high rate then reset.
    await page.click('#toggle');
    await sleep(900);
    const resumed = await read();
    check('继续后恢复投点', Number(resumed.total) > Number(clicked.total), `${clicked.total} -> ${resumed.total}`);

    // Pause first so the high rate (1000/s) cannot immediately re-populate
    // statistics between reset and the assertion.
    if (!(await page.$eval('#toggle', (b) => b.textContent.includes('继续')))) {
      await page.click('#toggle');
    }
    await page.click('#reset');
    await sleep(250);
    const reset = await read();
    check('重置清空统计', Number(reset.total) === 0 && reset.pi === '—',
      `total=${reset.total} pi=${reset.pi}`);

    await page.screenshot({ path: 'snap-pi-standalone.png' });
    check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 400));
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else {
    console.log(`\n✅ All ${results.length} standalone pi.html checks passed.`);
  }
})().catch((e) => { console.error(e); process.exitCode = 1; });
