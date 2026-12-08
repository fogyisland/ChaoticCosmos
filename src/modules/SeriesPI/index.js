// vibecomos/src/modules/SeriesPI/index.js
//
// 无穷级数竞速求 π：同屏对比莱布尼茨 (Leibniz)、尼拉坎塔 (Nilakantha)
// 与拉马努金 (Ramanujan) 三种级数的收敛速度与摆动形态。

const PI_TRUE = Math.PI;
const PI_STR = '3.14159265358979';

function countMatchingDigits(val) {
  if (!Number.isFinite(val)) return 0;
  const s = val.toFixed(14);
  let match = 0;
  for (let i = 0; i < Math.min(s.length, PI_STR.length); i++) {
    if (s[i] === '.') continue;
    if (s[i] === PI_STR[i]) match++;
    else break;
  }
  return match;
}

export function createSeriesPI(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.dataset.recordTarget = 'true';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const hud = document.createElement('div');
  hud.className = 'seriespi-hud pi-hud';
  hud.innerHTML = `
    <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:0.65;font-size:11px;letter-spacing:0.08em;">
      <span>🌀 级数竞速求 π</span>
      <span class="sp-badge" style="color:#ffd66b;">就绪</span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:12px;">
      <span style="opacity:0.55;">当前项数 n</span>
      <span class="sp-n" style="color:#fff;font-weight:700;">0</span>
    </div>
    <div style="width:100%;display:flex;flex-direction:column;gap:4px;font-size:11px;margin-top:2px;">
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span style="color:#5B8FD9;">● 莱布尼茨</span>
        <span class="sp-leib" style="color:#dfe8f5;">—</span>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span style="color:#FF5B7C;">● 尼拉坎塔</span>
        <span class="sp-nila" style="color:#dfe8f5;">—</span>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <span style="color:#7FE5A0;">● 拉马努金</span>
        <span class="sp-rama" style="color:#7FE5A0;font-weight:700;">—</span>
      </div>
    </div>
    <div style="width:100%;font-size:10px;opacity:0.55;margin-top:2px;">
      真值 3.14159265358979
    </div>
  `;
  el.appendChild(hud);

  const elBadge = hud.querySelector('.sp-badge');
  const elN = hud.querySelector('.sp-n');
  const elLeib = hud.querySelector('.sp-leib');
  const elNila = hud.querySelector('.sp-nila');
  const elRama = hud.querySelector('.sp-rama');

  let params = {
    termsPerSec: 12,
    zoomRange: 0.6, // Y window around π: ±zoomRange
    showLeibniz: true,
    showNilakantha: true,
    showRamanujan: true,
  };

  let running = false;
  let termN = 0;
  let accum = 0;

  let leibSum = 0;
  let nilaSum = 3;
  let ramaInvSum = 0;
  let ramaFactor = 1; // (4k)! / ((k!)^4 * 396^(4k))

  const history = [];
  const MAX_HISTORY = 140;

  function stepTerm() {
    const k = termN;
    // 1. Leibniz: 4 * (-1)^k / (2k + 1)
    leibSum += (k % 2 === 0 ? 4 : -4) / (2 * k + 1);

    // 2. Nilakantha: 3 + 4 * (-1)^(k) / ((2k+2)(2k+3)(2k+4)) for k>=0
    if (k === 0) {
      nilaSum = 3;
    } else {
      const m = 2 * k;
      const sign = k % 2 === 1 ? 4 : -4;
      nilaSum += sign / (m * (m + 1) * (m + 2));
    }

    // 3. Ramanujan (ratio recurrence avoids factorial overflow)
    if (k === 0) {
      ramaFactor = 1;
      ramaInvSum = (2 * Math.SQRT2 / 9801) * 1103;
    } else if (k <= 8) {
      const a = 4 * k;
      const ratio =
        ((a - 3) * (a - 2) * (a - 1) * a) /
        (Math.pow(k, 4) * Math.pow(396, 4));
      ramaFactor *= ratio;
      ramaInvSum += (2 * Math.SQRT2 / 9801) * ramaFactor * (1103 + 26390 * k);
    }

    const ramaPi = ramaInvSum > 0 ? 1 / ramaInvSum : 0;
    termN++;
    history.push({ n: termN, leib: leibSum, nila: nilaSum, rama: ramaPi });
    if (history.length > MAX_HISTORY) history.shift();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = el.clientWidth;
    const h = el.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
  }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.fillStyle = '#0b0b10';
    ctx.fillRect(0, 0, w, h);

    const isNarrow = w < 768;
    const padL = isNarrow ? 20 : 280;
    const padR = isNarrow ? 20 : 260;
    const padT = isNarrow ? 190 : 84;
    const padB = isNarrow ? 110 : 100;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = Math.max(140, h - padT - padB);
    const midY = padT + plotH / 2;

    // Plot box
    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.fillRect(padL, padT, plotW, plotH);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, padT, plotW, plotH);

    // Center π reference line
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 214, 107, 0.7)';
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, midY);
    ctx.lineTo(padL + plotW, midY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 214, 107, 0.85)';
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    ctx.fillText('π = 3.14159265...', padL + 10, midY - 8);

    if (history.length < 2) return;

    const span = Math.max(0.02, params.zoomRange);
    const toY = (v) => {
      const norm = (v - PI_TRUE) / span; // [-1, 1]
      const clamped = Math.max(-1.05, Math.min(1.05, norm));
      return midY - clamped * (plotH * 0.45);
    };

    const drawSeries = (key, color, enabled) => {
      if (!enabled) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < history.length; i++) {
        const x = padL + (i / (history.length - 1)) * plotW;
        const y = toY(history[i][key]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Head glow dot
      const lastPt = history[history.length - 1];
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(padL + plotW, toY(lastPt[key]), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawSeries('leib', '#5B8FD9', params.showLeibniz);
    drawSeries('nila', '#FF5B7C', params.showNilakantha);
    drawSeries('rama', '#7FE5A0', params.showRamanujan);
  }

  function updateHud() {
    elBadge.textContent = running ? '演算中' : (termN > 0 ? '已暂停' : '就绪');
    elBadge.style.color = running ? '#7FE5A0' : '#FFD66B';
    elN.textContent = termN.toLocaleString();

    if (history.length === 0) {
      elLeib.textContent = '—';
      elNila.textContent = '—';
      elRama.textContent = '—';
      return;
    }
    const last = history[history.length - 1];
    elLeib.textContent = `${last.leib.toFixed(6)} (${countMatchingDigits(last.leib)}位)`;
    elNila.textContent = `${last.nila.toFixed(8)} (${countMatchingDigits(last.nila)}位)`;
    elRama.textContent = `${last.rama.toFixed(12)} (${countMatchingDigits(last.rama)}位)`;
  }

  let lastTick = 0;
  let dirty = true;
  function loop(now) {
    if (document.hidden) {
      lastTick = now;
      raf = requestAnimationFrame(loop);
      return;
    }
    const dt = lastTick ? Math.min(0.1, (now - lastTick) / 1000) : 0;
    lastTick = now;

    if (running && dt > 0) {
      accum += dt * params.termsPerSec;
      const steps = Math.min(30, Math.floor(accum));
      accum -= steps;
      for (let i = 0; i < steps; i++) stepTerm();
      if (steps > 0) dirty = true;
    }

    if (dirty || running) {
      draw();
      updateHud();
      dirty = false;
    }
    raf = requestAnimationFrame(loop);
  }
  let raf = requestAnimationFrame(loop);

  const onResize = () => resize();
  window.addEventListener('resize', onResize);
  resize();

  return {
    update(next) { params = { ...params, ...next }; dirty = true; },
    toggleStart() {
      running = !running;
      dirty = true;
      return running;
    },
    isRunning() { return running; },
    reset() {
      termN = 0;
      accum = 0;
      leibSum = 0;
      nilaSum = 3;
      ramaInvSum = 0;
      ramaFactor = 1;
      history.length = 0;
      dirty = true;
    },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      if (el.contains(canvas)) el.removeChild(canvas);
      if (el.contains(hud)) el.removeChild(hud);
    },
  };
}
