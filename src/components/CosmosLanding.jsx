import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { attachMouseDragScroll } from '../utils/dragScroll.js';

// Module preview cards rendered in the home-page carousel. Each card
// shows the module's emoji + label + a one-liner description; tapping
// (or pressing Enter while focused) activates the corresponding module
// via onSelect. The carousel uses CSS scroll-snap so touch / trackpad /
// mouse drag all swipe naturally between cards.
const MODULE_CARDS = [
  { id: 'threebody',    label: '三体混沌', emoji: '🪐', badge: '🔥 爆款', desc: '三颗恒星在引力下跳混沌之舞' },
  { id: 'solar',        label: '太阳系',   emoji: '🌌', badge: '📸 出片', desc: '行星公转与剖切视角' },
  { id: 'rocket',       label: '火箭评估', emoji: '🚀', badge: '🎮 挑战', desc: '从中国四大发射场评估任务' },
  { id: 'queqiao',      label: '鹊桥中继', emoji: '🌙', badge: '🛰️ 科普', desc: '嫦娥四号与月球轨道' },
  { id: 'interstellar', label: '星际穿越', emoji: '🕳️', badge: '📸 出片', desc: '黑洞与虫洞的视觉化' },
  { id: 'mcarlo',       label: '蒙特卡洛 π', emoji: '🎯', badge: '🎲 直观', desc: '随机投点估算圆周率' },
  { id: 'polygonpi',    label: '割圆求 π', emoji: '📐', badge: '✨ 经典', desc: '刘徽割圆术,多边形逼近圆周率' },
  { id: 'buffonpi',     label: '蒲丰投针', emoji: '📍', badge: '🎯 概率', desc: '平行线随机投针，几何概率求 π' },
  { id: 'collisionpi',  label: '碰撞求 π', emoji: '💥', badge: '🔥 震撼', desc: '质量比 100^k:1 弹性碰撞数出 π' },
  { id: 'seriespi',     label: '级数求 π', emoji: '🌀', badge: '⚡ 竞速', desc: '莱布尼茨 vs 尼拉坎塔 vs 拉马努金' },
  { id: 'universe25',   label: '25号宇宙', emoji: '🐭', badge: '🧪 社科', desc: '卡尔霍恩行为沉沦与种群崩溃模拟' },
  { id: 'tools',        label: '科学工具', emoji: '🧰', badge: '🧪 实测', desc: '12 个生活科学工具：护肤 / 饮食 / 感官 / 实验' },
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
  const railRef = useRef(null);
  const [cardIndex, setCardIndex] = useState(0);

  useEffect(() => {
    if (active !== 'landing') return;
    return attachMouseDragScroll(railRef.current, { wheelHorizontal: true });
  }, [active]);

  const scrollToCard = (idx) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(MODULE_CARDS.length - 1, idx));
    const cards = rail.querySelectorAll('[data-landing-card]');
    const target = cards[clamped];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setCardIndex(clamped);
    }
  };

  const onRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const center = rail.scrollLeft + rail.clientWidth / 2;
    const cards = rail.querySelectorAll('[data-landing-card]');
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(cardCenter - center);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    setCardIndex(best);
  };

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

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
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

    // 1. 程序化混沌星核（GLSL 流动等离子脉络 + 菲涅耳边缘光）
    const planetGeo = new THREE.SphereGeometry(1.18, 64, 48);
    const planetMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        float swirl(vec3 p, float t) {
          float v = 0.0;
          v += sin(p.x * 3.1 + t * 0.7 + sin(p.y * 2.7 - t * 0.5));
          v += cos(p.y * 3.7 - t * 0.6 + sin(p.z * 3.3 + t * 0.8)) * 0.8;
          v += sin(p.z * 4.3 + t * 0.9 + cos(p.x * 2.9 - t * 0.4)) * 0.6;
          return v / 2.4;
        }

        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.4);

          float n1 = swirl(vLocalPos, uTime);
          float n2 = swirl(vLocalPos * 1.9 + vec3(1.7, -0.9, 2.3), -uTime * 1.15);
          float plasma = smoothstep(-0.2, 0.85, n1 * 0.6 + n2 * 0.4);

          vec3 baseCol = vec3(0.045, 0.04, 0.10);
          vec3 violet  = vec3(0.48, 0.34, 1.00);
          vec3 crimson = vec3(1.00, 0.14, 0.28);
          vec3 cyan    = vec3(0.22, 0.88, 1.00);

          vec3 col = mix(baseCol, violet, plasma * 0.75);
          col = mix(col, crimson, smoothstep(0.45, 0.95, plasma));
          col += cyan * fresnel * 0.85;
          col += crimson * pow(fresnel, 1.4) * 0.65;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const planet = new THREE.Mesh(planetGeo, planetMat);
    scene.add(planet);

    // 2. 外层大气菲涅耳光晕
    const atmoGeo = new THREE.SphereGeometry(1.42, 48, 32);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = pow(clamp(0.72 - dot(vNormal, vViewDir), 0.0, 1.0), 2.8);
          float pulse = 0.88 + 0.12 * sin(uTime * 1.8);
          vec3 col = mix(vec3(1.0, 0.22, 0.42), vec3(0.22, 0.88, 1.0), 0.35);
          gl_FragColor = vec4(col * rim * pulse * 1.4, rim * 0.65);
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmo);

    // 3. 三道立体陀螺仪轨道环 + 绕行发光伴星（呼应三体与深空主题）
    const cosmosGroup = new THREE.Group();
    scene.add(cosmosGroup);

    const gyroSpecs = [
      { r: 1.85, tube: 0.013, color: 0xff5b7c, tiltX: Math.PI / 2.6, tiltZ: 0.25, speed: 0.55 },
      { r: 2.18, tube: 0.010, color: 0x7c5cff, tiltX: Math.PI / 3.2, tiltZ: -0.55, speed: -0.42 },
      { r: 2.50, tube: 0.008, color: 0x39e0ff, tiltX: Math.PI / 1.9, tiltZ: 0.80, speed: 0.33 },
    ];
    const gyroRings = gyroSpecs.map((spec) => {
      const holder = new THREE.Group();
      holder.rotation.x = spec.tiltX;
      holder.rotation.z = spec.tiltZ;

      const tGeo = new THREE.TorusGeometry(spec.r, spec.tube, 12, 128);
      const tMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const torus = new THREE.Mesh(tGeo, tMat);
      holder.add(torus);

      const orbGeo = new THREE.SphereGeometry(0.065, 16, 12);
      const orbMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(spec.r, 0, 0);
      holder.add(orb);

      const haloGeo = new THREE.SphereGeometry(0.14, 12, 10);
      const haloMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      orb.add(halo);

      cosmosGroup.add(holder);
      return { holder, torus, orb, halo, spec, tGeo, tMat, orbGeo, orbMat, haloGeo, haloMat };
    });

    // 4. 旋臂星云尘埃盘（双旋臂彩色微粒）
    const NEBULA_COUNT = 750;
    const nebPos = new Float32Array(NEBULA_COUNT * 3);
    const nebCol = new Float32Array(NEBULA_COUNT * 3);
    const c1 = new THREE.Color(0xff2442);
    const c2 = new THREE.Color(0x7c5cff);
    const c3 = new THREE.Color(0x39e0ff);
    for (let i = 0; i < NEBULA_COUNT; i++) {
      const arm = i % 2;
      const dist = 1.45 + Math.pow(Math.random(), 1.3) * 2.8;
      const angle = dist * 1.4 + arm * Math.PI + (Math.random() - 0.5) * 0.65;
      nebPos[i * 3 + 0] = Math.cos(angle) * dist;
      nebPos[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
      nebPos[i * 3 + 2] = Math.sin(angle) * dist;
      const mixT = (dist - 1.45) / 2.8;
      const col = mixT < 0.5 ? c1.clone().lerp(c2, mixT * 2) : c2.clone().lerp(c3, (mixT - 0.5) * 2);
      nebCol[i * 3 + 0] = col.r;
      nebCol[i * 3 + 1] = col.g;
      nebCol[i * 3 + 2] = col.b;
    }
    const nebGeo = new THREE.BufferGeometry();
    nebGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
    nebGeo.setAttribute('color', new THREE.BufferAttribute(nebCol, 3));
    const nebMat = new THREE.PointsMaterial({
      size: 0.11,
      sizeAttenuation: true,
      map: softStarTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nebula = new THREE.Points(nebGeo, nebMat);
    nebula.rotation.x = 0.45;
    cosmosGroup.add(nebula);

    // 指针视差与拖拽交互：轻推星球与星空视角，松手后保留惯性偏移
    let dragActive = false;
    let lastX = 0;
    let lastY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;

    const canvasEl = renderer.domElement;
    const onPointerDown = (e) => {
      dragActive = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (dragActive) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetOffsetY += dx * 0.005;
        targetOffsetX = Math.max(-0.8, Math.min(0.8, targetOffsetX + dy * 0.005));
      } else {
        // 桌面悬停轻微视差
        const nx = (e.clientX / Math.max(1, el.clientWidth)) - 0.5;
        const ny = (e.clientY / Math.max(1, el.clientHeight)) - 0.5;
        camera.position.x += (nx * 0.45 - camera.position.x) * 0.05;
        camera.position.y += (-ny * 0.35 - camera.position.y) * 0.05;
      }
    };
    const onPointerUp = () => { dragActive = false; };
    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      if (document.hidden) {
        raf = 0;
        return;
      }
      const t = (now - start) / 1000;
      offsetX += (targetOffsetX - offsetX) * 0.08;
      offsetY += (targetOffsetY - offsetY) * 0.08;
      planetMat.uniforms.uTime.value = t;
      atmoMat.uniforms.uTime.value = t;
      planet.rotation.y = t * 0.22 + offsetY;
      planet.rotation.x = t * 0.08 + offsetX;
      cosmosGroup.rotation.y = offsetY * 0.7;
      cosmosGroup.rotation.x = offsetX * 0.7;
      nebula.rotation.y = t * 0.09;
      for (const gr of gyroRings) {
        gr.torus.rotation.z = t * gr.spec.speed;
        const a = t * gr.spec.speed * 1.4;
        gr.orb.position.set(Math.cos(a) * gr.spec.r, Math.sin(a) * gr.spec.r, 0);
      }
      // 每层转速略不同,叠加出"星空缓缓飘移"的感觉
      starLayers[0].points.rotation.y = t * 0.015 + offsetY * 0.2;
      starLayers[1].points.rotation.y = t * 0.025 + offsetY * 0.35;
      starLayers[2].points.rotation.x = t * 0.018 + offsetX * 0.25;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onVisibility = () => {
      if (!document.hidden && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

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
      document.removeEventListener('visibilitychange', onVisibility);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      el.removeChild(renderer.domElement);
      renderer.dispose();
      planetGeo.dispose();
      planetMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      nebGeo.dispose();
      nebMat.dispose();
      for (const gr of gyroRings) {
        gr.tGeo.dispose();
        gr.tMat.dispose();
        gr.orbGeo.dispose();
        gr.orbMat.dispose();
        gr.haloGeo.dispose();
        gr.haloMat.dispose();
      }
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
          拖拽旋转星空 · 左右滑动浏览模块，点击进入
        </p>
        <button
          type="button"
          onClick={() => onSelect('tools')}
          className="pointer-events-auto mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel text-[11px] text-white/85 hover:text-white hover:border-xhs-pink/60 active:scale-95 transition"
        >
          <span>🧪</span>
          <span>直达生活科学工具：早C晚A / 厨房 / 日照 / 感官</span>
          <span className="text-xhs-pink">→</span>
        </button>
      </div>
      {/* Bottom swipeable carousel. CSS scroll-snap handles touch swipe,
          trackpad horizontal scroll, and mouse-wheel horizontal scroll
          uniformly — no custom JS needed. `scrollbar-hide` removes the
          native scrollbar so the carousel reads as a clean pager. The
          carousel sits above the desktop bottom-nav (which lives at
          bottom-3) so it never overlaps the global navigation. */}
      <div className="absolute bottom-20 md:bottom-24 left-0 right-0 z-10">
        <div
          ref={railRef}
          onScroll={onRailScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 px-4 pb-3 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {/* Left spacer so the first card can snap to center, not the
              very edge. Half a card-width feels right. */}
          <div className="flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]" aria-hidden />
          {MODULE_CARDS.map((m, index) => (
            <button
              key={m.id}
              data-landing-card="true"
              onClick={() => onSelect(m.id)}
              className="landing-card group snap-center flex-none w-64 md:w-72 p-5 text-left focus:outline-none"
              aria-label={`进入${m.label}模块`}
            >
              <span className="landing-card-orb" aria-hidden="true" />
              <div className="relative flex items-start justify-between">
                <span className="landing-emoji text-4xl leading-none">{m.emoji}</span>
                <div className="flex items-center gap-1.5">
                  {m.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-white/80">
                      {m.badge}
                    </span>
                  )}
                  <span className="landing-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </div>
              <div className="relative font-bold text-white text-base mt-4">{m.label}</div>
              <div className="relative text-xs text-white/60 mt-1.5 leading-relaxed min-h-[2.8em]">{m.desc}</div>
              <div className="relative mt-4 flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-wide text-white/45 group-hover:text-white/90">点击进入</span>
                <span className="landing-arrow" aria-hidden="true">→</span>
              </div>
            </button>
          ))}
          <div className="flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]" aria-hidden />
        </div>
        {/* Desktop prev / next buttons */}
        <button
          type="button"
          onClick={() => scrollToCard(cardIndex - 1)}
          disabled={cardIndex === 0}
          aria-label="上一个模块"
          className="hidden md:flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full glass-panel text-white/80 hover:text-white disabled:opacity-25 disabled:pointer-events-none active:scale-95 transition"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scrollToCard(cardIndex + 1)}
          disabled={cardIndex === MODULE_CARDS.length - 1}
          aria-label="下一个模块"
          className="hidden md:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full glass-panel text-white/80 hover:text-white disabled:opacity-25 disabled:pointer-events-none active:scale-95 transition"
        >
          ›
        </button>
        {/* Edge fades — hint that there's more to swipe to. Pure CSS,
            doesn't intercept pointer events. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/40 to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/40 to-transparent" aria-hidden />
        {/* Carousel dot indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-1" aria-label="模块轮播指示器">
          {MODULE_CARDS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`切换到${m.label}`}
              aria-current={cardIndex === idx ? 'true' : undefined}
              className={
                'h-1.5 rounded-full transition-all duration-200 ' +
                (cardIndex === idx ? 'w-5 bg-xhs-pink' : 'w-1.5 bg-white/25 hover:bg-white/45')
              }
            />
          ))}
        </div>
      </div>
      {/* Hide native scrollbar via global rule (can't be done inline). */}
      <style>{`.scroll-smooth::-webkit-scrollbar{display:none;}`}</style>
    </div>
  );
}
