interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div className="font-mono-code pointer-events-none fixed top-14 right-4 z-[70] border border-[var(--accent)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--accent)]">
      [ok] {message}
    </div>
  );
}
