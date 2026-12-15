import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectSandboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectSandboxModal({ project, onClose }: ProjectSandboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6"
      >
        <div className="font-mono-code flex items-center justify-between border-b border-[var(--border)] pb-3 text-xs">
          <span className="text-[var(--accent)]">
            {project.number} // {project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--ink-faint)] hover:text-[var(--ink)]"
          >
            [esc]
          </button>
        </div>

        <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {project.longDescription}
        </p>

        <div className="mt-4 border border-[var(--border)] bg-[var(--bg)] p-4 font-mono-code text-xs">
          <p className="text-[var(--accent)]">architecture_notes:</p>
          <p className="mt-1 text-[var(--ink-muted)]">{project.architectureNote}</p>
          <ul className="mt-3 space-y-1 text-[var(--ink)]">
            {project.features.map((f) => (
              <li key={f}>+ {f}</li>
            ))}
          </ul>
        </div>

        <div className="font-mono-code mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[var(--ink-faint)]">[{project.tech.join(', ')}]</span>
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[var(--border)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--ink)]"
            >
              github <ExternalLink className="h-3 w-3" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 border border-[var(--accent)] bg-[var(--accent-dim)] px-3 py-1.5 text-[var(--accent)]"
              >
                open live <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
