import { useEffect, useState } from 'react';
import { ExternalLink, RotateCcw, Shuffle } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsBentoProps {
  onOpenProject: (project: ProjectItem) => void;
}

type LabTab = 'demo' | 'arch' | 'code';

interface RepoItem {
  name: string;
  language: string | null;
  html_url: string;
  homepage: string | null;
}

const FALLBACK_REPOS: RepoItem[] = [
  { name: 'trustlens', language: 'JavaScript', html_url: 'https://github.com/arvikbag/trustlens', homepage: 'https://trustlens-lemon.vercel.app' },
  { name: 'restaurant-management-pos', language: 'TypeScript', html_url: 'https://github.com/arvikbag/restaurant-management-pos', homepage: 'https://restaurantmanagement-sigma.vercel.app' },
  { name: 'CINESAGE', language: 'HTML', html_url: 'https://github.com/arvikbag/CINESAGE', homepage: null },
  { name: 'crimelensai', language: 'Python', html_url: 'https://github.com/arvikbag/crimelensai', homepage: null },
];

const MOVIES = [
  { name: 'Inception', genre: 'Sci-Fi', score: '8.8' },
  { name: 'Interstellar', genre: 'Sci-Fi', score: '8.7' },
  { name: 'The Dark Knight', genre: 'Thriller', score: '9.0' },
  { name: 'Knives Out', genre: 'Mystery', score: '7.9' },
  { name: '3 Idiots', genre: 'Drama', score: '8.4' },
];

const CODE_SNIPPETS: Record<ProjectItem['id'], string> = {
  cinesage: `const filterMovies = (genre, list) =>
  genre === "All" ? list : list.filter(m => m.genre === genre);`,
  'atm-cpp': `bool Account::withdraw(double amt) {
  if (amt <= 0 || amt > balance) return false;
  balance -= amt;
  return true;
}`,
  trustlens: `function scoreReview(text) {
  let s = 88;
  if ((text.match(/!/g) || []).length >= 3) s -= 24;
  if (/miracle|100%|guaranteed|buy now/i.test(text)) s -= 22;
  return Math.max(8, Math.min(98, s));
}`,
};

function InlineCineSage() {
  const [genre, setGenre] = useState('All');
  const [pick, setPick] = useState<string | null>(null);
  const visible = genre === 'All' ? MOVIES.slice(0, 3) : MOVIES.filter((m) => m.genre === genre);

  return (
    <div className="space-y-3 font-mono-code text-xs">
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
              className={`border px-2.5 py-1 text-[11px] ${
                genre === g
                  ? 'border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPick(visible[Math.floor(Math.random() * visible.length)]?.name ?? null)}
          className="inline-flex items-center gap-1 border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
        >
          <Shuffle className="h-3 w-3" /> random
        </button>
      </div>

      <div className="divide-y divide-[var(--border)] border border-[var(--border)]">
        {visible.map((m) => (
          <div
            key={m.name}
            className={`flex items-center justify-between px-3 py-2 ${
              pick === m.name ? 'bg-[var(--accent-dim)]' : 'bg-[var(--bg)]'
            }`}
          >
            <span className="text-[var(--ink)]">
              {m.name} <span className="text-[var(--ink-faint)]">({m.genre})</span>
            </span>
            <span className="text-[var(--accent)]">{m.score}/10</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InlineAtm() {
  const [balance, setBalance] = useState(12500);
  const [unlocked, setUnlocked] = useState(true);
  const [log, setLog] = useState('> [auth] pin 1234 verified');

  return (
    <div className="space-y-3 font-mono-code text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
        <span>
          balance: <strong className="text-[var(--accent)]">₹{balance.toLocaleString('en-IN')}</strong>
        </span>
        <span className="text-[var(--ink-muted)]">{log}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {unlocked ? (
          <>
            <button
              type="button"
              onClick={() => {
                setBalance((b) => b + 1000);
                setLog('> [deposit] +₹1,000');
              }}
              className="border border-[var(--accent)] bg-[var(--accent-dim)] px-3 py-1 text-[11px] text-[var(--accent)]"
            >
              + deposit ₹1,000
            </button>
            <button
              type="button"
              onClick={() => {
                if (balance < 500) {
                  setLog('> [err] insufficient funds');
                  return;
                }
                setBalance((b) => b - 500);
                setLog('> [withdraw] -₹500');
              }}
              className="border border-[var(--border-strong)] px-3 py-1 text-[11px] text-[var(--ink)]"
            >
              - withdraw ₹500
            </button>
            <button
              type="button"
              onClick={() => {
                setBalance(12500);
                setUnlocked(false);
                setLog('> [lock] session reset');
              }}
              className="inline-flex items-center gap-1 border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)]"
            >
              <RotateCcw className="h-3 w-3" /> lock
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setUnlocked(true);
              setLog('> [auth] pin 1234 verified');
            }}
            className="border border-[var(--accent)] bg-[var(--accent-dim)] px-3 py-1 text-[11px] text-[var(--accent)]"
          >
            unlock (pin 1234)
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

  return (
    <div className="space-y-3 font-mono-code text-xs">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setText('Used this keyboard for three weeks of coding. Build quality is solid.')}
          className="border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          sample: verified
        </button>
        <button
          type="button"
          onClick={() => setText('BEST PRODUCT EVER!!! 100% MIRACLE GUARANTEED BUY NOW!!!!')}
          className="border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          sample: spam
        </button>
      </div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
        <span>
          trust_score:{' '}
          <strong className={finalScore >= 70 ? 'text-[var(--accent)]' : 'text-rose-400'}>
            {finalScore}/100
          </strong>
        </span>
        <span className="text-[11px] text-[var(--ink-faint)]">
          !:{exclamations} | caps:{Math.round(upperRatio * 100)}% | hype:{hasHype ? 'true' : 'false'}
        </span>
      </div>
    </div>
  );
}

export function ProjectsBento({ onOpenProject }: ProjectsBentoProps) {
  const [openId, setOpenId] = useState<ProjectItem['id']>('trustlens');
  const [tab, setTab] = useState<LabTab>('demo');
  const [repos, setRepos] = useState<RepoItem[]>(FALLBACK_REPOS);

  useEffect(() => {
    let mounted = true;
    fetch('https://api.github.com/users/arvikbag/repos?sort=updated&per_page=6')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: RepoItem[] | null) => {
        if (!mounted || !Array.isArray(data)) return;
        const clean = data.filter((x) => !x.name.endsWith('.github.io')).slice(0, 4);
        if (clean.length > 0) setRepos(clean);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="projects" className="border-b border-[var(--border)] py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
          <div>
            <span className="font-mono-code text-xs text-[var(--accent)]">02 // selected work</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
              Projects &amp; Interactive Labs
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[var(--ink-faint)]">
            click any row to inspect demo / code
          </span>
        </div>

        {/* Accordion Project Index */}
        <div className="mt-6 divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--bg-elevated)]">
          {PROJECTS.map((project) => {
            const isOpen = openId === project.id;
            return (
              <div key={project.id}>
                <div
                  onClick={() => setOpenId(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenId(project.id);
                    }
                  }}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 transition-colors hover:bg-[var(--bg-hover)] sm:p-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-code text-xs text-[var(--accent)]">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--ink)]">{project.title}</h3>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="font-mono-code flex items-center gap-3 text-xs">
                    <span className="hidden text-[var(--ink-faint)] sm:inline">
                      [{project.tech.join(', ')}]
                    </span>
                    <span className="text-[var(--accent)]">{isOpen ? '[-]' : '[+]'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-[var(--border)] bg-[var(--bg)]/60 p-4 sm:p-5">
                    <div className="font-mono-code mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex border border-[var(--border)] bg-[var(--bg-elevated)] text-xs">
                        {(['demo', 'arch', 'code'] as LabTab[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTab(t)}
                            className={`px-3 py-1 ${
                              tab === t
                                ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        >
                          github <ExternalLink className="h-3 w-3" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                          >
                            live <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        >
                          modal
                        </button>
                      </div>
                    </div>

                    {tab === 'demo' && (
                      <>
                        {project.id === 'cinesage' && <InlineCineSage />}
                        {project.id === 'atm-cpp' && <InlineAtm />}
                        {project.id === 'trustlens' && <InlineTrustLens />}
                      </>
                    )}

                    {tab === 'arch' && (
                      <div className="font-mono-code space-y-2 border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                        <p className="text-[var(--ink)]">{project.architectureNote}</p>
                        <ul className="space-y-1 pt-1">
                          {project.features.map((f) => (
                            <li key={f}>
                              <span className="text-[var(--accent)]">+</span> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {tab === 'code' && (
                      <pre className="overflow-x-auto border border-[var(--border)] bg-[var(--bg-elevated)] p-4 font-mono-code text-xs text-[var(--ink)]">
                        <code>{CODE_SNIPPETS[project.id]}</code>
                      </pre>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact Live GitHub Repo Table */}
        <div className="mt-8 border border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="font-mono-code flex items-center justify-between border-b border-[var(--border)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
            <span>github.com/arvikbag — public repositories</span>
            <span className="text-[var(--accent)]">api synced</span>
          </div>
          <div className="divide-y divide-[var(--border)] font-mono-code text-xs">
            {repos.map((r) => (
              <div key={r.name} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                <span className="font-semibold text-[var(--ink)]">{r.name}</span>
                <div className="flex items-center gap-4 text-[11px]">
                  <span className="text-[var(--ink-faint)]">{r.language || 'Code'}</span>
                  {r.homepage && (
                    <a
                      href={r.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent)] hover:underline"
                    >
                      demo ↗
                    </a>
                  )}
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    src ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
