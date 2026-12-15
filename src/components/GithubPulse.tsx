import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, Github, Radio } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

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

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-400',
  TypeScript: 'bg-blue-400',
  Python: 'bg-emerald-400',
  HTML: 'bg-orange-400',
  'C++': 'bg-indigo-400',
};

export function GithubPulse() {
  const [repos, setRepos] = useState<RepoItem[]>(FALLBACK_REPOS);
  const [liveSynced, setLiveSynced] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/arvikbag/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RepoItem[] | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const cleaned = data.filter((r) => !r.name.endsWith('.github.io')).slice(0, 4);
        if (cleaned.length > 0) {
          setRepos(cleaned);
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Silently keep verified fallback repos
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github-pulse" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <SpotlightCard className="p-6 sm:p-8" glowColor="var(--aura-b)">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
                <Radio className="h-3.5 w-3.5" />
                {liveSynced ? 'Live GitHub Sync' : 'Open Source Repositories'}
              </span>
              <h2 className="mt-1 font-syne text-2xl font-extrabold text-white sm:text-3xl">
                Codebase &amp; Shipped Repos
              </h2>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono-code text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              <span>@arvikbag</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {repos.map((repo) => {
              const lang = repo.language || 'Code';
              const dotClass = LANG_COLORS[lang] || 'bg-slate-400';
              return (
                <div
                  key={repo.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050914]/85 p-4 transition-all hover:-translate-y-1 hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold text-white">
                        <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {repo.description || 'Software repository by Arvik Bag.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="flex items-center gap-1.5 font-mono-code text-[10px] text-slate-300">
                      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                      {lang}
                    </span>

                    <div className="flex items-center gap-2">
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500 hover:text-black"
                        >
                          Live
                        </a>
                      )}
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-code text-[10px] font-semibold text-cyan-300 hover:underline"
                      >
                        Repo ↗
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
