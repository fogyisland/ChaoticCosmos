// vibecomos/src/modules/BuffonPI/index.js
//
// 蒲丰投针求 π (Buffon's Needle) — 1777 年经典几何概率实验：
// 间距为 d 的平行线，随机投掷长度为 L (<= d) 的细针，
// 相交概率 P = 2L / (π·d)，因此 π ≈ 2·L·N / (d·C)。

const PI_TRUE = Math.PI;

export function createBuffonPI(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.dataset.recordTarget = 'true';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const hud = document.createElement('div');
  hud.className = 'buffon-hud pi-hud';
  hud.innerHTML = `
    <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:0.65;font-size:11px;letter-spacing:0.08em;">
      <span>📍 蒲丰投针法</span>
      <span class="bf-badge" style="color:#ffd66b;">就绪</span>
    </div>
    <div style="width:100%;display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <span style="opacity:0.55;">π 估算</span>
      <span class="bf-pi" style="font-size:24px;color:#fff;font-weight:700;text-shadow:0 0 18px rgba(255,91,124,0.4);">0.000000</span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;opacity:0.8;">
      <span>真值 3.141593</span>
      <span class="bf-err" style="color:#E89A6E;">误差 —</span>
    </div>
    <div style="width:100%;height:6px;border-radius:99px;background:rgba(91,143,217,0.4);overflow:hidden;margin:2px 0;">
      <div class="bf-ratio-fill" style="height:100%;width:50%;background:linear-gradient(90deg,#ff5b7c,#ffd66b);transition:width 0.15s ease;"></div>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;">
      <span>总 <b class="bf-total" style="color:#fff;">0</b></span>
      <span>相交 <b class="bf-cross" style="color:#ff8fa3;">0</b></span>
      <span>未交 <b class="bf-miss" style="color:#78A6E8;">0</b></span>
    </div>
    <canvas class="bf-spark hidden md:block" width="196" height="48" style="width:100%;height:48px;border-radius:8px;background:rgba(0,0,0,0.28);margin-top:4px;"></canvas>
  `;
  el.appendChild(hud);

  const elBadge = hud.querySelector('.bf-badge');
  const elPi = hud.querySelector('.bf-pi');
  const elErr = hud.querySelector('.bf-err');
  const elRatio = hud.querySelector('.bf-ratio-fill');
  const elTotal = hud.querySelector('.bf-total');
  const elCross = hud.querySelector('.bf-cross');
  const elMiss = hud.querySelector('.bf-miss');
  const sparkCanvas = hud.querySelector('.bf-spark');
  const sparkCtx = sparkCanvas?.getContext('2d');

  let params = {
    throwRate: 160,
    needleRatio: 0.8, // L / d (<= 1.0)
    lineCount: 7,
    showRipples: true,
  };
  let running = false;
  let total = 0;
  let crossing = 0;
  const MAX_RENDERED = 12000;
  const needles = [];
  const ripples = [];
  const MAX_RIPPLES = 32;
  const piHistory = [];
  const MAX_HISTORY = 100;
  let lastHistoryTotal = 0;

  let layout = { left: 0, top: 0, width: 100, height: 100, spacing: 40 };

  function computeLayout() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    const isNarrow = w < 768;
    const boxW = isNarrow ? w * 0.86 : Math.min(w * 0.56, h * 0.78);
    const boxH = isNarrow ? h * 0.48 : h * 0.72;
    const left = (w - boxW) / 2;
    const top = isNarrow ? h * 0.53 - boxH / 2 : (h - boxH) / 2;
    const spacing = boxH / Math.max(2, params.lineCount - 1);
    layout = { left, top, width: boxW, height: boxH, spacing };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = el.clientWidth;
    const h = el.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    dirty = true;
  }

  function throwNeedle(spawnRipple) {
    // Normalized coordinates inside the board:
    // y in [0, lineCount - 1] (line spacing d = 1 in normalized units)
    const maxY = Math.max(2, params.lineCount - 1);
    const nx = Math.random(); // [0, 1] across board width
    const ny = Math.random() * maxY;
    const theta = Math.random() * Math.PI; // [0, π)
    const halfL = 0.5 * params.needleRatio;
    const dy = halfL * Math.sin(theta);

    const y1 = ny - dy;
    const y2 = ny + dy;
    // Crosses a horizontal integer line y = k iff floor(y1) !== floor(y2)
    const crosses = Math.floor(y1) !== Math.floor(y2);
    if (crosses) crossing++;
    total++;

    const entry = { nx, ny, theta, ratio: params.needleRatio, crosses };
    if (needles.length < MAX_RENDERED) {
      needles.push(entry);
    } else {
      const idx = Math.floor(Math.random() * total);
      if (idx < MAX_RENDERED) needles[idx] = entry;
    }

    if (spawnRipple && params.showRipples && ripples.length < MAX_RIPPLES) {
      ripples.push({ nx, ny, crosses, life: 1.0 });
    }
  }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.fillStyle = '#0b0b10';
    ctx.fillRect(0, 0, w, h);

    const { left, top, width, height, spacing } = layout;
    const count = Math.max(3, Math.round(params.lineCount));

    // Board frame & ambient gradient
    const bgGrad = ctx.createLinearGradient(left, top, left, top + height);
    bgGrad.addColorStop(0, 'rgba(255, 91, 124, 0.04)');
    bgGrad.addColorStop(0.5, 'rgba(124, 92, 255, 0.05)');
    bgGrad.addColorStop(1, 'rgba(57, 224, 255, 0.04)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(left, top, width, height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(left, top, width, height);

    // Parallel floorboard lines
    ctx.save();
    ctx.strokeStyle = running ? 'rgba(255, 214, 107, 0.45)' : 'rgba(232, 228, 217, 0.32)';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < count; k++) {
      const y = top + k * spacing;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(left + width, y);
      ctx.stroke();
    }
    ctx.restore();

    // Draw needles clipped to board area with slight margin
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';

    // Non-crossing needles first (cool blue)
    ctx.strokeStyle = 'rgba(91, 143, 217, 0.72)';
    ctx.beginPath();
    for (let i = 0; i < needles.length; i++) {
      const n = needles[i];
      if (n.crosses) continue;
      const cx = left + n.nx * width;
      const cy = top + n.ny * spacing;
      const halfPx = 0.5 * n.ratio * spacing;
      const dx = halfPx * Math.cos(n.theta);
      const dy = halfPx * Math.sin(n.theta);
      ctx.moveTo(cx - dx, cy - dy);
      ctx.lineTo(cx + dx, cy + dy);
    }
    ctx.stroke();

    // Crossing needles on top (bright coral-pink)
    ctx.strokeStyle = 'rgba(255, 91, 124, 0.92)';
    ctx.beginPath();
    for (let i = 0; i < needles.length; i++) {
      const n = needles[i];
      if (!n.crosses) continue;
      const cx = left + n.nx * width;
      const cy = top + n.ny * spacing;
      const halfPx = 0.5 * n.ratio * spacing;
      const dx = halfPx * Math.cos(n.theta);
      const dy = halfPx * Math.sin(n.theta);
      ctx.moveTo(cx - dx, cy - dy);
      ctx.lineTo(cx + dx, cy + dy);
    }
    ctx.stroke();

    // Impact ripples
    for (let i = 0; i < ripples.length; i++) {
      const rp = ripples[i];
      const px = left + rp.nx * width;
      const py = top + rp.ny * spacing;
      const radius = 3 + (1 - rp.life) * 16;
      ctx.strokeStyle = rp.crosses
        ? `rgba(255, 91, 124, ${rp.life * 0.85})`
        : `rgba(91, 143, 217, ${rp.life * 0.65})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawSparkline() {
    if (!sparkCtx || !sparkCanvas) return;
    const sw = sparkCanvas.width;
    const sh = sparkCanvas.height;
    sparkCtx.clearRect(0, 0, sw, sh);

    const minY = 2.5;
    const maxY = 3.78;
    const toY = (v) => sh - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * sh;
    const trueY = toY(PI_TRUE);

    sparkCtx.strokeStyle = 'rgba(255, 214, 107, 0.55)';
    sparkCtx.setLineDash([4, 3]);
    sparkCtx.lineWidth = 1;
    sparkCtx.beginPath();
    sparkCtx.moveTo(0, trueY);
    sparkCtx.lineTo(sw, trueY);
    sparkCtx.stroke();
    sparkCtx.setLineDash([]);

    if (piHistory.length < 2) return;
    sparkCtx.strokeStyle = '#ff5b7c';
    sparkCtx.lineWidth = 1.6;
    sparkCtx.beginPath();
    for (let i = 0; i < piHistory.length; i++) {
      const x = (i / (piHistory.length - 1)) * sw;
      const y = toY(piHistory[i]);
      if (i === 0) sparkCtx.moveTo(x, y);
      else sparkCtx.lineTo(x, y);
    }
    sparkCtx.stroke();
  }

  function currentPi() {
    if (crossing <= 0) return 0;
    return (2 * params.needleRatio * total) / crossing;
  }

  function updateHud() {
    const pi = currentPi();
    const err = pi > 0 ? Math.abs(PI_TRUE - pi) : 0;
    const ratioPct = total > 0 ? (crossing / total) * 100 : (2 * params.needleRatio / PI_TRUE) * 100;
    const errColor = pi > 0 && err < 0.01 ? '#7FE5A0' : err < 0.05 ? '#FFD66B' : '#E89A6E';

    elBadge.textContent = running ? '投针中' : (total > 0 ? '已暂停' : '就绪');
    elBadge.style.color = running ? '#7FE5A0' : '#FFD66B';
    elPi.textContent = pi.toFixed(6);
    elErr.textContent = pi > 0 ? `误差 ${err.toFixed(6)}` : '误差 —';
    elErr.style.color = errColor;
    elRatio.style.width = `${Math.min(100, Math.max(0, ratioPct)).toFixed(1)}%`;
    elTotal.textContent = total.toLocaleString();
    elCross.textContent = crossing.toLocaleString();
    elMiss.textContent = (total - crossing).toLocaleString();
    drawSparkline();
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
      const toThrow = Math.floor(params.throwRate * dt);
      const rippleStride = Math.max(1, Math.floor(toThrow / 4));
      for (let i = 0; i < toThrow; i++) {
        throwNeedle(i % rippleStride === 0);
      }
      if (toThrow > 0) {
        const pi = currentPi();
        if (pi > 0 && total - lastHistoryTotal >= Math.max(8, Math.floor(params.throwRate * 0.1))) {
          piHistory.push(pi);
          if (piHistory.length > MAX_HISTORY) piHistory.shift();
          lastHistoryTotal = total;
        }
        dirty = true;
      }
    }

    if (ripples.length > 0) {
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].life -= dt * 2.2;
        if (ripples[i].life <= 0) ripples.splice(i, 1);
      }
      dirty = true;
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
    update(next) {
      const needReset =
        ('needleRatio' in next && next.needleRatio !== params.needleRatio) ||
        ('lineCount' in next && next.lineCount !== params.lineCount);
      params = { ...params, ...next };
      if (needReset) {
        total = 0;
        crossing = 0;
        needles.length = 0;
        ripples.length = 0;
        piHistory.length = 0;
        lastHistoryTotal = 0;
        computeLayout();
      }
      dirty = true;
    },
    toggleStart() {
      running = !running;
      dirty = true;
      return running;
    },
    isRunning() { return running; },
    getStats() {
      return { total, crossing, pi: currentPi(), running };
    },
    reset() {
      total = 0;
      crossing = 0;
      needles.length = 0;
      ripples.length = 0;
      piHistory.length = 0;
      lastHistoryTotal = 0;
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
