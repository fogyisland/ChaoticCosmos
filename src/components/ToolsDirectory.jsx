// vibecomos/src/components/ToolsDirectory.jsx
// 横向轨道式工具目录（平板友好）：每个分类是一条可左右滑动的卡片带。
// 点击卡片后在应用内嵌 iframe 打开，不再新开标签页，返回即回到目录，
// 保留使用上下文。内嵌容器与底层 HTML 同源，零外链约束不受影响。

import { useEffect, useRef, useState } from 'react';
import { attachMouseDragScroll } from '../utils/dragScroll.js';

const GROUPS = [
  {
    title: '数学与算法',
    kicker: 'MATH & ALGORITHMS',
    accent: '#a78bfa',
    accent2: '#7c5cff',
    tools: [
      { file: 'pi.html', emoji: '🎯', name: '蒙特卡洛求 π', desc: '随机投点逼近圆周率 · 收敛曲线', tag: '概率' },
      { file: 'fractal.html', emoji: '🌀', name: '分形与算法艺术', desc: '曼德博 / 洛伦兹 / 双摆 · 可存壁纸', tag: '混沌' },
      { file: 'meteor.html', emoji: '☄️', name: '流星雨模拟', desc: 'ZHR · 辐射点 · 速度 · 亮度', tag: '天文' },
      { file: 'universe25.html', emoji: '🐭', name: '25号宇宙', desc: 'Agent 种群模拟器 · 密度压力崩溃', tag: '社科' },
    ],
  },
  {
    title: '饮食与护肤',
    kicker: 'LIFE SCIENCE',
    accent: '#fb923c',
    accent2: '#ff2442',
    tools: [
      { file: 'skincare.html', emoji: '🧪', name: '护肤品成分检测', desc: '早C晚A / 刷酸 · 配伍与 pH 适配', tag: '美妆' },
      { file: 'kitchen.html', emoji: '🍳', name: '科学厨房', desc: '萃取率 · 热传导熟度 · 血糖曲线', tag: '饮食' },
      { file: 'sunlight.html', emoji: '🏠', name: '居家日照', desc: '朝向楼层 · 植物推荐 · 窗帘隔热', tag: '家居' },
    ],
  },
  {
    title: '感官与认知',
    kicker: 'MIND & SENSES',
    accent: '#38bdf8',
    accent2: '#22d3ee',
    tools: [
      { file: 'senses.html', emoji: '👁️', name: '感官极限挑战', desc: '色相 / 高频听力 / 毫秒反应', tag: '自测' },
      { file: 'illusion.html', emoji: '🌀', name: '视错觉实验室', desc: '棋盘阴影 · Stroop · 缪勒-莱尔', tag: '心理' },
      { file: 'phonics.html', emoji: '🔊', name: '趣味拼读', desc: '音高波形 · CVC 自然拼读游戏', tag: '亲子' },
    ],
  },
  {
    title: '探索与实验',
    kicker: 'EXPLORE & EXPERIMENT',
    accent: '#34d399',
    accent2: '#10b981',
    tools: [
      { file: 'lab.html', emoji: '⚗️', name: '安全虚拟实验室', desc: '试剂反应 · 串并联电路', tag: '理化' },
      { file: 'micro.html', emoji: '🔬', name: '尺度探索器', desc: '从夸克到可观测宇宙 · 45 数量级', tag: '科普' },
    ],
  },
];

export default function ToolsDirectory() {
  const [activeTool, setActiveTool] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [frameLoading, setFrameLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('全部');
  const dirRef = useRef(null);

  useEffect(() => {
    if (activeTool || !dirRef.current) return;
    const rails = dirRef.current.querySelectorAll('.tool-rail');
    const cleanups = Array.from(rails).map((r) => attachMouseDragScroll(r));
    return () => cleanups.forEach((fn) => fn());
  }, [activeTool, query, selectedGroup]);

  const openTool = (tool) => {
    setFrameLoading(true);
    setActiveTool(tool);
  };

  // ---- In-app viewer (no new tab) ----
  if (activeTool) {
    const src = `./tools/${activeTool.file}`;
    return (
      <div className="tool-viewer absolute inset-0 flex flex-col px-3 pt-16 pb-20">
        <div className="tool-viewer-bar flex items-center gap-2 flex-none px-3 py-2 rounded-t-2xl">
          <button
            onClick={() => setActiveTool(null)}
            className="tool-back flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold active:scale-95"
            aria-label="返回工具目录"
          >
            ← <span className="hidden sm:inline">返回目录</span>
          </button>
          <span className="text-base leading-none">{activeTool.emoji}</span>
          <span className="text-xs font-bold text-white/90 truncate">{activeTool.name}</span>
          <span className="text-[10px] text-white/35 px-2 py-0.5 rounded-full border border-white/10 hidden md:inline">
            {activeTool.tag}
          </span>
          <div className="flex-1" />
          <button
            onClick={() => { setFrameLoading(true); setReloadKey((k) => k + 1); }}
            className="tool-mini px-2.5 py-1.5 rounded-lg text-[11px] font-semibold active:scale-95"
            aria-label="重新加载工具"
          >
            ↺ 重载
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-mini px-2.5 py-1.5 rounded-lg text-[11px] font-semibold active:scale-95"
            title="新标签打开（可选）"
          >
            ↗ 新窗
          </a>
        </div>
        <div className="relative flex-1 w-full flex flex-col">
          {frameLoading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#08080e]/85 rounded-b-2xl pointer-events-none">
              <div className="glass-panel px-4 py-2 flex items-center gap-2 text-xs text-white/75">
                <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-pulse" />
                正在加载工具…
              </div>
            </div>
          )}
          <iframe
            key={`${activeTool.file}-${reloadKey}`}
            src={src}
            title={activeTool.name}
            onLoad={() => setFrameLoading(false)}
            className="tool-frame flex-1 w-full"
          />
        </div>
      </div>
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const visibleGroups = GROUPS
    .filter((g) => selectedGroup === '全部' || g.title === selectedGroup)
    .map((g) => ({
      ...g,
      tools: normalizedQuery
        ? g.tools.filter((t) =>
            `${t.name} ${t.desc} ${t.tag}`.toLowerCase().includes(normalizedQuery),
          )
        : g.tools,
    }))
    .filter((g) => g.tools.length > 0);

  // ---- Horizontal rails ----
  return (
    <div ref={dirRef} className="tools-dir absolute inset-0 overflow-y-auto overscroll-contain px-4 pt-20 pb-28 md:px-8">
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-7 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[10px] tracking-[0.2em] text-white/55 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-xhs-red animate-twinkle" />
            VIBECOSMOS LAB · 12 TOOLS
          </div>
          <h1 className="tools-hero-title text-3xl md:text-5xl font-black leading-tight tracking-tight">
            实用<span className="tools-hero-accent">科学工具</span>
          </h1>
          <p className="text-sm text-white/55 mt-3 max-w-lg mx-auto leading-relaxed">
            横向滑动浏览 · 点击即可在应用内打开，不用新开页面
          </p>
          <div className="flex items-center justify-center gap-5 mt-5 text-[11px] text-white/45">
            <span><b className="text-white/85">12</b> 个工具</span>
            <span className="w-px h-3 bg-white/15" />
            <span><b className="text-white/85">4</b> 大分类</span>
            <span className="w-px h-3 bg-white/15" />
            <span><b className="text-white/85">0</b> 外链依赖</span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <div className="relative w-full sm:w-64">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索工具名称、标签或关键词…"
                aria-label="搜索科学工具"
                className="w-full rounded-full bg-white/[0.06] border border-white/15 px-3.5 py-1.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-xhs-pink"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {['全部', ...GROUPS.map((g) => g.title)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedGroup(cat)}
                  className={
                    'px-2.5 py-1 rounded-full text-[11px] border transition active:scale-95 ' +
                    (selectedGroup === cat
                      ? 'bg-xhs-red/80 border-xhs-pink text-white font-semibold'
                      : 'bg-white/[0.04] border-white/10 text-white/65 hover:text-white hover:bg-white/10')
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {visibleGroups.length === 0 ? (
          <div className="glass-panel max-w-md mx-auto p-6 text-center text-xs text-white/60">
            没有匹配「{query}」的工具
            <button
              type="button"
              onClick={() => { setQuery(''); setSelectedGroup('全部'); }}
              className="block mx-auto mt-3 text-xhs-pink underline"
            >
              清除筛选
            </button>
          </div>
        ) : visibleGroups.map((group, groupIndex) => (
          <section key={group.title} className="mb-7">
            <div className="flex items-center gap-3 mb-3 px-1">
              <span
                className="w-8 h-8 rounded-xl grid place-items-center text-sm font-black flex-none"
                style={{
                  background: `linear-gradient(135deg, ${group.accent}33, ${group.accent2}22)`,
                  border: `1px solid ${group.accent}55`,
                  color: group.accent,
                }}
              >
                {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <div className="flex-none">
                <h2 className="text-base font-bold text-white/95 tracking-wide leading-tight">
                  {group.title}
                </h2>
                <div className="text-[9px] tracking-[0.22em] text-white/35 mt-0.5">
                  {group.kicker}
                </div>
              </div>
              <div
                className="h-px flex-1"
                style={{ background: `linear-gradient(90deg, ${group.accent}66, transparent)` }}
              />
              <span className="text-[10px] text-white/30 flex-none hidden sm:inline">→ 左右滑动</span>
            </div>

            <div className="tool-rail">
              {group.tools.map((tool, index) => (
                <button
                  key={tool.file}
                  onClick={() => openTool(tool)}
                  className="tool-card group relative block text-left rounded-2xl p-4"
                  style={{
                    '--tool-accent': group.accent,
                    '--tool-accent-2': group.accent2,
                    animationDelay: `${(groupIndex * 4 + index) * 45}ms`,
                  }}
                  aria-label={`打开${tool.name}`}
                >
                  <span className="tool-card-glow" aria-hidden="true" />
                  <div className="relative flex items-start justify-between gap-2">
                    <span className="tool-emoji text-3xl leading-none">{tool.emoji}</span>
                    <span className="text-[10px] text-white/40 px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap">
                      {tool.tag}
                    </span>
                  </div>
                  <div className="relative text-sm font-bold text-white mt-3">{tool.name}</div>
                  <div className="relative text-[11px] text-white/55 mt-1.5 leading-relaxed h-[2.8em]">
                    {tool.desc}
                  </div>
                  <div className="relative mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-wide text-white/40 group-hover:text-white/80 transition-colors">
                      在应用内打开
                    </span>
                    <span className="tool-arrow w-6 h-6 rounded-full grid place-items-center text-xs" aria-hidden>
                      →
                    </span>
                  </div>
                </button>
              ))}
              {/* trailing spacer keeps the last card fully scrollable */}
              <div className="flex-none w-1" aria-hidden="true" />
            </div>
          </section>
        ))}

        <div className="text-center text-[11px] text-white/35 leading-relaxed pb-4">
          全部为单文件 HTML · 无外链 / 无依赖 · 可离线打开<br />
          点击卡片在应用内打开；如需独立页面，可在查看器里选「↗ 新窗」
        </div>
      </div>
    </div>
  );
}
