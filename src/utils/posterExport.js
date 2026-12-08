// vibecomos/src/utils/posterExport.js
// 将当前画布与实时状态合成为 3:4（900×1200）小红书竖屏战绩海报。

const POSTER_W = 900;
const POSTER_H = 1200;

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function pickLiveStatText(moduleId) {
  if (typeof document === 'undefined') return '';
  if (moduleId === 'threebody') {
    const era = document.querySelector('.tb-era-badge')?.textContent?.trim();
    if (era) return era;
  }
  if (moduleId === 'rocket') {
    const stage = document.querySelector('.rl-stage')?.textContent?.trim();
    if (stage) return stage.slice(0, 42);
  }
  if (
    moduleId === 'mcarlo' ||
    moduleId === 'polygonpi' ||
    moduleId === 'buffonpi' ||
    moduleId === 'collisionpi' ||
    moduleId === 'seriespi' ||
    moduleId === 'universe25'
  ) {
    const hud = document.querySelector('.pi-hud')?.textContent?.replace(/\s+/g, ' ').trim();
    if (hud) return hud.slice(0, 48);
  }
  return '';
}

/**
 * 找到当前最适合截图的主画布并生成 3:4 PNG DataURL。
 *
 * @param {{ moduleId: string, label: string, emoji: string, tagline?: string }} meta
 * @returns {{ dataUrl: string, filename: string, statText: string }}
 */
export function buildXhsPoster(meta) {
  const allCanvases = document.querySelectorAll('canvas');
  const srcCanvas =
    document.querySelector('canvas[data-record-target="true"]') ||
    allCanvases[allCanvases.length - 1] ||
    null;

  if (!srcCanvas || srcCanvas.width === 0 || srcCanvas.height === 0) {
    throw new Error('当前页面没有可出片的画布');
  }

  const out = document.createElement('canvas');
  out.width = POSTER_W;
  out.height = POSTER_H;
  const ctx = out.getContext('2d');

  // 1. 深空底色 + 氛围光晕
  ctx.fillStyle = '#0b0b10';
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  const g1 = ctx.createRadialGradient(140, 120, 10, 140, 120, 420);
  g1.addColorStop(0, 'rgba(124, 92, 255, 0.25)');
  g1.addColorStop(1, 'rgba(124, 92, 255, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  const g2 = ctx.createRadialGradient(780, 1060, 10, 780, 1060, 440);
  g2.addColorStop(0, 'rgba(255, 36, 66, 0.22)');
  g2.addColorStop(1, 'rgba(255, 36, 66, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  // 2. 顶部标签栏
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  roundRectPath(ctx, 48, 44, 240, 40, 20);
  ctx.fill();
  ctx.fillStyle = '#ff5b7c';
  ctx.beginPath();
  ctx.arc(72, 64, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText('混沌宇宙 · VIBECOSMOS', 88, 70);

  const now = new Date();
  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.font = '500 18px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(dateStr, POSTER_W - 48, 70);
  ctx.textAlign = 'left';

  // 3. 主视觉画布区域（cover 居中裁剪进圆角视窗）
  const frameX = 48;
  const frameY = 108;
  const frameW = POSTER_W - 96;
  const frameH = 770;

  ctx.save();
  roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
  ctx.clip();
  ctx.fillStyle = '#06070d';
  ctx.fillRect(frameX, frameY, frameW, frameH);

  const sw = srcCanvas.width;
  const sh = srcCanvas.height;
  const srcRatio = sw / sh;
  const dstRatio = frameW / frameH;
  let drawW = frameW;
  let drawH = frameH;
  let drawX = frameX;
  let drawY = frameY;
  if (srcRatio > dstRatio) {
    drawW = frameH * srcRatio;
    drawX = frameX - (drawW - frameW) / 2;
  } else {
    drawH = frameW / srcRatio;
    drawY = frameY - (drawH - frameH) / 2;
  }
  ctx.drawImage(srcCanvas, drawX, drawY, drawW, drawH);
  ctx.restore();

  // 画布玻璃边框
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
  ctx.stroke();

  // 4. 底部战绩与信息卡片
  const cardX = 48;
  const cardY = 906;
  const cardW = POSTER_W - 96;
  const cardH = 246;
  const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  cardGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  cardGrad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
  ctx.fillStyle = cardGrad;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.stroke();

  // 标题与 Emoji
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText(`${meta.emoji || '✨'} ${meta.label || '混沌宇宙'}`, cardX + 32, cardY + 68);

  // 实时战绩或副标题
  const statText = pickLiveStatText(meta.moduleId);
  const line2 = statText || meta.tagline || '指尖探索宇宙混沌与科学之美';
  ctx.fillStyle = '#ff8fa3';
  ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText(line2.slice(0, 34), cardX + 32, cardY + 122);

  // 分隔线 + 底部引导语
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.beginPath();
  ctx.moveTo(cardX + 32, cardY + 162);
  ctx.lineTo(cardX + cardW - 32, cardY + 162);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
  ctx.font = '500 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillText('在参数面板复制「宇宙口令」即可复现同款视角', cardX + 32, cardY + 206);

  return {
    dataUrl: out.toDataURL('image/png'),
    filename: `chaoscosmos-${meta.moduleId}-poster-${Date.now()}.png`,
    statText: line2,
  };
}
