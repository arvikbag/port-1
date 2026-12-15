import { useState } from 'react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export function AboutSkillsBento() {
  const [viewSource, setViewSource] = useState(false);
  const [activeStage, setActiveStage] = useState(EXPERIENCE[0].pipelineSteps[0]);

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

  const STAGE_NOTES: Record<string, string> = {
    'Candidate Intake': 'Structured applicant profiles, role mapping & input validation.',
    'Resume Screening': 'Parsing & recruiter review queues for candidate evaluation.',
    'Stage Tracking': 'Stateful pipeline transitions across shortlisting & interview rounds.',
    'Hiring Review': 'Collaborative status tracking & final hiring summaries.',
  };

  return (
    <>
      <section id="about" className="border-b border-[var(--border)] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
            <div>
              <span className="font-mono-code text-xs text-[var(--accent)]">01 // background</span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
                Experience, Education &amp; Recognition
              </h2>
            </div>

            {/* Hardcore Raw JSON vs Rendered Toggle */}
            <div className="font-mono-code flex border border-[var(--border)] bg-[var(--bg-elevated)] text-xs">
              <button
                type="button"
                onClick={() => setViewSource(false)}
                className={`px-3 py-1 transition-colors ${
                  !viewSource
                    ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                rendered
              </button>
              <button
                type="button"
                onClick={() => setViewSource(true)}
                className={`px-3 py-1 transition-colors ${
                  viewSource
                    ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                raw.json
              </button>
            </div>
          </div>

          {viewSource ? (
            <div className="mt-6 overflow-x-auto border border-[var(--border)] bg-[var(--bg-elevated)] p-4 font-mono-code text-xs leading-relaxed">
              {rawPayload.split('\n').map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="w-7 shrink-0 select-none text-right text-[var(--ink-faint)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="whitespace-pre text-[var(--ink)]">{line}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-8">
              {/* Experience */}
              <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-mono-code text-[11px] text-[var(--accent)]">
                      EXPERIENCE
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[var(--ink)]">
                      {EXPERIENCE[0].role} — {EXPERIENCE[0].company}
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                    {EXPERIENCE[0].period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  {EXPERIENCE[0].description}
                </p>

                <div className="mt-4 border-t border-[var(--border)] pt-4">
                  <p className="font-mono-code text-[11px] text-[var(--ink-faint)]">
                    ats_pipeline_trace (click stage):
                  </p>
                  <div className="font-mono-code mt-2 flex flex-wrap gap-2 text-xs">
                    {EXPERIENCE[0].pipelineSteps.map((step, i) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setActiveStage(step)}
                        className={`border px-2.5 py-1 transition-colors ${
                          activeStage === step
                            ? 'border-[var(--accent)] bg-[var(--accent-dim)] font-semibold text-[var(--accent)]'
                            : 'border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                        }`}
                      >
                        0{i + 1}.{step}
                      </button>
                    ))}
                  </div>
                  <p className="font-mono-code mt-2.5 text-xs text-[var(--ink-muted)]">
                    <span className="text-[var(--accent)]">&gt;</span> {STAGE_NOTES[activeStage]}
                  </p>
                </div>
              </div>

              {/* Education + Awards 2-Col Table */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div id="education" className="border border-[var(--border)] bg-[var(--bg-elevated)]">
                  <div className="font-mono-code border-b border-[var(--border)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)]">
                    EDUCATION
                  </div>
                  <div className="divide-y divide-[var(--border)]">
                    {EDUCATION.map((edu) => (
                      <div key={edu.degree} className="p-4">
                        <div className="font-mono-code flex items-center justify-between text-[11px] text-[var(--ink-faint)]">
                          <span>{edu.period}</span>
                          <span className="text-[var(--accent)]">
                            {edu.scoreLabel}: {edu.scoreValue}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{edu.degree}</p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {edu.institution} — {edu.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  id="certifications"
                  className="border border-[var(--border)] bg-[var(--bg-elevated)]"
                >
                  <div className="font-mono-code border-b border-[var(--border)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)]">
                    HACKATHONS &amp; AWARDS
                  </div>
                  <div className="divide-y divide-[var(--border)]">
                    {ACHIEVEMENTS.map((item) => (
                      <div key={item.id} className="p-4">
                        <div className="font-mono-code flex items-center justify-between text-[11px]">
                          <span className="text-[var(--accent)]">[{item.tag}]</span>
                          <span className="text-[var(--ink-faint)]">{item.year}</span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                          {item.description}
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

      {/* Crisp Technical Stack Matrix */}
      <section id="skills" className="border-b border-[var(--border)] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-b border-[var(--border)] pb-3">
            <span className="font-mono-code text-xs text-[var(--accent)]">04 // stack</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
              Skills &amp; Environment
            </h2>
          </div>

          <div className="mt-6 divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--bg-elevated)]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 sm:items-center"
              >
                <div className="font-mono-code text-xs font-semibold text-[var(--ink)] sm:col-span-4">
                  <span className="mr-2 text-[var(--ink-faint)]">{group.code.slice(0, 2)}</span>
                  {group.title}
                </div>
                <div className="font-mono-code flex flex-wrap gap-2 sm:col-span-8">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      title={item.note}
                      className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
