import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'text';

interface TrailDot {
  id: number;
  x: number;
  y: number;
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState<string>('');
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const lastTrailRef = useRef(0);

  // 1:1 instant coordinates so the pointer tip has zero lag
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Subtle trailing orbital halo
  const haloX = useSpring(rawX, { stiffness: 460, damping: 30, mass: 0.25 });
  const haloY = useSpring(rawY, { stiffness: 460, damping: 30, mass: 0.25 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const now = performance.now();
      if (now - lastTrailRef.current > 28) {
        lastTrailRef.current = now;
        const id = now + Math.random();
        setTrail((prev) => [...prev.slice(-7), { id, x: e.clientX, y: e.clientY }]);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, [contenteditable="true"]')) {
        setMode('text');
        setLabel('');
        return;
      }

      const customTarget = target.closest<HTMLElement>('[data-cursor]');
      if (customTarget) {
        setMode('pointer');
        setLabel(customTarget.getAttribute('data-cursor') || '');
        return;
      }

      const interactive = target.closest<HTMLElement>('a, button, [role="button"]');
      if (interactive) {
        setMode('pointer');
        if (interactive.tagName === 'A' && (interactive as HTMLAnchorElement).target === '_blank') {
          setLabel('OPEN ↗');
        } else {
          setLabel('CLICK');
        }
        return;
      }

      setMode('default');
      setLabel('');
    };

    const onDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 450);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <>
      {/* Glowing Comet Trail Particles */}
      {trail.map((dot, idx) => {
        const ratio = (idx + 1) / trail.length;
        return (
          <div
            key={dot.id}
            aria-hidden="true"
            style={{
              left: dot.x,
              top: dot.y,
              width: 4 + ratio * 4,
              height: 4 + ratio * 4,
              opacity: ratio * 0.45,
              backgroundColor: 'var(--accent-2)',
              transform: 'translate(-50%, -50%)',
            }}
            className="pointer-events-none fixed z-[68] rounded-full blur-[0.5px] transition-opacity duration-200"
          />
        );
      })}

      {/* Click Ripple Pulse */}
      {bursts.map((b) => (
        <motion.div
          key={b.id}
          aria-hidden="true"
          initial={{ scale: 0.25, opacity: 0.8 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          style={{
            left: b.x - 16,
            top: b.y - 16,
            borderColor: 'var(--accent-2)',
          }}
          className="pointer-events-none fixed z-[70] h-8 w-8 rounded-full border-2"
        />
      ))}

      {/* Trailing Neon Halo Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: haloX,
          y: haloY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: mode === 'pointer' ? 'var(--accent-2)' : 'rgba(148, 163, 184, 0.35)',
        }}
        animate={{
          width: mode === 'pointer' ? 42 : 24,
          height: mode === 'pointer' ? 42 : 24,
          opacity: mode === 'text' ? 0 : 1,
          backgroundColor: mode === 'pointer' ? 'rgba(6, 182, 212, 0.12)' : 'transparent',
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[69] rounded-full border border-dashed"
      />

      {/* Interactive Micro-Badge */}
      <AnimatePresence>
        {label && mode === 'pointer' && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.12 }}
            style={{
              x: rawX,
              y: rawY,
              translateX: '24px',
              translateY: '18px',
              background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
            }}
            className="pointer-events-none fixed top-0 left-0 z-[73] rounded-full px-2 py-0.5 font-mono-code text-[9px] font-bold tracking-wider text-white shadow-lg"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unique Custom Vector Stealth Dart Icon (Hotspot at exact top-left tip 0,0) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          filter: 'drop-shadow(0 0 8px var(--accent-glow))',
        }}
        animate={{
          scale: mode === 'pointer' ? 1.15 : mode === 'text' ? 0.8 : 1,
          rotate: mode === 'pointer' ? -8 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-[74]"
      >
        {mode === 'text' ? (
          <div
            style={{ backgroundColor: 'var(--accent-2)' }}
            className="-mt-3 h-6 w-[2.5px] rounded-full shadow-[0_0_10px_var(--accent-glow)]"
          />
        ) : (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="cursor-grad" x1="2" y1="2" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="var(--accent-2)" />
                <stop offset="100%" stopColor="var(--accent-1)" />
              </linearGradient>
            </defs>
            {/* Stealth futuristic arrow dart */}
            <path
              d="M3 2.5L23.5 11.2L14.2 14.5L10.8 23.8L3 2.5Z"
              fill="url(#cursor-grad)"
              stroke="#040711"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Inner cyber core highlight */}
            <path
              d="M6.2 6.2L18 11.4L12.6 13.3L10.6 18.8L6.2 6.2Z"
              fill="#ffffff"
              fillOpacity="0.25"
            />
          </svg>
        )}
      </motion.div>
    </>
  );
}
