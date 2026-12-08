// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState, MASSES, isEscaped } from './physics.js';
import { createThreeBodyRenderer } from './render.js';
import { createEraDetector } from './eraDetector.js';
import { detectScenarios } from './scenarioDetector.js';
import { createFlyingStarTracker } from './flyingStarTracker.js';
import { createLyapunovTracker } from './lyapunovTracker.js';
import { createPoincareTracker } from './poincareTracker.js';
import { createChaosOverlay } from './chaosOverlay.js';

export function createThreeBody(el, opts = {}) {
  const r = createThreeBodyRenderer(el);
  // Chaos slider — perturbation magnitude applied to each body's initial
  // velocity at reset time. 0 = exact ICs (every reset reproducible);
  // 1 = up to 50-unit kick on every body (every reset produces a wildly
  // different trajectory). Read at construction, at every reset path, and
  // live if the simulation is idle (see setChaos).
  let chaos = 0;
  // Planet behaviour mode. Three options:
  //   'test'     — passive test body (M=0.001), drifts freely
  //   'star'     — planet has real mass (M=5), participates as 4th body
  //   'tethered' — passive + soft pull toward nearest star
  // Read at every stepThreeBody via params.planetMode. Live-switchable
  // via setPlanetMode() — see that method.
  let planetMode = 'test';
  let state = initialState(chaos);
  let started = false;
  let acc = 0;
  let last = performance.now();
  let speed = 1;
  // Default G tuned so the user's chosen ICs (E_kin ≈ 181,000) actually
  // produce a bound, dance-like 3-body interaction. At G=1000 the system
  // is unbound (E_total ≈ +85,500) and planets fly apart instead of
  // orbiting. At G=2500, E_total ≈ −58,000 → comfortably bound with
  // visible close passes and chaotic-but-stable behaviour.
  let params = { G: 2500, planetMode, planetMass: 0.001 };
  const SUB_DT = 0.05;

  // 恒纪元/乱纪元 badge. Clickable during 乱纪元 to open the
  // cause-analysis card.
  const badge = document.createElement('div');
  badge.style.cssText = `
    position: absolute;
    bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
    right: 12px;
    padding: 8px 14px;
    border-radius: 999px;
    font: 600 13px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
    pointer-events: auto;
    cursor: default;
    z-index: 5;
    transition: background-color 0.5s, color 0.5s, transform 0.15s;
    background: rgba(180,180,180,0.6);
    color: #222;
  `;
  badge.textContent = '测量中…';
  el.appendChild(badge);

  // Cause-analysis card. Hidden by default; shown when user clicks the
  // badge during 乱纪元.
  const card = document.createElement('div');
  card.style.cssText = `
    position: absolute;
    bottom: calc(env(safe-area-inset-bottom, 0px) + 60px);
    right: 12px;
    width: 320px;
    max-width: min(320px, calc(100vw - 24px));
    max-height: 70vh;
    overflow-y: auto;
    padding: 14px 16px;
    background: rgba(20,20,26,0.82);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    color: #e7e7ea;
    font: 12px/1.5 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.10);
    pointer-events: auto;
    z-index: 6;
    display: none;
  `;
  el.appendChild(card);

  // Death flash overlay — full-screen red wash + title text, fades in/out
  // when a civilization is wiped out.
  const deathOverlay = document.createElement('div');
  deathOverlay.style.cssText = `
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 0, 30, 0);
    pointer-events: none;
    z-index: 7;
    transition: background 0.4s ease-out;
  `;
  const deathText = document.createElement('div');
  deathText.style.cssText = `
    font: 700 38px/1.2 -apple-system, system-ui, "PingFang SC", sans-serif;
    color: #fff;
    text-shadow: 0 0 24px rgba(255, 0, 30, 0.95), 0 0 48px rgba(255, 0, 30, 0.6);
    opacity: 0;
    transform: scale(0.85);
    transition: opacity 0.4s, transform 0.4s;
    letter-spacing: 0.12em;
  `;
  deathOverlay.appendChild(deathText);
  el.appendChild(deathOverlay);

  // Left-edge stack: civHud (三体文明 annotation) + diagPanel (实时诊断).
  // Both panels used to be positioned independently — civHud bottom-left,
  // diagPanel top-right under lil-gui. The user wanted them grouped on
  // the left with diag on top, so a flex column wrapper owns the
  // positioning and the two children just stack.
  const leftStack = document.createElement('div');
  leftStack.classList.add('tb-left-stack');
  leftStack.style.cssText = `
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding-bottom: env(safe-area-inset-bottom, 0px);
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: none;
    z-index: 5;
  `;
  el.appendChild(leftStack);

  // Death-counter line in the annotation. The annotation itself is owned by
  // the renderer; we keep an alias div here so we can update it from
  // index.js without crossing the renderer boundary. Sits at the bottom-
  // left corner; the entire
  // UI lives on the left edge and the scene is unobstructed.
  //
  // Wrap into tb-panel-wrap (header + body) so mobile users can collapse
  // the panel — otherwise the two leftStack panels eat most of the
  // viewport on phones and obscure the simulation.
  const civHud = document.createElement('div');
  civHud.classList.add('tb-panel-wrap', 'tb-panel-wrap--civ');
  civHud.style.cssText = `
    padding: 8px 12px;
    background: rgba(20,20,26,0.6);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #e7e7ea;
    font: 12px/1.4 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: none;
    min-width: min(200px, calc(100vw - 24px));
    max-width: min(300px, calc(100vw - 24px));
  `;
  const civHudHeader = document.createElement('div');
  civHudHeader.classList.add('tb-panel-header');
  civHudHeader.innerHTML = '<span>🏛️ 三体文明</span><span class="tb-panel-chev" aria-hidden="true">▼</span>';
  const civHudBody = document.createElement('div');
  civHudBody.classList.add('tb-panel-body');
  civHud.appendChild(civHudHeader);
  civHud.appendChild(civHudBody);

  // Live diagnostic panel — sits on the left edge, above civHud in the
  // leftStack flex column. Shows current era, planet temperature
  // estimate, closest-star distance, time-in-era, and a rolling log of
  // recent era transitions. Updated every frame so the 乱纪元↔恒纪元
  // conversion is visible as it happens.
  //
  // pointer-events: auto (opt back in from the wrapper's `none`) so the
  // overflow-y scrollbar is usable. Without this, pointer-events: none
  // cascades from the flex wrapper and the scroll wheel + drag-scroll
  // both pass through to the canvas underneath.
  const diagPanel = document.createElement('div');
  diagPanel.classList.add('tb-panel-wrap', 'tb-diag');
  diagPanel.style.cssText = `
    width: 260px;
    max-width: calc(100vw - 24px);
    max-height: calc(100vh - 600px);
    overflow-y: auto;
    padding: 12px 14px;
    background: rgba(20,20,26,0.65);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #c8c8d0;
    font: 11px/1.55 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", monospace;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: auto;
  `;
  // Mobile (max-width: 767px) — index.css 的 .tb-diag 把
  // max-height: calc(100vh - 600px) (小屏 clamp 到 0) 改成 30vh,
  // 否则诊断面板在 iPhone SE 之类的 568 高屏直接消失。布局由父级
  // flex column 控制,所以不再需要 .tb-panel-bottom 那条定位覆盖。
  const diagPanelHeader = document.createElement('div');
  diagPanelHeader.classList.add('tb-panel-header');
  diagPanelHeader.innerHTML = '<span>🌡️ 实时诊断</span><span class="tb-panel-chev" aria-hidden="true">▼</span>';
  const diagPanelBody = document.createElement('div');
  diagPanelBody.classList.add('tb-panel-body');
  diagPanel.appendChild(diagPanelHeader);
  diagPanel.appendChild(diagPanelBody);
  // 用户要求实时诊断单独放在右上角,与三体文明分开。
// 类 .tb-diag-top-right 始终挂着 (CSS 媒体查询决定 desktop 是 lil-gui
// 下方,mobile 是顶部 ❓/录像 下方),但 dom 归属要走 el 而不是
// leftStack —— leftStack 是 bottom-anchored flex column,会把面板
// 拉到左下角,跟 CSS 定位打架。
  diagPanel.classList.add('tb-diag-top-right');
  el.appendChild(diagPanel);
  leftStack.appendChild(civHud);

  // Mobile default: collapse both panels so they don't blanket the
  // viewport. Desktop leaves them expanded. The CSS uses
  // [data-collapsed] so toggling is just flipping that attribute.
  const isMobile = () => window.matchMedia('(max-width: 767px)').matches;
  if (isMobile()) {
    diagPanel.dataset.collapsed = 'true';
    civHud.dataset.collapsed = 'true';
  } else {
    diagPanel.dataset.collapsed = 'false';
    civHud.dataset.collapsed = 'false';
  }
  // Re-evaluate on viewport changes (rotation, browser resize, desktop
  // devtools toggle). matchMedia is cheap; this fires a handful of times
  // per session, not per frame. diagPanel always lives in `el` (top-right
  // via .tb-diag-top-right class, position handled by CSS media query);
  // only the collapse state needs flipping.
  const mobileQuery = window.matchMedia('(max-width: 767px)');
  const onMobileQueryChange = () => {
    diagPanel.dataset.collapsed = mobileQuery.matches ? 'true' : 'false';
    civHud.dataset.collapsed = mobileQuery.matches ? 'true' : 'false';
  };
  mobileQuery.addEventListener('change', onMobileQueryChange);
  // Tap-to-toggle. The wrapper has pointer-events:none (so the canvas
  // underneath stays interactive), so the header has to opt back in.
  diagPanelHeader.style.pointerEvents = 'auto';
  civHudHeader.style.pointerEvents = 'auto';
  const onDiagToggle = (e) => {
    e.stopPropagation();
    diagPanel.dataset.collapsed = diagPanel.dataset.collapsed === 'true' ? 'false' : 'true';
  };
  const onCivToggle = (e) => {
    e.stopPropagation();
    civHud.dataset.collapsed = civHud.dataset.collapsed === 'true' ? 'false' : 'true';
  };
  diagPanelHeader.addEventListener('click', onDiagToggle);
  civHudHeader.addEventListener('click', onCivToggle);

  function hideCard() {
    card.style.display = 'none';
  }
  // Click outside the card closes it. Named so dispose can remove it —
  // `el` is reused by React across module switches, so an anonymous
  // listener here would accumulate with every visit.
  const onHostClick = (e) => {
    if (!card.contains(e.target) && e.target !== badge) hideCard();
  };
  el.addEventListener('click', onHostClick);

  // diagPanel is always visible — the header 📊 toggle was removed. The
  // formula content lives in the ❓ help modal.

  const eraDetector = createEraDetector(30);
  const flyingStarTracker = createFlyingStarTracker();
  // Chaos diagnostics: online λ estimate + z=0 Poincaré section. Both are
  // pure trackers (no DOM); the overlay owns its own canvas lifecycle.
  const lyapunovTracker = createLyapunovTracker();
  const poincareTracker = createPoincareTracker();
  const chaosOverlay = createChaosOverlay(el);
  let showChaosViz = true;
  let simT = 0; // simulation time, used as the era-detector's "now"

  // Civilization "phase" — what the 三体 people are physically doing
  // right now, separate from the era. Inspired by the novel's
  // surface-cities / underground-shelters / dehydrated-storage cycle.
  // Each phase binds an emoji + Chinese label + accent color so the
  // HUD + diagnostic panel can render it without hard-coding any
  //   strings inline.
  const CIV_PHASES = {
    emerging:     { emoji: '🌱', label: '文明萌芽', color: '#88aaff' },
    surface:      { emoji: '🏛️', label: '地表繁荣', color: '#66ffcc' },
    underground:  { emoji: '⬇️', label: '转入地下', color: '#ffaa00' },
    dehydrated:   { emoji: '💧🚫', label: '脱水保存', color: '#ff6688' },
    rehydrating:  { emoji: '💧', label: '反脱水中', color: '#5fd0ff' },
  };
  // Rehydrating is a transition phase — it doesn't bind to a single
  // era. After REHYDRATION_DURATION simT of being in rehydrating, the
  // civilization graduates to whichever of {surface, underground} the
  // current era says. dehydrated → rehydrating is mandatory: the
  // dehydrated bundles can't just pop back to activity, they have to
  // be soaked first.
  const REHYDRATION_DURATION = 1.0; // simT — 1 simulated second
  const CIV_HISTORY_MAX = 8;
  let civCurrentPhase = 'emerging';
  let civRehydrationT = null; // simT when current rehydration started
  let civHistory = []; // newest-first; each entry = { simT, verb, desc, from, to }

  // Phase ↔ era. isExtreme takes precedence over era because the death
  // detector can flag extreme even when the window detector still
  // reports stable.
  function phaseFromEra(eraState, isExtreme) {
    if (isExtreme) return 'dehydrated';
    if (eraState === 'stable') return 'surface';
    if (eraState === 'chaotic') return 'underground';
    return civCurrentPhase; // warmup / null — keep what we had
  }

  function transitionPhase(next) {
    if (next === civCurrentPhase) return;
    const key = `${civCurrentPhase}->${next}`;
    const transitionMap = {
      'emerging->surface':       '🌍 文明崛起',
      'surface->underground':    '⬇️ 转入地下',
      'underground->dehydrated': '💧🚫 脱水保存',
      'dehydrated->rehydrating': '💧 反脱水启动',
      'rehydrating->surface':    '🏛️ 地表复苏',
      'rehydrating->underground':'⬇️ 退回地下',
      'underground->surface':    '🏛️ 回到地表',
      'dehydrated->surface':     '🏛️ 直接复苏',  // belt-and-suspenders
      'dehydrated->underground': '⬇️ 反脱水回地下',
    };
    const descMap = {
      'emerging->surface':       '首次进入恒纪元，地表文明开始建立',
      'surface->underground':    '乱纪元降临，文明撤入地下城避难',
      'underground->dehydrated': '极端气候逼近，全体脱水卷起封存',
      'dehydrated->rehydrating': '极端消退，将脱水体浸入温水恢复人形',
      'rehydrating->surface':    '反脱水完成，文明重返地表',
      'rehydrating->underground':'反脱水完成，但气候仍不稳，先回地下城',
      'underground->surface':    '恒纪元回归，重建地表家园',
      'dehydrated->surface':     '从脱水状态直接复原，文明回到地表',
      'dehydrated->underground': '反脱水后气候仍乱，回到地下城',
    };
    civHistory.unshift({
      simT,
      verb: transitionMap[key] || `→ ${CIV_PHASES[next].label}`,
      desc: descMap[key] || '',
      from: civCurrentPhase,
      to: next,
    });
    if (civHistory.length > CIV_HISTORY_MAX) civHistory.pop();
    civCurrentPhase = next;
  }

  function updateCivilizationPhase(eraState, isExtreme) {
    // Rehydrating is a minimum-duration state — give the visual cue
    // time to land before graduating.
    if (civCurrentPhase === 'rehydrating') {
      if (simT - civRehydrationT < REHYDRATION_DURATION) return;
      transitionPhase(phaseFromEra(eraState, isExtreme));
      return;
    }
    const next = phaseFromEra(eraState, isExtreme);
    if (next === civCurrentPhase) return;
    // Mandatory intermediate: dehydrated → rehydrating → (surface|underground).
    if (civCurrentPhase === 'dehydrated' && next !== 'dehydrated') {
      civRehydrationT = simT;
      transitionPhase('rehydrating');
    } else {
      transitionPhase(next);
    }
  }

  // Civilization survival state. A "death" happens when sustained extreme
  // 乱纪元 (both tooHot AND tooCold in the rolling window) lasts long
  // enough to be unsurvivable. The physical system keeps running — the
  // novel's civilizations rise and fall independently of the three suns.
  let deaths = 0;
  let lastDeathSimT = 0;
  let totalEraSec = 0; // cumulative simT across all *completed* civilizations
  let extremeSince = null; // simT when current extreme episode began
  let singleGrazingSince = null; // simT when current grazing episode began
  let deathCooldownUntil = 0; // suppress further deaths for a few simT
  // Death reason history. Each entry records which trigger fired and
  // how long the civilization that just died had survived. The right-
  // side diagnostic panel renders this so the user can see *why*
  // civilizations fall, not just that they fell.
  //   reason: 'extreme' (HOT+COLD alternation within overlap window)
  //           'grazing' (single star within 25 units for > SINGLE_GRAZE_GRACE)
  // Capped at 5 entries — older ones fall off the bottom of the log.
  let deathLog = []; // [{ simT, reason, civDuration, deathNum }]
  const DEATH_LOG_MAX = 5;
  const DEATH_REASON_LABELS = {
    extreme: '极端气候交替',
    grazing: '恒星表面炙烤',
    'three-suns': '三日凌空',
  };
  // Relaxed from 5→10: extreme HOT+COLD overlap window is geometrically
  // narrow at the default ICs, so a stricter window rarely fires.
  const EXTREME_OVERLAP_WINDOW = 10; // simT
  const EXTREME_GRACE = 2; // simT of sustained extreme before death
  const SINGLE_GRAZE_GRACE = 6; // simT of sustained single-star grazing
  const DEATH_COOLDOWN = 12; // simT units of silence after each death

  // Temporal-overlap tracking for 极端 climate detection. The window
  // detector knows whether a hot/cold episode HAPPENED in the last 30
  // simT, but not WHEN. We stamp each episode's simT so the death
  // detector can require genuine temporal overlap (炼狱 + 寒冰 within a
  // short recent window — not separated by 25 seconds of normal).
  let lastHotSimT = -Infinity;  // most recent simT with 炼狱 (2+ heating stars)
  let lastColdSimT = -Infinity; // most recent simT with 寒冰 (no heating stars + bary > 600)

  // Era transition tracking. When era flips (e.g. 乱纪元 → 恒纪元),
  // record (simT, from, to) into a small ring buffer; the right-side
  // diagnostic panel renders it so the user sees the conversion as it
  // happens rather than only the current state.
  let currentEra = null; // 'stable' | 'chaotic' | 'extreme' — null before first sample
  let currentEraStartedAt = 0;
  // Longest stable era ever observed in this run. Updated whenever a
  // stable era ends (transitions to chaotic or extreme). Survives across
  // multiple civilizations — a "high water mark" the user can compete
  // against. Reset only on full module reset.
  let longestStableEra = 0;
  // Mirror for chaotic — shows how long the worst stretch of instability
  // ever got before a stable/extreme transition. Symmetric design with
  // longestStableEra so the user can see both sides of the era balance.
  let longestChaoticEra = 0;
  const eraHistory = []; // [{simT, from, to}, ...] newest first
  const ERA_HISTORY_MAX = 5;

  function recordEraTransition(toEra) {
    if (currentEra !== null && currentEra !== toEra) {
      const dur = simT - currentEraStartedAt;
      eraHistory.unshift({
        simT,
        duration: dur,
        from: currentEra,
        to: toEra,
      });
      if (eraHistory.length > ERA_HISTORY_MAX) eraHistory.pop();
      // Track longest stable era — only meaningful when the era that just
      // ended was 'stable'. Both chaotic and extreme interruptions count
      // as the end of the stable run.
      if (currentEra === 'stable' && dur > longestStableEra) {
        longestStableEra = dur;
      }
      // Mirror for chaotic: a chaotic era ends when transitioning to
      // stable or extreme. Longest chaotic run is the longest stretch of
      // instability the civilization had to endure before things broke.
      if (currentEra === 'chaotic' && dur > longestChaoticEra) {
        longestChaoticEra = dur;
      }
    }
    if (toEra !== currentEra) {
      currentEra = toEra;
      currentEraStartedAt = simT;
    }
  }

  // Planet surface temperature estimate. Synthetic — each star contributes
  // 1000 / (dist² + 100), summed across all 3 stars. At dist=180 (heating
  // range boundary) per-star contribution ≈ 0.03; at dist=25 (grazing)
  // ≈ 1.38; at dist=8 (inside star) ≈ 9.25. Total sums across stars.
  function estimateTemperature() {
    let T = 0;
    for (let i = 0; i < 3; i++) {
      const d = distToStar(state, i);
      T += 1000 / (d * d + 100);
    }
    return T;
  }

  function classifyTemperature(T) {
    if (T < 5)   return { label: '极寒', color: '#88aaff' };
    if (T < 30)  return { label: '寒',   color: '#aaccff' };
    if (T < 100) return { label: '适中', color: '#66ffcc' };
    if (T < 300) return { label: '热',   color: '#ffaa00' };
    return            { label: '极热', color: '#ff3860' };
  }

  // Inject the extreme-pulse animation once. civHud uses it via inline
  // `animation:` when isExtreme is true.
  (function injectPulseKeyframes() {
    if (document.getElementById('threeBody-extreme-pulse')) return;
    const style = document.createElement('style');
    style.id = 'threeBody-extreme-pulse';
    style.textContent = `
      @keyframes threeBodyExtremePulse {
        0%, 100% { box-shadow: 0 0 6px rgba(255,56,96,0.5); border-color: #ff3860; }
        50%      { box-shadow: 0 0 22px rgba(255,56,96,0.9); border-color: #ff6688; }
      }
    `;
    document.head.appendChild(style);
  })();

  function planetBaryDist(s) {
    // Barycenter of all 4 bodies, mass-weighted.
    const Mtotal = MASSES[0] + MASSES[1] + MASSES[2] + MASSES[3];
    let bx = 0, by = 0, bz = 0;
    for (let i = 0; i < 4; i++) {
      bx += MASSES[i] * s[i * 3 + 0];
      by += MASSES[i] * s[i * 3 + 1];
      bz += MASSES[i] * s[i * 3 + 2];
    }
    bx /= Mtotal; by /= Mtotal; bz /= Mtotal;
    const dx = s[9] - bx, dy = s[10] - by, dz = s[11] - bz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  // Distance from planet (body index 3) to star `idx` (0,1,2).
  function distToStar(s, idx) {
    const dx = s[9] - s[idx * 3 + 0];
    const dy = s[10] - s[idx * 3 + 1];
    const dz = s[11] - s[idx * 3 + 2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  // Closest distance from planet to any star in the current state.
  function minStarDist(s) {
    let m = Infinity;
    for (let i = 0; i < 3; i++) {
      const d = distToStar(s, i);
      if (d < m) m = d;
    }
    return m;
  }

  // Count stars within "heating range" of the planet (180 units). Used to
  // distinguish "single star grazing" (1) from "multi-sun catastrophe"
  // (2+) — only the latter deserves the 炼狱 label. Range calibrated
  // against the scenarioDetector's THREE_SUNS_RADIUS (260): a star at
  // 180 units is hot enough to cook the surface, while 180..260 is still
  // visible in daylight as a sun but not yet cooking.
  const HEATING_RANGE = 180;
  const HEATING_RANGE_SQ = HEATING_RANGE * HEATING_RANGE;
  function countHeatingStars(s) {
    const px = s[9], py = s[10], pz = s[11];
    let count = 0;
    for (let i = 0; i < 3; i++) {
      const dx = s[i * 3 + 0] - px;
      const dy = s[i * 3 + 1] - py;
      const dz = s[i * 3 + 2] - pz;
      if (dx * dx + dy * dy + dz * dz < HEATING_RANGE_SQ) count++;
    }
    return count;
  }

  function setBadge(era) {
    if (era === 'stable') {
      badge.textContent = '恒纪元 · Stable Era';
      badge.style.background = 'rgba(102, 255, 204, 0.85)';
      badge.style.color = '#0b3320';
      badge.style.cursor = 'default';
      badge.title = '轨道规则 · 引力平衡';
    } else if (era === 'chaotic') {
      badge.textContent = '乱纪元 · 点此分析原因';
      badge.style.background = 'rgba(255, 68, 102, 0.85)';
      badge.style.color = '#33000b';
      badge.style.cursor = 'pointer';
      badge.title = '点击查看气候剧变原因';
    } else {
      badge.textContent = '测量中…';
      badge.style.background = 'rgba(180,180,180,0.6)';
      badge.style.color = '#222';
      badge.style.cursor = 'default';
      badge.title = '';
    }
  }

  // Diagnose the cause of the current 乱纪元 using the rolling-window stats
  // AND current-state novel-scenario detection. Returns a multi-section
  // card listing everything currently happening.
  //
  // Temperature classification uses the CURRENT state (right-this-frame
  // distance), not the window min/max. The window stats are reserved for
  // the "currently 乱纪元?" badge and the death detector.
  function explainCause() {
    const stats = eraDetector.getStats();
    if (!stats) return;

    const heatingStars = countHeatingStars(state);
    const currentMinDist = minStarDist(state);
    const currentBaryDist = planetBaryDist(state);

    // tooCold = NO stars within heating range AND planet is far from the
    // barycenter. Requiring heatingStars===0 prevents the "寒冰" label
    // from firing when the planet is being cooked by one star while
    // being far from the center — that's just a hot day, not 寒冰.
    const tooCold = heatingStars === 0 && currentBaryDist > 600;
    const multiSunCatastrophe = heatingStars >= 2;
    const singleGrazing = heatingStars === 1 && currentMinDist < 25;
    const singleClose = heatingStars === 1 && currentMinDist >= 25;

    const sections = [];

    // 极端气候交替: 炼狱 + 寒冰 都必须在最近 5 simT 内出现过(同时重叠
    // 才算真正的极端交替;30 秒窗口一头一尾不算数)
    const recentlyHot = simT - lastHotSimT <= EXTREME_OVERLAP_WINDOW;
    const recentlyCold = simT - lastColdSimT <= EXTREME_OVERLAP_WINDOW;
    const trulyAlternating = (multiSunCatastrophe && tooCold) ||
                             (multiSunCatastrophe && recentlyCold) ||
                             (tooCold && recentlyHot) ||
                             (recentlyHot && recentlyCold && !multiSunCatastrophe && !tooCold);

    if (trulyAlternating) {
      sections.push({
        title: '极端气候交替',
        emoji: '⚡',
        desc: `炼狱级高温与永冻寒冰在 ${EXTREME_OVERLAP_WINDOW} 仿真秒内同时出现 — 三颗恒星的引力共振把行星来回甩：刚被多日炙烤，瞬间又被甩到系统外缘冻僵。任何文明都无法存活。`,
      });
    } else if (multiSunCatastrophe) {
      sections.push({
        title: '多日凌空 · 炼狱级高温',
        emoji: '🔥🔥🔥',
        desc: `${heatingStars} 颗恒星同时在 ${HEATING_RANGE} 单位内 — 多重引力叠加 + 多源辐射同时照射，行星表面不存在任何阴影，温度远超临界点。`,
      });
    } else if (singleGrazing) {
      sections.push({
        title: '恒星表面炙烤',
        emoji: '🔥',
        desc: `一颗恒星距行星仅 ${currentMinDist.toFixed(0)} 单位（接近恒星半径 8），恒星辐射直接汽化地表。其他恒星远在系统外缘，无法缓解。`,
      });
    } else if (singleClose) {
      sections.push({
        title: '单星近飞 · 高温',
        emoji: '☀️',
        desc: `一颗恒星距行星 ${currentMinDist.toFixed(0)} 单位，温度显著升高但仍可生存（类似近日点）。其他恒星远在系统外缘，单源加热。`,
      });
    } else if (tooCold) {
      sections.push({
        title: '永冻寒冰纪元',
        emoji: '❄️',
        desc: `所有恒星都在 ${HEATING_RANGE} 单位外，行星距系统质心 ${currentBaryDist.toFixed(0)} 单位，远离所有热源。三体文明被迫转入地下深处的永久庇护所。`,
      });
    } else {
      sections.push({
        title: '引力扰动',
        emoji: '⚠️',
        desc: `行星轨道不规则：当前距质心 ${currentBaryDist.toFixed(0)} 单位,远点/近点比 ${(stats.maxDist / Math.max(stats.minDist, 1)).toFixed(2)}。温度尚可但引力环境不稳定。`,
      });
    }

    // Novel scenarios (instantaneous detection)
    const scenarios = detectScenarios(state, MASSES);
    for (const s of scenarios) sections.push(s);

    // Flying stars (stateful — needs history)
    const flyingStars = flyingStarTracker.getActive();
    for (const f of flyingStars) sections.push(f);

    // Render
    const sectionsHTML = sections.map((s) => `
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
        <div style="font-weight:600;color:#ffca28;font-size:12px;letter-spacing:0.04em">${s.emoji} ${s.title}</div>
        <div style="margin-top:3px;font-size:11px;opacity:0.88;line-height:1.55">${s.desc}</div>
      </div>
    `).join('');

    card.innerHTML = `
      <div style="font-weight:600;color:#ff5b7c;margin-bottom:4px;font-size:13px">乱纪元 · 场景诊断</div>
      <div style="font-size:10px;opacity:0.5;margin-bottom:6px">检测到 ${sections.length} 个并发事件 · 加热范围内 ${heatingStars}/3 颗恒星</div>
      ${sectionsHTML}
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:11px;opacity:0.7;line-height:1.6">
        <div>当前近恒星: <span style="color:#ffca28;font-family:monospace">${currentMinDist.toFixed(1)} 单位</span></div>
        <div>当前距质心: <span style="color:#42a5f5;font-family:monospace">${currentBaryDist.toFixed(1)} 单位</span></div>
        <div>窗口轨道近点: <span style="color:#66bb6a;font-family:monospace">${stats.minDist.toFixed(1)} 单位</span></div>
      </div>
      <div style="margin-top:8px;text-align:right;font-size:11px;opacity:0.5">点击其他位置关闭</div>
    `;
    card.style.display = 'block';
  }

  badge.addEventListener('click', () => {
    if (badge.style.cursor !== 'pointer') return;
    if (card.style.display === 'block') {
      hideCard();
    } else {
      explainCause();
    }
  });

  let deathFlashTimer = null;
  function triggerDeath(reason) {
    // Capture the just-ended civilization's lifetime before resetting the
    // baseline — this number becomes the last line of 总纪元 (sum of past
    // civ lifetimes). Only completed civs count; the current one keeps
    // ticking in 存续.
    const civDuration = simT - lastDeathSimT;
    totalEraSec += civDuration;
    deaths++;
    lastDeathSimT = simT;
    deathCooldownUntil = simT + DEATH_COOLDOWN;
    extremeSince = null;
    singleGrazingSince = null;
    // Log the cause so the right-side diagnostic panel can show *why*
    // this civilization fell (not just that it fell).
    deathLog.unshift({ simT, reason, civDuration, deathNum: deaths });
    if (deathLog.length > DEATH_LOG_MAX) deathLog.pop();
    // Flash overlay shows the cause as a subtitle so the user gets
    // immediate feedback even without opening the right-side panel.
    const reasonLabel = DEATH_REASON_LABELS[reason] || '未知';
    deathText.innerHTML = `
      <div>第 ${deaths} 次文明消亡</div>
      <div style="font-size:18px;font-weight:600;opacity:0.92;margin-top:8px;letter-spacing:0.04em">${reasonLabel}</div>
    `;
    deathOverlay.style.background = 'rgba(255, 0, 30, 0.30)';
    deathText.style.opacity = '1';
    deathText.style.transform = 'scale(1)';
    if (deathFlashTimer !== null) clearTimeout(deathFlashTimer);
    deathFlashTimer = setTimeout(() => {
      deathFlashTimer = null;
      deathOverlay.style.background = 'rgba(255, 0, 30, 0)';
      deathText.style.opacity = '0';
      deathText.style.transform = 'scale(0.85)';
    }, 1800);
  }

  // Update the bottom-left civilization HUD. The whole panel reacts to
  // the current era so the user sees state changes without staring at
  // the right-side badge: bg tint, border, text colors, and a pulsing
  // border during 极端.
  function updateCivHud(eraState, isExtreme) {
    const survivalSec = (simT - lastDeathSimT).toFixed(0);
    const phaseInfo = CIV_PHASES[civCurrentPhase] || CIV_PHASES.emerging;
    const deathsLabel = deaths === 0
      ? '从未消亡'
      : `已消亡 ${deaths} 次`;
    const totalEraLabel = totalEraSec > 0 ? totalEraSec.toFixed(0) : '0';

    let stateLabel, stateColor, stateEmoji, bgRgba, borderColor, borderWidth, animation, valueColor, civAccent;
    if (isExtreme) {
      stateLabel = '极端气候交替';
      stateColor = '#ff3860';
      stateEmoji = '🔥❄️';
      bgRgba = 'rgba(255,56,96,0.18)';
      borderColor = '#ff3860';
      borderWidth = '1.5px';
      animation = 'animation: threeBodyExtremePulse 0.7s ease-in-out infinite;';
      valueColor = '#ff6688';
      civAccent = '#ff3860';
    } else if (eraState === 'chaotic') {
      stateLabel = '乱纪元';
      stateColor = '#ffaa00';
      stateEmoji = '⚠️';
      bgRgba = 'rgba(255,170,0,0.12)';
      borderColor = 'rgba(255,170,0,0.45)';
      borderWidth = '1px';
      animation = '';
      valueColor = '#ffd54f';
      civAccent = '#ff5b7c';
    } else if (eraState === 'stable') {
      stateLabel = '恒纪元';
      stateColor = '#66ffcc';
      stateEmoji = '🌍';
      bgRgba = 'rgba(102,255,204,0.08)';
      borderColor = 'rgba(102,255,204,0.30)';
      borderWidth = '1px';
      animation = '';
      valueColor = '#66ffcc';
      civAccent = '#ff5b7c';
    } else {
      stateLabel = '测量中…';
      stateColor = '#888';
      stateEmoji = '🌍';
      bgRgba = 'rgba(180,180,180,0.08)';
      borderColor = 'rgba(255,255,255,0.10)';
      borderWidth = '1px';
      animation = '';
      valueColor = '#aaa';
      civAccent = '#ff5b7c';
    }

    civHud.style.background = bgRgba;
    civHud.style.border = `${borderWidth} solid ${borderColor}`;
    civHudHeader.style.color = civAccent;
    if (animation) {
      civHud.style.animation = animation.replace(/^animation:\s*/, '');
    } else {
      civHud.style.animation = '';
    }

    civHudBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:12px"><span style="opacity:0.7">状态:</span><span style="font-weight:600;color:${stateColor}">${stateLabel}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">行动:</span><span style="font-weight:600;color:${phaseInfo.color}">${phaseInfo.emoji} ${phaseInfo.label}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">存续:</span><span style="font-family:monospace;color:${valueColor}">${survivalSec} 纪元</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">轮回:</span><span style="font-family:monospace;color:${deaths > 0 ? '#ff6688' : '#888'}">${deathsLabel}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">总纪元:</span><span style="font-family:monospace;color:${totalEraSec > 0 ? '#ffd54f' : '#888'}">${totalEraLabel} 纪元</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">最长恒纪元:</span><span style="font-family:monospace;color:${longestStableEra > 0 ? '#66ffcc' : '#888'}">${longestStableEra > 0 ? longestStableEra.toFixed(1) + ' 纪元' : '尚未出现'}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">最长乱纪元:</span><span style="font-family:monospace;color:${longestChaoticEra > 0 ? '#ffaa00' : '#888'}">${longestChaoticEra > 0 ? longestChaoticEra.toFixed(1) + ' 纪元' : '尚未出现'}</span></div>
    `;
  }

  // Right-side live diagnostic panel: era, temperature, closest star,
  // time-in-era, transition history. Updated every frame.
  function updateDiagPanel(eraState, isExtreme) {
    const T = estimateTemperature();
    const tempInfo = classifyTemperature(T);
    const minD = minStarDist(state);
    const baryD = planetBaryDist(state);
    const phaseInfo = CIV_PHASES[civCurrentPhase] || CIV_PHASES.emerging;
    const eraLabelMap = { stable: '恒纪元', chaotic: '乱纪元', extreme: '极端', warmup: '测量中…' };
    const currentEraLabel = isExtreme ? '极端' : (eraState ? eraLabelMap[eraState] : '测量中…');
    const currentColor = isExtreme ? '#ff3860' : (eraState === 'chaotic' ? '#ffaa00' : (eraState === 'stable' ? '#66ffcc' : '#888'));
    const timeInEra = currentEra !== null ? (simT - currentEraStartedAt).toFixed(1) : '0.0';
    // Reflect era color on the panel header so collapsed mobile users
    // can read the era at a glance (the body is hidden by then).
    diagPanelHeader.style.color = currentColor;

    const historyRows = eraHistory.map((h) => {
      const fromLbl = eraLabelMap[h.from] || h.from;
      const toLbl = eraLabelMap[h.to] || h.to;
      const ago = (simT - h.simT).toFixed(1);
      return `<div style="opacity:0.85"><span style="color:#888">T-${ago}</span>  <span style="color:#aaccff">${fromLbl}</span> → <span style="color:#ff6688">${toLbl}</span>  <span style="opacity:0.5;font-size:10px">(${h.duration.toFixed(1)} 纪元)</span></div>`;
    }).join('');

    // Death history — each entry shows when the civ died, why, and how
    // long it had survived. Capped at DEATH_LOG_MAX entries.
    const deathRows = deathLog.map((d) => {
      const reasonLabel = DEATH_REASON_LABELS[d.reason] || '未知';
      const reasonColor = d.reason === 'extreme' ? '#ff3860' : '#ffaa00';
      const ago = (simT - d.simT).toFixed(1);
      return `
        <div style="margin-top:5px">
          <div><span style="color:#888">T-${ago}</span>  <span style="color:#ff6688">第 ${d.deathNum} 次</span> · <span style="color:${reasonColor};font-weight:600">${reasonLabel}</span></div>
          <div style="opacity:0.6;font-size:10px;padding-left:10px">存续 ${d.civDuration.toFixed(1)} 纪元</div>
        </div>
      `;
    }).join('');

    // Civilization chronicle — surfaces / underground / dehydrated /
    // rehydrating transitions the civilization went through. Same T-N
    // format as the era log so the user can correlate the two.
    const civHistoryRows = civHistory.map((h) => {
      const ago = (simT - h.simT).toFixed(1);
      return `
        <div style="margin-top:5px">
          <div><span style="color:#888">T-${ago}</span>  <span style="font-weight:600">${h.verb}</span></div>
          ${h.desc ? `<div style="opacity:0.6;font-size:10px;padding-left:10px">${h.desc}</div>` : ''}
        </div>
      `;
    }).join('');

    diagPanelBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px"><span style="opacity:0.7">纪元:</span><span style="color:${currentColor};font-weight:600">${currentEraLabel}</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">行动:</span><span style="font-weight:600;color:${phaseInfo.color}">${phaseInfo.emoji} ${phaseInfo.label}</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">温度指数:</span><span style="font-family:monospace;color:${tempInfo.color}">${T.toFixed(1)} (${tempInfo.label})</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">近恒星:</span><span style="font-family:monospace;color:#ffca28">${minD.toFixed(1)} 单位</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">质心距离:</span><span style="font-family:monospace;color:#42a5f5">${baryD.toFixed(0)} 单位</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">已持续:</span><span style="font-family:monospace;color:#aaa">${timeInEra} 纪元</span></div>
      ${historyRows.length > 0 ? `
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">📊 纪元历程</div>
        ${historyRows}
      ` : ''}
      ${civHistoryRows.length > 0 ? `
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">🏛️ 文明大事记</div>
        ${civHistoryRows}
      ` : ''}
      ${deathRows.length > 0 ? `
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">💀 文明消亡记录</div>
        ${deathRows}
      ` : ''}
    `;
  }

  function snapshotBodies() {
    return [
      [state[0], state[1], state[2]],
      [state[3], state[4], state[5]],
      [state[6], state[7], state[8]],
      [state[9], state[10], state[11]],
    ];
  }

  let raf = 0;
  const frame = (now) => {
    if (document.hidden) {
      raf = 0;
      return;
    }
    const real = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (started) {
      acc += real * speed;
      acc = Math.min(acc, 0.5);
      while (acc > 0) {
        stepThreeBody(state, params, SUB_DT);
        simT += SUB_DT;
        // Trackers run once per physics sub-step (not per frame) so high
        // time multipliers never skip a z=0 crossing or bias the λ estimate.
        lyapunovTracker.update(state, params, SUB_DT);
        poincareTracker.update(state, simT);
        if (isEscaped(state)) {
          // numerical blowup safety: recycle to initial state
          state = initialState(chaos);
          simT = 0;
          eraDetector.reset();
          flyingStarTracker.reset();
          lyapunovTracker.reset();
          poincareTracker.reset();
          r.reset();
          acc = 0;
          deaths = 0;
          lastDeathSimT = 0;
          totalEraSec = 0;
          extremeSince = null;
          singleGrazingSince = null;
          deathCooldownUntil = 0;
          lastHotSimT = -Infinity;
          lastColdSimT = -Infinity;
          deathLog.length = 0;
          eraHistory.length = 0;
          currentEra = null;
          currentEraStartedAt = 0;
          longestStableEra = 0;
          longestChaoticEra = 0;
          civCurrentPhase = 'emerging';
          civHistory.length = 0;
          civRehydrationT = null;
          break;
        }
        r.pushTrails(snapshotBodies());
        acc -= SUB_DT;
      }
      r.setBodies(snapshotBodies());
      const era = eraDetector.classify(planetBaryDist(state), minStarDist(state), countHeatingStars(state), simT);
      // flyingStarTracker needs an updated state each frame regardless of era
      // so its history stays continuous.
      flyingStarTracker.update(state, simT);
      setBadge(era);
      // Civilization death detection: 炼狱 + 寒冰 must overlap in TIME,
      // not just coexist within the rolling window. We stamp the simT
      // whenever the current frame qualifies as hot (2+ heating stars)
      // or cold (no heating stars + planet > 600 from barycenter); then
      // require BOTH stamps to fall within EXTREME_OVERLAP_WINDOW.
      // Sustained single-star grazing (one star < 25 units away for
      // SINGLE_GRAZE_GRACE simT) is an independent death trigger —
      // represents the planet surface being cooked long enough that no
      // civilization survives.
      const stats = eraDetector.getStats();
      const heatingStarsNow = countHeatingStars(state);
      const baryNow = planetBaryDist(state);
      const minDNow = minStarDist(state);
      const isHotNow = heatingStarsNow >= 2;
      const isColdNow = heatingStarsNow === 0 && baryNow > 600;
      const isGrazingNow = heatingStarsNow === 1 && minDNow < 25;
      const isThreeSunNow = heatingStarsNow === 3;
      if (isHotNow) lastHotSimT = simT;
      if (isColdNow) lastColdSimT = simT;
      const recentlyHot = simT - lastHotSimT <= EXTREME_OVERLAP_WINDOW;
      const recentlyCold = simT - lastColdSimT <= EXTREME_OVERLAP_WINDOW;
      const isExtreme = recentlyHot && recentlyCold;
      const inCooldown = simT < deathCooldownUntil;
      if (isExtreme && !inCooldown) {
        if (extremeSince === null) extremeSince = simT;
        else if (simT - extremeSince > EXTREME_GRACE) {
          triggerDeath('extreme');
        }
      } else {
        extremeSince = null;
      }
      // Grazing trigger — independent of the extreme-overlap path.
      // If both fire in the same frame, the extreme call wins because
      // the early-return is implicit: triggerDeath() sets a 12-simT
      // cooldown, so the grazing block below is gated out by
      // `!inCooldown` on the very next iteration.
      if (isGrazingNow && !inCooldown) {
        if (singleGrazingSince === null) singleGrazingSince = simT;
        else if (simT - singleGrazingSince > SINGLE_GRAZE_GRACE) {
          triggerDeath('grazing');
        }
      } else {
        singleGrazingSince = null;
      }
      // 三日凌空 trigger — independent path. The novel frames three
      // simultaneous heating stars as catastrophic on its own: no
      // shade is possible, three radiation sources cook the surface
      // from every direction, the civilization is over the moment
      // all three suns are in range. The extreme path can't fire
      // here because 寒冰 requires heatingStarsNow === 0, which is
      // never true while all three stars are in range. No grace
      // period — sustained 3-sun is unsurvivable, not a near-miss.
      if (isThreeSunNow && !inCooldown) {
        triggerDeath('three-suns');
      }
      // Effective era for UI: 极端 takes precedence over stable/chaotic
      // so the panel highlights the about-to-die state.
      const uiEra = isExtreme ? 'extreme' : era;
      recordEraTransition(uiEra);
      updateCivilizationPhase(era, isExtreme);
      updateCivHud(uiEra, isExtreme);
      updateDiagPanel(uiEra, isExtreme);
    } else {
      // pre-start: render initial state, no advance, no trails
      r.setBodies(snapshotBodies());
      setBadge('warmup');
      updateCivilizationPhase(null, false);
      updateCivHud('warmup', false);
      updateDiagPanel('warmup', false);
    }
    r.render();
    if (showChaosViz) {
      chaosOverlay.draw(lyapunovTracker.getStats(), poincareTracker.getPoints());
    }
    raf = requestAnimationFrame(frame);
  };
  const onVisibility = () => {
    if (!document.hidden && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    update(next) {
      params = { ...params, ...next };
    },
    setSpeed(v) { speed = v; },
    setZoom(v) { r.setZoom(v); },
    setStarSize(which, radius) { r.setStarSize(which, radius); },
    setShowBodyNames(show) { r.setShowBodyNames(show); },
    setShowChaosViz(show) {
      showChaosViz = !!show;
      chaosOverlay.setVisible(showChaosViz);
    },
    setChaos(v) {
      chaos = v;
      // If we're idle (or paused), the user can re-roll the ICs live by
      // dragging the slider. When running, the perturbation only takes
      // effect at the next reset — the running sim already has its own
      // trajectory and a mid-flight velocity kick would be a jarring,
      // physically meaningless impulse.
      if (!started) {
        state = initialState(chaos);
        simT = 0;
        eraDetector.reset();
        flyingStarTracker.reset();
        lyapunovTracker.reset();
        poincareTracker.reset();
        r.reset();
      }
    },
    setPlanetMode(mode) {
      // 'test' | 'star' | 'tethered'. See the closure comment above.
      // Mass follows mode: 'star' gives the planet real weight; the
      // other two keep it at the test-body value.
      planetMode = mode;
      params.planetMass = (mode === 'star') ? 5 : 0.001;
      params.planetMode = mode;
      // No state reset. The new params take effect on the next RK4
      // step. For 'tethered' this means the planet starts feeling the
      // pull immediately (if it happens to be > TETHER_DEAD from any
      // star, it'll curve back). For 'star' the planet's gravitational
      // influence on the stars appears from the next step — no
      // instantaneous impulse, since planet starts at M=0.001 and the
      // mass just becomes 5 mid-trajectory (smooth in the integrator).
    },
    isStarted() { return started; },
    toggleStart() {
      if (started) {
        this.reset();
      } else {
        started = true;
        opts.onStateChange?.(started);
      }
      return started;
    },
    pause() {
      started = false;
      opts.onStateChange?.(started);
    },
    resume() {
      started = true;
      last = performance.now();
      opts.onStateChange?.(started);
    },
    reset() {
      state = initialState(chaos);
      simT = 0;
      eraDetector.reset();
      flyingStarTracker.reset();
      lyapunovTracker.reset();
      poincareTracker.reset();
      r.reset();
      started = false;
      deaths = 0;
      lastDeathSimT = 0;
      totalEraSec = 0;
      extremeSince = null;
      singleGrazingSince = null;
      deathCooldownUntil = 0;
      lastHotSimT = -Infinity;
      lastColdSimT = -Infinity;
      deathLog.length = 0;
      eraHistory.length = 0;
      currentEra = null;
      currentEraStartedAt = 0;
      longestStableEra = 0;
      longestChaoticEra = 0;
      civCurrentPhase = 'emerging';
      civHistory.length = 0;
      civRehydrationT = null;
      opts.onStateChange?.(started);
    },
    dispose() {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      if (deathFlashTimer !== null) clearTimeout(deathFlashTimer);
      el.removeEventListener('click', onHostClick);
      mobileQuery.removeEventListener('change', onMobileQueryChange);
      diagPanelHeader.removeEventListener('click', onDiagToggle);
      civHudHeader.removeEventListener('click', onCivToggle);
      r.dispose();
      chaosOverlay.dispose();
      if (el.contains(badge)) el.removeChild(badge);
      if (el.contains(card)) el.removeChild(card);
      if (el.contains(deathOverlay)) el.removeChild(deathOverlay);
      if (el.contains(leftStack)) el.removeChild(leftStack);
      // diagPanel is appended directly to `el` (not leftStack) for its
      // top-right CSS positioning — it was leaking on every module switch.
      if (el.contains(diagPanel)) el.removeChild(diagPanel);
    },
  };
}
