// scripts/probe-deep-verify.cjs
// Deep functional verification (not just presence checks). Exercises the
// four extension features through real UI interactions and asserts:
//  1. ThreeBody lambda + Poincare panel actually computes data
//  2. Parameter export/import round-trips and rejects bad input
//  3. PolygonPI vertexSize changes rendered pixels
//  4. SolarSystem moon-phase / atmosphere toggles work without WebGL errors
//  5. Rapid module switching leaves no leaked canvases / runtime errors
//  6. Rocket failure path reaches the failed HUD state
const puppeteer = require('D:/小红书/vibecomos/node_modules/puppeteer-core');

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: !!ok, detail });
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
    await page.evaluateOnNewDocument(() => {
      // Capture clipboard writes so we can verify export produced JSON.
      window.__clipboardWrites = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: (text) => { window.__clipboardWrites.push(text); return Promise.resolve(); },
        },
      });
      window.addEventListener('unhandledrejection', (e) => {
        console.error('UNHANDLED_REJECTION ' + (e.reason?.stack || e.reason));
      });
    });
    page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)));
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const url = m.location()?.url || '';
      if (url.includes('favicon') || m.text().includes('favicon')) return;
      errors.push(`console.error: ${m.text()} @ ${url}`);
    });

    await page.goto('http://127.0.0.1:3999/?n=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await sleep(1000);

    const goModule = async (label) => {
      await page.evaluate((text) => {
        const btn = Array.from(document.querySelectorAll('nav button'))
          .find((b) => b.textContent && b.textContent.includes(text));
        if (!btn) throw new Error('nav button not found: ' + text);
        btn.click();
      }, label);
      for (let i = 0; i < 40; i++) {
        await sleep(300);
        const state = await page.evaluate((text) => ({
          active: Array.from(document.querySelectorAll('nav button')).some(
            (b) => b.className.includes('accent-glow') && b.textContent.includes(text)),
          ready: !!Array.from(document.querySelectorAll('button')).find(
            (b) => b.textContent.includes('导出')),
        }), label);
        if (state.active && state.ready) {
          await sleep(500);
          return;
        }
      }
      throw new Error('module did not become ready: ' + label);
    };

    // ---- 1. ThreeBody chaos analysis ----
    await goModule('三体混沌');
    await page.evaluate(() => {
      // Exact match: "开始录像" in the header also contains "开始".
      const btn = Array.from(document.querySelectorAll('button'))
        .find((b) => b.textContent.trim() === '开始');
      if (btn) btn.click();
    });
    await sleep(6000);
    const chaos = await page.evaluate(() => {
      const panel = Array.from(document.querySelectorAll('div')).find((d) => d.textContent && d.textContent.includes('📈 混沌分析'));
      const text = panel?.textContent || '';
      const lambda = (text.match(/λ\s*=\s*([+-]?\d+\.\d+)/) || [])[1];
      const points = (text.match(/(\d+)\s*点/) || [])[1];
      return { lambda: lambda ? Number(lambda) : null, points: points ? Number(points) : null, text: text.slice(0, 200) };
    });
    check('三体 λ 实时计算', chaos.lambda !== null && Number.isFinite(chaos.lambda), JSON.stringify(chaos));
    check('庞加莱截面点数增长', chaos.points !== null && chaos.points > 0, `points=${chaos.points}`);

    const collapsed = await page.evaluate(() => {
      const header = Array.from(document.querySelectorAll('.tb-chaos-top-left .tb-panel-header'))[0];
      if (!header) return null;
      const before = document.querySelector('.tb-chaos-top-left').dataset.collapsed;
      header.click();
      return { before, after: document.querySelector('.tb-chaos-top-left').dataset.collapsed };
    });
    check('混沌面板可折叠', collapsed && collapsed.before !== collapsed.after, JSON.stringify(collapsed));

    // ---- 2. Parameter export / import ----
    await goModule('太阳系');
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('导出'));
      btn.click();
    });
    await sleep(600);
    const exported = await page.evaluate(() => ({
      writes: window.__clipboardWrites.length,
      parsed: (() => { try { return JSON.parse(window.__clipboardWrites[0] || 'null'); } catch { return null; } })(),
    }));
    check('导出产生合法 JSON', exported.writes > 0 && exported.parsed?.format === 'vibecomos-params'
      && exported.parsed?.moduleId === 'solar', JSON.stringify(exported).slice(0, 240));

    // Bad import must surface an error, not crash.
    await page.evaluate(() => {
      Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('导入')).click();
    });
    await sleep(300);
    await page.evaluate(() => {
      const ta = document.querySelector('textarea');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
      setter.call(ta, '{"bad":true}');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await sleep(200);
    await page.evaluate(() => {
      Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('应用导入')).click();
    });
    await sleep(400);
    const badStatus = await page.evaluate(() => {
      const node = Array.from(document.querySelectorAll('[role="status"]'))[0];
      return node?.textContent || '';
    });
    check('非法导入被拒绝并提示', badStatus.includes('这不是混沌宇宙的参数文件'), badStatus);

    // Round-trip: export solar values, change speed via import, verify GUI reflects it.
    const beforeSpeed = await page.evaluate(() => {
      const row = Array.from(document.querySelectorAll('.lil-gui .controller'))
        .find((el) => el.textContent.includes('时间速率'));
      return row?.querySelector('input')?.value || null;
    });
    await page.evaluate(() => {
      const ta = document.querySelector('textarea');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
      setter.call(ta, JSON.stringify({
        format: 'vibecomos-params', version: 1, moduleId: 'solar', values: { speed: 9 },
      }));
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await sleep(200);
    await page.evaluate(() => {
      Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('应用导入')).click();
    });
    await sleep(500);
    const afterSpeed = await page.evaluate(() => {
      const row = Array.from(document.querySelectorAll('.lil-gui .controller'))
        .find((el) => el.textContent.includes('时间速率'));
      return row?.querySelector('input')?.value || null;
    });
    check('合法导入改变参数并刷新 GUI', beforeSpeed !== afterSpeed && Number(afterSpeed) === 9,
      `before=${beforeSpeed} after=${afterSpeed}`);

    // ---- 3. SolarSystem shader toggles ----
    const toggle = async (labelText) => {
      return page.evaluate((text) => {
        const row = Array.from(document.querySelectorAll('.lil-gui .controller'))
          .find((el) => el.textContent.includes(text));
        const cb = row?.querySelector('input[type="checkbox"]');
        if (!cb) return null;
        const before = cb.checked;
        cb.click();
        return { before, after: cb.checked };
      }, labelText);
    };
    const moonToggle = await toggle('月球真实相位');
    const atmoToggle = await toggle('大气散射光晕');
    await sleep(600);
    check('月球相位开关可切换', moonToggle && moonToggle.before !== moonToggle.after, JSON.stringify(moonToggle));
    check('大气散射开关可切换', atmoToggle && atmoToggle.before !== atmoToggle.after, JSON.stringify(atmoToggle));

    // Toggle them back so later screenshots are representative.
    await toggle('月球真实相位');
    await toggle('大气散射光晕');
    await sleep(400);
    await page.screenshot({ path: 'snap-verify-solar.png' });

    // ---- 4. Rapid switching / leak check ----
    for (const label of ['三体混沌', '太阳系', '火箭评估', '鹊桥中继', '星际穿越', '割圆求 π', '三体混沌']) {
      await page.evaluate((text) => {
        const btn = Array.from(document.querySelectorAll('nav button')).find((b) => b.textContent.includes(text));
        btn?.click();
      }, label);
      await sleep(700);
    }
    await sleep(2000);
    const leak = await page.evaluate(() => ({
      canvases: document.querySelectorAll('canvas').length,
      gui: document.querySelectorAll('.lil-gui').length,
      navActive: Array.from(document.querySelectorAll('nav button'))
        .filter((b) => b.className.includes('accent-glow')).map((b) => b.textContent.trim()),
    }));
    check('快速切换后无残留 canvas/GUI', leak.canvases === 3 && leak.gui === 1, JSON.stringify(leak));

    // ---- 5. PolygonPI vertexSize affects pixels ----
    await goModule('割圆求 π');
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('开始逼近'));
      btn?.click();
    });
    await sleep(1600);
    // Freeze the animation so the pixel diff isolates vertexSize only.
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('停止逼近'));
      btn?.click();
    });
    await sleep(300);
    const canvasHash = () => page.evaluate(() => {
      const c = Array.from(document.querySelectorAll('canvas')).find((x) => x.width > 100);
      if (!c) return null;
      const ctx = c.getContext('2d');
      if (!ctx) return null;
      const d = ctx.getImageData(0, 0, Math.min(c.width, 400), Math.min(c.height, 400)).data;
      let h = 0;
      for (let i = 0; i < d.length; i += 97) h = (h * 31 + d[i]) >>> 0;
      return h;
    });
    const setVertex = (value) => page.evaluate((v) => {
      const row = Array.from(document.querySelectorAll('.lil-gui .controller'))
        .find((el) => el.textContent.includes('顶点大小'));
      const input = row?.querySelector('input[type="number"]');
      if (!input) return null;
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, String(v));
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return input.value;
    }, value);
    const h2 = await canvasHash();
    await setVertex(6);
    await sleep(500);
    const h6 = await canvasHash();
    check('vertexSize 改变渲染像素', h2 !== null && h6 !== null && h2 !== h6, `hash ${h2} -> ${h6}`);

    // ---- 6. Rocket failure path ----
    await goModule('火箭评估');
    // Force an unambiguous infeasible config: smallest rocket + GTO +
    // maximum payload + storm weather.
    const setSelect = (needle, value) => page.evaluate((n, v) => {
      const select = Array.from(document.querySelectorAll('.lil-gui select'))
        .find((s) => Array.from(s.options).some((o) => o.textContent.includes(n)));
      if (!select) return;
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(select, v);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }, needle, value);
    await setSelect('雷雨暴风', 'STORM');
    await setSelect('谷神星', 'ceres1');
    await setSelect('地球转移 GTO', 'GTO');
    await page.evaluate(() => {
      const row = Array.from(document.querySelectorAll('.lil-gui .controller'))
        .find((el) => el.textContent.includes('主载荷 (kg)'));
      const input = row?.querySelector('input[type="number"]');
      if (!input) return;
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, '20000');
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await sleep(800);
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('发射'));
      btn?.click();
    });
    await sleep(6000);
    const failure = await page.evaluate(() => {
      const text = document.body.textContent;
      const buttons = Array.from(document.querySelectorAll('button')).map((b) => b.textContent.trim());
      return {
        hasFail: /失败|爆炸|💥/.test(text),
        snippet: (text.match(/失败[^\n]{0,60}/) || [])[0] || '',
        buttons: buttons.filter((b) => b.includes('发射')),
        phase: (text.match(/阶段[^\n]{0,40}/) || [])[0] || '',
      };
    });
    check('火箭失败分支可达', failure.hasFail, JSON.stringify(failure));

  } finally {
    await browser.close();
  }

  check('全程无运行时错误', errors.length === 0, errors.join(' | ').slice(0, 600));
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n❌ ${failed.length}/${results.length} checks failed`);
    process.exitCode = 1;
  } else {
    console.log(`\n✅ All ${results.length} deep checks passed.`);
  }
})().catch((e) => { console.error(e); process.exitCode = 1; });
