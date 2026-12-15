import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 1250);
    const t2 = setTimeout(() => onComplete(), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, y: exiting ? -16 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0f172a] px-6 text-white"
    >
      {/* Abstract Morphing Geometric Composition */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Rotating Rounded Architectural Square */}
        <motion.div
          initial={{ rotate: 0, scale: 0.75, opacity: 0 }}
          animate={{ rotate: [0, 45, 90], scale: [0.75, 1.04, 1], opacity: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-20 w-20 rounded-2xl border border-white/25"
        />

        {/* Counter-Rotating Inner Diamond / Circle Morph */}
        <motion.div
          initial={{ rotate: 45, borderRadius: '18%', scale: 0.65 }}
          animate={{ rotate: 0, borderRadius: '50%', scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-14 w-14 border-2 border-[#3b82f6]"
        />

        {/* Orbiting Warm Coral Accent Dot */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute h-24 w-24"
        >
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#ea580c]" />
        </motion.div>

        {/* Center Monogram */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="font-serif-display text-2xl italic tracking-wide text-white"
        >
          ab
        </motion.span>
      </div>

      {/* Masked Editorial Name Reveal */}
      <div className="mt-6 overflow-hidden">
        <motion.p
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
        >
          Arvik <span className="font-serif-display font-normal italic text-[#fb923c]">Bag</span>
        </motion.p>
      </div>

      {/* Minimal Progress Bar */}
      <div className="mt-4 h-[2px] w-36 overflow-hidden rounded-full bg-white/15">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full origin-left bg-gradient-to-r from-[#3b82f6] to-[#ea580c]"
        />
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="font-mono-code mt-6 text-[11px] text-slate-400 transition-colors hover:text-white"
      >
        skip →
      </button>
    </motion.div>
  );
}
