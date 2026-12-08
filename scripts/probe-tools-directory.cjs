// scripts/probe-tools-directory.cjs — verify horizontal rails and the
// in-app iframe viewer (no new tab on card tap).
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
      if (m.type() !== 'error') return;
      const url = m.location()?.url || '';
      if (url.includes('favicon') || m.text().includes('favicon')) return;
      errors.push(m.text() + ' @ ' + url);
    });

    await page.goto('http://127.0.0.1:3999/', { waitUntil: 'domcontentloaded' });
    await sleep(1200);
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('nav button'))
        .find((b) => b.textContent.includes('科学工具'));
      if (btn) btn.click();
    });
    await sleep(600);

    const dir = await page.evaluate(() => {
      const rails = Array.from(document.querySelectorAll('.tool-rail'));
      return {
        rails: rails.length,
        cards: document.querySelectorAll('.tool-card').length,
        groups: Array.from(document.querySelectorAll('section h2')).map((h) => h.textContent),
        scrollable: rails.some((r) => r.scrollWidth > r.clientWidth + 20),
        links: document.querySelectorAll('a[href^="./tools/"]').length,
      };
    });
    check('4 条横向轨道 / 12 张卡片', dir.rails === 4 && dir.cards === 12, JSON.stringify(dir));
    check('轨道可横向滚动（平板友好）', dir.scrollable, JSON.stringify({ scrollable: dir.scrollable }));
    check('目录卡片不再强制新标签', dir.links === 0, `links=${dir.links}`);
    check('四类分组齐全', dir.groups.length === 4, dir.groups.join(' / '));

    // Tap a card → in-app iframe viewer.
    const beforeTapPages = (await browser.pages()).length;
    await page.click('.tool-card');
    await sleep(1200);
    const viewer = await page.evaluate(() => {
      const f = document.querySelector('iframe.tool-frame');
      return { hasFrame: !!f, src: f?.getAttribute('src'),
        back: !!document.querySelector('.tool-back'),
        dirHidden: !document.querySelector('.tool-rail') };
    });
    check('点击卡片内嵌打开工具', viewer.hasFrame && viewer.src?.includes('./tools/') && viewer.back && viewer.dirHidden,
      JSON.stringify(viewer));

    // Verify the iframe actually loaded a tool.
    const frame = page.frames().find((f) => f.url().includes('/tools/'));
    const inside = frame ? await frame.evaluate(() => ({
      title: document.title,
      canvases: document.querySelectorAll('canvas').length,
    })) : null;
    check('iframe 内工具真实渲染', !!inside && inside.canvases > 0, JSON.stringify(inside));

    // Back to directory, then no new tab was created.
    await page.click('.tool-back');
    await sleep(500);
    check('返回目录恢复横向轨道', await page.evaluate(() =>
      document.querySelectorAll('.tool-rail').length === 4 && !document.querySelector('iframe.tool-frame')));
    const finalPages = (await browser.pages()).length;
    check('全程未新开标签页', finalPages === beforeTapPages, `${beforeTapPages} -> ${finalPages}`);

    check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 400));
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else console.log(`\n✅ All ${results.length} tools-directory checks passed.`);
})().catch((e) => { console.error(e); process.exitCode = 1; });
