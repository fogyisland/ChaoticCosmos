// vibecomos/src/modules/ThreeBody/chaosOverlay.js
//
// Self-contained 2D overlay for the two chaos diagnostics: a rolling
// largest-Lyapunov-exponent sparkline and a Poincaré section scatter plot.
// Mirrors the imperative DOM pattern used by MonteCarloPI / PolygonPI so
// no React state is involved and `dispose()` can remove every node.

const LOGICAL_WIDTH = 220;
const LE_HEIGHT = 54;
const SECTION_HEIGHT = 126;

export function createChaosOverlay(el) {
  const panel = document.createElement('div');
  panel.className = 'tb-panel-wrap tb-chaos-top-left';
  panel.style.cssText = [
    'position:absolute',
    'width:236px',
    'max-width:calc(100vw - 24px)',
    'padding:10px 12px',
    'background:rgba(20,20,26,0.65)',
    '-webkit-backdrop-filter:blur(8px)',
    'backdrop-filter:blur(8px)',
    'color:#c8c8d0',
    'font:11px/1.55 ui-monospace,Menlo,Consolas,monospace',
    'border-radius:10px',
    'border:1px solid rgba(255,255,255,0.08)',
    'pointer-events:auto',
    'z-index:5',
  ].join(';');

  const header = document.createElement('div');
  header.className = 'tb-panel-header';
  header.innerHTML = '<span>📈 混沌分析</span><span class="tb-panel-chev" aria-hidden="true">▼</span>';

  const body = document.createElement('div');
  body.className = 'tb-panel-body';

  const leLabel = document.createElement('div');
  leLabel.style.cssText = 'display:flex;justify-content:space-between;gap:8px;';
  const leValue = document.createElement('span');
  leValue.style.cssText = 'color:#5fd0ff;font-weight:600;';
  leValue.textContent = 'λ = —';
  leLabel.appendChild(document.createTextNode('最大李雅普诺夫指数'));
  leLabel.appendChild(leValue);

  const leCanvas = document.createElement('canvas');
  leCanvas.style.cssText = `display:block;width:${LOGICAL_WIDTH}px;height:${LE_HEIGHT}px;margin:4px 0 8px;`;

  const sectionLabel = document.createElement('div');
  sectionLabel.style.cssText = 'display:flex;justify-content:space-between;gap:8px;';
  const sectionCount = document.createElement('span');
  sectionCount.style.cssText = 'color:#ffca28;font-weight:600;';
  sectionCount.textContent = '0 点';
  sectionLabel.appendChild(document.createTextNode('庞加莱截面 z=0'));
  sectionLabel.appendChild(sectionCount);

  const sectionCanvas = document.createElement('canvas');
  sectionCanvas.style.cssText = `display:block;width:${LOGICAL_WIDTH}px;height:${SECTION_HEIGHT}px;margin-top:4px;`;

  const hint = document.createElement('div');
  hint.style.cssText = 'opacity:0.5;font-size:10px;margin-top:5px;';
  hint.textContent = 'λ>0 → 混沌 · 截面散点越弥散越无序';

  body.appendChild(leLabel);
  body.appendChild(leCanvas);
  body.appendChild(sectionLabel);
  body.appendChild(sectionCanvas);
  body.appendChild(hint);
  panel.appendChild(header);
  panel.appendChild(body);
  el.appendChild(panel);

  const leCtx = leCanvas.getContext('2d');
  const sectionCtx = sectionCanvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (const [canvas, ctx, height] of [
    [leCanvas, leCtx, LE_HEIGHT],
    [sectionCanvas, sectionCtx, SECTION_HEIGHT],
  ]) {
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const onHeaderClick = () => {
    panel.dataset.collapsed = panel.dataset.collapsed === 'true' ? 'false' : 'true';
  };
  header.addEventListener('click', onHeaderClick);
  // Mobile default: collapsed, same as the other two panels.
  if (window.matchMedia('(max-width: 767px)').matches) panel.dataset.collapsed = 'true';

  function drawLe(stats) {
    leCtx.clearRect(0, 0, LOGICAL_WIDTH, LE_HEIGHT);
    leCtx.strokeStyle = 'rgba(255,255,255,0.12)';
    leCtx.lineWidth = 1;
    leCtx.beginPath();
    leCtx.moveTo(0, LE_HEIGHT - 1);
    leCtx.lineTo(LOGICAL_WIDTH, LE_HEIGHT - 1);
    leCtx.stroke();

    const values = Array.isArray(stats?.history) ? stats.history.filter(Number.isFinite) : [];
    if (values.length < 2) {
      leCtx.fillStyle = 'rgba(200,200,208,0.45)';
      leCtx.font = '11px ui-monospace,Menlo,Consolas,monospace';
      leCtx.fillText('采样中…', 6, 16);
      return;
    }
    let min = Math.min(0, ...values);
    let max = Math.max(0, ...values);
    if (max - min < 1e-6) max = min + 1e-6;
    const pad = (max - min) * 0.15;
    min -= pad;
    max += pad;
    const toY = (v) => LE_HEIGHT - 2 - ((v - min) / (max - min)) * (LE_HEIGHT - 6);

    // Zero baseline so the sign of λ is readable at a glance.
    const zeroY = toY(0);
    leCtx.strokeStyle = 'rgba(255,255,255,0.18)';
    leCtx.setLineDash([3, 3]);
    leCtx.beginPath();
    leCtx.moveTo(0, zeroY);
    leCtx.lineTo(LOGICAL_WIDTH, zeroY);
    leCtx.stroke();
    leCtx.setLineDash([]);

    leCtx.beginPath();
    values.forEach((v, idx) => {
      const x = (idx / (values.length - 1)) * (LOGICAL_WIDTH - 2) + 1;
      const y = toY(v);
      if (idx === 0) leCtx.moveTo(x, y);
      else leCtx.lineTo(x, y);
    });
    leCtx.strokeStyle = '#5fd0ff';
    leCtx.lineWidth = 1.6;
    leCtx.stroke();
  }

  function drawSection(points) {
    sectionCtx.clearRect(0, 0, LOGICAL_WIDTH, SECTION_HEIGHT);
    const cx = LOGICAL_WIDTH / 2;
    const cy = SECTION_HEIGHT / 2;
    sectionCtx.strokeStyle = 'rgba(255,255,255,0.13)';
    sectionCtx.lineWidth = 1;
    sectionCtx.beginPath();
    sectionCtx.moveTo(0, cy);
    sectionCtx.lineTo(LOGICAL_WIDTH, cy);
    sectionCtx.moveTo(cx, 0);
    sectionCtx.lineTo(cx, SECTION_HEIGHT);
    sectionCtx.stroke();

    if (!points || points.length === 0) {
      sectionCtx.fillStyle = 'rgba(200,200,208,0.45)';
      sectionCtx.font = '11px ui-monospace,Menlo,Consolas,monospace';
      sectionCtx.fillText('等待穿越 z=0…', 6, 16);
      return;
    }
    let maxAbs = 1;
    for (const p of points) {
      maxAbs = Math.max(maxAbs, Math.abs(p.x), Math.abs(p.y));
    }
    const scale = (Math.min(cx, cy) - 8) / maxAbs;
    const start = Math.max(0, points.length - 600);
    for (let idx = start; idx < points.length; idx++) {
      const p = points[idx];
      const alpha = 0.25 + 0.75 * ((idx - start) / Math.max(1, points.length - start - 1));
      sectionCtx.fillStyle = `rgba(255,214,107,${alpha.toFixed(3)})`;
      sectionCtx.fillRect(cx + p.x * scale - 0.75, cy - p.y * scale - 0.75, 1.5, 1.5);
    }
  }

  function draw(stats, points) {
    const lambda = stats?.lambda;
    if (Number.isFinite(lambda)) {
      leValue.textContent = `λ = ${lambda >= 0 ? '+' : ''}${lambda.toFixed(4)}`;
      leValue.style.color = lambda > 0.01 ? '#ff6688' : '#5fd0ff';
    }
    sectionCount.textContent = `${points?.length ?? 0} 点`;
    drawLe(stats);
    drawSection(points);
  }

  function setVisible(visible) {
    panel.style.display = visible ? '' : 'none';
  }

  function dispose() {
    header.removeEventListener('click', onHeaderClick);
    if (el.contains(panel)) el.removeChild(panel);
  }

  return { draw, setVisible, dispose };
}
