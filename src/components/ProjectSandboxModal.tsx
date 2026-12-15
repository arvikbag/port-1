import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectSandboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const MOVIE_CATALOG = [
  { title: 'Inception', genre: 'Sci-Fi', mood: 'Mind-Bending', rating: '8.8', year: '2010' },
  { title: 'Interstellar', genre: 'Sci-Fi', mood: 'Emotional', rating: '8.7', year: '2014' },
  { title: 'The Dark Knight', genre: 'Thriller', mood: 'Intense', rating: '9.0', year: '2008' },
  { title: 'Knives Out', genre: 'Mystery', mood: 'Clever', rating: '7.9', year: '2019' },
  { title: '3 Idiots', genre: 'Drama', mood: 'Uplifting', rating: '8.4', year: '2009' },
  { title: 'Shutter Island', genre: 'Thriller', mood: 'Mind-Bending', rating: '8.2', year: '2010' },
];

const SAMPLE_REVIEWS = [
  {
    label: 'Suspicious Hype',
    text: 'BEST PRODUCT EVER!!! 100% BUY NOW AMAZING MIRACLE LIFE CHANGING GUARANTEED!!!!!',
  },
  {
    label: 'Balanced Verified',
    text: 'Used this keyboard for three weeks of coding. Build quality is solid, key travel feels crisp, though the USB cable could be a little longer.',
  },
];

function CineSageSandbox() {
  const [genre, setGenre] = useState<string>('All');
  const [mood, setMood] = useState<string>('All');

  const genres = ['All', 'Sci-Fi', 'Thriller', 'Mystery', 'Drama'];
  const moods = ['All', 'Mind-Bending', 'Intense', 'Clever', 'Emotional', 'Uplifting'];

  const matches = MOVIE_CATALOG.filter(
    (m) => (genre === 'All' || m.genre === genre) && (mood === 'All' || m.mood === mood)
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-400">
          Interactive Movie Preference Engine
        </p>
        <span className="font-mono-code text-[11px] text-slate-400">
          {matches.length} match{matches.length === 1 ? '' : 'es'}
        </span>
      </div>

      <div className="mt-3 space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-code mr-1 text-[11px] text-slate-400">Genre:</span>
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={`rounded-full px-3 py-1 font-mono-code text-[11px] font-semibold ${
                genre === g
                  ? 'bg-blue-600 text-white'
                  : 'border border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-code mr-1 text-[11px] text-slate-400">Mood:</span>
          {moods.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMood(m)}
              className={`rounded-full px-3 py-1 font-mono-code text-[11px] font-semibold ${
                mood === m
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {matches.length > 0 ? (
          matches.map((movie) => (
            <div
              key={movie.title}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3"
            >
              <div>
                <p className="font-display text-sm font-bold text-white">{movie.title}</p>
                <p className="font-mono-code text-[11px] text-slate-400">
                  {movie.genre} • {movie.mood} ({movie.year})
                </p>
              </div>
              <span className="rounded-full bg-blue-500/20 px-2.5 py-1 font-mono-code text-xs font-bold text-cyan-300">
                ★ {movie.rating}
              </span>
            </div>
          ))
        ) : (
          <div className="col-span-full rounded-xl border border-dashed border-white/15 p-4 text-center text-xs text-slate-400">
            No exact match — reset Genre or Mood to &quot;All&quot;.
          </div>
        )}
      </div>
    </div>
  );
}

function AtmSimulatorSandbox() {
  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [balance, setBalance] = useState(12500);
  const [amountInput, setAmountInput] = useState('1000');
  const [logs, setLogs] = useState<string[]>([
    '> ATM_SYSTEM_CPP v1.0 initialized',
    '> Enter demo PIN (1234) to authenticate session.',
  ]);

  const appendLog = (line: string) => {
    setLogs((prev) => [...prev.slice(-5), line]);
  };

  const handleAuth = () => {
    if (pinInput === '1234') {
      setUnlocked(true);
      appendLog('> [AUTH OK] PIN verified. Welcome, Arvik.');
    } else {
      appendLog('> [AUTH ERR] Invalid PIN. Hint: use 1234.');
    }
  };

  const handleTransaction = (type: 'deposit' | 'withdraw') => {
    const val = Number(amountInput);
    if (!Number.isFinite(val) || val <= 0) {
      appendLog('> [ERR] Enter a valid positive amount.');
      return;
    }
    if (type === 'withdraw') {
      if (val > balance) {
        appendLog(`> [DECLINED] Insufficient funds for ₹${val}.`);
        return;
      }
      setBalance((b) => b - val);
      appendLog(`> [WITHDRAW] -₹${val} | New Balance: ₹${balance - val}`);
    } else {
      setBalance((b) => b + val);
      appendLog(`> [DEPOSIT] +₹${val} | New Balance: ₹${balance + val}`);
    }
  };

  const handleReset = () => {
    setUnlocked(false);
    setPinInput('');
    setBalance(12500);
    setLogs([
      '> ATM_SYSTEM_CPP v1.0 initialized',
      '> Enter demo PIN (1234) to authenticate session.',
    ]);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#04070f] p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono-code text-xs font-semibold text-cyan-300">
          <Terminal className="h-4 w-4" />
          C++ CLI ATM Simulator
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 font-mono-code text-[10px] text-slate-300 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-3 space-y-1 rounded-xl bg-black/60 p-3 font-mono-code text-xs text-emerald-400">
        {logs.map((line, i) => (
          <div key={`${line}-${i}`}>{line}</div>
        ))}
      </div>

      {!unlocked ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            type="password"
            maxLength={4}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="PIN (1234)"
            className="w-32 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono-code text-xs text-white focus:border-blue-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAuth}
            className="electric-btn rounded-xl px-4 py-2 font-mono-code text-xs font-bold"
          >
            Verify PIN
          </button>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono-code text-xs text-slate-300">
            Balance: <span className="text-base font-bold text-cyan-300">₹{balance.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="number"
              min={1}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-24 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-code text-xs text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleTransaction('deposit')}
              className="rounded-xl bg-emerald-500 px-3 py-1.5 font-mono-code text-xs font-bold text-black"
            >
              + Deposit
            </button>
            <button
              type="button"
              onClick={() => handleTransaction('withdraw')}
              className="rounded-xl bg-white px-3 py-1.5 font-mono-code text-xs font-bold text-slate-950"
            >
              - Withdraw
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TrustLensSandbox() {
  const [review, setReview] = useState(SAMPLE_REVIEWS[0].text);

  const analyzeReview = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return { score: 0, verdict: 'Enter review text', flags: [] as string[] };
    }
    let score = 88;
    const flags: string[] = [];

    const exclamations = (trimmed.match(/!/g) || []).length;
    if (exclamations >= 3) {
      score -= 24;
      flags.push(`Excessive punctuation (${exclamations} "!")`);
    }

    const letters = trimmed.replace(/[^a-zA-Z]/g, '');
    const upperCount = (trimmed.match(/[A-Z]/g) || []).length;
    const upperRatio = letters.length > 0 ? upperCount / letters.length : 0;
    if (upperRatio > 0.45 && letters.length > 10) {
      score -= 28;
      flags.push('High uppercase hype ratio');
    }

    const hypeWords = ['miracle', '100%', 'guaranteed', 'best ever', 'life changing', 'buy now'];
    const foundHype = hypeWords.filter((w) => trimmed.toLowerCase().includes(w));
    if (foundHype.length > 0) {
      score -= foundHype.length * 10;
      flags.push(`Promotional triggers: ${foundHype.join(', ')}`);
    }

    if (trimmed.split(/\s+/).length >= 16 && flags.length === 0) {
      score = Math.min(96, score + 6);
    }

    const clamped = Math.max(8, Math.min(98, score));
    const verdict =
      clamped >= 75 ? 'High Trust' : clamped >= 45 ? 'Moderate Risk' : 'High Risk / Likely Spam';

    return { score: clamped, verdict, flags };
  };

  const result = analyzeReview(review);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-cyan-300">
          Live Trust &amp; Risk Heuristic Analyzer
        </p>
        <div className="flex gap-1.5">
          {SAMPLE_REVIEWS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setReview(sample.text)}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-code text-[10px] font-semibold text-slate-300 hover:text-white"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        rows={3}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Paste or type a product review..."
        className="mt-3 w-full rounded-xl border border-white/15 bg-black/50 p-3 text-xs leading-relaxed text-white focus:border-cyan-400 focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center gap-3">
          {result.score >= 70 ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-rose-400" />
          )}
          <div>
            <p className="text-sm font-bold text-white">
              Trust Score: <span className="text-cyan-300">{result.score}/100</span>
            </p>
            <p className="font-mono-code text-[11px] text-slate-400">{result.verdict}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {result.flags.length > 0 ? (
            result.flags.map((f) => (
              <span
                key={f}
                className="rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-0.5 font-mono-code text-[10px] text-rose-300"
              >
                {f}
              </span>
            ))
          ) : (
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] text-emerald-300">
              Balanced language signals
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectSandboxModal({ project, onClose }: ProjectSandboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="neo-glass max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-blue-400/30 bg-[#070b16]/95 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Project {project.number} // Interactive Case Study
                </span>
                <h3 className="mt-1 font-syne text-2xl font-extrabold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{project.longDescription}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {project.id === 'cinesage' && <CineSageSandbox />}
              {project.id === 'atm-cpp' && <AtmSimulatorSandbox />}
              {project.id === 'trustlens' && <TrustLensSandbox />}
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Architecture Note
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {project.architectureNote}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-xs text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-blue-400"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repo
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="electric-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    Open Live App
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
