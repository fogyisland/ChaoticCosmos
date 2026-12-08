// vibecomos/src/modules/CollisionPI/index.js
//
// 弹性碰撞求 π (Galperin's Billiards):
// 在无摩擦地面与刚性墙壁 (x=0) 之间放置质量比为 100^k : 1 的两个滑块，
// 完全弹性碰撞的总次数恰好等于 π 的前 k+1 位数字（31, 314, 3141...）。

const PI_TRUE = Math.PI;

export function createCollisionPI(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.dataset.recordTarget = 'true';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const hud = document.createElement('div');
  hud.className = 'colpi-hud pi-hud';
  hud.innerHTML = `
    <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:0.65;font-size:11px;letter-spacing:0.08em;">
      <span>💥 弹性碰撞求 π</span>
      <span class="cp-badge" style="color:#ffd66b;">就绪</span>
    </div>
    <div style="width:100%;display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <span style="opacity:0.55;">碰撞次数</span>
      <span class="cp-count" style="font-size:28px;color:#fff;font-weight:800;text-shadow:0 0 20px rgba(255,91,124,0.45);">0</span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:12px;">
      <span style="opacity:0.55;">推导 π</span>
      <span class="cp-pi" style="color:#7FE5A0;font-weight:700;">0</span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;opacity:0.75;">
      <span>质量比 <b class="cp-mass" style="color:#ffd66b;">10000:1</b></span>
      <span class="cp-target">目标 314</span>
    </div>
    <canvas class="cp-phase hidden md:block" width="196" height="96" style="width:100%;height:96px;border-radius:8px;background:rgba(0,0,0,0.3);margin-top:4px;"></canvas>
  `;
  el.appendChild(hud);

  const elBadge = hud.querySelector('.cp-badge');
  const elCount = hud.querySelector('.cp-count');
  const elPi = hud.querySelector('.cp-pi');
  const elMass = hud.querySelector('.cp-mass');
  const elTarget = hud.querySelector('.cp-target');
  const phaseCanvas = hud.querySelector('.cp-phase');
  const phaseCtx = phaseCanvas?.getContext('2d');

  let params = {
    digits: 2, // 1->100:1(31), 2->10000:1(314), 3->1e6:1(3141)
    speed: 1.0,
    showSparks: true,
  };

  let m1 = 10000;
  const m2 = 1;
  let x1 = 3.2;
  let x2 = 1.3;
  let v1 = -1.1;
  let v2 = 0;
  let collisions = 0;
  let running = false;
  let finished = false;
  let wallFlash = 0;
  const sparks = [];
  const phasePoints = [];
  const MAX_PHASE = 400;
  let totalEnergy = 0.5 * m1 * v1 * v1;

  function resetSim() {
    const k = Math.max(1, Math.min(4, Math.round(params.digits)));
    m1 = Math.pow(100, k);
    x1 = 3.2;
    x2 = 1.3;
    v1 = -1.1;
    v2 = 0;
    totalEnergy = 0.5 * m1 * v1 * v1;
    collisions = 0;
    finished = false;
    wallFlash = 0;
    sparks.length = 0;
    phasePoints.length = 0;
    phasePoints.push({
      x: Math.sqrt(m1) * v1,
      y: Math.sqrt(m2) * v2,
    });
    dirty = true;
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

  function spawnSpark(worldX, color) {
    if (!params.showSparks || sparks.length > 48) return;
    for (let i = 0; i < 4; i++) {
      sparks.push({
        x: worldX,
        y: 0,
        vx: (Math.random() - 0.5) * 1.8,
        vy: Math.random() * 2.2 + 0.5,
        life: 1.0,
        color,
      });
    }
  }

  // Event-driven collision integrator: exact elastic collisions with zero tunneling
  function stepPhysics(dt) {
    if (finished) return;
    let rem = dt;
    let guard = 0;
    const MAX_EVENTS = 600;

    while (rem > 1e-9 && guard < MAX_EVENTS) {
      guard++;
      // Time to block-block collision (x1 > x2, w2 = 0.28, gap = x1 - (x2 + 0.28))
      const gap = x1 - (x2 + 0.28);
      const relV = v2 - v1; // closing speed if > 0
      const tBlocks = relV > 1e-12 ? gap / relV : Infinity;

      // Time to wall collision (wall at x = 0)
      const tWall = v2 < -1e-12 ? x2 / (-v2) : Infinity;

      const tNext = Math.min(tBlocks, tWall);
      if (!Number.isFinite(tNext) || tNext > rem) {
        x1 += v1 * rem;
        x2 += v2 * rem;
        rem = 0;
        break;
      }

      // Advance to collision
      x1 += v1 * tNext;
      x2 += v2 * tNext;
      rem -= tNext;

      if (tBlocks <= tWall) {
        // Elastic collision between m1 and m2
        const newV1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
        const newV2 = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
        v1 = newV1;
        v2 = newV2;
        collisions++;
        spawnSpark(x2 + 0.28, '#ff5b7c');
      } else {
        // Elastic bounce against rigid wall
        v2 = -v2;
        collisions++;
        wallFlash = 1.0;
        spawnSpark(0, '#ffd66b');
      }

      if (phasePoints.length < MAX_PHASE || collisions % 4 === 0) {
        phasePoints.push({ x: Math.sqrt(m1) * v1, y: Math.sqrt(m2) * v2 });
        if (phasePoints.length > MAX_PHASE) phasePoints.shift();
      }
    }

    // Done when both blocks move right and v1 >= v2 (no more collisions possible)
    if (v1 >= 0 && v2 >= 0 && v1 >= v2 - 1e-9) {
      finished = true;
      running = false;
    }
  }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.fillStyle = '#0b0b10';
    ctx.fillRect(0, 0, w, h);

    const isNarrow = w < 768;
    const wallX = isNarrow ? 28 : Math.max(60, w * 0.14);
    const floorY = isNarrow ? h * 0.56 : h * 0.62;
    const scale = (isNarrow ? w - 60 : Math.min(w * 0.62, 680)) / 5.5;

    // Ambient floor glow
    const floorGrad = ctx.createLinearGradient(wallX, floorY, wallX, floorY + 80);
    floorGrad.addColorStop(0, 'rgba(124, 92, 255, 0.14)');
    floorGrad.addColorStop(1, 'rgba(11, 11, 16, 0)');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(wallX, floorY, w - wallX, 80);

    // Rigid wall at x = 0
    ctx.save();
    ctx.strokeStyle = wallFlash > 0.05
      ? `rgba(255, 214, 107, ${0.5 + 0.5 * wallFlash})`
      : 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 4;
    ctx.shadowColor = '#ffd66b';
    ctx.shadowBlur = wallFlash * 18;
    ctx.beginPath();
    ctx.moveTo(wallX, floorY - 190);
    ctx.lineTo(wallX, floorY);
    ctx.lineTo(w - 24, floorY);
    ctx.stroke();
    ctx.restore();

    // Small block (m2 = 1)
    const b2W = Math.max(20, 0.28 * scale);
    const b2X = wallX + x2 * scale;
    const b2Y = floorY - b2W;
    ctx.save();
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
    ctx.shadowBlur = 12;
    ctx.fillRect(b2X, b2Y, b2W, b2W);
    ctx.restore();
    ctx.fillStyle = '#fff';
    ctx.font = '600 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1', b2X + b2W / 2, b2Y - 6);

    // Large block (m1 = 100^k)
    const b1W = Math.max(46, Math.min(130, 56 + params.digits * 14));
    const b1X = wallX + Math.max(x1, x2 + 0.28) * scale;
    const b1Y = floorY - b1W;
    if (b1X < w + 40) {
      ctx.save();
      const grad = ctx.createLinearGradient(b1X, b1Y, b1X + b1W, b1Y + b1W);
      grad.addColorStop(0, '#ff2442');
      grad.addColorStop(1, '#ff5b7c');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(255, 36, 66, 0.5)';
      ctx.shadowBlur = 18;
      ctx.fillRect(b1X, b1Y, b1W, b1W);
      ctx.restore();
      ctx.fillStyle = '#fff';
      ctx.font = '700 11px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`100^${Math.round(params.digits)}`, b1X + b1W / 2, b1Y - 8);
    }

    // Sparks
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      const sx = wallX + s.x * scale;
      const sy = floorY - s.y * scale * 0.35;
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPhase() {
    if (!phaseCtx || !phaseCanvas) return;
    const pw = phaseCanvas.width;
    const ph = phaseCanvas.height;
    phaseCtx.clearRect(0, 0, pw, ph);

    const cx = pw / 2;
    const cy = ph / 2;
    const r = Math.min(pw, ph) * 0.40;
    const norm = Math.sqrt(Math.max(1e-6, 2 * totalEnergy));

    // Reference energy circle
    phaseCtx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    phaseCtx.lineWidth = 1;
    phaseCtx.beginPath();
    phaseCtx.arc(cx, cy, r, 0, Math.PI * 2);
    phaseCtx.stroke();

    if (phasePoints.length < 2) return;
    phaseCtx.strokeStyle = '#ff5b7c';
    phaseCtx.lineWidth = 1.2;
    phaseCtx.beginPath();
    for (let i = 0; i < phasePoints.length; i++) {
      const px = cx + (phasePoints[i].x / norm) * r;
      const py = cy - (phasePoints[i].y / norm) * r;
      if (i === 0) phaseCtx.moveTo(px, py);
      else phaseCtx.lineTo(px, py);
    }
    phaseCtx.stroke();
  }

  function updateHud() {
    const k = Math.max(1, Math.min(4, Math.round(params.digits)));
    const piEst = collisions / Math.pow(10, k);
    const target = Math.floor(PI_TRUE * Math.pow(10, k));

    elBadge.textContent = finished ? '已完成' : (running ? '碰撞中' : '就绪');
    elBadge.style.color = finished ? '#7FE5A0' : (running ? '#ff8fa3' : '#ffd66b');
    elCount.textContent = collisions.toLocaleString();
    elPi.textContent = piEst.toFixed(k);
    elMass.textContent = `${Math.pow(100, k).toLocaleString()}:1`;
    elTarget.textContent = `目标 ${target}`;
    drawPhase();
  }

  let lastTick = 0;
  let dirty = true;
  function loop(now) {
    if (document.hidden) {
      lastTick = now;
      raf = requestAnimationFrame(loop);
      return;
    }
    const dt = lastTick ? Math.min(0.05, (now - lastTick) / 1000) : 0;
    lastTick = now;

    if (running && dt > 0) {
      stepPhysics(dt * params.speed);
      dirty = true;
    }
    if (wallFlash > 0) {
      wallFlash = Math.max(0, wallFlash - dt * 5);
      dirty = true;
    }
    if (sparks.length > 0) {
      for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].x += sparks[i].vx * dt;
        sparks[i].y += sparks[i].vy * dt;
        sparks[i].vy -= 4.5 * dt;
        sparks[i].life -= dt * 2.5;
        if (sparks[i].life <= 0) sparks.splice(i, 1);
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
  resetSim();

  return {
    update(next) {
      const digitsChanged = 'digits' in next && Math.round(next.digits) !== Math.round(params.digits);
      params = { ...params, ...next };
      if (digitsChanged) {
        running = false;
        resetSim();
      }
      dirty = true;
    },
    toggleStart() {
      if (finished) resetSim();
      running = !running;
      dirty = true;
      return running;
    },
    isRunning() { return running; },
    reset() {
      running = false;
      resetSim();
    },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      if (el.contains(canvas)) el.removeChild(canvas);
      if (el.contains(hud)) el.removeChild(hud);
    },
  };
}
