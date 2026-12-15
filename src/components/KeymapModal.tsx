interface KeymapModalProps {
  open: boolean;
  onClose: () => void;
}

const KEYS = [
  { key: 'j / k', desc: 'Scroll down / up smoothly' },
  { key: 'g / G', desc: 'Jump to top / bottom of page' },
  { key: '/ or Ctrl+K', desc: 'Open quick command palette' },
  { key: 't', desc: 'Toggle Dark Carbon / Light Paper theme' },
  { key: '?', desc: 'Toggle this keymap reference' },
  { key: 'Esc', desc: 'Close active modal or palette' },
];

export function KeymapModal({ open, onClose }: KeymapModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-code text-xs"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
          <span className="font-semibold text-[var(--ink)]">keymap.conf</span>
          <button type="button" onClick={onClose} className="text-[var(--ink-faint)] hover:text-[var(--ink)]">
            [esc]
          </button>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {KEYS.map((item) => (
            <div key={item.key} className="flex items-center justify-between px-4 py-2.5">
              <span className="border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[var(--accent)]">
                {item.key}
              </span>
              <span className="text-[var(--ink-muted)]">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
