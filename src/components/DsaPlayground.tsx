import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Play, Shuffle, Square } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

type AlgoType = 'bubble' | 'selection' | 'insertion';

const ALGO_INFO: Record<AlgoType, { name: string; complexity: string; desc: string }> = {
  bubble: {
    name: 'Bubble Sort',
    complexity: 'O(n²) Time • O(1) Space',
    desc: 'Repeatedly swaps adjacent elements that are out of order until sorted.',
  },
  selection: {
    name: 'Selection Sort',
    complexity: 'O(n²) Time • O(1) Space',
    desc: 'Finds the minimum element in each pass and places it at the sorted boundary.',
  },
  insertion: {
    name: 'Insertion Sort',
    complexity: 'O(n²) Worst • O(n) Best',
    desc: 'Builds the final sorted array one element at a time via backward shifting.',
  },
};

function generateArray(size = 18) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 78) + 18);
}

export function DsaPlayground() {
  const [bars, setBars] = useState<number[]>(() => generateArray());
  const [algo, setAlgo] = useState<AlgoType>('bubble');
  const [activePair, setActivePair] = useState<number[]>([]);
  const [sortedFrom, setSortedFrom] = useState<number>(999);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
  const cancelRef = useRef(false);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const handleShuffle = () => {
    cancelRef.current = true;
    setRunning(false);
    setActivePair([]);
    setSortedFrom(999);
    setStats({ comparisons: 0, swaps: 0 });
    setBars(generateArray());
  };

  const handleStop = () => {
    cancelRef.current = true;
    setRunning(false);
    setActivePair([]);
  };

  const runSort = async () => {
    if (running) return;
    cancelRef.current = false;
    setRunning(true);
    setSortedFrom(999);
    let comp = 0;
    let swp = 0;
    const arr = [...bars];
    const n = arr.length;
    const delay = 42;

    if (algo === 'bubble') {
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          if (cancelRef.current) return;
          setActivePair([j, j + 1]);
          comp++;
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swp++;
            setBars([...arr]);
          }
          setStats({ comparisons: comp, swaps: swp });
          await sleep(delay);
        }
        setSortedFrom(n - i - 1);
      }
      setSortedFrom(0);
    } else if (algo === 'selection') {
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          if (cancelRef.current) return;
          setActivePair([minIdx, j]);
          comp++;
          if (arr[j] < arr[minIdx]) minIdx = j;
          setStats({ comparisons: comp, swaps: swp });
          await sleep(delay);
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          swp++;
          setBars([...arr]);
        }
      }
      setSortedFrom(0);
    } else {
      for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          if (cancelRef.current) return;
          setActivePair([j, j + 1]);
          comp++;
          swp++;
          arr[j + 1] = arr[j];
          j--;
          setBars([...arr]);
          setStats({ comparisons: comp, swaps: swp });
          await sleep(delay);
        }
        arr[j + 1] = key;
        setBars([...arr]);
      }
      setSortedFrom(0);
    }

    setActivePair([]);
    setRunning(false);
  };

  return (
    <section id="dsa-lab" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <SpotlightCard className="p-6 sm:p-8" glowColor="var(--aura-a)">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
                <Activity className="h-3.5 w-3.5" />
                Interactive DSA Live Lab
              </span>
              <h2 className="mt-1 font-syne text-2xl font-extrabold text-white sm:text-3xl">
                Algorithm Visualizer
              </h2>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                {ALGO_INFO[algo].desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['bubble', 'selection', 'insertion'] as AlgoType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  disabled={running}
                  onClick={() => setAlgo(type)}
                  className={`rounded-full px-3.5 py-1.5 font-mono-code text-xs font-semibold transition-all disabled:opacity-50 ${
                    algo === type
                      ? 'electric-btn'
                      : 'border border-white/12 bg-white/5 text-slate-300 hover:text-white'
                  }`}
                >
                  {ALGO_INFO[type].name}
                </button>
              ))}
            </div>
          </div>

          {/* Live Bars Visualization Stage */}
          <div className="mt-6 flex h-44 items-end gap-1.5 rounded-2xl border border-white/10 bg-[#03060f]/90 p-4 sm:gap-2">
            {bars.map((val, idx) => {
              const isActive = activePair.includes(idx);
              const isSorted = idx >= sortedFrom;
              return (
                <div
                  key={idx}
                  style={{ height: `${val}%` }}
                  className={`flex-1 rounded-t-md transition-all duration-100 ${
                    isActive
                      ? 'bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.8)]'
                      : isSorted
                      ? 'bg-emerald-400'
                      : 'bg-gradient-to-t from-[var(--accent-1)] to-[var(--accent-2)]'
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 font-mono-code text-xs">
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300">
                {ALGO_INFO[algo].complexity}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-cyan-300">
                Comparisons: {stats.comparisons}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-blue-300">
                Swaps: {stats.swaps}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono-code text-xs font-semibold text-white hover:bg-white/10"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Shuffle
              </button>

              {running ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-5 py-2 font-mono-code text-xs font-bold text-white"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={runSort}
                  className="electric-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-mono-code text-xs font-bold"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Run Sort
                </button>
              )}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
