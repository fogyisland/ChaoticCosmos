// vibecomos/src/modules/MonteCarloPI/index.js
//
// Monte Carlo π estimator — Dynamic Canvas2D simulation with impact ripples,
// radial scan glow, live area ratio bar, and π convergence sparkline.

const PI_TRUE = Math.PI;

export function createMonteCarloPI(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.dataset.recordTarget = 'true';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // HUD — structured once so updates only touch text & sparkline canvas
  const hud = document.createElement('div');
  hud.className = 'mcpi-hud pi-hud';
  hud.innerHTML = `
    <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:0.65;font-size:11px;letter-spacing:0.08em;">
      <span>🎯 蒙特卡洛估算</span>
      <span class="mc-badge" style="color:#ffd66b;">就绪</span>
    </div>
    <div style="width:100%;display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <span style="opacity:0.55;">π 估算</span>
      <span class="mc-pi" style="font-size:24px;color:#fff;font-weight:700;text-shadow:0 0 18px rgba(255,214,107,0.35);">0.000000</span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;opacity:0.8;">
      <span>真值 3.141593</span>
      <span class="mc-err" style="color:#E89A6E;">误差 —</span>
    </div>
    <div style="width:100%;height:6px;border-radius:99px;background:rgba(74,111,165,0.45);overflow:hidden;margin:2px 0;">
      <div class="mc-ratio-fill" style="height:100%;width:78.54%;background:linear-gradient(90deg,#ffd66b,#ff5b7c);transition:width 0.15s ease;"></div>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;">
      <span>总 <b class="mc-total" style="color:#fff;">0</b></span>
      <span>内 <b class="mc-in" style="color:#FFD66B;">0</b></span>
      <span>外 <b class="mc-out" style="color:#78A6E8;">0</b></span>
    </div>
    <canvas class="mc-spark hidden md:block" width="196" height="48" style="width:100%;height:48px;border-radius:8px;background:rgba(0,0,0,0.28);margin-top:4px;"></canvas>
  `;
  el.appendChild(hud);

  const elBadge = hud.querySelector('.mc-badge');
  const elPi = hud.querySelector('.mc-pi');
  const elErr = hud.querySelector('.mc-err');
  const elRatio = hud.querySelector('.mc-ratio-fill');
  const elTotal = hud.querySelector('.mc-total');
  const elIn = hud.querySelector('.mc-in');
  const elOut = hud.querySelector('.mc-out');
  const sparkCanvas = hud.querySelector('.mc-spark');
  const sparkCtx = sparkCanvas?.getContext('2d');

  let params = { throwRate: 200, showDistinguish: true, pointSize: 2 };
  let running = false;
  let total = 0;
  let inside = 0;
  const MAX_RENDERED = 30000;
  const points = [];
  const ripples = [];
  const MAX_RIPPLES = 36;
  const piHistory = [];
  const MAX_HISTORY = 100;
  let scanAngle = 0;
  let lastHistoryTotal = 0;

  let layout = { cx: 0, cy: 0, r: 1 };

  function computeLayout() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    const isNarrow = w < 768;
    const size = isNarrow ? Math.min(w * 0.78, h * 0.48) : Math.min(w, h) * 0.68;
    const cx = w / 2;
    const cy = isNarrow ? h * 0.53 : h / 2;
    layout = { cx, cy, r: size / 2 };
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

  function throwPoint(spawnRipple) {
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const inCircle = x * x + y * y <= 1;
    if (inCircle) inside++;
    total++;
    if (points.length < MAX_RENDERED) {
      points.push({ x, y, inCircle });
    } else {
      const idx = Math.floor(Math.random() * total);
      if (idx < MAX_RENDERED) points[idx] = { x, y, inCircle };
    }
    if (spawnRipple && ripples.length < MAX_RIPPLES) {
      ripples.push({ x, y, inCircle, life: 1.0 });
    }
  }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.fillStyle = '#0b0b10';
    ctx.fillRect(0, 0, w, h);

    const { cx, cy, r } = layout;

    // Subtle ambient glow inside the target circle
    const bgGlow = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r * 1.35);
    bgGlow.addColorStop(0, 'rgba(255, 214, 107, 0.08)');
    bgGlow.addColorStop(0.72, 'rgba(255, 91, 124, 0.04)');
    bgGlow.addColorStop(1, 'rgba(74, 111, 165, 0.0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(cx - r * 1.4, cy - r * 1.4, r * 2.8, r * 2.8);

    // Subtle coordinate crosshairs
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();

    // Square outline
    ctx.strokeStyle = 'rgba(232,228,217,0.38)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - r, cy - r, r * 2, r * 2);

    // Circle outline with soft outer glow
    ctx.save();
    ctx.strokeStyle = running ? 'rgba(255, 214, 107, 0.78)' : 'rgba(232, 228, 217, 0.58)';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(255, 214, 107, 0.45)';
    ctx.shadowBlur = running ? 12 : 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Active laser scan arc when running
    if (running) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 91, 124, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, scanAngle, scanAngle + 0.55);
      ctx.stroke();
      ctx.restore();
    }

    // Points
    const sz = params.pointSize;
    const half = sz / 2;
    if (params.showDistinguish) {
      ctx.fillStyle = '#FFD66B';
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!p.inCircle) continue;
        ctx.fillRect(cx + p.x * r - half, cy - p.y * r - half, sz, sz);
      }
      ctx.fillStyle = '#5B8FD9';
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (p.inCircle) continue;
        ctx.fillRect(cx + p.x * r - half, cy - p.y * r - half, sz, sz);
      }
    } else {
      ctx.fillStyle = '#FFD66B';
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        ctx.fillRect(cx + p.x * r - half, cy - p.y * r - half, sz, sz);
      }
    }

    // Expanding impact ripples for freshly thrown points
    for (let i = 0; i < ripples.length; i++) {
      const rp = ripples[i];
      const px = cx + rp.x * r;
      const py = cy - rp.y * r;
      const radius = 3 + (1 - rp.life) * 16;
      ctx.strokeStyle = rp.inCircle || !params.showDistinguish
        ? `rgba(255, 214, 107, ${rp.life * 0.75})`
        : `rgba(91, 143, 217, ${rp.life * 0.75})`;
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

    // Reference line at π (center Y, range [2.6, 3.68])
    const minY = 2.6;
    const maxY = 3.68;
    const toY = (v) => sh - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * sh;
    const trueY = toY(PI_TRUE);

    sparkCtx.strokeStyle = 'rgba(255, 91, 124, 0.5)';
    sparkCtx.setLineDash([4, 3]);
    sparkCtx.lineWidth = 1;
    sparkCtx.beginPath();
    sparkCtx.moveTo(0, trueY);
    sparkCtx.lineTo(sw, trueY);
    sparkCtx.stroke();
    sparkCtx.setLineDash([]);

    if (piHistory.length < 2) return;
    sparkCtx.strokeStyle = '#FFD66B';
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

  function updateHud() {
    const pi = total > 0 ? (4 * inside) / total : 0;
    const err = Math.abs(PI_TRUE - pi);
    const ratioPct = total > 0 ? (inside / total) * 100 : 78.54;
    const errColor = err < 0.005 ? '#7FE5A0' : err < 0.03 ? '#FFD66B' : '#E89A6E';

    elBadge.textContent = running ? '投掷中' : (total > 0 ? '已暂停' : '就绪');
    elBadge.style.color = running ? '#7FE5A0' : '#FFD66B';
    elPi.textContent = pi.toFixed(6);
    elErr.textContent = total > 0 ? `误差 ${err.toFixed(6)}` : '误差 —';
    elErr.style.color = errColor;
    elRatio.style.width = `${Math.min(100, Math.max(0, ratioPct)).toFixed(1)}%`;
    elTotal.textContent = total.toLocaleString();
    elIn.textContent = inside.toLocaleString();
    elOut.textContent = (total - inside).toLocaleString();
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
      scanAngle = (scanAngle + dt * 2.4) % (Math.PI * 2);
      const toThrow = Math.floor(params.throwRate * dt);
      const rippleStride = Math.max(1, Math.floor(toThrow / 4));
      for (let i = 0; i < toThrow; i++) {
        throwPoint(i % rippleStride === 0);
      }
      if (toThrow > 0) {
        if (total - lastHistoryTotal >= Math.max(10, Math.floor(params.throwRate * 0.1))) {
          piHistory.push((4 * inside) / total);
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
    update(next) { params = { ...params, ...next }; dirty = true; },
    setThrowRate(v) { params.throwRate = v; },
    setShowDistinguish(v) { params.showDistinguish = !!v; dirty = true; },
    setPointSize(v) { params.pointSize = v; dirty = true; },
    toggleStart() {
      running = !running;
      dirty = true;
      return running;
    },
    isRunning() { return running; },
    getStats() {
      return {
        total,
        inside,
        pi: total > 0 ? (4 * inside) / total : 0,
        running,
      };
    },
    reset() {
      total = 0;
      inside = 0;
      points.length = 0;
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
