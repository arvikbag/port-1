import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  return (
    <div className="pointer-events-none fixed top-16 right-4 z-[65] sm:right-6">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="neo-glass flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#050b16]/95 px-4 py-2 font-mono-code text-xs font-semibold text-white shadow-xl"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
