import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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
    <div className="relative w-full h-full">
      <div ref={mountRef} className="absolute inset-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="glass-panel px-6 py-4 text-center max-w-[80vw] pointer-events-auto">
          <div className="text-xs tracking-widest text-xhs-pink mb-1">
            vibecoding · 宇宙混沌
          </div>
          <h1 className="text-2xl font-bold leading-tight">
            让每个人都能<span className="text-xhs-red">指尖探索</span>宇宙
          </h1>
          <p className="text-xs text-white/70 mt-2">
            骨架就绪 · 即将开放 4 大深空模块
          </p>
        </div>
      </div>
    </div>
  );
}
