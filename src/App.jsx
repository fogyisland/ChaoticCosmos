import { useState } from 'react';
import CosmosLanding from './components/CosmosLanding.jsx';

const MODULES = [
  { id: 'landing', label: '首页', emoji: '✨' },
  { id: 'threebody', label: '三体混沌', emoji: '🪐' },
  { id: 'solar', label: '太阳系', emoji: '🌌' },
  { id: 'mars', label: '好奇号着陆', emoji: '🚀' },
  { id: 'queqiao', label: '鹊桥中继', emoji: '🌙' },
];

export default function App() {
  const [active, setActive] = useState('landing');

  return (
    <div className="relative w-full h-full text-white">
      {/* 顶部品牌 */}
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 pt-4 pointer-events-none">
        <div className="glass-panel px-3 py-2 flex items-center gap-2 pointer-events-auto">
          <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle" />
          <span className="text-sm font-semibold tracking-wide">VibeCosmos</span>
        </div>
        <a
          className="glass-panel px-3 py-2 text-xs text-white/80 pointer-events-auto"
          href="#about"
        >
          v1.0 · Build in Public
        </a>
      </header>

      {/* 主内容区 */}
      <main className="absolute inset-0">
        <CosmosLanding active={active} onSelect={setActive} />
      </main>

      {/* 底部菜单 */}
      <nav className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 glass-panel flex gap-1 px-2 py-2 max-w-[92vw] overflow-x-auto">
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className={
              'whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition ' +
              (active === m.id
                ? 'accent-glow bg-xhs-red text-white'
                : 'text-white/80 hover:bg-white/10')
            }
          >
            <span className="mr-1">{m.emoji}</span>
            {m.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
