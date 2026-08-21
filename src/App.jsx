// vibecomos/src/App.jsx
import { useState } from 'react';
import CosmosLanding from './components/CosmosLanding.jsx';
import ModuleView from './components/ModuleView.jsx';

const MODULES = [
  { id: 'landing', label: '首页', emoji: '✨' },
  { id: 'threebody', label: '三体混沌', emoji: '🪐' },
  { id: 'solar', label: '太阳系', emoji: '🌌' },
  { id: 'mars', label: '天问着陆', emoji: '🚀' },
  { id: 'queqiao', label: '鹊桥中继', emoji: '🌙' },
];

export default function App() {
  const [active, setActive] = useState('landing');

  return (
    <div className="relative w-full h-full text-white">
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 pt-4 pointer-events-none">
        <div className="glass-panel px-3 py-2 flex items-center gap-2 pointer-events-auto">
          <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle" />
          <span className="text-sm font-semibold tracking-wide">VibeCosmos</span>
        </div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <a className="glass-panel px-3 py-2 text-xs text-white/80" href="#about">
            v1.0 · Build in Public
          </a>
          <button
            className="glass-panel px-3 py-2 text-xs pointer-events-auto active:scale-95"
            onClick={() => {
              const canvas = document.querySelector('canvas');
              if (!canvas) return;
              canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `vibecomos-${Date.now()}.png`;
                a.click();
                URL.revokeObjectURL(url);
              });
            }}
          >
            📸 截图分享
          </button>
        </div>
      </header>

      <main className="absolute inset-0">
        {active === 'landing'
          ? <CosmosLanding active={active} onSelect={setActive} />
          : <ModuleView moduleId={active} />}
      </main>

      <nav className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 glass-panel flex gap-1 px-2 py-2 max-w-[92vw] overflow-x-auto">
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className={
              'whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition ' +
              (active === m.id ? 'accent-glow bg-xhs-red text-white' : 'text-white/80 hover:bg-white/10')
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