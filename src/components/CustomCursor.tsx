import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'text';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.28 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.28 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, [contenteditable="true"]')) {
        setMode('text');
      } else if (target.closest('a, button, [role="button"]')) {
        setMode('pointer');
      } else {
        setMode('default');
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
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
    <>
      {/* Smooth Trailing Outer Circle */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: mode === 'pointer' ? 'var(--accent)' : 'var(--border-strong)',
          backgroundColor: mode === 'pointer' ? 'var(--accent-soft)' : 'transparent',
        }}
        animate={{
          width: mode === 'pointer' ? 40 : mode === 'text' ? 3 : 28,
          height: mode === 'pointer' ? 40 : mode === 'text' ? 20 : 28,
          borderRadius: mode === 'text' ? '2px' : '9999px',
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[80] border-[1.5px]"
      />

      {/* Instant 1:1 Precision Core Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: mode === 'pointer' ? 'var(--accent-warm)' : 'var(--ink)',
        }}
        animate={{
          scale: mode === 'text' ? 0 : pressed ? 1.4 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="pointer-events-none fixed top-0 left-0 z-[81] h-2 w-2 rounded-full"
      />
    </>
  );
}
