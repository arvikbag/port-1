import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { AboutSkillsBento } from './components/AboutSkillsBento';
import { ProjectsBento } from './components/ProjectsBento';
import { DsaPlayground } from './components/DsaPlayground';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { KeymapModal } from './components/KeymapModal';
import { ProjectSandboxModal } from './components/ProjectSandboxModal';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { IntroLoader } from './components/IntroLoader';
import { TmuxBar } from './components/TmuxBar';
import { ToastBanner } from './components/ToastBanner';
import { ProjectItem } from './data/portfolioData';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return localStorage.getItem('arvik-theme') === 'light' ? 'light' : 'dark';
  });
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [keymapOpen, setKeymapOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [booting, setBooting] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2000);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('arvik-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(`theme: ${next}`);
      return next;
    });
  }, [notify]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = Boolean(
        target?.closest('input, textarea, [contenteditable="true"]')
      );

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((p) => !p);
        return;
      }

      if (isTyping || paletteOpen || keymapOpen || resumeOpen || activeProject) {
        if (e.key === 'Escape') {
          setKeymapOpen(false);
        }
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === '?') {
        e.preventDefault();
        setKeymapOpen((p) => !p);
      } else if (e.key === 't') {
        toggleTheme();
      } else if (e.key === 'j') {
        window.scrollBy({ top: 220, behavior: 'smooth' });
      } else if (e.key === 'k') {
        window.scrollBy({ top: -220, behavior: 'smooth' });
      } else if (e.key === 'g') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'G') {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen, keymapOpen, resumeOpen, activeProject, toggleTheme]);

  return (
    <div className="min-h-screen pb-8">
      <CustomCursor />
      <ToastBanner message={toast} />

      {booting && <IntroLoader onComplete={() => setBooting(false)} />}

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroBento onOpenResume={() => setResumeOpen(true)} onNotify={notify} />
        <AboutSkillsBento />
        <ProjectsBento onOpenProject={setActiveProject} />
        <DsaPlayground />
        <ContactFooter onNotify={notify} />
      </main>

      <TmuxBar
        onOpenShortcuts={() => setKeymapOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <ProjectSandboxModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <KeymapModal open={keymapOpen} onClose={() => setKeymapOpen(false)} />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onOpenProject={setActiveProject}
        onOpenResume={() => setResumeOpen(true)}
        onReplayBoot={() => setBooting(true)}
      />
    </div>
  );
}

export default App;
