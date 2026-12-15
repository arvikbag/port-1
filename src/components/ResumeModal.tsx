import { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card flex h-[86vh] w-full max-w-4xl flex-col rounded-3xl p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[var(--ink)]">{PROFILE.name} — Resume.pdf</h3>
            <p className="text-xs text-[var(--ink-faint)]">B.Tech CSBS • Ganpat University</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download="Arvik_Bag_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" /> Download
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)]"
            >
              Open <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-3 flex-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]">
          <iframe src={PROFILE.resumeUrl} title="Arvik Bag Resume" className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
