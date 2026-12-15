import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

const FIRST_NAME = 'ARVIK'.split('');
const LAST_NAME = 'BAG'.split('');
const COLUMNS = [0, 1, 2, 3, 4];

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out curve for luxury counter pacing
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setRevealing(true), 240);
        setTimeout(() => onComplete(), 960);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden">
      {/* 5-Column Staggered Architectural Wave Curtains */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
        {COLUMNS.map((col) => (
          <motion.div
            key={col}
            initial={{ y: '0%' }}
            animate={{ y: revealing ? '-105%' : '0%' }}
            transition={{
              duration: 0.62,
              delay: revealing ? col * 0.055 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full border-r border-white/[0.04] bg-[#03060f] last:border-r-0"
          />
        ))}
      </div>

      {/* Center Kinetic Emblem + Masked Name Stage */}
      <motion.div
        animate={{
          opacity: revealing ? 0 : 1,
          y: revealing ? -24 : 0,
          scale: revealing ? 0.96 : 1,
        }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        {/* Self-Drawing Geometric SVG Monogram & Precision Ring */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="intro-ring-grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--accent-1)" />
                <stop offset="100%" stopColor="var(--accent-2)" />
              </linearGradient>
            </defs>

            {/* Outer Dashed Compass Ring */}
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Animated Progress Arc */}
            <motion.circle
              cx="60"
              cy="60"
              r="46"
              stroke="url(#intro-ring-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress / 100 }}
              transition={{ duration: 0.08, ease: 'linear' }}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
            />

            {/* Self-Drawing "A" & "B" Monogram Strokes */}
            <motion.path
              d="M36 78 L50 38 L64 78 M41 64 H59"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M70 38 V78 M70 38 H82 C88 38 91 42 91 47 C91 52 88 56 82 56 H70 M70 56 H84 C90 56 93 60 93 67 C93 73 89 78 82 78 H70"
              stroke="url(#intro-ring-grad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        {/* Overflow-Masked Staggered Typographic Reveal */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <div className="flex overflow-hidden py-1">
            {FIRST_NAME.map((ch, idx) => (
              <motion.span
                key={`f-${idx}`}
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.52,
                  delay: 0.12 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-syne inline-block text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
              >
                {ch}
              </motion.span>
            ))}
          </div>

          <div className="flex overflow-hidden py-1">
            {LAST_NAME.map((ch, idx) => (
              <motion.span
                key={`l-${idx}`}
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.52,
                  delay: 0.38 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="accent-gradient-text font-syne inline-block text-4xl font-extrabold tracking-tight sm:text-6xl"
              >
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Crisp Role Tag + Tabular Counter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="mt-4 flex items-center gap-4 font-mono-code text-xs"
        >
          <span className="uppercase tracking-[0.26em] text-slate-400">
            Developer Portfolio
          </span>
          <span className="h-3 w-px bg-white/15" />
          <span className="w-11 text-right font-bold tabular-nums text-cyan-300">
            {String(progress).padStart(2, '0')}%
          </span>
        </motion.div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-7 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
        >
          Skip →
        </button>
      </motion.div>
    </div>
  );
}
