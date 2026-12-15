import { FormEvent, KeyboardEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
  Terminal,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface HeroBentoProps {
  onOpenResume: () => void;
  onNotify: (msg: string) => void;
}

interface ShellEntry {
  cmd: string;
  out: string[];
}

const SHELL_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'experience',
  'skills',
  'education',
  'awards',
  'resume',
  'clear',
];

const HERO_METRICS = [
  { val: '01', label: 'SDE Intern', sub: 'Kanishk Services (ATS)', tint: 'border-t-blue-500' },
  { val: '03+', label: 'Projects', sub: 'Web, C++ & Risk Logic', tint: 'border-t-orange-500' },
  { val: '#8', label: 'IIT KGP', sub: 'StratQuest National', tint: 'border-t-emerald-500' },
  { val: '4th', label: 'Year B.Tech', sub: 'CS & Business Systems', tint: 'border-t-violet-500' },
];

export function HeroBento({ onOpenResume, onNotify }: HeroBentoProps) {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [showShell, setShowShell] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [shellHistory, setShellHistory] = useState<ShellEntry[]>([
    {
      cmd: 'whoami',
      out: [
        'Arvik Bag — Full-Stack & Python Developer',
        'Intern @ Kanishk Services Pvt Ltd (ATS Development) • B.Tech CSBS @ Ganpat University',
      ],
    },
  ]);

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
      'TITLE:Full-Stack & Python Developer',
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
    onNotify('Saved Arvik_Bag.vcf contact card');
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setShellHistory([]);
      return;
    }

    let out: string[] = [];
    if (cmd === 'help') {
      out = ['Commands: whoami | projects | experience | skills | education | awards | resume | clear'];
    } else if (cmd === 'whoami') {
      out = [`${PROFILE.name} — ${PROFILE.email} | ${PROFILE.github}`];
    } else if (cmd === 'projects') {
      out = PROJECTS.map((p) => `[${p.number}] ${p.title} (${p.tech.join(', ')})`);
    } else if (cmd === 'experience') {
      out = EXPERIENCE.map((e) => `${e.role} @ ${e.company} (${e.period}) — ${e.description}`);
    } else if (cmd === 'skills') {
      out = SKILL_GROUPS.map((g) => `${g.title}: ${g.items.map((i) => i.name).join(', ')}`);
    } else if (cmd === 'education') {
      out = EDUCATION.map((e) => `${e.period} | ${e.degree} (${e.scoreLabel}: ${e.scoreValue})`);
    } else if (cmd === 'awards') {
      out = ACHIEVEMENTS.map((a) => `★ ${a.title} [${a.tag}]`);
    } else if (cmd === 'resume') {
      onOpenResume();
      out = ['Opening resume.pdf...'];
    } else {
      out = [`Unknown command: "${cmd}". Try "help".`];
    }

    setShellHistory((prev) => [...prev.slice(-4), { cmd, out }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(cmdInput);
    setCmdInput('');
  };

  const handleTabComplete = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = cmdInput.trim().toLowerCase();
      const match = SHELL_COMMANDS.find((c) => c.startsWith(val));
      if (match) setCmdInput(match);
    }
  };

  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </span>
            <span className="font-mono-code text-xs text-[var(--ink-faint)]">
              {istTime || 'Live'} IST
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl">
            Arvik Bag
            <span className="font-serif-display relative mt-1 inline-block text-3xl font-normal italic text-[var(--accent)] sm:text-5xl">
              Full-Stack &amp; Python Developer.
              {/* Hand-crafted self-drawing SVG signature stroke */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 14"
                fill="none"
                className="mt-1 h-3 w-full max-w-[300px] overflow-visible"
              >
                <motion.path
                  d="M2 9 C75 2, 195 12, 318 4"
                  stroke="var(--accent-warm)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
            B.Tech CSBS undergraduate at <strong className="text-[var(--ink)]">Ganpat University</strong>{' '}
            and former Full-Stack Developer Intern at{' '}
            <strong className="text-[var(--ink)]">Kanishk Services</strong>. I build reliable
            backend workflows, clean web interfaces, and algorithmic solutions.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="studio-card studio-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--ink)]"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="studio-card studio-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono-code text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowShell((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-mono-code text-xs font-semibold transition-colors ${
                showShell
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
              title="Toggle Interactive Terminal"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>CLI</span>
            </button>
          </div>

          {showShell && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#1f2937] bg-[#0d1117] font-mono-code text-xs text-slate-200 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] text-slate-400">
                <span>arvik@portfolio:~ (tab to autocomplete)</span>
                <div className="flex gap-2">
                  {['projects', 'experience', 'skills', 'awards'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => executeCommand(q)}
                      className="text-blue-400 hover:underline"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 p-4">
                {shellHistory.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className="space-y-0.5">
                    <p className="text-emerald-400">$ {entry.cmd}</p>
                    {entry.out.map((line, i) => (
                      <p key={i} className="pl-3 text-slate-300">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
                <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                  <span className="text-emerald-400">$</span>
                  <input
                    autoFocus
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    onKeyDown={handleTabComplete}
                    placeholder='type "help" or press Tab...'
                    className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </form>
              </div>
            </div>
          )}

          {/* Clean 4-Metric Row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className={`studio-card rounded-2xl border-t-2 ${m.tint} p-4`}>
                <p className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">
                  {m.val}
                </p>
                <p className="mt-1 text-xs font-bold text-[var(--ink)]">{m.label}</p>
                <p className="text-[11px] text-[var(--ink-faint)]">{m.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Full-Color Studio Portrait Card with Soft Aesthetic Glow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="relative lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-orange-400/20 via-blue-400/15 to-emerald-400/15 blur-2xl"
          />
          <div className="studio-card relative overflow-hidden rounded-3xl p-4">
            {/* Rotating Editorial Circular Seal */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute top-6 right-6 z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path
                    id="sealPath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#0f172a"
                  fontSize="10.2"
                  fontWeight="700"
                  letterSpacing="2.2"
                  fontFamily="JetBrains Mono, monospace"
                >
                  <textPath href="#sealPath">PYTHON • FULL-STACK • CSBS •</textPath>
                </text>
              </svg>
              <span className="absolute h-2 w-2 rounded-full bg-[#ea580c]" />
            </motion.div>

            <div className="overflow-hidden rounded-2xl bg-[#f5f1ea]">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">Ganpat University</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-warm)]" />
                  Gujarat / Kharagpur, India
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] transition-colors hover:border-[var(--accent-warm)] hover:text-[var(--accent-warm)]"
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleDownloadVCard}
                  className="flex h-8 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 font-mono-code text-[11px] font-medium text-[var(--ink)] hover:border-[var(--accent)]"
                  title="Save Contact Card (.vcf)"
                >
                  <Contact className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>vCard</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
