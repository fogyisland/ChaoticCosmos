// vibecomos/src/modules/PolygonPI/index.js
//
// 割圆术 (Liu Hui's polygon exhaustion) — Canvas2D overlay on the
// sceneHost canvas, mirrors the layout pattern of MonteCarloPI so the
// two "π by different math" modules read as siblings.
//
// Math: inscribe a regular n-gon in the unit circle, then approximate
//   π ≈ n · sin(π/n)                  (inner perimeter / 2)
//   π ≈ n · tan(π/n)                  (outer perimeter / 2)
//   π ≈ (inner + outer) / 2            (Liu Hui's tightening)
// Start at n=6, double each step until the inner and outer are visually
// indistinguishable from the circle. After k doublings n = 6·2^k, so
// MAX_N = 6144 gives k = 10 steps; the avg error of step 10 is
// ~ π^5/(45·6144^4) ≈ 3e-12 — well past visual precision.
//
// State contract (matches other cosmos modules):
//   createPolygonPI(el, opts) → { setX, toggleStart, reset, getStats, isRunning, dispose }

const PI_TRUE = Math.PI;
const SEQUENCE = [6, 12, 24, 48, 96, 192, 384, 768, 1536, 3072, 6144];

export function createPolygonPI(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // HUD — same layout / typography as MonteCarloPI so the two modules
  // read as siblings in the carousel.
  const hud = document.createElement('div');
  hud.className = 'polypi-hud';
  hud.style.cssText = [
    'position:absolute',
    'top:50%',
    'right:24px',
    'transform:translateY(-50%)',
    'color:#E8E4D9',
    'font:600 14px/1.6 ui-monospace,Menlo,Consolas,monospace',
    'padding:14px 18px',
    'background:rgba(10,14,26,0.55)',
    'border:1px solid rgba(255,255,255,0.12)',
    'border-radius:10px',
    'backdrop-filter:blur(6px)',
    'pointer-events:none',
    'min-width:200px',
    'text-align:right',
    'letter-spacing:0.02em',
  ].join(';');
  el.appendChild(hud);

  // Live state. SEQUENCE is the doubling ladder; idx tracks which rung
  // we're on. Path2D objects are cached by `${n}:${isOuter}` so we don't
  // rebuild 6144-vertex paths every frame — only when n changes.
  let params = {
    doublingInterval: 800, // ms between doublings
    showInner: true,
    showOuter: true,
    vertexSize: 2,
    autoLoop: false,        // when true, restart at n=6 after hitting MAX_N
  };
  let running = false;
  let idx = 0;              // current step in SEQUENCE
  let lastAdvance = 0;      // timestamp of last n-doubling
  let lastDrawnN = 0;
  let lastDrawnShowInner = true;
  let lastDrawnShowOuter = true;
  const pathCache = new Map();

  // Layout — same 70% sizing rule as MonteCarloPI so the two circle views
  // share the same visual scale when the user flips between them.
  let layout = { cx: 0, cy: 0, r: 1 };

  function computeLayout() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    const size = Math.min(w, h) * 0.7;
    layout = { cx: w / 2, cy: h / 2, r: size / 2 };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = el.clientWidth;
    const h = el.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
  }

  // Build (and cache) a Path2D for the inner or outer n-gon, in
  // *normalized* coordinates centered on origin with radius 1. We
  // draw under a ctx.scale(r,r) transform so the same path object is
  // valid at any viewport size.
  //
  //   Inner vertices: angle = 2π·k/n,           radius = 1
  //   Outer vertices: angle = 2π·k/n + π/n,     radius = sec(π/n)
  //
  // The π/n phase shift on the outer polygon lines up its edges so
  // each outer edge is tangent to the circle at the same point where
  // the inner polygon has a vertex. (Without this shift the two
  // polygons would overlap visually instead of sandwiching the circle.)
  function getPath(n, isOuter) {
    const key = `${n}:${isOuter ? 'o' : 'i'}`;
    let p = pathCache.get(key);
    if (p) return p;
    p = new Path2D();
    const radius = isOuter ? 1 / Math.cos(Math.PI / n) : 1;
    const phase = isOuter ? Math.PI / n : 0;
    for (let k = 0; k < n; k++) {
      const angle = 2 * Math.PI * k / n + phase;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      if (k === 0) p.moveTo(x, y);
      else p.lineTo(x, y);
    }
    p.closePath();
    pathCache.set(key, p);
    return p;
  }

  function currentN() { return SEQUENCE[idx]; }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const { cx, cy, r } = layout;
    const n = currentN();

    // Under scale(r,r), a lineWidth of L draws L*r pixels. We want
    // ~1.5 px strokes regardless of viewport size, so divide by r.
    const lw = 1.5 / r;
    const lwPoly = 1.8 / r;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(r, r);

    // Unit circle — faint gray, the reference the polygons squeeze onto.
    ctx.strokeStyle = 'rgba(232,228,217,0.30)';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.stroke();

    if (params.showInner) {
      ctx.strokeStyle = '#FFD66B';
      ctx.lineWidth = lwPoly;
      ctx.stroke(getPath(n, false));
    }
    if (params.showOuter) {
      ctx.strokeStyle = '#5DADE2';
      ctx.lineWidth = lwPoly;
      ctx.stroke(getPath(n, true));
    }

    ctx.restore();
  }

  function updateHud() {
    const n = currentN();
    const inner = n * Math.sin(Math.PI / n);
    const outer = n * Math.tan(Math.PI / n);
    const avg = (inner + outer) / 2;
    const err = Math.abs(PI_TRUE - avg);
    // Same error-color tier as MonteCarloPI so the two modules agree
    // on what "good convergence" looks like.
    const errColor = err < 1e-4 ? '#7FE5A0' : err < 1e-2 ? '#FFD66B' : '#E89A6E';
    hud.innerHTML = [
      '<div style="opacity:0.55;font-size:11px;letter-spacing:0.1em;">逼近进度</div>',
      `<div><span style="opacity:0.55;">边数</span> <span style="color:#FFF;font-size:18px;">${n.toLocaleString()}</span></div>`,
      `<div><span style="opacity:0.55;">内接</span> <span style="color:#FFD66B;font-size:18px;">${inner.toFixed(6)}</span></div>`,
      `<div><span style="opacity:0.55;">外切</span> <span style="color:#5DADE2;font-size:18px;">${outer.toFixed(6)}</span></div>`,
      '<div style="height:8px;"></div>',
      '<div style="opacity:0.55;font-size:11px;letter-spacing:0.1em;">π 估算</div>',
      `<div style="font-size:26px;color:#FFF;">${avg.toFixed(6)}</div>`,
      `<div><span style="opacity:0.45;">真值</span> <span style="opacity:0.75;">${PI_TRUE.toFixed(6)}</span></div>`,
      `<div><span style="opacity:0.45;">误差</span> <span style="color:${errColor};">${err.toFixed(8)}</span></div>`,
    ].join('');
  }

  function advance() {
    if (idx >= SEQUENCE.length - 1) {
      // Already at the top rung.
      if (params.autoLoop) {
        idx = 0;
      } else {
        running = false;
      }
      return;
    }
    idx++;
  }

  let lastTick = 0;
  function loop(now) {
    if (!lastTick) lastTick = now;
    if (running) {
      // Catch up if a frame was dropped: advance as many steps as the
      // elapsed time covers. With doublingInterval ≥ 100ms the typical
      // case is 0 or 1 step per frame, but the loop avoids stalling
      // when the tab is backgrounded and then refocused.
      let steps = 0;
      while (running && now - lastTick >= params.doublingInterval && steps < 100) {
        lastTick += params.doublingInterval;
        advance();
        steps++;
      }
      // If we hit the 100-step cap (very long pause), resync to now so
      // we don't burn a huge batch of steps on the next frame.
      if (steps >= 100) lastTick = now;
    }
    lastAdvance = lastTick;
    draw();
    updateHud();
    raf = requestAnimationFrame(loop);
  }
  let raf = requestAnimationFrame(loop);

  const onResize = () => resize();
  window.addEventListener('resize', onResize);
  resize();

  return {
    update(next) { params = { ...params, ...next }; },
    setDoublingInterval(v) { params.doublingInterval = v; },
    setShowInner(v) { params.showInner = !!v; },
    setShowOuter(v) { params.showOuter = !!v; },
    setVertexSize(v) { params.vertexSize = v; },
    setAutoLoop(v) { params.autoLoop = !!v; },
    toggleStart() {
      // Reset the cadence clock so the first doubling waits a full
      // interval instead of firing immediately (lastTick would otherwise
      // be far in the past after a long pause).
      running = !running;
      if (running) lastTick = 0;
      return running;
    },
    isRunning() { return running; },
    getStats() {
      const n = currentN();
      const inner = n * Math.sin(Math.PI / n);
      const outer = n * Math.tan(Math.PI / n);
      return { n, inner, outer, avg: (inner + outer) / 2, running };
    },
    reset() {
      idx = 0;
      // Don't touch `running` — user can reset and let it continue
      // climbing from n=6 again (matches MonteCarloPI's reset
      // semantics: counter to 0, simulation state unchanged).
      lastTick = 0;
    },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      pathCache.clear();
      if (el.contains(canvas)) el.removeChild(canvas);
      if (el.contains(hud)) el.removeChild(hud);
    },
  };
}