import { useRef, useState } from 'react';
import { Play, Shuffle, Square } from 'lucide-react';

type AlgoType = 'bubble' | 'selection' | 'insertion';

const ALGO_INFO: Record<AlgoType, { name: string; complexity: string }> = {
  bubble: { name: 'Bubble Sort', complexity: 'O(n²) Time • O(1) Space' },
  selection: { name: 'Selection Sort', complexity: 'O(n²) Time • O(1) Space' },
  insertion: { name: 'Insertion Sort', complexity: 'O(n²) Worst • O(n) Best' },
};

function generateArray(size = 16) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 75) + 20);
}

export function DsaPlayground() {
  const [bars, setBars] = useState<number[]>(() => generateArray());
  const [algo, setAlgo] = useState<AlgoType>('bubble');
  const [activePair, setActivePair] = useState<number[]>([]);
  const [sortedFrom, setSortedFrom] = useState<number>(999);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
  const cancelRef = useRef(false);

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
    const delay = 45;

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
    <section id="dsa-lab" className="section-deep py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="studio-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Interactive Playground
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
              DSA Sorting Visualizer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['bubble', 'selection', 'insertion'] as AlgoType[]).map((type) => (
              <button
                key={type}
                type="button"
                disabled={running}
                onClick={() => setAlgo(type)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                  algo === type
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {ALGO_INFO[type].name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex h-40 items-end gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 sm:gap-2">
          {bars.map((val, idx) => {
            const isActive = activePair.includes(idx);
            const isSorted = idx >= sortedFrom;
            return (
              <div
                key={idx}
                style={{ height: `${val}%` }}
                className={`flex-1 rounded-t-md transition-all duration-100 ${
                  isActive
                    ? 'bg-[var(--accent-warm)]'
                    : isSorted
                    ? 'bg-emerald-500'
                    : 'bg-[var(--accent)]'
                }`}
              />
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 font-mono-code text-xs">
            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-[var(--ink-muted)]">
              {ALGO_INFO[algo].complexity}
            </span>
            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-[var(--ink)]">
              Comparisons: {stats.comparisons}
            </span>
            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-[var(--ink)]">
              Swaps: {stats.swaps}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>
            {running ? (
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-warm)] px-4 py-2 text-xs font-semibold text-white"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={runSort}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Run Sort
              </button>
            )}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
