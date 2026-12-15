import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Contact,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS, STATS } from '../data/portfolioData';

interface HeroBentoProps {
  mode: 'visual' | 'terminal';
  onChangeMode: (mode: 'visual' | 'terminal') => void;
  onOpenResume: () => void;
  onNotify: (msg: string) => void;
}

interface TerminalEntry {
  cmd: string;
  output: string[];
}

function ParticleConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: -999, y: -999 };
    const count = Math.min(54, Math.floor((width * height) / 18000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 1,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - dist / 130) * 0.24})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 170) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mdist / 170) * 0.45})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}

function InteractivePortfolioCLI({
  onExit,
  onOpenResume,
}: {
  onExit: () => void;
  onOpenResume: () => void;
}) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: 'welcome',
      output: [
        'Arvik Bag Interactive Shell v2.6 — React Runtime',
        'Type "help" or click a command pill below to inspect my profile.',
      ],
    },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'visual') {
      onExit();
      return;
    }

    let output: string[] = [];
    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  whoami      -> Bio, university & availability',
          '  skills      -> Languages, frontend, DB, tools & core CS',
          '  projects    -> Featured software builds',
          '  education   -> Academic timeline & CGPA',
          '  awards      -> Hackathons & rankings',
          '  contact     -> Email, phone, GitHub, LinkedIn',
          '  resume      -> Open interactive resume viewer',
          '  clear | visual',
        ];
        break;
      case 'whoami':
        output = [
          `Name:         ${PROFILE.name}`,
          `Experience:   ${EXPERIENCE[0].role} @ ${EXPERIENCE[0].company} (${EXPERIENCE[0].period})`,
          `Education:    B.Tech CSBS (4th Year), Ganpat University`,
          `Focus:        Python Development, DSA, Full-Stack & Clean UI`,
          `Status:       ${PROFILE.availability}`,
        ];
        break;
      case 'skills':
        output = SKILL_GROUPS.map(
          (g) => `${g.title.padEnd(18, ' ')} -> ${g.items.map((i) => i.name).join(', ')}`
        );
        break;
      case 'projects':
        output = PROJECTS.map(
          (p) => `[${p.number}] ${p.title} (${p.tech.join(', ')}) -> ${p.liveUrl || p.githubUrl}`
        );
        break;
      case 'education':
        output = EDUCATION.map(
          (e) => `${e.period} | ${e.degree} (${e.scoreLabel}: ${e.scoreValue})`
        );
        break;
      case 'awards':
        output = ACHIEVEMENTS.map((a) => `★ ${a.title} [${a.tag}]`);
        break;
      case 'contact':
        output = [
          `Email:    ${PROFILE.email}`,
          `Phone:    ${PROFILE.phone}`,
          `GitHub:   ${PROFILE.github}`,
          `LinkedIn: ${PROFILE.linkedin}`,
        ];
        break;
      case 'resume':
        onOpenResume();
        output = ['Opening interactive Resume viewer...'];
        break;
      default:
        output = [`Command not found: "${cmd}". Try "help".`];
    }

    setHistory((prev) => [...prev.slice(-6), { cmd, output }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const quickCommands = ['whoami', 'projects', 'skills', 'awards', 'contact', 'resume'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.28 }}
      className="neo-glass mx-auto max-w-4xl overflow-hidden rounded-3xl border border-cyan-400/30"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/80 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-3 flex items-center gap-1.5 font-mono-code text-xs text-cyan-300">
            <Terminal className="h-3.5 w-3.5" />
            arvik@portfolio: ~ (interactive zsh)
          </span>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-code text-[11px] text-slate-300 hover:bg-white/10 hover:text-white"
        >
          Switch to Visual
        </button>
      </div>

      <div className="space-y-4 bg-[#03060f]/90 p-5 font-mono-code text-xs sm:p-6">
        <div className="flex flex-wrap gap-1.5">
          {quickCommands.map((qc) => (
            <button
              key={qc}
              type="button"
              onClick={() => runCommand(qc)}
              className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-500 hover:text-slate-950"
            >
              $ {qc}
            </button>
          ))}
        </div>

        <div className="max-h-[300px] space-y-3 overflow-y-auto pr-1">
          {history.map((item, idx) => (
            <div key={`${item.cmd}-${idx}`} className="space-y-1">
              <p className="text-blue-400">
                <span className="text-emerald-400">arvik@sde</span>:~$ {item.cmd}
              </p>
              {item.output.map((line, i) => (
                <p key={i} className="whitespace-pre-wrap pl-3 text-slate-300">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 pt-3">
          <span className="text-emerald-400">arvik@sde:~$</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Type "help", "projects", or "skills"...'
            className="w-full bg-transparent text-white placeholder:text-slate-600 focus:outline-none"
          />
        </form>
      </div>
    </motion.div>
  );
}

export function HeroBento({ mode, onChangeMode, onOpenResume, onNotify }: HeroBentoProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((p) => (p + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Arvik Bag',
      'N:Bag;Arvik;;;',
      'TITLE:Aspiring Full-Stack & Python Developer',
      'ORG:Ganpat University (B.Tech CSBS)',
      `TEL;TYPE=CELL:${PROFILE.phone}`,
      `EMAIL;TYPE=WORK:${PROFILE.email}`,
      `URL:${PROFILE.github}`,
      'END:VCARD',
    ].join('\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Arvik_Bag.vcf';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Downloaded Arvik_Bag.vcf contact card');
  };

  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16">
      <ParticleConstellation />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {mode === 'terminal' ? (
            <InteractivePortfolioCLI
              key="cli"
              onExit={() => onChangeMode('visual')}
              onOpenResume={onOpenResume}
            />
          ) : (
            <motion.div
              key="visual"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                {/* Left Kinetic Typographic Stage */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-7"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono-code text-[11px] font-medium text-slate-200">
                      {PROFILE.availability}
                    </span>
                  </div>

                  <h1 className="mt-6 font-syne text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl">
                    <span className="block bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                      ARVIK BAG
                    </span>
                  </h1>

                  <div className="mt-4 flex h-8 items-center gap-2.5">
                    <Sparkles className="h-4 w-4 shrink-0 text-cyan-400" />
                    <div className="relative h-7 flex-1 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={PROFILE.roles[roleIndex]}
                          initial={{ y: 16, opacity: 0, filter: 'blur(4px)' }}
                          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                          exit={{ y: -16, opacity: 0, filter: 'blur(4px)' }}
                          transition={{ duration: 0.28 }}
                          className="accent-gradient-text font-mono-code block text-sm font-semibold sm:text-base"
                        >
                          {PROFILE.roles[roleIndex]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    {PROFILE.headline}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href="#projects"
                      className="electric-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      <span>Explore Interactive Work</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
                    >
                      <Download className="h-4 w-4 text-cyan-400" />
                      <span>View Resume</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onChangeMode('terminal')}
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 font-mono-code text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-500 hover:text-slate-950"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      <span>CLI Mode</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-3 font-mono-code text-xs text-slate-300 hover:border-white/25 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{PROFILE.email}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {STATS.map((stat, idx) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.12 + idx * 0.05 }}
                        className="neo-glass rounded-2xl p-3.5"
                      >
                        <p className="font-syne text-2xl font-extrabold text-white">
                          {stat.value}
                        </p>
                        <p className="accent-gradient-text mt-0.5 text-xs font-bold">
                          {stat.label}
                        </p>
                        <p className="text-[10px] text-slate-400">{stat.detail}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Right 3D Flippable Portrait <-> Holographic Dev Pass */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="perspective-1200 relative flex justify-center lg:col-span-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full opacity-75 blur-3xl"
                    style={{
                      background: 'radial-gradient(circle, var(--aura-a), var(--aura-b), transparent 70%)',
                    }}
                  />

                  <div
                    className={`preserve-3d relative w-full max-w-[400px] transition-transform duration-700 ${
                      flipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT: Studio Cutout Portrait */}
                    <div className="backface-hidden neo-glass relative overflow-hidden rounded-[2rem] border border-white/20 p-4 pb-0">
                      <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                          CSBS // 4TH YR
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5">
                            IST {istTime || 'Live'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFlipped(true)}
                            className="flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-semibold text-cyan-200 hover:bg-cyan-500 hover:text-slate-950"
                            title="Flip to Holographic Dev Pass"
                          >
                            <RotateCw className="h-2.5 w-2.5" />
                            <span>ID Pass</span>
                          </button>
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2"
                      >
                        <div className="animate-orbit-cw flex h-64 w-64 items-center justify-center rounded-full border border-white/15">
                          <div className="h-[82%] w-[82%] rounded-full border border-dashed border-cyan-400/25" />
                        </div>
                      </div>

                      <div className="relative z-10 mt-2">
                        <img
                          src={PROFILE.cutoutAvatarUrl}
                          alt={PROFILE.name}
                          className="mx-auto block w-full max-w-[330px] object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.75)]"
                        />
                      </div>

                      <div className="relative z-20 -mx-4 mt-[-36px] flex items-center justify-between gap-2 border-t border-white/10 bg-[#050914]/85 px-5 py-3.5 backdrop-blur-xl">
                        <div>
                          <p className="font-display text-sm font-bold text-white">
                            Ganpat University
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                            <MapPin className="h-3 w-3 text-cyan-400" />
                            Gujarat / Kharagpur, IN
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={PROFILE.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/20"
                            aria-label="GitHub"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/20"
                            aria-label="LinkedIn"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-cyan-500 hover:text-slate-950"
                            aria-label="Email"
                          >
                            <Mail className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* BACK: Holographic Developer Pass */}
                    <div className="backface-hidden rotate-y-180 neo-glass absolute inset-0 flex flex-col justify-between rounded-[2rem] border border-cyan-400/35 p-6">
                      <div>
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <span className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold text-cyan-300">
                            <ShieldCheck className="h-4 w-4" />
                            VERIFIED DEV PASS
                          </span>
                          <button
                            type="button"
                            onClick={() => setFlipped(false)}
                            className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono-code text-[10px] text-slate-300 hover:text-white"
                          >
                            <RotateCw className="h-3 w-3" />
                            Front
                          </button>
                        </div>

                        <div className="mt-4 flex items-center gap-3.5">
                          <img
                            src={PROFILE.avatarUrl}
                            alt={PROFILE.name}
                            className="h-14 w-14 rounded-2xl border border-white/20 object-cover object-top"
                          />
                          <div>
                            <p className="font-syne text-xl font-extrabold text-white">
                              {PROFILE.name}
                            </p>
                            <p className="font-mono-code text-[11px] text-cyan-300">
                              ID: AB-CSBS-2026
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 space-y-2.5 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono-code text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Degree</span>
                            <span className="text-white">B.Tech CSBS (6.78)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Primary</span>
                            <span className="text-cyan-300">Python • C++ • JS</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Database</span>
                            <span className="text-white">MySQL • DBMS</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Email</span>
                            <span className="text-white">{PROFILE.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Phone</span>
                            <span className="text-white">{PROFILE.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={handleDownloadVCard}
                          className="electric-btn flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-bold"
                        >
                          <Contact className="h-4 w-4" />
                          Save Contact Card (.vcf)
                        </button>
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-2.5 font-mono-code text-xs font-semibold text-white hover:bg-white/10"
                        >
                          Inspect Resume PDF
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
