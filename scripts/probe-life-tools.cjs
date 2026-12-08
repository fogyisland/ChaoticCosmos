// scripts/probe-life-tools.cjs — functional verification of standalone
// life-science HTML pages via file:// (real double-click scenario).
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

    // ---- fractal.html ----
    await open('fractal.html');
    await sleep(700);
    const fractal = await page.evaluate(() => {
      const c = document.getElementById('art');
      const ctx = c.getContext('2d');
      const d = ctx.getImageData(0, 0, Math.min(c.width, 300), Math.min(c.height, 300)).data;
      let nonBlack = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 30) nonBlack++;
      return { nonBlack, tabs: document.querySelectorAll('.tabs button').length,
        sliders: document.querySelectorAll('#controls input').length };
    });
    check('曼德博集合已渲染', fractal.nonBlack > 500, JSON.stringify(fractal));
    await page.click('.tabs button[data-mode="lorenz"]');
    await sleep(1200);
    const lorenz = await page.evaluate(() => ({
      active: document.querySelector('.tabs button.active').dataset.mode,
      sliders: document.querySelectorAll('#controls input').length,
    }));
    check('洛伦兹 tab 切换', lorenz.active === 'lorenz' && lorenz.sliders >= 5, JSON.stringify(lorenz));
    await page.click('.tabs button[data-mode="pendulum"]');
    await sleep(800);
    check('双摆 tab 切换', await page.$eval('.tabs button.active', (b) => b.dataset.mode === 'pendulum'));
    await page.click('#play');
    check('暂停按钮生效', await page.$eval('#play', (b) => b.textContent.includes('继续')));

    // ---- universe25.html ----
    await open('universe25.html');
    await sleep(2500);
    const u1 = await page.evaluate(() => ({
      pop: document.getElementById('population').textContent,
      phase: document.getElementById('phase').textContent,
      clock: document.getElementById('clock').textContent,
      sexRatio: document.getElementById('sexRatio').textContent,
      sink: document.getElementById('sinkCount').textContent,
      nesting: document.getElementById('nestingCount').textContent,
    }));
    check('25号宇宙种群开始演化', parseInt(u1.pop) > 0 && !u1.clock.startsWith('0.0'), JSON.stringify(u1));
    const sexes = u1.sexRatio.split('/').map((x) => Number(x.trim()));
    check('4雄4雌初始性别比', sexes[0] > 0 && sexes[1] > 0 && sexes[0] + sexes[1] === parseInt(u1.pop), u1.sexRatio);
    check('雄鼠沉沦/雌鼠育幼统计存在', u1.sink.includes('只') && u1.nesting.includes('只'),
      `${u1.sink} / ${u1.nesting}`);
    await sleep(3000);
    const u2 = await page.evaluate(() => document.getElementById('clock').textContent);
    check('模拟时钟推进', u2 !== u1.clock, `${u1.clock} -> ${u2}`);
    await page.click('#play');
    const paused = await page.evaluate(() => document.getElementById('clock').textContent);
    await sleep(900);
    check('暂停冻结模拟', paused === await page.evaluate(() => document.getElementById('clock').textContent));
    await page.click('#reset');
    check('重启重置时钟与种群', await page.evaluate(() =>
      document.getElementById('clock').textContent.startsWith('0.')
      && document.getElementById('population').textContent.startsWith('8')));

    // ---- skincare.html (visual workbench) ----
    await open('skincare.html');
    await page.click('#preset');
    await sleep(400);
    const skin = await page.evaluate(() => ({
      score: document.querySelector('.score b')?.textContent,
      verdicts: document.querySelectorAll('.verdict').length,
      good: document.querySelectorAll('.verdict.good').length,
      phPin: !!document.querySelector('.ph-pin'),
      routine: document.body.textContent.includes('早间'),
      canvas: !!document.getElementById('viz'),
    }));
    check('预设生成评分/pH/时间轴/可视化', Number(skin.score) > 0 && skin.verdicts > 2
      && skin.phPin && skin.routine && skin.canvas, JSON.stringify(skin));
    // Force a known conflict: A醇 + BHA must be flagged.
    await page.click('#clear');
    await page.evaluate(() => {
      const vials = Array.from(document.querySelectorAll('.vial'));
      const a = vials.find((c) => c.textContent.includes('A 醇'));
      const b = vials.find((c) => c.textContent.includes('水杨酸'));
      if (a) a.click();
      if (b) b.click();
    });
    await sleep(300);
    const conflict = await page.evaluate(() => ({
      bad: document.querySelectorAll('.verdict.bad').length,
      text: document.body.textContent.includes('刺激叠加'),
    }));
    check('检出真实冲突组合', conflict.bad > 0 && conflict.text, JSON.stringify(conflict));
    await page.click('.tabs button[data-mode="network"]');
    await sleep(300);
    check('配伍网络视图切换', await page.evaluate(() => document.getElementById('vizTag').textContent.includes('网络')));
    await page.click('#clear');
    check('清空后回到提示态', await page.evaluate(() => document.body.textContent.includes('等待配方')));

    // ---- meteor.html ----
    await open('meteor.html');
    await sleep(2500);
    const m1 = await page.evaluate(() => ({
      count: parseInt(document.getElementById('count').textContent),
      clock: document.getElementById('clock').textContent,
      rate: document.getElementById('rate').textContent,
    }));
    check('流星雨开始产生流星', m1.count > 0, JSON.stringify(m1));
    await sleep(2000);
    const m2 = await page.evaluate(() => parseInt(document.getElementById('count').textContent));
    check('流星数量持续增长', m2 > m1.count, `${m1.count} -> ${m2}`);
    await page.click('#reset');
    check('重置归零', (await page.evaluate(() => document.getElementById('count').textContent)).startsWith('0'));

    check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 400));
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else console.log(`\n✅ All ${results.length} life-tool checks passed.`);
})().catch((e) => { console.error(e); process.exitCode = 1; });
