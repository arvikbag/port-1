import { X } from 'lucide-react';

interface KeymapModalProps {
  open: boolean;
  onClose: () => void;
}

const KEYS = [
  { key: 'j / k', desc: 'Scroll down / up' },
  { key: 'g / G', desc: 'Jump to top / bottom' },
  { key: '/ or Ctrl+K', desc: 'Open quick command palette' },
  { key: 't', desc: 'Toggle Light / Dark mode' },
  { key: '?', desc: 'Show keyboard shortcuts' },
];

export function KeymapModal({ open, onClose }: KeymapModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card w-full max-w-md rounded-2xl p-5"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <h3 className="text-sm font-bold text-[var(--ink)]">Keyboard Shortcuts</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[var(--ink-faint)] hover:text-[var(--ink)]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {KEYS.map((item) => (
            <div key={item.key} className="flex items-center justify-between text-xs">
              <kbd className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono-code font-semibold text-[var(--accent)]">
                {item.key}
              </kbd>
              <span className="text-[var(--ink-muted)]">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
