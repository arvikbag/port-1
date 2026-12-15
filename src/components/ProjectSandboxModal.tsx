import { useEffect } from 'react';
import { ArrowUpRight, Check, Github, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="studio-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
              {project.category} • {project.year}
            </span>
            <h3 className="mt-1 text-2xl font-extrabold text-[var(--ink)]">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          {project.longDescription}
        </p>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
            Architecture &amp; Key Highlights
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            {project.architectureNote}
          </p>
          <ul className="mt-3 space-y-1.5">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono-code text-xs text-[var(--ink-muted)]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
              >
                Open Live <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
