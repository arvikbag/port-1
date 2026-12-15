import { useState } from 'react';
import { Award, Briefcase, Code2, Cpu, Database, Globe, GraduationCap, MapPin, Trophy, Wrench } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

const STAGE_NOTES: Record<string, string> = {
  'Candidate Intake': 'Structured applicant profiles, role mapping & input validation workflows.',
  'Resume Screening': 'Clean parsing & recruiter review queues for faster candidate evaluation.',
  'Stage Tracking': 'Stateful interview pipeline transitions across shortlisting & feedback rounds.',
  'Hiring Review': 'Collaborative status visibility & structured decision summaries.',
};

function getSkillBadge(id: string) {
  switch (id) {
    case 'languages':
      return { icon: <Code2 className="h-4 w-4" />, box: 'bg-blue-500/12 text-blue-600 dark:text-blue-400' };
    case 'frontend':
      return { icon: <Globe className="h-4 w-4" />, box: 'bg-orange-500/12 text-orange-600 dark:text-orange-400' };
    case 'backend':
      return { icon: <Database className="h-4 w-4" />, box: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400' };
    case 'tools':
      return { icon: <Wrench className="h-4 w-4" />, box: 'bg-violet-500/12 text-violet-600 dark:text-violet-400' };
    default:
      return { icon: <Cpu className="h-4 w-4" />, box: 'bg-amber-500/12 text-amber-600 dark:text-amber-400' };
  }
}

export function AboutSkillsBento() {
  const [viewSource, setViewSource] = useState(false);
  const [activeStage, setActiveStage] = useState(EXPERIENCE[0].pipelineSteps[0]);
  const [hoveredSkill, setHoveredSkill] = useState<{ name: string; note: string } | null>(null);

  const rawPayload = JSON.stringify(
    {
      name: PROFILE.name,
      experience: EXPERIENCE,
      education: EDUCATION,
      awards: ACHIEVEMENTS.map((a) => ({ title: a.title, tag: a.tag, year: a.year })),
    },
    null,
    2
  );

  return (
    <>
      {/* Deep Section: Experience, Education & Recognition */}
      <section id="about" className="section-deep py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Background
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                Experience &amp;{' '}
                <span className="font-serif-display font-normal italic text-[var(--accent-warm)]">
                  Education
                </span>
              </h2>
            </div>

            <div className="font-mono-code flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 text-xs">
              <button
                type="button"
                onClick={() => setViewSource(false)}
                className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                  !viewSource
                    ? 'bg-white text-slate-950'
                    : 'text-[var(--ink-muted)] hover:text-white'
                }`}
              >
                Formatted
              </button>
              <button
                type="button"
                onClick={() => setViewSource(true)}
                className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                  viewSource
                    ? 'bg-white text-slate-950'
                    : 'text-[var(--ink-muted)] hover:text-white'
                }`}
              >
                JSON
              </button>
            </div>
          </div>

        {viewSource ? (
          <div className="overflow-x-auto rounded-2xl border border-[#1f2937] bg-[#0d1117] p-5 font-mono-code text-xs leading-relaxed text-slate-200 shadow-lg">
            {rawPayload.split('\n').map((line, i) => (
              <div key={i} className="flex gap-4">
                <span className="w-7 shrink-0 select-none text-right text-slate-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Industry Experience */}
            <div className="studio-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--accent)]">
                      {EXPERIENCE[0].period}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-[var(--ink)]">
                      {EXPERIENCE[0].role}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--accent-warm)]">
                      {EXPERIENCE[0].company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {EXPERIENCE[0].tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono-code text-[11px] font-medium text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {EXPERIENCE[0].description}
              </p>

              {/* Interactive ATS Workflow */}
              <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                  ATS System Workflow (click a stage)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {EXPERIENCE[0].pipelineSteps.map((step, i) => {
                    const active = activeStage === step;
                    return (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setActiveStage(step)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[var(--accent)] text-white shadow-sm'
                            : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {i + 1}. {step}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  <strong className="text-[var(--ink)]">{activeStage}:</strong>{' '}
                  {STAGE_NOTES[activeStage]}
                </p>
              </div>
            </div>

            {/* Education & Awards 2-Column Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div id="education" className="studio-card rounded-3xl p-6 sm:p-7 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[var(--ink)]">Academic Journey</h3>
                  <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
                </div>

                <div className="mt-5 space-y-3.5">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-semibold ${
                            edu.current
                              ? 'bg-[var(--accent)] text-white'
                              : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]'
                          }`}
                        >
                          {edu.period}
                        </span>
                        <span className="font-mono-code text-xs font-bold text-[var(--accent-warm)]">
                          {edu.scoreLabel}: {edu.scoreValue}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-[var(--ink)]">{edu.degree}</p>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{edu.institution}</p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--ink-faint)]">
                        <MapPin className="h-3 w-3 text-[var(--accent)]" />
                        {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="certifications" className="studio-card rounded-3xl p-6 sm:p-7 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[var(--ink)]">Hackathons &amp; Awards</h3>
                  <Trophy className="h-5 w-5 text-[var(--accent-warm)]" />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {ACHIEVEMENTS.map((item) => (
                    <div
                      key={item.id}
                      className="studio-card-hover flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--accent-warm-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--accent-warm)]">
                            {item.tag}
                          </span>
                          <Award className="h-4 w-4 text-[var(--accent)]" />
                        </div>
                        <h4 className="mt-3 text-sm font-bold leading-snug text-[var(--ink)]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                          {item.description}
                        </p>
                      </div>
                      <p className="font-mono-code mt-3 text-[10px] text-[var(--ink-faint)]">
                        {item.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </section>

      {/* Light Sky-Tinted Section: Skills & Tools */}
      <section id="skills" className="section-sky py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Capabilities
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                Skills &amp;{' '}
                <span className="font-serif-display font-normal italic text-[var(--accent)]">
                  Technologies
                </span>
              </h2>
            </div>

            <div className="studio-card rounded-full px-4 py-1.5 font-mono-code text-xs text-[var(--ink-muted)]">
              {hoveredSkill ? `${hoveredSkill.name} — ${hoveredSkill.note}` : 'Hover a skill to inspect'}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const badge = getSkillBadge(group.id);
              return (
                <div
                  key={group.id}
                  className={`studio-card studio-card-hover rounded-2xl p-5 ${
                    group.id === 'core' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${badge.box}`}>
                        {badge.icon}
                      </span>
                      <h3 className="text-sm font-bold text-[var(--ink)]">{group.title}</h3>
                    </div>
                    <span className="font-mono-code text-[10px] text-[var(--ink-faint)]">
                      {group.code.slice(0, 2)}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onMouseEnter={() => setHoveredSkill(item)}
                        onFocus={() => setHoveredSkill(item)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
