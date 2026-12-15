import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Code,
  Cpu,
  Film,
  GitBranch,
  Github,
  Maximize2,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsBentoProps {
  onOpenProject: (project: ProjectItem) => void;
}

type CardTab = 'demo' | 'arch' | 'code';

interface RepoItem {
  name: string;
  language: string | null;
  html_url: string;
  homepage: string | null;
  description: string | null;
}

const FALLBACK_REPOS: RepoItem[] = [
  {
    name: 'trustlens',
    language: 'JavaScript',
    html_url: 'https://github.com/arvikbag/trustlens',
    homepage: 'https://trustlens-lemon.vercel.app',
    description: 'Review trust and fake-review risk analysis engine.',
  },
  {
    name: 'restaurant-management-pos',
    language: 'TypeScript',
    html_url: 'https://github.com/arvikbag/restaurant-management-pos',
    homepage: 'https://restaurantmanagement-sigma.vercel.app',
    description: 'Full-stack point-of-sale and order management system.',
  },
  {
    name: 'CINESAGE',
    language: 'HTML',
    html_url: 'https://github.com/arvikbag/CINESAGE',
    homepage: null,
    description: 'Personalized movie recommender web application.',
  },
  {
    name: 'crimelensai',
    language: 'Python',
    html_url: 'https://github.com/arvikbag/crimelensai',
    homepage: null,
    description: 'Data-driven analytical & AI exploration project.',
  },
];

const MOVIES = [
  { name: 'Inception', genre: 'Sci-Fi', tag: 'Mind-Bending', score: '8.8' },
  { name: 'Interstellar', genre: 'Sci-Fi', tag: 'Emotional', score: '8.7' },
  { name: 'The Dark Knight', genre: 'Thriller', tag: 'Intense', score: '9.0' },
  { name: 'Knives Out', genre: 'Mystery', tag: 'Clever', score: '7.9' },
  { name: '3 Idiots', genre: 'Drama', tag: 'Uplifting', score: '8.4' },
];

const CODE_SNIPPETS: Record<ProjectItem['id'], string> = {
  cinesage: `function recommendMovies(genre, catalog) {
  return catalog
    .filter(m => genre === "All" || m.genre === genre)
    .sort((a, b) => Number(b.score) - Number(a.score));
}`,
  'atm-cpp': `class Account {
  double balance;
public:
  bool withdraw(double amt) {
    if (amt <= 0 || amt > balance) return false;
    balance -= amt;
    return true;
  }
};`,
  trustlens: `function scoreReview(text) {
  let score = 88;
  if ((text.match(/!/g) || []).length >= 3) score -= 24;
  if (/miracle|100%|guaranteed|buy now/i.test(text)) score -= 20;
  return Math.max(8, Math.min(98, score));
}`,
};

function InlineCineSage() {
  const [genre, setGenre] = useState('All');
  const [pick, setPick] = useState<string | null>(null);
  const visible = genre === 'All' ? MOVIES.slice(0, 3) : MOVIES.filter((m) => m.genre === genre);

  return (
    <div className="rounded-2xl border border-[#1f2937] bg-[#0f172a] p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Sci-Fi', 'Thriller', 'Mystery', 'Drama'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGenre(g);
                setPick(null);
              }}
              className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-medium transition-colors ${
                genre === g ? 'bg-blue-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPick(visible[Math.floor(Math.random() * visible.length)]?.name ?? null)}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono-code text-[11px] text-amber-300 hover:bg-white/20"
        >
          <Shuffle className="h-3 w-3" /> Surprise
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {visible.map((m) => (
          <div
            key={m.name}
            className={`rounded-xl border p-3 ${
              pick === m.name
                ? 'border-amber-400 bg-amber-500/15'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{m.name}</span>
              <span className="font-mono-code text-[10px] text-amber-300">★ {m.score}</span>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              {m.genre} • {m.tag}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InlineAtm() {
  const [balance, setBalance] = useState(12500);
  const [unlocked, setUnlocked] = useState(true);
  const [log, setLog] = useState('> [auth] PIN 1234 verified');

  return (
    <div className="rounded-2xl border border-[#1f2937] bg-[#0f172a] p-4 font-mono-code text-xs text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/30 px-3 py-2">
        <span>
          Balance: <strong className="text-emerald-400">₹{balance.toLocaleString('en-IN')}</strong>
        </span>
        <span className="text-[11px] text-slate-300">{log}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {unlocked ? (
          <>
            <button
              type="button"
              onClick={() => {
                setBalance((b) => b + 1000);
                setLog('> [deposit] +₹1,000');
              }}
              className="rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-bold text-slate-950"
            >
              + Deposit ₹1,000
            </button>
            <button
              type="button"
              onClick={() => {
                if (balance < 500) {
                  setLog('> [declined] Insufficient funds');
                  return;
                }
                setBalance((b) => b - 500);
                setLog('> [withdraw] -₹500');
              }}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-white/20"
            >
              - Withdraw ₹500
            </button>
            <button
              type="button"
              onClick={() => {
                setBalance(12500);
                setUnlocked(false);
                setLog('> [lock] Session reset');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] text-slate-300"
            >
              <RotateCcw className="h-3 w-3" /> Lock
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setUnlocked(true);
              setLog('> [auth] PIN 1234 verified');
            }}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-bold text-white"
          >
            Unlock (PIN 1234)
          </button>
        )}
      </div>
    </div>
  );
}

function InlineTrustLens() {
  const [text, setText] = useState('BEST PRODUCT EVER!!! 100% MIRACLE GUARANTEED BUY NOW!!!!');

  const exclamations = (text.match(/!/g) || []).length;
  const letters = text.replace(/[^a-zA-Z]/g, '').length;
  const upperRatio = letters > 0 ? (text.match(/[A-Z]/g) || []).length / letters : 0;
  const hasHype = /miracle|100%|guaranteed|best|buy now/i.test(text);

  let score = 88;
  if (exclamations >= 3) score -= 24;
  if (letters > 8 && upperRatio > 0.45) score -= 24;
  if (hasHype) score -= 20;
  const finalScore = text.trim() ? Math.max(8, Math.min(98, score)) : 0;
  const radius = 26;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (finalScore / 100) * circ;

  return (
    <div className="rounded-2xl border border-[#1f2937] bg-[#0f172a] p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] text-slate-300">Live Trust Scorer</span>
        <div className="flex gap-1.5 font-mono-code text-[10px]">
          <button
            type="button"
            onClick={() => setText('Used this keyboard for three weeks of coding. Build quality is solid.')}
            className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300"
          >
            Verified Sample
          </button>
          <button
            type="button"
            onClick={() => setText('BEST PRODUCT EVER!!! 100% MIRACLE GUARANTEED BUY NOW!!!!')}
            className="rounded-full bg-orange-500/20 px-2.5 py-0.5 text-orange-300"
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
          className="w-full rounded-xl border border-white/15 bg-black/35 p-2.5 text-xs text-white focus:border-blue-400 focus:outline-none sm:col-span-8"
        />
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 sm:col-span-4">
          <svg width="62" height="62" viewBox="0 0 62 62" className="shrink-0">
            <circle cx="31" cy="31" r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth="5" fill="none" />
            <circle
              cx="31"
              cy="31"
              r={radius}
              stroke={finalScore >= 70 ? '#34d399' : '#fb923c'}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '31px 31px', transition: 'stroke-dashoffset 0.35s ease' }}
            />
            <text x="31" y="35" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {finalScore}
            </text>
          </svg>
          <div>
            <p className="font-mono-code text-[10px] text-slate-400">SCORE</p>
            <p className="text-xs font-bold">{finalScore >= 70 ? 'High Trust' : 'Risk Flagged'}</p>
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

  const iconStyle =
    project.id === 'cinesage'
      ? { icon: <Film className="h-5 w-5" />, bg: 'bg-blue-500/12 text-blue-600 dark:text-blue-400', strip: 'border-t-blue-500' }
      : project.id === 'atm-cpp'
      ? { icon: <Building2 className="h-5 w-5" />, bg: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400', strip: 'border-t-emerald-500' }
      : { icon: <ShieldCheck className="h-5 w-5" />, bg: 'bg-orange-500/12 text-orange-600 dark:text-orange-400', strip: 'border-t-orange-500' };

  return (
    <div className={`studio-card studio-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-t-2 ${iconStyle.strip} p-6 sm:p-7`}>
      {/* Subtle Editorial Number Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-5 font-serif-display text-5xl italic text-[var(--ink)] opacity-[0.06] select-none"
      >
        {project.number}
      </span>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconStyle.bg}`}>
              {iconStyle.icon}
            </span>
            <div>
              <span className="font-mono-code text-[11px] font-semibold text-[var(--accent-warm)]">
                {project.category} • {project.year}
              </span>
              <h3 className="text-lg font-bold text-[var(--ink)] sm:text-xl">{project.title}</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="GitHub Repo"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-[var(--accent)] px-3 text-xs font-semibold text-white"
              >
                Live <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--accent)]"
              title="Expand Details"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{project.description}</p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-1 font-mono-code text-[11px]">
            {[
              { id: 'demo' as const, label: 'Preview', icon: Play },
              { id: 'arch' as const, label: 'Architecture', icon: Cpu },
              { id: 'code' as const, label: 'Code', icon: Code },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1 font-semibold transition-colors ${
                    tab === t.id
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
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
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-[var(--ink-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          {tab === 'demo' && (
            <>
              {project.id === 'cinesage' && <InlineCineSage />}
              {project.id === 'atm-cpp' && <InlineAtm />}
              {project.id === 'trustlens' && <InlineTrustLens />}
            </>
          )}

          {tab === 'arch' && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {project.architectureNote}
              </p>
              <div className={`mt-3 grid gap-2 ${wide ? 'sm:grid-cols-3' : 'grid-cols-1'}`}>
                {project.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'code' && (
            <pre className="overflow-x-auto rounded-2xl border border-[#1f2937] bg-[#0d1117] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
              <code>{CODE_SNIPPETS[project.id]}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsBento({ onOpenProject }: ProjectsBentoProps) {
  const [repos, setRepos] = useState<RepoItem[]>(FALLBACK_REPOS);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Web Application', 'Systems & OOP', 'Data & Risk Logic'];
  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/arvikbag/repos?sort=updated&per_page=6')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: RepoItem[] | null) => {
        if (!active || !Array.isArray(data)) return;
        const clean = data.filter((x) => !x.name.endsWith('.github.io')).slice(0, 4);
        if (clean.length > 0) setRepos(clean);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="projects" className="section-sand py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            Selected Work
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            Featured{' '}
            <span className="font-serif-display font-normal italic text-[var(--accent-warm)]">
              Projects
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                filter === cat
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat === 'All' ? 'All (3)' : cat}
            </button>
          ))}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {filteredProjects.map((project) => {
          const wide = project.id === 'trustlens' || filteredProjects.length === 1;
          return (
            <div key={project.id} className={wide ? 'lg:col-span-12' : 'lg:col-span-6'}>
              <ProjectCard project={project} wide={wide} onOpenProject={onOpenProject} />
            </div>
          );
        })}
      </div>

      {/* Clean Public GitHub Repos Strip */}
      <div className="studio-card mt-8 rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
          <h3 className="text-sm font-bold text-[var(--ink)]">Recent GitHub Repositories</h3>
          <span className="font-mono-code text-[11px] text-[var(--ink-faint)]">@arvikbag</span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {repos.map((r) => (
            <div
              key={r.name}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
            >
              <div>
                <p className="flex items-center gap-1.5 font-mono-code text-xs font-bold text-[var(--ink)]">
                  <GitBranch className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="truncate">{r.name}</span>
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--ink-muted)]">
                  {r.description || 'Software project by Arvik Bag.'}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between pt-2 font-mono-code text-[11px]">
                <span className="text-[var(--ink-faint)]">{r.language || 'Code'}</span>
                <div className="flex gap-2">
                  {r.homepage && (
                    <a
                      href={r.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[var(--accent-warm)] hover:underline"
                    >
                      Live
                    </a>
                  )}
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[var(--accent)] hover:underline"
                  >
                    Repo ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
