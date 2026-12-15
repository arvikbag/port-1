import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { AboutSkillsBento } from './components/AboutSkillsBento';
import { DsaPlayground } from './components/DsaPlayground';
import { ProjectsBento } from './components/ProjectsBento';
import { GithubPulse } from './components/GithubPulse';
import { ProjectSandboxModal } from './components/ProjectSandboxModal';
import { EducationAchievementsBento } from './components/EducationAchievementsBento';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { AuraTheme, FloatingDock } from './components/FloatingDock';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { IntroLoader } from './components/IntroLoader';
import { ToastBanner } from './components/ToastBanner';
import { ProjectItem } from './data/portfolioData';

const AURA_NAMES: Record<AuraTheme, string> = {
  cobalt: 'Cobalt Cyan',
  emerald: 'Emerald Matrix',
  amber: 'Solar Amber',
  violet: 'Cyber Violet',
};

export function App() {
  const [heroMode, setHeroMode] = useState<'visual' | 'terminal'>('visual');
  const [aura, setAura] = useState<AuraTheme>(() => {
    const saved = localStorage.getItem('arvik-aura');
    return saved === 'emerald' || saved === 'amber' || saved === 'violet' ? saved : 'cobalt';
  });
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [booting, setBooting] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-aura', aura);
    localStorage.setItem('arvik-aura', aura);
  }, [aura]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleChangeAura = (nextAura: AuraTheme) => {
    setAura(nextAura);
    notify(`Aura theme: ${AURA_NAMES[nextAura]}`);
  };

  return (
    <div className="relative min-h-screen pb-16">
      <CustomCursor />
      <ToastBanner message={toast} />

      <div className="spatial-backdrop" aria-hidden="true" />
      <div className="spatial-grid" aria-hidden="true" />
      <div className="spatial-grain" aria-hidden="true" />

      {booting && <IntroLoader onComplete={() => setBooting(false)} />}

      <Navbar
        heroMode={heroMode}
        onChangeHeroMode={setHeroMode}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroBento
          mode={heroMode}
          onChangeMode={setHeroMode}
          onOpenResume={() => setResumeOpen(true)}
          onNotify={notify}
        />
        <AboutSkillsBento />
        <DsaPlayground />
        <ProjectsBento onOpenProject={setActiveProject} />
        <GithubPulse />
        <EducationAchievementsBento />
        <ContactFooter onNotify={notify} />
      </main>

      <FloatingDock
        aura={aura}
        onChangeAura={handleChangeAura}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectSandboxModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <CommandPalette
        open={paletteOpen}
        heroMode={heroMode}
        onClose={() => setPaletteOpen(false)}
        onChangeHeroMode={setHeroMode}
        onOpenProject={setActiveProject}
        onReplayIntro={() => setBooting(true)}
      />
    </div>
  );
}

export default App;
