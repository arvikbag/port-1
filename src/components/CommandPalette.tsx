import { useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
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
      { id: 'home', label: 'goto #home', run: () => jump('home') },
      { id: 'about', label: 'goto #about (experience & education)', run: () => jump('about') },
      { id: 'projects', label: 'goto #projects', run: () => jump('projects') },
      { id: 'dsa', label: 'goto #dsa-lab (memory debugger)', run: () => jump('dsa-lab') },
      { id: 'skills', label: 'goto #skills', run: () => jump('skills') },
      { id: 'contact', label: 'goto #contact', run: () => jump('contact') },
      ...PROJECTS.map((p) => ({
        id: p.id,
        label: `open sandbox: ${p.title}`,
        run: () => {
          onClose();
          onOpenProject(p);
        },
      })),
      {
        id: 'theme',
        label: `theme: switch to ${theme === 'dark' ? 'light' : 'dark'}`,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'resume',
        label: 'open resume.pdf',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'boot',
        label: 'replay boot sequence',
        run: () => {
          onClose();
          onReplayBoot();
        },
      },
      {
        id: 'email',
        label: `copy ${PROFILE.email}`,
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-code text-xs"
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2.5">
          <span className="text-[var(--accent)]">/</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="type command or section..."
            className="w-full bg-transparent text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
          />
          <button type="button" onClick={onClose} className="text-[var(--ink-faint)] hover:text-[var(--ink)]">
            [esc]
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border)]">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={cmd.run}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
              >
                <span>{cmd.label}</span>
                <span className="text-[10px] text-[var(--accent)]">enter</span>
              </button>
            ))
          ) : (
            <p className="p-4 text-center text-[var(--ink-faint)]">no matches</p>
          )}
        </div>
      </div>
    </div>
  );
}
