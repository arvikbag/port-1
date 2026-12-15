import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Command, Eye, FileText, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  heroMode: 'visual' | 'terminal';
  onChangeHeroMode: (mode: 'visual' | 'terminal') => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'DSA Lab', href: '#dsa-lab' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ heroMode, onChangeHeroMode, onOpenCommandPalette, onOpenResume }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      document.querySelectorAll<HTMLElement>('section[id]').forEach((sec) => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          setActiveId(sec.id);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleModeSwitch = (mode: 'visual' | 'terminal') => {
    onChangeHeroMode(mode);
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#2563eb] via-[#06b6d4] to-[#6366f1]"
      />

      <header className="sticky top-0 z-40 px-4 pt-3.5 sm:px-6">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 backdrop-blur-2xl ${
            scrolled
              ? 'border-blue-400/20 bg-[#070b16]/85 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9)]'
              : 'border-white/10 bg-slate-900/50'
          }`}
        >
          <a href="#home" className="group flex items-center gap-2.5 focus:outline-none">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#06b6d4] font-syne text-xs font-extrabold text-white shadow-[0_0_20px_rgba(37,99,235,0.6)] transition-transform group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight text-white sm:inline">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-blue-400/30 bg-blue-500/20"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* React Mode Toggle: Visual vs Interactive Terminal */}
            <div className="flex items-center rounded-full border border-white/12 bg-black/40 p-0.5">
              <button
                type="button"
                onClick={() => handleModeSwitch('visual')}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-mono-code text-[10px] font-semibold transition-all ${
                  heroMode === 'visual'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="h-3 w-3" />
                <span className="hidden sm:inline">Visual</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('terminal')}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-mono-code text-[10px] font-semibold transition-all ${
                  heroMode === 'terminal'
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="h-3 w-3" />
                <span className="hidden sm:inline">CLI</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/5 px-2.5 py-1.5 font-mono-code text-[11px] text-slate-300 hover:border-blue-400/40 hover:text-white md:flex"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="electric-btn hidden items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="neo-glass mx-auto mt-2 max-w-6xl rounded-3xl p-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-3.5 py-2.5 text-xs font-semibold ${
                    activeId === item.href.slice(1)
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/5 text-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="electric-btn flex flex-1 items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-semibold"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume PDF
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono-code text-xs text-white"
              >
                <Command className="h-3.5 w-3.5" />
                Menu
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
