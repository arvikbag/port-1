import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'text';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [tag, setTag] = useState('');
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, [contenteditable="true"]')) {
        setMode('text');
        setTag('');
        return;
      }

      const custom = target.closest<HTMLElement>('[data-cursor]');
      if (custom) {
        setMode('pointer');
        setTag(custom.getAttribute('data-cursor') || '');
        return;
      }

      const interactive = target.closest<HTMLElement>('a, button, [role="button"]');
      if (interactive) {
        setMode('pointer');
        if (interactive.tagName === 'A' && (interactive as HTMLAnchorElement).target === '_blank') {
          setTag('ext');
        } else {
          setTag('exec');
        }
        return;
      }

      setMode('default');
      setTag('');
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: rawX, y: rawY }}
      className="pointer-events-none fixed top-0 left-0 z-[80]"
    >
      {mode === 'text' ? (
        <div className="-mt-2.5 h-5 w-[2px] bg-[var(--accent)]" />
      ) : (
        <div className="relative">
          {/* Crisp Architectural CAD Crosshair + Vector Tip */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`transition-transform duration-100 ${clicking ? 'scale-90' : 'scale-100'}`}
          >
            <path
              d="M2 2L17 8.5L10.5 10.8L8.2 17.5L2 2Z"
              fill={mode === 'pointer' ? 'var(--accent)' : 'var(--ink)'}
              stroke="var(--bg)"
              strokeWidth="1.4"
              strokeLinejoin="miter"
            />
            {mode === 'pointer' && (
              <rect
                x="14"
                y="14"
                width="6"
                height="6"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />
            )}
          </svg>

          {/* Subtle Coordinate / Action Bracket */}
          <div className="font-mono-code absolute top-5 left-4 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[9px] leading-none whitespace-nowrap text-[var(--ink-muted)]">
            {mode === 'pointer' && tag ? (
              <span className="text-[var(--accent)]">[{tag}]</span>
            ) : (
              <span>
                {coords.x},{coords.y}
              </span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
