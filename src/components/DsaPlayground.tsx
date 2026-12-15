import { useRef, useState } from 'react';

type Algo = 'bubble' | 'selection';

const INITIAL_ARRAY = [64, 25, 48, 12, 85, 34, 19, 72, 41, 29];

export function DsaPlayground() {
  const [arr, setArr] = useState<number[]>(INITIAL_ARRAY);
  const [algo, setAlgo] = useState<Algo>('bubble');
  const [pointers, setPointers] = useState<{ i: number; j: number }>({ i: -1, j: -1 });
  const [stats, setStats] = useState({ cmp: 0, swp: 0 });
  const [running, setRunning] = useState(false);
  const [trace, setTrace] = useState('ready: click run or shuffle to inspect array memory');
  const cancelRef = useRef(false);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const handleShuffle = () => {
    cancelRef.current = true;
    setRunning(false);
    setPointers({ i: -1, j: -1 });
    setStats({ cmp: 0, swp: 0 });
    const next = Array.from({ length: 10 }, () => Math.floor(Math.random() * 85) + 10);
    setArr(next);
    setTrace(`shuffled: [${next.join(', ')}]`);
  };

  const handleRun = async () => {
    if (running) return;
    cancelRef.current = false;
    setRunning(true);
    const a = [...arr];
    const n = a.length;
    let cmp = 0;
    let swp = 0;

    if (algo === 'bubble') {
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          if (cancelRef.current) return;
          cmp++;
          setPointers({ i: j, j: j + 1 });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swp++;
            setArr([...a]);
            setTrace(`swap(arr[${j}], arr[${j + 1}]) -> ${a[j]} < ${a[j + 1]}`);
          } else {
            setTrace(`cmp(arr[${j}]=${a[j]}, arr[${j + 1}]=${a[j + 1]}) -> ok`);
          }
          setStats({ cmp, swp });
          await sleep(140);
        }
      }
    } else {
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          if (cancelRef.current) return;
          cmp++;
          setPointers({ i: minIdx, j });
          if (a[j] < a[minIdx]) minIdx = j;
          setTrace(`scan: min=arr[${minIdx}](${a[minIdx]}), idx=${j}`);
          setStats({ cmp, swp });
          await sleep(140);
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          swp++;
          setArr([...a]);
        }
      }
    }

    setPointers({ i: -1, j: -1 });
    setTrace(`sorted in ${cmp} comparisons, ${swp} swaps.`);
    setRunning(false);
  };

  return (
    <section id="dsa-lab" className="border-b border-[var(--border)] py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <span className="font-mono-code text-xs text-[var(--accent)]">03 // memory debugger</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
              Array Sort Visualizer
            </h2>
          </div>

          <div className="font-mono-code flex items-center gap-2 text-xs">
            {(['bubble', 'selection'] as Algo[]).map((type) => (
              <button
                key={type}
                type="button"
                disabled={running}
                onClick={() => setAlgo(type)}
                className={`border px-2.5 py-1 disabled:opacity-50 ${
                  algo === type
                    ? 'border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--ink-muted)]'
                }`}
              >
                {type}_sort
              </button>
            ))}
          </div>
        </div>

        {/* GDB-Style Memory Cells */}
        <div className="mt-6 border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5">
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {arr.map((val, idx) => {
              const isI = pointers.i === idx;
              const isJ = pointers.j === idx;
              return (
                <div key={idx} className="font-mono-code text-center">
                  <div className="text-[9px] text-[var(--ink-faint)]">
                    0x{(idx * 4).toString(16).padStart(2, '0')}
                  </div>
                  <div
                    className={`mt-1 border py-2.5 text-sm font-bold tabular-nums transition-colors ${
                      isI
                        ? 'border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]'
                        : isJ
                        ? 'border-[var(--amber)] bg-amber-500/10 text-[var(--amber)]'
                        : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]'
                    }`}
                  >
                    {val}
                  </div>
                  <div className="mt-1 h-4 text-[10px]">
                    {isI && <span className="text-[var(--accent)]">^i</span>}
                    {isJ && <span className="text-[var(--amber)]">^j</span>}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="font-mono-code mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs">
            <div className="text-[var(--ink-muted)]">
              <span className="text-[var(--accent)]">&gt;</span> {trace}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[var(--ink-faint)]">
                cmp:{stats.cmp} swp:{stats.swp}
              </span>
              <button
                type="button"
                onClick={handleShuffle}
                className="border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                shuffle
              </button>
              <button
                type="button"
                onClick={handleRun}
                disabled={running}
                className="border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-1 text-[11px] font-semibold text-[var(--bg)] disabled:opacity-50"
              >
                {running ? 'running...' : 'run()'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
