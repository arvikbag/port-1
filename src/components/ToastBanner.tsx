import { CheckCircle2 } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div className="studio-card pointer-events-none fixed top-16 right-4 z-[70] flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--ink)] sm:right-6">
      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      <span>{message}</span>
    </div>
  );
}
