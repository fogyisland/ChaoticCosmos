// scripts/probe-life-tools3.cjs — batch 3 standalone page verification.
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
    args: ['--no-sandbox', '--use-gl=swiftshader', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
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

    // ---- lab.html (rebuilt as a workbench) ----
    await open('lab.html');
    await sleep(400);
    const lab = await page.evaluate(() => ({
      bottles: document.querySelectorAll('.bottle').length,
      canvas: !!document.getElementById('labCanvas'),
      quest: !!document.querySelector('.quest'),
      meters: document.querySelectorAll('.meter').length,
    }));
    check('实验工作台骨架完整', lab.bottles >= 8 && lab.canvas && lab.quest && lab.meters === 4, JSON.stringify(lab));
    await page.click('#quickGas');
    await sleep(500);
    const chem = await page.evaluate(() => ({
      log: document.getElementById('logBox')?.textContent || '',
      status: document.getElementById('benchStatus')?.textContent || '',
    }));
    check('化学反应生成观察日志与气泡', chem.log.includes('CO₂') && chem.log.includes('Na₂CO₃'), JSON.stringify(chem).slice(0, 200));
    await page.click('.tabs button[data-mode="circuit"]');
    await sleep(400);
    const circuit = await page.evaluate(() => ({
      parts: document.querySelectorAll('.part').length,
      volt: !!document.getElementById('volt'),
      switchBtn: !!document.getElementById('toggleSwitch'),
      meters: document.querySelectorAll('.meter').length,
    }));
    check('电路工作台搭建与仪表', circuit.parts === 4 && circuit.volt && circuit.switchBtn && circuit.meters === 4, JSON.stringify(circuit));
    const before = await page.evaluate(() => document.getElementById('toggleSwitch').textContent);
    await page.click('#toggleSwitch');
    await sleep(200);
    const after = await page.evaluate(() => document.getElementById('toggleSwitch').textContent);
    check('开关通断切换', before !== after, `${before} -> ${after}`);

    // ---- micro.html ----
    await open('micro.html');
    await sleep(300);
    const m1 = await page.evaluate(() => ({
      name: document.getElementById('name').textContent,
      size: document.getElementById('size').textContent,
    }));
    check('初始尺度显示', !!m1.name && /m|cm|km/.test(m1.size), JSON.stringify(m1));
    await page.evaluate(() => {
      const el = document.getElementById('exp');
      el.value = '9';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await sleep(200);
    check('尺度切换为地球', await page.evaluate(() => document.getElementById('name').textContent === '地球'));
    check('快捷尺度按钮', await page.evaluate(() => document.querySelectorAll('#shortcuts button').length === 7));

    // ---- phonics.html (gamified learning center) ----
    await open('phonics.html');
    await sleep(300);
    check('声音波形渲染', await page.evaluate(() => !!document.getElementById('wave')));
    await page.click('.tabs button[data-mode="cards"]');
    await sleep(300);
    check('26 个字母声音卡', await page.evaluate(() => document.querySelectorAll('.lcard').length === 26));
    await page.click('.tabs button[data-mode="listen"]');
    await sleep(300);
    check('听音选词三选项', await page.evaluate(() =>
      document.querySelectorAll('.choice').length === 3 && !!document.getElementById('listenBtn')));
    await page.click('.tabs button[data-mode="blend"]');
    await sleep(300);
    check('拼读积木三音素槽', await page.evaluate(() =>
      document.querySelectorAll('.slot[data-slot]').length === 3 && document.querySelectorAll('.bank .tile').length >= 20));
    await page.click('.tabs button[data-mode="family"]');
    await sleep(300);
    check('词族词卡网格', await page.evaluate(() => document.querySelectorAll('.wcard').length >= 6));
    const starsBefore = await page.evaluate(() => Number(document.getElementById('starCount').textContent));
    await page.click('.wcard');
    await sleep(300);
    const starsAfter = await page.evaluate(() => Number(document.getElementById('starCount').textContent));
    check('收集单词获星星奖励', starsAfter > starsBefore, `${starsBefore} -> ${starsAfter}`);

    check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 500));
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else console.log(`\n✅ All ${results.length} batch-3 checks passed.`);
})().catch((e) => { console.error(e); process.exitCode = 1; });
