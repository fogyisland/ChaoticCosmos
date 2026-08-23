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
];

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
    scene.background = new THREE.Color('#0b0b10');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    // 星点背景
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 30 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
      }),
    );
    scene.add(stars);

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
      stars.rotation.y = t * 0.02;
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
      starGeo.dispose();
      stars.material.dispose();
      ringGeo.dispose();
      ringMat.dispose();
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
