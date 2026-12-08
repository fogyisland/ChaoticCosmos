// scripts/probe-life-tools2.cjs — batch 2 standalone page verification.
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
    const open = async (f) => {
      await page.goto('file:///D:/小红书/vibecomos/' + f, { waitUntil: 'domcontentloaded' });
      await sleep(400);
    };

    // ---- kitchen.html ----
    await open('kitchen.html');
    await sleep(400);
    const coffee = await page.evaluate(() => ({
      big: document.querySelector('.big')?.textContent,
      verdict: document.querySelector('.verdict')?.textContent,
      sliders: document.querySelectorAll('#sideContent input').length,
    }));
    check('手冲萃取率计算', /%/.test(coffee.big) && coffee.sliders === 5, JSON.stringify(coffee));
    await page.click('.tabs button[data-mode="heat"]');
    await sleep(300);
    const heat = await page.evaluate(() => ({
      big: document.querySelector('.big')?.textContent,
      hasFood: !!document.getElementById('inp_food'),
    }));
    check('熟度热传导切换', /分钟/.test(heat.big) && heat.hasFood, JSON.stringify(heat));
    await page.click('.tabs button[data-mode="gi"]');
    await sleep(300);
    check('血糖曲线与食物选择', await page.evaluate(() =>
      !!document.getElementById('giChart') && document.querySelectorAll('[data-gi]').length === 15));
    await page.click('[data-gi="0"]');
    await sleep(1000);
    check('切换食物重绘曲线', await page.evaluate(() =>
      document.getElementById('giRows')?.textContent.includes('白米饭')));

    // ---- sunlight.html ----
    await open('sunlight.html');
    await sleep(400);
    const sun = await page.evaluate(() => ({
      sunrise: document.getElementById('sunrise').textContent,
      hours: document.getElementById('hours').textContent,
      noon: document.getElementById('noon').textContent,
      plants: document.querySelectorAll('.plant').length,
    }));
    check('日照轨迹计算', sun.hours !== '—' && /°/.test(sun.noon) && sun.plants > 0, JSON.stringify(sun));
    await page.evaluate(() => {
      const el = document.getElementById('facing');
      el.value = 'N';
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await sleep(200);
    check('朝向切换重算', await page.evaluate(() => document.getElementById('hours').textContent !== '—'));

    // ---- senses.html ----
    await open('senses.html');
    await sleep(400);
    check('色感网格渲染', await page.evaluate(() => document.querySelectorAll('.cell').length === 16));
    await page.click('.tabs button[data-mode="hearing"]');
    await sleep(300);
    check('听力频率档位', await page.evaluate(() => document.querySelectorAll('.freq').length === 8));
    await page.click('.tabs button[data-mode="reaction"]');
    await sleep(300);
    check('反应测试入口', await page.evaluate(() => !!document.getElementById('startReact')));
    await page.click('#startReact');
    await sleep(1200);
    check('反应目标出现', await page.evaluate(() => !!document.querySelector('.target')));

    // ---- illusion.html ----
    await open('illusion.html');
    await sleep(400);
    check('棋盘阴影错觉渲染', await page.evaluate(() => !!document.getElementById('ck')));
    await page.click('.tabs button[data-mode="stroop"]');
    await sleep(300);
    check('Stroop 按钮与词', await page.evaluate(() => document.querySelectorAll('.buttons .act').length === 4 && !!document.getElementById('w')));
    await page.click('.tabs button[data-mode="muller"]');
    await sleep(300);
    check('缪勒-莱尔图渲染', await page.evaluate(() => !!document.getElementById('ml')));

    check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 500));
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else console.log(`\n✅ All ${results.length} batch-2 checks passed.`);
})().catch((e) => { console.error(e); process.exitCode = 1; });
