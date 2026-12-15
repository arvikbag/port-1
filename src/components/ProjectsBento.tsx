import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  Code,
  Cpu,
  Film,
  Github,
  Maximize2,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsBentoProps {
  onOpenProject: (project: ProjectItem) => void;
}

type CardTab = 'demo' | 'arch' | 'code';

const MOVIES = [
  { name: 'Inception', genre: 'Sci-Fi', tag: 'Mind-Bending', score: '8.8' },
  { name: 'Interstellar', genre: 'Sci-Fi', tag: 'Emotional', score: '8.7' },
  { name: 'Knives Out', genre: 'Mystery', tag: 'Clever', score: '7.9' },
  { name: 'The Dark Knight', genre: 'Thriller', tag: 'Intense', score: '9.0' },
  { name: 'Shutter Island', genre: 'Thriller', tag: 'Mind-Bending', score: '8.2' },
  { name: '3 Idiots', genre: 'Drama', tag: 'Uplifting', score: '8.4' },
];

const CODE_SNIPPETS: Record<ProjectItem['id'], string> = {
  cinesage: `function recommendMovies(prefs, catalog) {
  return catalog
    .filter(m => prefs.genre === "All" || m.genre === prefs.genre)
    .sort((a, b) => b.rating - a.rating);
}`,
  'atm-cpp': `class Account {
  double balance;
  int pin;
public:
  bool withdraw(double amt) {
    if (amt <= 0 || amt > balance) return false;
    balance -= amt;
    return true;
  }
};`,
  trustlens: `function scoreReview(text) {
  let trust = 88;
  if ((text.match(/!/g) || []).length >= 3) trust -= 24;
  if (hasHypeKeywords(text)) trust -= 20;
  return Math.max(8, Math.min(98, trust));
}`,
};

function InlineCineSageDemo() {
  const [genre, setGenre] = useState('All');
  const [picked, setPicked] = useState<string | null>(null);
  const genres = ['All', 'Sci-Fi', 'Thriller', 'Mystery', 'Drama'];
  const visible =
    genre === 'All' ? MOVIES.slice(0, 3) : MOVIES.filter((m) => m.genre === genre);

  const pickRandom = () => {
    const pool = visible.length > 0 ? visible : MOVIES;
    const choice = pool[Math.floor(Math.random() * pool.length)];
    setPicked(choice.name);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGenre(g);
                setPicked(null);
              }}
              className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-semibold transition-colors ${
                genre === g
                  ? 'electric-btn'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={pickRandom}
          className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-cyan-300 hover:bg-white/10"
        >
          <Shuffle className="h-2.5 w-2.5" />
          Surprise Pick
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {visible.map((m) => {
          const isPicked = picked === m.name;
          return (
            <div
              key={m.name}
              className={`rounded-xl border p-3 transition-all ${
                isPicked
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_18px_rgba(6,182,212,0.25)]'
                  : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{m.name}</span>
                <span className="font-mono-code text-[10px] text-amber-400">★ {m.score}</span>
              </div>
              <p className="mt-1 font-mono-code text-[10px] text-slate-400">
                {m.genre} • {m.tag}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InlineAtmDemo() {
  const [balance, setBalance] = useState(12500);
  const [amount, setAmount] = useState(1000);
  const [unlocked, setUnlocked] = useState(true);
  const [logs, setLogs] = useState<string[]>([
    '> [AUTH] PIN 1234 verified',
    '> Ready: deposit or withdraw',
  ]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4 font-mono-code text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-slate-400">
          Balance: <strong className="text-sm text-cyan-300">₹{balance.toLocaleString('en-IN')}</strong>
        </span>

        <div className="flex items-center gap-1.5">
          {[500, 1000, 2500].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(val)}
              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                amount === val ? 'bg-white text-black' : 'bg-white/10 text-slate-300'
              }`}
            >
              ₹{val}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setBalance(12500);
              setUnlocked(false);
              setLogs(['> Session locked. Click Unlock to verify PIN 1234.']);
            }}
            className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-2.5 space-y-1 rounded-xl bg-black/50 p-2.5 text-[11px] text-emerald-400">
        {logs.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {unlocked ? (
          <>
            <button
              type="button"
              onClick={() => {
                setBalance((b) => b + amount);
                setLogs((prev) => [...prev.slice(-2), `> [+] Deposited ₹${amount.toLocaleString('en-IN')}`]);
              }}
              className="rounded-lg border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/30"
            >
              + Deposit ₹{amount}
            </button>
            <button
              type="button"
              onClick={() => {
                if (balance < amount) {
                  setLogs((prev) => [...prev.slice(-2), `> [ERR] Insufficient funds for ₹${amount}`]);
                  return;
                }
                setBalance((b) => b - amount);
                setLogs((prev) => [...prev.slice(-2), `> [-] Withdrew ₹${amount.toLocaleString('en-IN')}`]);
              }}
              className="rounded-lg border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-[11px] font-bold text-blue-300 hover:bg-blue-500/30"
            >
              - Withdraw ₹{amount}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setUnlocked(true);
              setLogs(['> [AUTH] PIN 1234 verified']);
            }}
            className="electric-btn rounded-lg px-3 py-1 text-[11px] font-bold"
          >
            Unlock (PIN 1234)
          </button>
        )}
      </div>
    </div>
  );
}

function InlineTrustLensDemo() {
  const [text, setText] = useState('BEST PRODUCT EVER!!! 100% MIRACLE GUARANTEED BUY NOW!!!!');

  const evaluate = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return { score: 0, label: 'Type a review' };
    let score = 88;
    if ((trimmed.match(/!/g) || []).length >= 3) score -= 24;
    const upper = (trimmed.match(/[A-Z]/g) || []).length;
    const letters = trimmed.replace(/[^a-zA-Z]/g, '').length;
    if (letters > 8 && upper / letters > 0.45) score -= 24;
    if (/miracle|100%|guaranteed|best|buy now/i.test(trimmed)) score -= 18;
    const finalScore = Math.max(12, Math.min(96, score));
    return {
      score: finalScore,
      label: finalScore >= 70 ? 'Trusted Review' : 'High Spam Risk',
    };
  };

  const res = evaluate(text);
  const strokeColor = res.score >= 70 ? '#34d399' : '#fb7185';
  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (res.score / 100) * circ;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code text-[10px] font-bold text-cyan-300">
          LIVE REVIEW RISK SCORER (TYPE BELOW)
        </span>
        <div className="flex gap-1.5 font-mono-code text-[10px]">
          <button
            type="button"
            onClick={() => setText('Used for 3 weeks of coding. Build quality is solid and keys feel crisp.')}
            className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300"
          >
            Verified Sample
          </button>
          <button
            type="button"
            onClick={() => setText('BEST PRODUCT EVER!!! 100% MIRACLE GUARANTEED BUY NOW!!!!')}
            className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-rose-300"
          >
            Spam Sample
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-black/50 p-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none sm:col-span-8"
        />
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:col-span-4">
          <svg width="68" height="68" viewBox="0 0 68 68" className="shrink-0">
            <circle cx="34" cy="34" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="5" fill="none" />
            <circle
              cx="34"
              cy="34"
              r={radius}
              stroke={strokeColor}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: '34px 34px',
                transition: 'stroke-dashoffset 0.35s ease, stroke 0.25s ease',
              }}
            />
            <text
              x="34"
              y="38"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {res.score}
            </text>
          </svg>
          <div>
            <p className="font-mono-code text-[10px] text-slate-400">TRUST SCORE</p>
            <p className="text-xs font-bold text-white">{res.label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  wide,
  onOpenProject,
}: {
  project: ProjectItem;
  wide: boolean;
  onOpenProject: (p: ProjectItem) => void;
}) {
  const [tab, setTab] = useState<CardTab>('demo');

  const getIcon = () => {
    switch (project.id) {
      case 'cinesage':
        return <Film className="h-5 w-5" />;
      case 'atm-cpp':
        return <Building2 className="h-5 w-5" />;
      case 'trustlens':
        return <ShieldCheck className="h-5 w-5" />;
    }
  };

  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7" glowColor="var(--aura-a)">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="accent-pill flex h-11 w-11 items-center justify-center rounded-2xl border">
              {getIcon()}
            </span>
            <div>
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                {project.number} // {project.category}
              </span>
              <p className="font-mono-code text-[10px] text-slate-400">{project.year}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/20"
              aria-label="GitHub Repo"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 font-mono-code text-xs font-bold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="flex h-9 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 font-mono-code text-[11px] font-semibold text-white hover:border-white/35"
              title="Open Expanded Sandbox"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-full border border-white/12 bg-black/40 p-1">
            {[
              { id: 'demo' as const, label: 'Live Demo', icon: Play },
              { id: 'arch' as const, label: 'Architecture', icon: Cpu },
              { id: 'code' as const, label: 'Code', icon: Code },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-code text-[11px] font-semibold transition-all ${
                    active ? 'electric-btn' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono-code text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          {tab === 'demo' && (
            <>
              {project.id === 'cinesage' && <InlineCineSageDemo />}
              {project.id === 'atm-cpp' && <InlineAtmDemo />}
              {project.id === 'trustlens' && <InlineTrustLensDemo />}
            </>
          )}

          {tab === 'arch' && (
            <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4">
              <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                System Design &amp; Highlights
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {project.architectureNote}
              </p>
              <div className={`mt-3 grid gap-2 ${wide ? 'sm:grid-cols-3' : 'grid-cols-1'}`}>
                {project.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'code' && (
            <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#03060f] p-4 font-mono-code text-xs leading-relaxed text-cyan-200">
              <code>{CODE_SNIPPETS[project.id]}</code>
            </pre>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ProjectsBento({ onOpenProject }: ProjectsBentoProps) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
            03 // Interactive Labs
          </span>
          <h2 className="mt-1 font-syne text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Featured{' '}
            <span className="accent-gradient-text">
              Projects
            </span>
          </h2>
        </div>

        <p className="font-mono-code text-xs text-slate-400">
          Switch between Live Demo, Architecture &amp; Code right inside each card
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {PROJECTS.map((project, idx) => {
          const wide = idx === 2;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={wide ? 'lg:col-span-12' : 'lg:col-span-6'}
            >
              <ProjectCard project={project} wide={wide} onOpenProject={onOpenProject} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
