// vibecomos/src/components/HelpModal.jsx
// Generic modal overlay for the global ❓ button. Renders sections
// from HELP_CONTENT[moduleId]. Click outside the card (on the
// backdrop) to dismiss; Escape key also closes.
import { useEffect } from 'react';

export default function HelpModal({ open, content, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/55 backdrop-blur-[2px] pointer-events-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div
        className="glass-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto p-5 md:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-white/10">
          <h2 className="text-lg md:text-xl font-semibold tracking-wide text-white">
            {content.title}
          </h2>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="text-white/60 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition"
          >
            ×
          </button>
        </div>

        <div className="space-y-5">
          {content.sections.map((s, i) => (
            <section key={i}>
              <h3 className="text-sm font-semibold text-xhs-red mb-2 tracking-wide">
                {s.heading}
              </h3>
              <p className="text-[13px] md:text-sm leading-relaxed text-white/85 whitespace-pre-line">
                {s.body}
              </p>
              {s.links && s.links.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {s.links.map((l, j) => (
                    <a
                      key={j}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] text-white/90 hover:text-xhs-red underline underline-offset-2 decoration-white/30 hover:decoration-xhs-red transition"
                    >
                      {l.text} ↗
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-white/45 text-center">
          点击卡片外任意处或按 Esc 关闭
        </div>
      </div>
    </div>
  );
}