import { useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[86vh] w-full max-w-4xl flex-col border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4"
      >
        <div className="font-mono-code flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3 text-xs">
          <span className="text-[var(--ink)]">resume.pdf — {PROFILE.name}</span>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              download="Arvik_Bag_Resume.pdf"
              className="border border-[var(--accent)] bg-[var(--accent-dim)] px-3 py-1 text-[var(--accent)]"
            >
              download
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="border border-[var(--border)] px-3 py-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              new tab ↗
            </a>
            <button
              type="button"
              onClick={onClose}
              className="text-[var(--ink-faint)] hover:text-[var(--ink)]"
            >
              [esc]
            </button>
          </div>
        </div>

        <div className="mt-3 flex-1 border border-[var(--border)] bg-[var(--bg)]">
          <iframe src={PROFILE.resumeUrl} title="Arvik Bag Resume" className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
