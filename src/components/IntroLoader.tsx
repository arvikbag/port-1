import { useEffect, useState } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { ts: '0.000', tag: 'boot', msg: 'arvik_bag.portfolio (react-19 + ts)' },
  { ts: '0.148', tag: 'init', msg: 'mounting /home/arvik/projects/{cinesage,atm_cpp,trustlens}' },
  { ts: '0.312', tag: 'sync', msg: 'loading intern_log: kanishk_services (ats_dev) ... ok' },
  { ts: '0.490', tag: 'ready', msg: 'session active — press ? for vim/keyboard shortcuts' },
];

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [visibleLines, setVisibleLines] = useState(1);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisibleLines(2), 160);
    const t2 = setTimeout(() => setVisibleLines(3), 340);
    const t3 = setTimeout(() => setVisibleLines(4), 540);
    const t4 = setTimeout(() => setFading(true), 860);
    const t5 = setTimeout(() => onComplete(), 1120);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <div
      onClick={onComplete}
      className={`fixed inset-0 z-[60] flex cursor-pointer items-center justify-center bg-[#09090b] px-6 transition-opacity duration-250 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-xl border border-[#27272a] bg-[#111114] p-5 font-mono-code text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-[#27272a] pb-2 text-[11px] text-[#71717a]">
          <span>init@arvikbag:~</span>
          <span>click anywhere to skip</span>
        </div>

        <div className="space-y-1.5">
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <div key={line.ts} className="flex flex-wrap items-baseline gap-2">
              <span className="text-[#71717a]">[{line.ts}]</span>
              <span className="text-[#22c55e]">{line.tag}:</span>
              <span className="text-[#e4e4e7]">{line.msg}</span>
            </div>
          ))}
          <div className="pt-1 text-[#22c55e]">
            <span className="inline-block h-3.5 w-2 animate-pulse bg-[#22c55e]" />
          </div>
        </div>
      </div>
    </div>
  );
}
