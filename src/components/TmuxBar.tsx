import { useEffect, useState } from 'react';

interface TmuxBarProps {
  onOpenShortcuts: () => void;
  onOpenPalette: () => void;
}

export function TmuxBar({ onOpenShortcuts, onOpenPalette }: TmuxBarProps) {
  const [scrollPct, setScrollPct] = useState(0);
  const [section, setSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setScrollPct(Math.min(100, Math.max(0, pct)));

      const pos = window.scrollY + 180;
      document.querySelectorAll<HTMLElement>('section[id]').forEach((el) => {
        if (pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setSection(el.id);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="font-mono-code fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1 text-[11px] text-[var(--ink-muted)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-bold text-[#09090b]">
            NORMAL
          </span>
          <span className="text-[var(--ink)]">~/arvikbag/{section}.tsx</span>
          <span className="hidden text-[var(--ink-faint)] sm:inline">utf-8</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden hover:text-[var(--ink)] sm:inline"
          >
            / search
          </button>
          <button
            type="button"
            onClick={onOpenShortcuts}
            className="hover:text-[var(--accent)]"
          >
            ? keymap
          </button>
          <span className="tabular-nums text-[var(--ink)]">{scrollPct}%</span>
        </div>
      </div>
    </div>
  );
}
