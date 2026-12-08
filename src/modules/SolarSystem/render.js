// vibecomos/src/modules/SolarSystem/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { createNameSprite, colorToHex } from '../_shared/nameSprite.js';
import { createPlanetTexture, createSunTexture, createMoonTexture } from './planetTextures.js';
import { PLANETS } from './orbits.js';
import { orbitalState } from '../../utils/kepler.js';

// Asteroid belt sits between Mars (a=3.0) and Jupiter (a=4.6); the real
// asteroid belt spans ~2.1..3.3 AU. We pick 3.3..4.3 to put it visually
// between the two planets in our compressed scale.
const ASTEROID_BELT = {
  innerR: 3.3,
  outerR: 4.3,
  height: 0.18,
  count: 4500,
};

// The main asteroid belt isn't a uniform cloud — it's clustered into 4
// prominent collisional families formed ~1 Gyr ago by parent-body
// breakups. Real breakdown of large families:
const ASTEROID_FAMILIES = [
  { innerR: 3.30, outerR: 3.55, count: 1100 },  // Flora
  { innerR: 3.55, outerR: 3.85, count: 1300 },  // Koronis (largest by mass)
  { innerR: 3.85, outerR: 4.10, count: 900  },  // Eos
  { innerR: 4.10, outerR: 4.30, count: 800  },  // Themis
];

// Asteroid taxonomy matches reality: 75% C-type (carbonaceous, dark),
// 20% S-type (siliceous, brighter tan), 5% M-type (metallic). Sampled
// per particle so the belt reads as individual rocks, not a uniform haze.
const ASTEROID_TYPES = [
  { weight: 0.75, color: 0x5a4a3a },  // C-type
  { weight: 0.20, color: 0xb09878 },  // S-type
  { weight: 0.05, color: 0x707070 },  // M-type
];

function pickAsteroidType() {
  const r = Math.random();
  let acc = 0;
  for (const t of ASTEROID_TYPES) {
    acc += t.weight;
    if (r < acc) return t;
  }
  return ASTEROID_TYPES[0];
}

// Named belt bodies — Ceres (940 km, the only dwarf planet in the inner
// solar system), Vesta (525 km, the brightest visible), Pallas (512 km,
// notable for its 34° orbital inclination). Drawn as low-poly spheres so
// they read as individuals at high zoom; each orbits individually with
// its real period so the motion feels right at any zoom level.
const NAMED_ASTEROIDS = [
  { name: '谷神星', radius: 0.060, color: 0x9a9088, orbitR: 3.55, periodYears: 4.6 },
  { name: '灶神星', radius: 0.040, color: 0xc0a890, orbitR: 3.37, periodYears: 3.63 },
  { name: '智神星', radius: 0.030, color: 0x807065, orbitR: 3.65, periodYears: 4.62 },
];

// Kuiper belt sits beyond Neptune (a=9.0), spanning ~30..50 AU in
// reality. We compress to 10..13 in scene units.
const KUIPER_BELT = {
  innerR: 10.0,
  outerR: 13.0,
  height: 0.5,
  count: 6000,
};

const STARFIELD = { count: 5000, innerR: 60, outerR: 140 };

// Moon phase shader. The Sun is the point light at the scene origin, so
// the direction toward it is simply -worldPosition. Because the normal and
// sun direction are both in world space, the illuminated fraction actually
// visible from the camera (the phase) follows without any extra uniform.
const MOON_PHASE_VERT = `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const MOON_PHASE_FRAG = `
  uniform sampler2D uMap;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(-vWorldPos);
    float ndl = dot(N, L);
    float day = smoothstep(-0.10, 0.14, ndl);
    vec3 base = texture2D(uMap, vUv).rgb;
    vec3 lit = base * (0.10 + 0.90 * day);
    vec3 earthshine = base * vec3(0.10, 0.13, 0.20) * (1.0 - day);
    float terminator = exp(-pow(ndl * 7.0, 2.0)) * 0.18;
    gl_FragColor = vec4(lit + earthshine + vec3(1.0, 0.72, 0.42) * terminator, 1.0);
  }
`;

// Atmospheric limb glow: a slightly larger BackSide shell with additive
// blending. Fresnel concentrates the glow at the rim; the day/night term
// keeps the night limb dark, which reads as scattering rather than a flat
// halo. No clipping planes — the shell is an optical effect, not a solid.
const ATMO_VERT = `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const ATMO_FRAG = `
  uniform vec3 uColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(-vWorldPos);
    float rim = pow(1.0 - abs(dot(N, V)), 2.2);
    float day = smoothstep(-0.35, 0.45, dot(N, L));
    float alpha = rim * (0.18 + 0.82 * day) * 0.55;
    gl_FragColor = vec4(uColor * rim * (0.5 + 0.5 * day), alpha);
  }
`;

export function createSolarSystemRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  // Initial pose; the ViewManager will lerp to whatever the user picks.
  // The previous default (0,18,30) put the ecliptic at a steep tilt, so the
  // orbits appeared as nested ellipses — what users saw as "the planets
  // forming a clock face not aligned with the screen". The new default
  // (0,24,4) is nearly straight-down with a small Z offset so the
  // ecliptic reads as a near-flat disc on the screen (≈1.6% compression)
  // while keeping a touch of 3D depth.
  const aspect = Math.max(0.5, el.clientWidth / Math.max(1, el.clientHeight));
  const globalY = aspect < 1 ? Math.min(46, 30 / Math.max(0.62, aspect)) : 30;
  const globalZ = aspect < 1 ? 10 : 8;
  const INITIAL_POS = new THREE.Vector3(0, globalY, globalZ);
  const INITIAL_TARGET = new THREE.Vector3(0, 0, 0);
  camera.position.copy(INITIAL_POS);
  const host = createSceneHost(el, scene, camera, () => {});

  // Sun is the only light source — no ambient so planets cast proper
  // day/night terminators. Weak hemispheric ambient so the dark side is
  // not pitch-black (it adds depth perception).
  //
  // Sun surface gets its own procedural texture (granulation, sunspots,
  // limb darkening) — a plain yellow ball reads as "default sphere",
  // which is the most boring thing in the scene. The texture provides
  // all the visual detail; MeshBasicMaterial stays correct because the
  // Sun shouldn't be lit by its own light.
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 48, 32),
    new THREE.MeshBasicMaterial({ map: createSunTexture() }),
  );
  scene.add(sun);

  const sunLight = new THREE.PointLight(0xffffff, 2.0, 0, 0);
  sun.add(sunLight);
  scene.add(new THREE.AmbientLight(0x404060, 0.18));

  // Orbit rings — three renderings live side-by-side per planet so the user
  // can switch between them without rebuilding geometry:
  //   band  : a flat translucent RingGeometry strip. From above it shows
  //           a flat ellipse; from edge-on it collapses to a thin line.
  //   tube  : a thin 3D tube along the Kepler ellipse. Has visible
  //           thickness from any viewing angle — even edge-on reads as a
  //           slim ring of color. Replaces what used to be a LineLoop
  //           (1-px WebGL line that vanished at oblique angles).
  //   none  : the orbit marker is hidden entirely.
  // Default mode is "tube" — gives a clear orbit trace without occluding
  // planets the way the band does.
  const orbitBands = [];
  const orbitTubes = [];
  PLANETS.forEach((p) => {
    // band: a wide thin RingGeometry, rotated to the ecliptic plane
    const band = new THREE.Mesh(
      new THREE.RingGeometry(p.a * (1 - p.e) - 0.035, p.a * (1 + p.e) + 0.035, 96),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide, transparent: true, opacity: 0.30 }),
    );
    band.rotation.x = -Math.PI / 2;
    band.visible = false;
    scene.add(band);
    orbitBands.push(band);

    // tube: a thin 3D TubeGeometry swept along the Kepler ellipse.
    // We extend THREE.Curve so TubeGeometry can sample points exactly on
    // the ellipse — CatmullRomCurve3 would smooth the points and drift
    // off the true orbit path. 6 radial segments + radius 0.018 keeps the
    // tube readable as a "line" from above but always has visible depth.
    class KeplerCurve extends THREE.Curve {
      constructor(a, e) { super(); this.a = a; this.e = e; }
      getPoint(t, target = new THREE.Vector3()) {
        const E = t * Math.PI * 2;
        const x = this.a * (Math.cos(E) - this.e);
        const y = this.a * Math.sqrt(1 - this.e * this.e) * Math.sin(E);
        return target.set(x, 0, y);
      }
    }
    const curve = new KeplerCurve(p.a, p.e);
    const tubeRadius = 0.024 + p.a * 0.003;
    const tubeGeo = new THREE.TubeGeometry(curve, 128, tubeRadius, 6, true);
    const tube = new THREE.Mesh(
      tubeGeo,
      new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.85 }),
    );
    tube.visible = true;
    scene.add(tube);
    orbitTubes.push(tube);
  });

  // Reference wireframe sphere and ecliptic grid give spatial context
  // when zoomed out.
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(11, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.10 }),
  );
  scene.add(celestialSphere);

  const grid = new THREE.GridHelper(20, 20, 0x444466, 0x222244);
  grid.material.opacity = 0.18;
  grid.material.transparent = true;
  scene.add(grid);

  // -------- Asteroid belt ( between Mars and Jupiter ) --------
  // The belt has internal structure (families, taxonomy), so it gets its
  // own setup rather than reusing the generic createBeltPoints helper.
  // Wrapped in a Group so the named bodies co-rotate with the cloud.
  const asteroidGroup = new THREE.Group();
  const asteroidBelt = createRealisticAsteroidBelt(
    ASTEROID_FAMILIES, ASTEROID_BELT.height,
  );
  asteroidGroup.add(asteroidBelt);
  const namedAsteroidMeshes = NAMED_ASTEROIDS.map((a) =>
    makeNamedAsteroid(a.radius, a.color, a.name),
  );
  namedAsteroidMeshes.forEach((m) => asteroidGroup.add(m));
  scene.add(asteroidGroup);

  // -------- Kuiper belt ( beyond Neptune ) --------
  const kuiperBelt = createBeltPoints(
    KUIPER_BELT.count,
    KUIPER_BELT.innerR,
    KUIPER_BELT.outerR,
    KUIPER_BELT.height,
    new THREE.Color(0x9bb8d6),
    /* size */ 0.05,
    /* opacity */ 0.55,
  );
  scene.add(kuiperBelt);

  // -------- Background star field --------
  const stars = createStarfield(STARFIELD.count, STARFIELD.innerR, STARFIELD.outerR);
  scene.add(stars);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // global clipping plane (driven by the cutDepth slider for cross-section
  // visualisation). The previous default of 0.5 sat at z=0.5 — meaning
  // every planet orbiting past the +Z midline had its upper hemisphere
  // shaved off. That made Mercury/Venus/Earth/Mars/etc. visibly lose
  // their spherical shape as they crossed the cut. Default is now 0 so
  // the slider starts in "no clipping" state; users can drag into ± to
  // expose the planet interiors.
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1);

  // Per-planet tilt wrapper. Saturn additionally carries a multi-layer
  // ring group attached to its mesh so it rotates with the planet.
  //
  // Each planet uses a procedural canvas texture for its surface (see
  // planetTextures.js) — Jupiter gets strong horizontal bands + GRS,
  // Earth gets continents + polar caps, Mars gets ice caps, etc. The
  // material's `color` is white so the texture shows through at full
  // saturation. Roughness is per-planet: rocky worlds (0.85) read as
  // matte, gas/ice giants (0.6) read slightly more reflective.
  // Shared across every moon: one procedural surface map, one phase
  // material per moon (uniforms differ only by world position at runtime).
  const moonMap = createMoonTexture();
  const phaseMoons = [];
  const atmosphereShells = [];

  const planetWrappers = PLANETS.map((p) => {
    const wrapper = new THREE.Group();
    const tilt = (p.axialTiltDeg * Math.PI) / 180;
    wrapper.rotation.z = tilt;

    const surfaceMap = createPlanetTexture(p.id);
    // Higher segment count than the bare sphere because we now have
    // texture detail to preserve at oblique angles. 48×32 stays light
    // for small planets and gives Jupiter enough facets for its bands
    // to read smoothly.
    const isGiant = p.id === 'jupiter' || p.id === 'saturn' || p.id === 'uranus' || p.id === 'neptune';
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, isGiant ? 48 : 32, 24),
      new THREE.MeshStandardMaterial({
        map: surfaceMap,
        color: 0xffffff,
        roughness: isGiant ? 0.6 : 0.85,
        metalness: 0.0,
        clippingPlanes: [plane],
      }),
    );
    wrapper.add(mesh);

    // Atmospheric scattering shell — BackSide + additive so it only adds
    // light around the limb instead of occluding the surface.
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(p.color) } },
      vertexShader: ATMO_VERT,
      fragmentShader: ATMO_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
    const atmoShell = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius * 1.09, 32, 20),
      atmoMat,
    );
    atmoShell.visible = true;
    wrapper.add(atmoShell);
    atmosphereShells.push(atmoShell);

    // Thin axial indicator (pole-to-pole line through the planet)
    const axisGeo = new THREE.CylinderGeometry(0.005, 0.005, p.radius * 2.4, 6);
    const axisMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
    const axis = new THREE.Mesh(axisGeo, axisMat);
    wrapper.add(axis);

    // Saturn's rings — multiple RingGeometry layers with subtle radial
    // banding via canvas texture. Attached to the planet wrapper so they
    // co-rotate and tilt with the axial tilt.
    if (p.id === 'saturn') {
      const ringGroup = createSaturnRings(p.radius);
      wrapper.add(ringGroup);
    }

    // Moons — small spheres added to the wrapper so the wrapper's axial
    // tilt automatically rotates the moon orbit into the planet's
    // equatorial plane (Earth's tilt → Moon orbits equator; Uranus's
    // 97.77° tilt → moons orbit in that "rolled" plane). Position in
    // the orbit is updated each frame via orbitalState.
    const moonMeshes = (p.moons || []).map((m) => {
      const plainMat = new THREE.MeshStandardMaterial({
        color: m.color,
        roughness: 0.85,
        metalness: 0.0,
      });
      let material = plainMat;
      // Only Earth's Moon gets the full phase treatment — other satellites
      // are single-pixel specks at the default camera distance.
      if (m.name === '月球') {
        const phaseMat = new THREE.ShaderMaterial({
          uniforms: { uMap: { value: moonMap } },
          vertexShader: MOON_PHASE_VERT,
          fragmentShader: MOON_PHASE_FRAG,
        });
        phaseMoons.push({ mesh: null, plainMat, phaseMat });
        material = phaseMat;
      }
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(m.radius, 14, 10),
        material,
      );
      mesh.userData.moonData = m;
      if (m.name === '月球') phaseMoons[phaseMoons.length - 1].mesh = mesh;
      wrapper.add(mesh);
      return mesh;
    });

    scene.add(wrapper);
    return {
      wrapper,
      mesh,
      atmoShell,
      axis,
      axisGeo,
      axisMat,
      tilt,
      periodDays: p.rotationPeriodDays,
      id: p.id,
      name: p.name,
      a: p.a,
      moons: moonMeshes,
    };
  });

  // Planet name labels — CanvasTexture-based sprites positioned just above
  // each planet. Toggleable via the parameter panel. depthTest: false so
  // the labels stay readable when a planet is behind the sun or another
  // planet; depthWrite defaults to false so they don't z-fight.
  //
  // Scale 1.5×0.4: the previous 0.6×0.15 was so small at the default
  // global view (camera y=24) that the labels were effectively invisible
  // — a 0.15-tall label is ~0.75% of screen height. With the new scale
  // they're ~2.5% of screen height (roughly 18–20 px on a 768 px canvas),
  // legible without dominating.
  const planetNames = PLANETS.map((p) => {
    const sprite = createNameSprite(p.name, colorToHex(p.color));
    sprite.scale.set(1.5, 0.4, 1);
    sprite.visible = true;  // default ON
    scene.add(sprite);
    return sprite;
  });

  let showPlanetNames = true;
  function setShowPlanetNames(show) {
    showPlanetNames = !!show;
    planetNames.forEach((s) => { s.visible = showPlanetNames; });
  }

  let showMoonPhase = true;
  function setShowMoonPhase(show) {
    showMoonPhase = !!show;
    for (const entry of phaseMoons) {
      entry.mesh.material = showMoonPhase ? entry.phaseMat : entry.plainMat;
    }
  }

  let showAtmosphere = true;
  function setAtmosphere(show) {
    showAtmosphere = !!show;
    atmosphereShells.forEach((shell) => { shell.visible = showAtmosphere; });
  }

  host.renderer.localClippingEnabled = true;

  let cutDepth = 0;
  // setCutDepth makes the slider behave intuitively:
  //   d = 0  → no clipping (slider parked at the centre)
  //   d > 0  → clip the +z hemisphere above z = d (planet becomes a dome)
  //   d < 0  → clip the -z hemisphere below z = -d (planet becomes a dome)
  // A single THREE.Plane can only express one side at a time, so we
  // flip its normal for negative d. d=0 toggles the materials' clipping
  // planes off entirely — leaving the plane defined would still clip
  // at z=0, the exact problem that turned planets into half-disks.
  function setCutDepth(d) {
    cutDepth = d;
    if (d === 0) {
      planetWrappers.forEach((w) => { w.mesh.material.clippingPlanes = []; });
    } else if (d > 0) {
      plane.set(new THREE.Vector3(0, 0, -1), d);
      planetWrappers.forEach((w) => { w.mesh.material.clippingPlanes = [plane]; });
    } else {
      // d < 0: keep the side where z > -d (positive-z side of the cut)
      plane.set(new THREE.Vector3(0, 0, 1), -d);
      planetWrappers.forEach((w) => { w.mesh.material.clippingPlanes = [plane]; });
    }
  }

  // Toggle which orbit rendering is visible. We don't rebuild geometry
  // on switch — the band and tube variants were pre-built at scene setup
  // time, so this is just visibility flips.
  let orbitMode = 'tube';
  function setOrbitMode(mode) {
    if (mode !== 'tube' && mode !== 'band' && mode !== 'none') return;
    orbitMode = mode;
    const showBand = mode === 'band';
    const showTube = mode === 'tube';
    orbitBands.forEach((m) => { m.visible = showBand; });
    orbitTubes.forEach((t) => { t.visible = showTube; });
  }

  // ----- ViewManager: lerp camera toward a target pose -----
  // flyTo(name) sets a target; each frame we lerp camera.position and
  // the lookAt point toward it, then hand control back to OrbitControls
  // once we're close enough. Tracks planet positions for planet views.
  const viewMgr = createViewManager(camera, controls, INITIAL_POS, INITIAL_TARGET, () => lastPlanetPositions);

  let lastPlanetPositions = PLANETS.map((p) => [p.a, 0, 0]);
  let autoRotate = false;

  function render(positions, t = 0) {
    // Cache latest positions for the view manager's planet views.
    lastPlanetPositions = positions.map((q) => q.pos);
    const elapsedDays = t * 5;
    for (let i = 0; i < PLANETS.length; i++) {
      const p = positions[i].pos;
      const w = planetWrappers[i];
      w.wrapper.position.set(p[0], p[1], p[2]);
      w.mesh.rotation.y = (elapsedDays * 2 * Math.PI) / w.periodDays;
      // Float the name label just above the planet. Offset scales with the
      // planet's radius so labels sit at a consistent gap above big and
      // small planets alike.
      //
      // Always update the position regardless of visibility — otherwise
      // toggling showPlanetNames off→on would leave the sprite at the
      // last-known coords, and toggling on from a stale state (e.g. just
      // after switching planets in flyTo) would pop labels back to (0,0,0).
      // `w.radius` never existed on the wrapper object — using it made
      // the label Y coordinate NaN and silently hid every planet name.
      planetNames[i].position.set(p[0], p[1] + PLANETS[i].radius + 0.16, p[2]);
      // Moons orbit in the wrapper's local frame, so the axial tilt
      // automatically moves them into the planet's equatorial plane.
      // Position is set per-frame from each moon's hand-tuned period.
      for (let j = 0; j < w.moons.length; j++) {
        const m = w.moons[j];
        const md = m.userData.moonData;
        const [mx, my, mz] = orbitalState({ a: md.distance, e: 0, period: md.periodYears }, t);
        m.position.set(mx, my, mz);
      }
    }
    // Sun rotation — uniform approximation of the real Sun's differential
    // rotation (equator ~25 days, poles ~35 days). True differential
    // requires a custom vertex shader; a uniform spin still shows sunspots
    // drifting across the disc, which is what the eye is actually looking
    // for. Per-frame increment is constant (like the belts below) so it
    // keeps moving at any time-rate. ~17-sec period at 60fps is roughly
    // 5× real (27 days) — fast enough that the texture reads as alive,
    // slow enough not to blur the granulation.
    sun.rotation.y += 0.005;
    // Asteroid cloud spins slowly. Named bodies (Ceres/Vesta/Pallas) each
    // get their own orbital position so they don't sweep in lockstep with
    // the cloud — the visual reads as "individual rocks in the belt".
    asteroidGroup.rotation.y += 0.0006;
    for (let i = 0; i < NAMED_ASTEROIDS.length; i++) {
      const a = NAMED_ASTEROIDS[i];
      const [x, , z] = orbitalState({ a: a.orbitR, e: 0, period: a.periodYears }, t);
      namedAsteroidMeshes[i].position.set(x, 0, z);
    }
    kuiperBelt.rotation.y += 0.0003;
    if (autoRotate) controls.autoRotate = true;
    controls.update();
    viewMgr.update(1 / 60);
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    planetWrappers.forEach((w) => {
      w.mesh.geometry.dispose();
      w.mesh.material.dispose();
      w.axisGeo.dispose();
      w.axisMat.dispose();
      // Saturn rings cleanup is handled by walking the wrapper children
      disposeGroup(w.wrapper);
    });
    sun.geometry.dispose();
    sun.material.map?.dispose();
    sun.material.dispose();
    // Name sprites own a CanvasTexture on material.map — disposeGroup never
    // sees them because they are added directly to the scene.
    planetNames.forEach((sprite) => {
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    });
    orbitBands.forEach((r) => { r.geometry.dispose(); r.material.dispose(); });
    orbitTubes.forEach((t) => { t.geometry.dispose(); t.material.dispose(); });
    celestialSphere.geometry.dispose();
    celestialSphere.material.dispose();
    grid.geometry.dispose();
    grid.material.dispose();
    asteroidBelt.geometry.dispose();
    asteroidBelt.material.dispose();
    namedAsteroidMeshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    kuiperBelt.geometry.dispose();
    kuiperBelt.material.dispose();
    stars.geometry.dispose();
    stars.material.dispose();
    // ShaderMaterial uniforms (moonMap) are not traversed by disposeGroup,
    // and the inactive plain material is not attached to any mesh.
    phaseMoons.forEach(({ plainMat, phaseMat }) => {
      plainMat.dispose();
      phaseMat.dispose();
    });
    moonMap.dispose();
    controls.dispose();
  }

  return {
    render,
    setCutDepth,
    setZoom,
    setOrbitMode,
    setShowPlanetNames,
    setShowMoonPhase,
    setAtmosphere,
    flyTo: (name) => viewMgr.flyTo(name),
    setAutoRotate: (v) => { autoRotate = v; controls.autoRotate = v; },
    dispose,
  };
}

// ============================================================================
// Helpers
// ============================================================================

// Build a particle ring between two radii with a height range. Returns a
// THREE.Points ready to add to the scene.
function createBeltPoints(count, innerR, outerR, height, tintColor, size, opacity) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // sqrt-distribute the radius so density is uniform per area, not per r.
    const r = Math.sqrt(innerR * innerR + Math.random() * (outerR * outerR - innerR * innerR));
    const angle = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * height;
    positions[i * 3] = r * Math.cos(angle);
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = r * Math.sin(angle);
    sizes[i] = size * (0.6 + Math.random() * 0.8);
    // Slight color jitter around the tint so the belt doesn't look flat.
    const jitter = 0.85 + Math.random() * 0.3;
    colors[i * 3] = tintColor.r * jitter;
    colors[i * 3 + 1] = tintColor.g * jitter;
    colors[i * 3 + 2] = tintColor.b * jitter;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.PointsMaterial({
    size,
    vertexColors: true,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

// Realistic asteroid belt — partitioned into collisional families with a
// C/S/M taxonomic mix, so the cloud reads as 4000+ individual rocks of
// different compositions rather than a uniform haze of identical points.
// Returns a single THREE.Points object sized to fit all families.
function createRealisticAsteroidBelt(families, height) {
  const total = families.reduce((s, f) => s + f.count, 0);
  const positions = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);

  let idx = 0;
  for (const fam of families) {
    for (let n = 0; n < fam.count; n++) {
      // Uniform radial distribution within the family band — different
      // families occupy different radial zones, so the cloud has visible
      // structure instead of a smooth density gradient.
      const r = fam.innerR + Math.random() * (fam.outerR - fam.innerR);
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * height;
      positions[idx * 3 + 0] = r * Math.cos(angle);
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = r * Math.sin(angle);

      // Per-particle C/S/M type assignment + small color jitter so the
      // cloud has texture variation rather than reading as a flat tint.
      const t = pickAsteroidType();
      const c = new THREE.Color(t.color);
      const jitter = 0.78 + Math.random() * 0.4;
      colors[idx * 3 + 0] = c.r * jitter;
      colors[idx * 3 + 1] = c.g * jitter;
      colors[idx * 3 + 2] = c.b * jitter;

      idx++;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

// Named asteroid mesh — a small lit sphere positioned by the render loop
// using orbitalState, so each named body orbits the Sun at its real period
// (4.6 yr for Ceres, 3.6 yr for Vesta, etc.).
function makeNamedAsteroid(radius, color, name) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 16, 12),
    new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.05 }),
  );
  mesh.userData.asteroidName = name;
  return mesh;
}

function createStarfield(count, innerR, outerR) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Uniform on a spherical shell — r constant per particle, angles uniform.
    const r = innerR + Math.random() * (outerR - innerR);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    // Star color: mostly white, slight blue/red tint on a few.
    const t = Math.random();
    const brightness = 0.5 + Math.random() * 0.5;
    if (t < 0.85) {
      colors[i * 3] = brightness;
      colors[i * 3 + 1] = brightness;
      colors[i * 3 + 2] = brightness;
    } else if (t < 0.93) {
      colors[i * 3] = brightness * 0.7;
      colors[i * 3 + 1] = brightness * 0.85;
      colors[i * 3 + 2] = brightness;
    } else {
      colors[i * 3] = brightness;
      colors[i * 3 + 1] = brightness * 0.8;
      colors[i * 3 + 2] = brightness * 0.6;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.25,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

// Saturn's ring system: 3 concentric ring layers with subtle radial
// banding from a procedural noise canvas. Tilted at Saturn's axial
// tilt so it co-rotates with the planet.
function createSaturnRings(planetRadius) {
  const group = new THREE.Group();
  // Three layers: A ring (outer, bright), B ring (middle, brightest),
  // C ring (inner, faint). Inner edge has a small gap (Cassini gap-ish).
  const layers = [
    { inner: 1.30, outer: 1.50, color: 0xc9b894, opacity: 0.55 },
    { inner: 1.55, outer: 1.95, color: 0xddc89a, opacity: 0.80 },
    { inner: 2.00, outer: 2.35, color: 0xb8a37e, opacity: 0.45 },
  ];
  for (const L of layers) {
    const geo = new THREE.RingGeometry(
      planetRadius * L.inner,
      planetRadius * L.outer,
      128,
      1,
    );
    const tex = makeRingTexture(L.color);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: L.opacity,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);
  }
  return group;
}

// Procedural radial-banding texture: a horizontal canvas with dark/bright
// streaks so the ring doesn't look like a flat solid disk.
function makeRingTexture(baseColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 8;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // base color band
  const c = new THREE.Color(baseColor);
  ctx.fillStyle = `rgb(${(c.r * 255) | 0}, ${(c.g * 255) | 0}, ${(c.b * 255) | 0})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // Streaks: alternating darker/lighter bands.
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = img.data;
  for (let x = 0; x < canvas.width; x++) {
    const streak = (Math.sin(x * 0.05) + Math.sin(x * 0.21 + 1.7)) * 0.5;
    const f = 0.65 + streak * 0.25;
    for (let y = 0; y < canvas.height; y++) {
      const i = (y * canvas.width + x) * 4;
      d[i]     = Math.max(0, Math.min(255, d[i]     * f));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] * f));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] * f));
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// Recursively dispose of all geometries/materials in a group (used for
// Saturn's ring children).
function disposeGroup(obj) {
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
}

// View manager: lerps camera position and lookAt toward a target pose.
// Designed to feel smooth on mobile (single ~1.2s tween).
function createViewManager(camera, controls, initialPos, initialTarget, getPlanetPositions) {
  const VIEW_PRESETS = {
    // global: top-down with a tiny Z offset so the ecliptic reads as a
    // near-flat disc on screen (matches INITIAL_POS so first paint is
    // consistent with the preset). Polar below is the strict 0-tilt view.
    global:    { pos: [initialPos.x, initialPos.y, initialPos.z], target: [0, 0, 0], name: '🌌 全局视角' },
    ecliptic:  { pos: [26, 3, 0],   target: [0, 0, 0],  name: '🌍 黄道面视角' },
    polar:     { pos: [0, Math.max(32, initialPos.y), 0.1], target: [0, 0, 0],  name: '❄️ 极地俯视' },
    asteroid:  { pos: [0, 9, 3],    target: [0, 0, 0],  name: '☄️ 小行星带' },
    kuiper:    { pos: [0, 28, 8],   target: [0, 0, 0],  name: '🌌 柯伊伯带' },
    side:      { pos: [28, 0.5, 0], target: [0, 0, 0],  name: '↔️ 侧面视角' },
  };
  const PLANET_OFFSETS = {
    mercury: 0.6, venus: 0.7, earth: 0.7, mars: 0.8,
    jupiter: 1.4, saturn: 1.6, uranus: 1.3, neptune: 1.2,
  };
  const PLANET_HEIGHTS = {
    mercury: 0.3, venus: 0.3, earth: 0.4, mars: 0.4,
    jupiter: 0.7, saturn: 1.2, uranus: 0.6, neptune: 0.6,
  };

  let anim = null; // { fromPos, toPos, fromTarget, toTarget, t, dur }

  function flyTo(name) {
    if (!name) return;
    // Static presets
    if (VIEW_PRESETS[name]) {
      const P = VIEW_PRESETS[name];
      startAnim(P.pos, P.target);
      return P.name;
    }
    // Dynamic planet view — compute planet's current position
    const planets = getPlanetPositions();
    const idx = PLANETS.findIndex((p) => p.id === name);
    if (idx >= 0) {
      const ppos = planets[idx];
      const r = PLANET_OFFSETS[name] || 0.8;
      const h = PLANET_HEIGHTS[name] || 0.5;
      // Camera sits offset along (radial out + up) from the planet's position.
      const px = ppos[0], pz = ppos[2];
      const len = Math.hypot(px, pz) || 1;
      const offX = (px / len) * r;
      const offZ = (pz / len) * r;
      startAnim([px + offX, h, pz + offZ], [px, 0, pz]);
      return PLANETS[idx].name;
    }
    return null;
  }

  function startAnim(toPos, toTarget) {
    anim = {
      fromPos: camera.position.clone(),
      toPos: new THREE.Vector3().fromArray(toPos),
      fromTarget: controls.target.clone(),
      toTarget: new THREE.Vector3().fromArray(toTarget),
      t: 0,
      dur: 1.2, // seconds
    };
  }

  function update(dt) {
    if (!anim) return;
    anim.t += dt;
    const u = Math.min(anim.t / anim.dur, 1);
    const e = easeInOutCubic(u);
    camera.position.lerpVectors(anim.fromPos, anim.toPos, e);
    controls.target.lerpVectors(anim.fromTarget, anim.toTarget, e);
    controls.update();
    if (u >= 1) anim = null;
  }

  function reset() {
    anim = null;
    camera.position.copy(initialPos);
    controls.target.copy(initialTarget);
    controls.update();
  }

  return { flyTo, update, reset };
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}