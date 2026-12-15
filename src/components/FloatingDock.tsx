import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Activity,
  Award,
  Code2,
  FileText,
  Home,
  Mail,
  Sparkles,
} from 'lucide-react';

export type AuraTheme = 'cobalt' | 'emerald' | 'amber' | 'violet';

interface FloatingDockProps {
  aura: AuraTheme;
  onChangeAura: (aura: AuraTheme) => void;
  onOpenResume: () => void;
}

const DOCK_ITEMS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Brief & Stack', href: '#about', icon: Sparkles },
  { label: 'DSA Lab', href: '#dsa-lab', icon: Activity },
  { label: 'Projects', href: '#projects', icon: Code2 },
  { label: 'Academics', href: '#education', icon: Award },
  { label: 'Contact', href: '#contact', icon: Mail },
];

const AURAS: { id: AuraTheme; label: string; dot: string }[] = [
  { id: 'cobalt', label: 'Cobalt Cyan', dot: 'bg-blue-500' },
  { id: 'emerald', label: 'Emerald Matrix', dot: 'bg-emerald-500' },
  { id: 'amber', label: 'Solar Amber', dot: 'bg-orange-500' },
  { id: 'violet', label: 'Cyber Violet', dot: 'bg-violet-500' },
];

function DockButton({
  label,
  href,
  icon: Icon,
  mouseX,
}: {
  label: string;
  href: string;
  icon: typeof Home;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [36, 50, 36]);
  const width = useSpring(widthSync, { mass: 0.15, stiffness: 260, damping: 18 });

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ width, height: width }}
      className="group relative flex items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-slate-200 transition-colors hover:border-white/30 hover:bg-white/15 hover:text-white"
      aria-label={label}
    >
      <Icon className="h-4 w-4" />
      <span className="pointer-events-none absolute -top-9 rounded-lg border border-white/15 bg-slate-950/95 px-2.5 py-1 font-mono-code text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </motion.a>
  );
}

export function FloatingDock({ aura, onChangeAura, onOpenResume }: FloatingDockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-30 hidden justify-center px-4 md:flex">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="neo-glass pointer-events-auto flex items-center gap-2 rounded-3xl border border-white/15 px-3 py-2"
      >
        {DOCK_ITEMS.map((item) => (
          <DockButton key={item.href} {...item} mouseX={mouseX} />
        ))}

        <div className="mx-1 h-7 w-px bg-white/15" />

        <button
          type="button"
          onClick={onOpenResume}
          className="group relative flex h-9 items-center gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-3 font-mono-code text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
        >
          <FileText className="h-3.5 w-3.5 text-cyan-300" />
          <span>CV</span>
        </button>

        <div className="mx-1 h-7 w-px bg-white/15" />

        {/* Live Aura Atmosphere Switcher */}
        <div className="flex items-center gap-1.5 px-1" title="Switch Portfolio Aura">
          {AURAS.map((a) => {
            const active = aura === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => onChangeAura(a.id)}
                className={`h-4 w-4 rounded-full ${a.dot} transition-transform ${
                  active ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-[#040711]' : 'opacity-65 hover:opacity-100'
                }`}
                aria-label={`Switch theme aura to ${a.label}`}
                title={`Aura: ${a.label}`}
              />
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
