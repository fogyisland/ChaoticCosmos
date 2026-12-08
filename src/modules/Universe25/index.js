// vibecomos/src/modules/Universe25/index.js
//
// 25 号宇宙 (John B. Calhoun's Universe 25, 1968-1972) 真实场景还原：
// · 方形围栏 + 4 道未封顶隔断墙（形成中心社交枢纽与领地瓶颈）
// · 四周 16 座垂直巢箱塔（每面墙 4 座，显示育幼巢穴占用与热力）
// · 塔底无限食物槽（绿）与饮水站（青）
// · 真实小鼠造型（朝向身体 + 双耳 + 摆动鼠尾）与 4 种行为角色：
//   活跃♂（蓝）、沉沦/美丽鼠♂（灰白静默/理毛）、育幼♀（粉红）、攻击退缩♀（琥珀）
// · 还原卡尔霍恩四阶段时间线（Day 0 迁入 → Day 105 爆发 → Day 315 沉沦 → Day 560+ 灭绝）

export function createUniverse25(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.dataset.recordTarget = 'true';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  el.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const hud = document.createElement('div');
  hud.className = 'u25-hud pi-hud';
  hud.innerHTML = `
    <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:0.8;font-size:11px;letter-spacing:0.05em;">
      <span>🐭 25号宇宙 · 实景</span>
      <span class="u25-day" style="color:#aef0ff;font-weight:700;">Day 0</span>
    </div>
    <div class="u25-phase" style="width:100%;font-size:12px;color:#ffd66b;font-weight:700;text-align:left;">
      Phase A · 适应与建立期
    </div>
    <div style="width:100%;display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <span style="opacity:0.55;">当前种群</span>
      <span class="u25-pop" style="font-size:24px;color:#fff;font-weight:800;text-shadow:0 0 18px rgba(255,91,124,0.35);">8 只</span>
    </div>
    <div style="width:100%;height:6px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;margin:2px 0;">
      <div class="u25-stress-bar" style="height:100%;width:3%;background:linear-gradient(90deg,#7fe5a0,#ffd66b,#ff2442);transition:width 0.2s ease;"></div>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:11px;">
      <span>♂/♀ <b class="u25-sex" style="color:#dfe8f5;">4/4</b></span>
      <span>美丽鼠 <b class="u25-sink" style="color:#b8c4cc;">0</b></span>
      <span>育幼 <b class="u25-nest" style="color:#ff8fa3;">4</b></span>
    </div>
    <div style="width:100%;display:flex;justify-content:space-between;font-size:10px;opacity:0.72;">
      <span>生 <b class="u25-birth" style="color:#7fe5a0;">0</b> · 死 <b class="u25-death" style="color:#ff8a8a;">0</b></span>
      <span>巢箱 <b class="u25-boxes" style="color:#ffd66b;">4/16</b></span>
    </div>
    <canvas class="u25-chart hidden md:block" width="196" height="56" style="width:100%;height:56px;border-radius:8px;background:rgba(0,0,0,0.3);margin-top:4px;"></canvas>
  `;
  el.appendChild(hud);

  const elDay = hud.querySelector('.u25-day');
  const elPhase = hud.querySelector('.u25-phase');
  const elPop = hud.querySelector('.u25-pop');
  const elStressBar = hud.querySelector('.u25-stress-bar');
  const elSex = hud.querySelector('.u25-sex');
  const elSink = hud.querySelector('.u25-sink');
  const elNest = hud.querySelector('.u25-nest');
  const elBirth = hud.querySelector('.u25-birth');
  const elDeath = hud.querySelector('.u25-death');
  const elBoxes = hud.querySelector('.u25-boxes');
  const chartCanvas = hud.querySelector('.u25-chart');
  const chartCtx = chartCanvas?.getContext('2d');

  let params = {
    capacity: 260,
    resourceRate: 1.0,
    speed: 1.0,
    showAura: true,
    stageJump: 'normal',
  };

  let running = false;
  let simDay = 0;
  let births = 0;
  let deaths = 0;
  let peakDensity = 0;
  let sinkLocked = false;
  let agents = [];
  const history = [];

  // 16 peripheral nesting towers (4 on each of the 4 walls) + food/water stations
  const TOWERS = [];
  const STATIONS = [];
  (function buildArchitecture() {
    const slots = [0.20, 0.40, 0.60, 0.80];
    // Top wall (0..3), Right wall (4..7), Bottom wall (8..11), Left wall (12..15)
    for (const s of slots) TOWERS.push({ x: s, y: 0.055, wall: 'T', occ: 0, beautiful: 0 });
    for (const s of slots) TOWERS.push({ x: 0.945, y: s, wall: 'R', occ: 0, beautiful: 0 });
    for (const s of slots) TOWERS.push({ x: s, y: 0.945, wall: 'B', occ: 0, beautiful: 0 });
    for (const s of slots) TOWERS.push({ x: 0.055, y: s, wall: 'L', occ: 0, beautiful: 0 });

    // 8 food hoppers (green) & 8 water dispensers (cyan) along inner wall base
    const stationOffsets = [0.28, 0.72];
    for (const o of stationOffsets) {
      STATIONS.push({ x: o, y: 0.11, kind: 'food' });
      STATIONS.push({ x: o, y: 0.89, kind: 'water' });
      STATIONS.push({ x: 0.11, y: o, kind: 'water' });
      STATIONS.push({ x: 0.89, y: o, kind: 'food' });
    }
  })();

  let box = { left: 0, top: 0, size: 300 };

  function computeLayout() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    const isNarrow = w < 768;
    const size = isNarrow
      ? Math.min(w * 0.88, h * 0.48)
      : Math.min(w - 540, h * 0.78);
    const s = Math.max(210, size);
    box = {
      left: (w - s) / 2,
      top: isNarrow ? h * 0.54 - s / 2 : (h - s) / 2,
      size: s,
    };
  }

  function pickTower() {
    return Math.floor(Math.random() * TOWERS.length);
  }

  function makeAgent(nx, ny, forceSex) {
    const sex = forceSex || (Math.random() < 0.5 ? 'M' : 'F');
    const angle = Math.random() * Math.PI * 2;
    return {
      x: nx ?? (0.42 + Math.random() * 0.16),
      y: ny ?? (0.42 + Math.random() * 0.16),
      vx: Math.cos(angle) * 0.004,
      vy: Math.sin(angle) * 0.004,
      angle,
      sex,
      energy: 78 + Math.random() * 22,
      ageDays: 0,
      withdrawn: false, // sunk / "Beautiful Ones"
      grooming: false,  // isolated in upper tower boxes
      nesting: sex === 'F',
      aggression: 0,
      towerIdx: pickTower(),
    };
  }

  function resetSim() {
    agents = [];
    history.length = 0;
    simDay = 0;
    births = 0;
    deaths = 0;
    peakDensity = 0;
    sinkLocked = false;
    for (let i = 0; i < 8; i++) {
      const a = makeAgent(
        0.46 + (Math.random() - 0.5) * 0.10,
        0.46 + (Math.random() - 0.5) * 0.10,
        i < 4 ? 'M' : 'F',
      );
      a.ageDays = 48; // Calhoun introduced 8 young adult mice
      agents.push(a);
    }
    updateTowerCounts();
    dirty = true;
  }

  function jumpToCrowded() {
    const target = Math.round(params.capacity * 0.80);
    const need = Math.max(0, target - agents.length);
    for (let i = 0; i < need; i++) {
      const sex = i % 2 === 0 ? 'M' : 'F';
      const a = makeAgent(0.12 + Math.random() * 0.76, 0.12 + Math.random() * 0.76, sex);
      a.ageDays = 40 + Math.random() * 180;
      if (sex === 'M' && Math.random() < 0.42) {
        a.withdrawn = true;
        a.grooming = Math.random() < 0.35;
        if (!a.grooming) {
          // Huddle in center arena
          a.x = 0.5 + (Math.random() - 0.5) * 0.22;
          a.y = 0.5 + (Math.random() - 0.5) * 0.22;
        } else {
          const tw = TOWERS[a.towerIdx];
          a.x = tw.x + (Math.random() - 0.5) * 0.03;
          a.y = tw.y + (Math.random() - 0.5) * 0.03;
        }
      }
      if (sex === 'F' && Math.random() < 0.52) {
        a.nesting = false;
        a.aggression = 0.55 + Math.random() * 0.4;
      }
      agents.push(a);
    }
    simDay = Math.max(simDay, 320);
    peakDensity = Math.max(peakDensity, 0.80);
    sinkLocked = true;
    updateTowerCounts();
    dirty = true;
  }

  // Enforce Calhoun's 4 partial partition walls (from outer walls to r=0.23 from center)
  // Leaving the central 0.27..0.73 arena open so mice must route through the social hub!
  function applyPartitionConstraints(a, prevX, prevY) {
    const gapMin = 0.27;
    const gapMax = 0.73;
    // Vertical partitions at x = 0.5 (for y < 0.27 or y > 0.73)
    if (a.y < gapMin || a.y > gapMax) {
      if ((prevX < 0.5 && a.x >= 0.5) || (prevX > 0.5 && a.x <= 0.5)) {
        a.x = prevX;
        a.vx *= -0.7;
      }
    }
    // Horizontal partitions at y = 0.5 (for x < 0.27 or x > 0.73)
    if (a.x < gapMin || a.x > gapMax) {
      if ((prevY < 0.5 && a.y >= 0.5) || (prevY > 0.5 && a.y <= 0.5)) {
        a.y = prevY;
        a.vy *= -0.7;
      }
    }
  }

  function updateTowerCounts() {
    for (let t = 0; t < TOWERS.length; t++) {
      TOWERS[t].occ = 0;
      TOWERS[t].beautiful = 0;
    }
    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      if (a.nesting || a.grooming) {
        const tw = TOWERS[a.towerIdx];
        if (tw) {
          tw.occ++;
          if (a.grooming) tw.beautiful++;
        }
      }
    }
  }

  function stepSim() {
    if (agents.length === 0) {
      running = false;
      return;
    }
    const spd = params.speed;
    simDay += 1.6 * spd;
    const density = agents.length / Math.max(1, params.capacity);
    if (density > peakDensity) peakDensity = density;
    if (peakDensity >= 0.58 || simDay >= 315) sinkLocked = true;

    const effectiveDensity = sinkLocked ? Math.max(density, peakDensity * 0.95) : density;
    const sinkPressure = Math.max(0, (effectiveDensity - 0.32) / 0.68);
    const nextAgents = [];

    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      a.ageDays += 1.6 * spd;

      let neighbors = 0;
      for (let j = 0; j < agents.length; j++) {
        if (i === j) continue;
        const dx = agents[j].x - a.x;
        const dy = agents[j].y - a.y;
        if (dx * dx + dy * dy < 0.008) neighbors++;
      }

      if (a.sex === 'M') {
        const withdrawChance = (neighbors > 4 ? 0.016 : (sinkLocked ? 0.007 : 0)) * sinkPressure * spd;
        if (!a.withdrawn && withdrawChance > 0 && Math.random() < withdrawChance) {
          a.withdrawn = true;
          a.grooming = Math.random() < (sinkLocked ? 0.50 : 0.35);
        }
        if (a.withdrawn) {
          if (a.grooming) {
            const tw = TOWERS[a.towerIdx];
            a.vx += (tw.x - a.x) * 0.006 - a.vx * 0.14;
            a.vy += (tw.y - a.y) * 0.006 - a.vy * 0.14;
          } else {
            a.vx += (0.5 - a.x) * 0.0014 - a.vx * 0.10;
            a.vy += (0.5 - a.y) * 0.0014 - a.vy * 0.10;
          }
        }
      } else {
        const collapseChance = (neighbors > 5 ? 0.015 : (sinkLocked ? 0.008 : 0)) * sinkPressure * spd;
        if (a.nesting && collapseChance > 0 && Math.random() < collapseChance) {
          a.nesting = false;
          a.aggression = 0.6 + Math.random() * 0.4;
        }
      }

      if (!a.withdrawn) {
        a.vx += (Math.random() - 0.5) * 0.0032;
        a.vy += (Math.random() - 0.5) * 0.0032;

        // Seek food/water station when hungry, or return to nesting tower
        if (a.energy < 68) {
          let bestSt = STATIONS[0];
          let bestD2 = Infinity;
          for (let s = 0; s < STATIONS.length; s++) {
            const dx = STATIONS[s].x - a.x;
            const dy = STATIONS[s].y - a.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < bestD2) { bestD2 = d2; bestSt = STATIONS[s]; }
          }
          a.vx += (bestSt.x - a.x) * 0.012;
          a.vy += (bestSt.y - a.y) * 0.012;
          if (bestD2 < 0.0012) {
            a.energy = Math.min(125, a.energy + 45 * params.resourceRate);
          }
        } else if (a.nesting && Math.random() < 0.35) {
          const tw = TOWERS[a.towerIdx];
          a.vx += (tw.x - a.x) * 0.004;
          a.vy += (tw.y - a.y) * 0.004;
        }
      }

      a.vx *= 0.90;
      a.vy *= 0.90;
      const prevX = a.x;
      const prevY = a.y;
      a.x += a.vx * spd;
      a.y += a.vy * spd;

      applyPartitionConstraints(a, prevX, prevY);

      if (a.x < 0.06 || a.x > 0.94) a.vx *= -1;
      if (a.y < 0.06 || a.y > 0.94) a.vy *= -1;
      a.x = Math.max(0.06, Math.min(0.94, a.x));
      a.y = Math.max(0.06, Math.min(0.94, a.y));

      const spdSq = a.vx * a.vx + a.vy * a.vy;
      if (spdSq > 1e-7) {
        a.angle = Math.atan2(a.vy, a.vx);
      }

      a.energy -= 0.06 * spd;

      // Breeding: once behavioral sink locks in, pups fail to learn normal
      // social/maternal skills; after Day 600 (Calhoun's last birth), 0 births.
      const breedRate = 0.036 * spd * Math.max(0.01, 1 - sinkPressure * 0.96);
      const canBreed =
        simDay < 600 &&
        a.sex === 'F' &&
        a.nesting &&
        a.energy > 68 &&
        a.ageDays > 45 &&
        agents.length + nextAgents.length < params.capacity &&
        density < 0.90;
      if (canBreed && Math.random() < breedRate) {
        a.energy -= 25;
        births++;
        if (Math.random() < 0.55 + 0.45 * (1 - sinkPressure)) {
          const pup = makeAgent(
            Math.max(0.07, Math.min(0.93, a.x + (Math.random() - 0.5) * 0.03)),
            Math.max(0.07, Math.min(0.93, a.y + (Math.random() - 0.5) * 0.03)),
          );
          pup.towerIdx = a.towerIdx;
          if (sinkLocked && Math.random() < 0.65 + 0.30 * sinkPressure) {
            if (pup.sex === 'M') {
              pup.withdrawn = true;
              pup.grooming = true;
            } else {
              pup.nesting = false;
              pup.aggression = 0.5;
            }
          }
          nextAgents.push(pup);
        }
      }

      let dies = a.energy <= 0 || a.ageDays > 480;
      if (a.withdrawn && Math.random() < 0.0065 * spd) dies = true;
      if (a.sex === 'F' && !a.nesting && a.aggression > 0.4 && Math.random() < 0.0045 * spd) dies = true;
      if (simDay > 560 && Math.random() < 0.006 * spd) dies = true;
      if (dies) deaths++;
      else nextAgents.push(a);
    }

    agents = nextAgents;
    updateTowerCounts();

    if (history.length === 0 || simDay - history[history.length - 1].d >= 6) {
      let hm = 0, hf = 0;
      for (let i = 0; i < agents.length; i++) {
        if (agents[i].sex === 'M') hm++;
        else hf++;
      }
      history.push({ d: simDay, n: agents.length, m: hm, f: hf });
      if (history.length > 260) history.shift();
    }
  }

  function phaseLabel() {
    const n = agents.length;
    const cap = params.capacity;
    const d = n / Math.max(1, cap);
    let sinks = 0, nesters = 0, females = 0;
    for (let i = 0; i < agents.length; i++) {
      if (agents[i].sex === 'M' && agents[i].withdrawn) sinks++;
      if (agents[i].sex === 'F') {
        females++;
        if (agents[i].nesting) nesters++;
      }
    }
    const nestRate = nesters / Math.max(1, females);
    if (n === 0) return 'Phase D · 彻底灭绝';
    if (!sinkLocked && simDay < 105 && d < 0.18) return 'Phase A · 适应与建立期';
    if (!sinkLocked && d < 0.65 && births >= deaths) return 'Phase B · 指数爆发期';
    if (simDay >= 560 || (sinkLocked && n < cap * 0.25)) return 'Phase D · 衰退与绝育期';
    if (sinks > Math.max(3, n * 0.10) || (nestRate < 0.48 && females > 3)) {
      return 'Phase C · 行为沉沦期';
    }
    return 'Phase C · 饱和与社会失序';
  }

  function drawMouse(x, y, angle, bodyColor, auraColor, scale) {
    if (auraColor && params.showAura) {
      ctx.fillStyle = auraColor;
      ctx.beginPath();
      ctx.arc(x, y, 7.5 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Tail
    ctx.strokeStyle = bodyColor;
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-3.2 * scale, 0);
    ctx.quadraticCurveTo(-5.5 * scale, 1.5 * scale, -7.2 * scale, -0.8 * scale);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Oval body
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.6 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Two small ears near front
    ctx.beginPath();
    ctx.arc(1.8 * scale, -1.7 * scale, 1.05 * scale, 0, Math.PI * 2);
    ctx.arc(1.8 * scale, 1.7 * scale, 1.05 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    ctx.fillStyle = '#0b0b10';
    ctx.fillRect(0, 0, w, h);

    const { left, top, size } = box;
    const d = Math.min(1, agents.length / Math.max(1, params.capacity));

    // Enclosure steel floor with subtle grid & density stress glow
    const floorGrad = ctx.createRadialGradient(
      left + size / 2, top + size / 2, size * 0.04,
      left + size / 2, top + size / 2, size * 0.68,
    );
    floorGrad.addColorStop(0, `rgba(255, 45, 85, ${0.06 + 0.14 * d})`);
    floorGrad.addColorStop(0.55, 'rgba(28, 32, 48, 0.28)');
    floorGrad.addColorStop(1, 'rgba(14, 16, 26, 0.72)');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(left, top, size, size);

    // Subtle Calhoun floor grid (4x4 sectors)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let g = 1; g < 4; g++) {
      const p = g / 4;
      ctx.beginPath();
      ctx.moveTo(left + p * size, top);
      ctx.lineTo(left + p * size, top + size);
      ctx.moveTo(left, top + p * size);
      ctx.lineTo(left + size, top + p * size);
      ctx.stroke();
    }

    // Central social sink arena circle
    ctx.save();
    ctx.strokeStyle = d > 0.55 ? 'rgba(255, 91, 124, 0.28)' : 'rgba(255, 255, 255, 0.10)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(left + size / 2, top + size / 2, size * 0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4 solid partial partition walls (Calhoun's iconic quadrant dividers)
    ctx.save();
    ctx.strokeStyle = 'rgba(205, 214, 232, 0.48)';
    ctx.lineWidth = 3;
    const g1 = 0.27 * size;
    const g2 = 0.73 * size;
    ctx.beginPath();
    // Top & bottom vertical walls
    ctx.moveTo(left + size * 0.5, top);
    ctx.lineTo(left + size * 0.5, top + g1);
    ctx.moveTo(left + size * 0.5, top + g2);
    ctx.lineTo(left + size * 0.5, top + size);
    // Left & right horizontal walls
    ctx.moveTo(left, top + size * 0.5);
    ctx.lineTo(left + g1, top + size * 0.5);
    ctx.moveTo(left + g2, top + size * 0.5);
    ctx.lineTo(left + size, top + size * 0.5);
    ctx.stroke();
    ctx.restore();

    // Outer galvanized steel enclosure frame
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(left, top, size, size);

    // 16 peripheral nesting towers (4 per wall)
    const twSize = Math.max(8, size * 0.048);
    for (let i = 0; i < TOWERS.length; i++) {
      const tw = TOWERS[i];
      const tx = left + tw.x * size - twSize / 2;
      const ty = top + tw.y * size - twSize / 2;
      const hasOcc = tw.occ > 0;
      ctx.fillStyle = tw.beautiful > 0
        ? 'rgba(184, 196, 204, 0.35)'
        : hasOcc
          ? 'rgba(255, 91, 124, 0.28)'
          : 'rgba(255, 255, 255, 0.06)';
      ctx.strokeStyle = hasOcc ? 'rgba(255, 214, 107, 0.65)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.fillRect(tx, ty, twSize, twSize);
      ctx.strokeRect(tx, ty, twSize, twSize);
    }

    // 16 food hoppers (green) & water stations (cyan) along inner perimeter
    for (let i = 0; i < STATIONS.length; i++) {
      const st = STATIONS[i];
      const sx = left + st.x * size;
      const sy = top + st.y * size;
      ctx.fillStyle = st.kind === 'food' ? 'rgba(127, 229, 160, 0.8)' : 'rgba(57, 224, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mice: pass 0 = sunk / Beautiful Ones, pass 1 = active mice
    const mouseScale = size < 280 ? 0.85 : 1.05;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];
        const isSunk = a.sex === 'M' && a.withdrawn;
        if (pass === 0 && !isSunk) continue;
        if (pass === 1 && isSunk) continue;

        const ax = left + a.x * size;
        const ay = top + a.y * size;

        if (isSunk) {
          drawMouse(
            ax, ay, a.angle,
            a.grooming ? '#dce4ea' : '#8d99a3',
            a.grooming ? 'rgba(220, 228, 234, 0.14)' : 'rgba(141, 153, 163, 0.10)',
            mouseScale * 0.92,
          );
        } else if (a.sex === 'M') {
          drawMouse(ax, ay, a.angle, '#5dade2', null, mouseScale);
        } else if (a.nesting) {
          drawMouse(ax, ay, a.angle, '#ff5b7c', 'rgba(255, 91, 124, 0.16)', mouseScale * 1.05);
        } else {
          drawMouse(ax, ay, a.angle, '#f39c12', null, mouseScale * 0.96);
        }
      }
    }

    if (agents.length === 0 && deaths > 0) {
      const cx = left + size / 2;
      const cy = top + size / 2;
      ctx.save();
      ctx.fillStyle = 'rgba(8, 8, 14, 0.78)';
      ctx.fillRect(cx - 135, cy - 36, 270, 72);
      ctx.strokeStyle = 'rgba(255, 36, 66, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx - 135, cy - 36, 270, 72);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff5b7c';
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText('25号宇宙已终结 · 老鼠家族灭绝', cx, cy - 6);
      ctx.fillStyle = 'rgba(231, 231, 234, 0.78)';
      ctx.font = '11px ui-monospace, Menlo, monospace';
      ctx.fillText(`Day ${Math.round(simDay)} · 生 ${births} · 死 ${deaths}`, cx, cy + 16);
      ctx.restore();
    }

    // Compact legend at bottom of enclosure
    ctx.font = '10px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.fillText('🐭 蓝♂活跃 · 灰♂沉沦/美丽鼠 · 粉♀育幼 · 橙♀攻击 · ▢ 16座巢塔 · 🟢食/🔵水', left + 8, top + size - 8);
  }

  function drawChart() {
    if (!chartCtx || !chartCanvas || history.length < 2) return;
    const cw = chartCanvas.width;
    const ch = chartCanvas.height;
    chartCtx.clearRect(0, 0, cw, ch);

    let maxN = params.capacity * 0.9;
    for (let i = 0; i < history.length; i++) {
      if (history[i].n > maxN) maxN = history[i].n;
    }

    const series = [
      { key: 'n', color: 'rgba(255,255,255,0.9)', width: 1.8 },
      { key: 'm', color: 'rgba(93,173,226,0.9)', width: 1.3 },
      { key: 'f', color: 'rgba(255,91,124,0.9)', width: 1.3 },
    ];
    for (const s of series) {
      chartCtx.strokeStyle = s.color;
      chartCtx.lineWidth = s.width;
      chartCtx.beginPath();
      for (let i = 0; i < history.length; i++) {
        const x = (i / (history.length - 1)) * (cw - 4) + 2;
        const y = ch - 4 - ((history[i][s.key] || 0) / maxN) * (ch - 10);
        if (i === 0) chartCtx.moveTo(x, y);
        else chartCtx.lineTo(x, y);
      }
      chartCtx.stroke();
    }
  }

  function updateHud() {
    let males = 0, females = 0, sinks = 0, nesters = 0;
    for (let i = 0; i < agents.length; i++) {
      if (agents[i].sex === 'M') {
        males++;
        if (agents[i].withdrawn) sinks++;
      } else {
        females++;
        if (agents[i].nesting) nesters++;
      }
    }
    let activeTowers = 0;
    for (let t = 0; t < TOWERS.length; t++) {
      if (TOWERS[t].occ > 0) activeTowers++;
    }
    const stressPct = Math.round((agents.length / Math.max(1, params.capacity)) * 100);
    elDay.textContent = `Day ${Math.round(simDay)}`;
    elPhase.textContent = phaseLabel();
    elPop.textContent = `${agents.length} 只`;
    elStressBar.style.width = `${Math.min(100, stressPct)}%`;
    elSex.textContent = `${males}/${females}`;
    elSink.textContent = String(sinks);
    elNest.textContent = String(nesters);
    elBirth.textContent = String(births);
    elDeath.textContent = String(deaths);
    elBoxes.textContent = `${activeTowers}/16`;
    drawChart();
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

  let lastTick = 0;
  let dirty = true;
  function loop(now) {
    if (document.hidden) {
      lastTick = now;
      raf = requestAnimationFrame(loop);
      return;
    }
    if (running && now - lastTick >= 40) {
      lastTick = now;
      stepSim();
      dirty = true;
    }
    if (dirty) {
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
      const prevJump = params.stageJump;
      params = { ...params, ...next };
      if ('stageJump' in next && next.stageJump === 'crowded' && prevJump !== 'crowded') {
        jumpToCrowded();
      }
      dirty = true;
    },
    toggleStart() {
      running = !running;
      dirty = true;
      return running;
    },
    isRunning() { return running; },
    reset() {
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
