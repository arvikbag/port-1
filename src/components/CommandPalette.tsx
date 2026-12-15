import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  theme: 'light' | 'dark';
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onReplayBoot: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onReplayBoot,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const commands = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'home', label: 'Jump to Top', group: 'Navigate', run: () => jump('home') },
      { id: 'about', label: 'Experience & Education', group: 'Navigate', run: () => jump('about') },
      { id: 'projects', label: 'Featured Projects', group: 'Navigate', run: () => jump('projects') },
      { id: 'dsa', label: 'DSA Sorting Visualizer', group: 'Navigate', run: () => jump('dsa-lab') },
      { id: 'skills', label: 'Skills & Technologies', group: 'Navigate', run: () => jump('skills') },
      { id: 'contact', label: 'Contact', group: 'Navigate', run: () => jump('contact') },
      ...PROJECTS.map((p) => ({
        id: p.id,
        label: `Open Case Study: ${p.title}`,
        group: 'Projects',
        run: () => {
          onClose();
          onOpenProject(p);
        },
      })),
      {
        id: 'theme',
        label: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`,
        group: 'Actions',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'resume',
        label: 'View Resume PDF',
        group: 'Actions',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'boot',
        label: 'Replay Intro Loader',
        group: 'Actions',
        run: () => {
          onClose();
          onReplayBoot();
        },
      },
      {
        id: 'email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
    ];
  }, [theme, onClose, onToggleTheme, onOpenProject, onOpenResume, onReplayBoot]);

  if (!open) return null;

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card w-full max-w-lg overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--ink-faint)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, or actions..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[var(--ink-faint)] hover:text-[var(--ink)]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={cmd.run}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
              >
                <span>{cmd.label}</span>
                <span className="font-mono-code text-[10px] text-[var(--ink-faint)]">
                  {cmd.group}
                </span>
              </button>
            ))
          ) : (
            <p className="py-6 text-center text-xs text-[var(--ink-faint)]">No matches found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
