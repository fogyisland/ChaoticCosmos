import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Module preview cards rendered in the home-page carousel. Each card
// shows the module's emoji + label + a one-liner description; tapping
// (or pressing Enter while focused) activates the corresponding module
// via onSelect. The carousel uses CSS scroll-snap so touch / trackpad /
// mouse drag all swipe naturally between cards.
const MODULE_CARDS = [
  { id: 'threebody',    label: '三体混沌', emoji: '🪐', desc: '三颗恒星在引力下跳混沌之舞' },
  { id: 'solar',        label: '太阳系',   emoji: '🌌', desc: '行星公转与剖切视角' },
  { id: 'rocket',       label: '火箭评估', emoji: '🚀', desc: '从中国四大发射场评估任务' },
  { id: 'queqiao',      label: '鹊桥中继', emoji: '🌙', desc: '嫦娥四号与月球轨道' },
  { id: 'interstellar', label: '星际穿越', emoji: '🕳️', desc: '黑洞与虫洞的视觉化' },
  { id: 'mcarlo',       label: '蒙特卡洛 π', emoji: '🎯', desc: '随机投点估算圆周率' },
  { id: 'polygonpi',    label: '割圆求 π', emoji: '📐', desc: '刘徽割圆术,多边形逼近圆周率' },
];

// 软圆 sprite 贴图 —— 32×32 radial gradient,中心 1.0 → 边缘 0.0。
// 给所有星点共用一份,这样无论 sizeAttenuation 怎么调,星点都是
// 软圆,不再是硬件 pixel 的硬方块。之前 2000 颗 1×1 白点 = 噪声,
// 现在 3 层不同 size/alpha 的星点 = 真正的星空。
function makeSoftStarTexture() {
  const SIZE = 32;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 0, SIZE / 2, SIZE / 2, SIZE / 2);
  grad.addColorStop(0,   'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.6)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.15)');
  grad.addColorStop(1,   'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SIZE, SIZE);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// 在球壳上均匀撒点 —— r * cbrt(rand) 让径向密度均匀(否则球壳
// 上点会聚集在 r 较大处)
function sampleSpherePoint(r) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  return [
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi),
  ];
}

/**
 * 临时占位的「首页」视图：
 * 渲染一个深空 + 旋转星体的 Hello cosmos，作为环境骨架验证。
 * 4 个模块就位后会替换为各自的 Three.js 场景。
 */
export default function CosmosLanding({ active, onSelect }) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (active !== 'landing') return;
    const el = mountRef.current;
    if (!el) return;

    const width = el.clientWidth;
    const height = el.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#04050f');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    // 星点背景 —— 三层不同 size/alpha/颜色:
    //   · 微星 320 颗,size 0.08,白色偏暗 alpha 0.7
    //   · 中星 110 颗,size 0.18,色温变化 + alpha 0.9
    //   · 亮星 20 颗,size 0.32,带 halo 边光 + alpha 1.0
    // 共享一个软圆 sprite 贴图,不再像之前 2000 颗单像素硬方块。
    //
    // 用 AdditiveBlending 而不是默认 NormalBlending —— 黑底上加法混合
    // 等于"在背景上累加亮度",每颗星都贡献明确的 rgb 增量,不会出现
    // "在边缘被透明截断的硬方块"(那是 fillRect 1×1 的问题,跟混合
    // 方式无关)。配合 vertexColors 实现白/黄/蓝白星温。
    const softStarTex = makeSoftStarTexture();
    const starLayers = [];
    const layerSpecs = [
      { count: 320, radius: 32, size: 0.08, alpha: 0.70, colorJitter: false },
      { count: 110, radius: 32, size: 0.18, alpha: 0.90, colorJitter: true  },
      { count:  20, radius: 32, size: 0.32, alpha: 1.00, colorJitter: true  },
    ];
    for (const spec of layerSpecs) {
      const positions = new Float32Array(spec.count * 3);
      const colors = new Float32Array(spec.count * 3);
      for (let i = 0; i < spec.count; i++) {
        const [x, y, z] = sampleSpherePoint(spec.radius);
        positions[i * 3 + 0] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        let r = 1, g = 1, b = 1;
        if (spec.colorJitter) {
          const hue = Math.random();
          if (hue < 0.65) { r = 1; g = 1; b = 1; }                 // 白
          else if (hue < 0.85) { r = 1; g = 0.92; b = 0.75; }       // 黄
          else { r = 0.85; g = 0.78; b = 1; }                       // 蓝白
        }
        colors[i * 3 + 0] = r;
        colors[i * 3 + 1] = g;
        colors[i * 3 + 2] = b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: spec.size,
        sizeAttenuation: true,
        map: softStarTex,
        vertexColors: true,
        transparent: true,
        opacity: spec.alpha,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);
      starLayers.push({ points, mat, spec });
    }

    // 主星球（带 emissive 边缘）
    const planetGeo = new THREE.IcosahedronGeometry(1.4, 4);
    const planetMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a26,
      emissive: 0xff2442,
      emissiveIntensity: 0.18,
      roughness: 0.4,
      metalness: 0.1,
    });
    const planet = new THREE.Mesh(planetGeo, planetMat);
    scene.add(planet);

    // 红粉光辉
    const ringGeo = new THREE.RingGeometry(1.55, 2.1, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff5b7c,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.5;
    scene.add(ring);

    const ambient = new THREE.AmbientLight(0x404060, 0.6);
    const point = new THREE.PointLight(0xff5b7c, 1.4, 20);
    point.position.set(3, 2, 4);
    scene.add(ambient, point);

    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      planet.rotation.y = t * 0.3;
      planet.rotation.x = t * 0.1;
      // 每层转速略不同,叠加出"星空缓缓飘移"的感觉
      starLayers[0].points.rotation.y = t * 0.015;
      starLayers[1].points.rotation.y = t * 0.025;
      starLayers[2].points.rotation.x = t * 0.018;
      ring.rotation.z = t * 0.05;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // 自适应
    const onResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      el.removeChild(renderer.domElement);
      renderer.dispose();
      planetGeo.dispose();
      planetMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      for (const layer of starLayers) {
        layer.points.geometry.dispose();
        layer.mat.dispose();
      }
      softStarTex.dispose();
    };
  }, [active]);

  if (active !== 'landing') return null;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div ref={mountRef} className="absolute inset-0" />
      {/* Top eyebrow + headline. Pointer-events disabled so the 3D canvas
          underneath still receives drag/zoom gestures that fall in this
          region (otherwise the text blocks them). */}
      <div className="absolute top-16 left-0 right-0 text-center pointer-events-none px-4">
        <div className="text-xs tracking-widest text-xhs-pink mb-1">
          vibecoding · 宇宙混沌
        </div>
        <h1 className="text-2xl font-bold leading-tight">
          让每个人都能<span className="text-xhs-red">指尖探索</span>宇宙
        </h1>
        <p className="text-xs text-white/65 mt-2">
          左右滑动浏览模块，点击进入
        </p>
      </div>
      {/* Bottom swipeable carousel. CSS scroll-snap handles touch swipe,
          trackpad horizontal scroll, and mouse-wheel horizontal scroll
          uniformly — no custom JS needed. `scrollbar-hide` removes the
          native scrollbar so the carousel reads as a clean pager. The
          carousel sits above the desktop bottom-nav (which lives at
          bottom-3) so it never overlaps the global navigation. */}
      <div className="absolute bottom-20 md:bottom-24 left-0 right-0 z-10">
        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 px-4 pb-3 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {/* Left spacer so the first card can snap to center, not the
              very edge. Half a card-width feels right. */}
          <div className="flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]" aria-hidden />
          {MODULE_CARDS.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelect(m.id)}
              className="snap-center flex-none w-64 md:w-72 glass-panel p-4 text-left hover:bg-white/10 active:scale-[0.97] transition focus:outline-none focus:ring-2 focus:ring-xhs-pink/60"
              aria-label={`进入${m.label}模块`}
            >
              <div className="text-3xl mb-2 leading-none">{m.emoji}</div>
              <div className="font-semibold text-white text-sm">{m.label}</div>
              <div className="text-xs text-white/70 mt-1.5 leading-relaxed">{m.desc}</div>
              <div className="text-[11px] text-xhs-pink mt-3 tracking-wide">点击进入 →</div>
            </button>
          ))}
          <div className="flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]" aria-hidden />
        </div>
        {/* Edge fades — hint that there's more to swipe to. Pure CSS,
            doesn't intercept pointer events. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/40 to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/40 to-transparent" aria-hidden />
      </div>
      {/* Hide native scrollbar via global rule (can't be done inline). */}
      <style>{`.scroll-smooth::-webkit-scrollbar{display:none;}`}</style>
    </div>
  );
}
