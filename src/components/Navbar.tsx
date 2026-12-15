import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

const LINKS = [
  { label: '01.about', href: '#about' },
  { label: '02.work', href: '#projects' },
  { label: '03.dsa', href: '#dsa-lab' },
  { label: '04.stack', href: '#skills' },
  { label: '05.contact', href: '#contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="font-mono-code flex items-center gap-2 text-xs font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)]"
        >
          <span className="text-[var(--accent)]">~/</span>
          <span>arvikbag</span>
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary Navigation">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-code text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="font-mono-code flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={onToggleTheme}
            className="border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            title="Toggle theme (press t)"
          >
            {theme === 'dark' ? 'dark' : 'light'}
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] sm:inline-block"
            title="Quick jump (press / or Ctrl+K)"
          >
            / cmd
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="border border-[var(--accent)] bg-[var(--accent-dim)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#09090b]"
          >
            {PROFILE.resumeUrl ? 'resume.pdf' : 'resume'}
          </button>
        </div>
      </div>
    </header>
  );
}
