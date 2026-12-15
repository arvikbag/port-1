import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, Eye, FileText, Play, Search, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  heroMode: 'visual' | 'terminal';
  onClose: () => void;
  onChangeHeroMode: (mode: 'visual' | 'terminal') => void;
  onOpenProject: (project: ProjectItem) => void;
  onReplayIntro: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  icon: 'nav' | 'project' | 'copy' | 'file' | 'mode';
  run: () => void;
}

export function CommandPalette({
  open,
  heroMode,
  onClose,
  onChangeHeroMode,
  onOpenProject,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Open Interactive Case Study: ${p.title}`,
      group: 'Projects',
      icon: 'project',
      run: () => {
        onClose();
        onOpenProject(p);
      },
    }));

    return [
      {
        id: 'toggle-cli',
        label:
          heroMode === 'visual'
            ? 'Switch Hero to Interactive CLI Terminal'
            : 'Switch Hero back to Visual Mode',
        group: 'Mode',
        icon: 'mode',
        run: () => {
          onChangeHeroMode(heroMode === 'visual' ? 'terminal' : 'visual');
          onClose();
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'replay-intro',
        label: 'Replay Name Intro Animation',
        group: 'Mode',
        icon: 'mode',
        run: () => {
          onClose();
          onReplayIntro();
        },
      },
      ...projectActions,
      { id: 'nav-about', label: 'Jump to Ask Arvik & Brief', group: 'Navigate', icon: 'nav', run: () => jump('about') },
      { id: 'nav-skills', label: 'Jump to Orbital Skills Constellation', group: 'Navigate', icon: 'nav', run: () => jump('skills') },
      { id: 'nav-projects', label: 'Jump to Featured Projects', group: 'Navigate', icon: 'nav', run: () => jump('projects') },
      { id: 'nav-edu', label: 'Jump to Education & Awards', group: 'Navigate', icon: 'nav', run: () => jump('education') },
      { id: 'nav-contact', label: 'Jump to Contact', group: 'Navigate', icon: 'nav', run: () => jump('contact') },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Quick Actions',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
      {
        id: 'open-resume',
        label: 'Open Resume PDF',
        group: 'Quick Actions',
        icon: 'file',
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
    ];
  }, [heroMode, onClose, onChangeHeroMode, onOpenProject, onReplayIntro]);

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const renderIcon = (type: CommandAction['icon']) => {
    switch (type) {
      case 'mode':
        return heroMode === 'visual' ? (
          <Terminal className="h-4 w-4 text-cyan-400" />
        ) : (
          <Eye className="h-4 w-4 text-blue-400" />
        );
      case 'project':
        return <Play className="h-4 w-4 text-blue-400" />;
      case 'copy':
        return <Copy className="h-4 w-4 text-cyan-400" />;
      case 'file':
        return <FileText className="h-4 w-4 text-blue-400" />;
      default:
        return <ArrowRight className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="neo-glass w-full max-w-lg overflow-hidden rounded-3xl border border-blue-400/25 bg-[#070b16]/95"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, CLI mode, or project..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1 text-slate-400 hover:text-white"
                aria-label="Close Command Palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length > 0 ? (
                filtered.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={action.run}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm text-slate-100 transition-colors hover:bg-blue-500/15"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      {renderIcon(action.icon)}
                      <span>{action.label}</span>
                    </span>
                    <span className="font-mono-code text-[10px] uppercase text-slate-500">
                      {action.group}
                    </span>
                  </button>
                ))
              ) : (
                <p className="py-8 text-center font-mono-code text-xs text-slate-400">
                  No matching commands found.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
