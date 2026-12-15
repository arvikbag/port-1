import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Briefcase, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const ATS_STAGE_DETAILS: Record<string, string> = {
  'Candidate Intake': 'Structured applicant profiles, role mapping & form validation flows.',
  'Resume Screening': 'Clean parsing & recruiter review queues for fast candidate evaluation.',
  'Stage Tracking': 'Stateful interview pipeline transitions across shortlisting & feedback rounds.',
  'Hiring Review': 'Collaborative status visibility & structured decision summaries.',
};

export function EducationAchievementsBento() {
  const [activeStage, setActiveStage] = useState(EXPERIENCE[0].pipelineSteps[0]);

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Experience Highlight Card with Interactive ATS Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-6"
      >
        <SpotlightCard className="p-6 sm:p-8" glowColor="var(--aura-b)">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
              04A // Industry Experience
            </span>
            <Briefcase className="h-5 w-5 text-cyan-400" />
          </div>

          <div className="mt-4 space-y-5">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.company}
                className="rounded-2xl border border-white/12 bg-[#050914]/80 p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="accent-pill inline-block rounded-full border px-3 py-0.5 font-mono-code text-[11px] font-bold">
                      {exp.period}
                    </span>
                    <h3 className="mt-2.5 font-syne text-xl font-extrabold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="accent-gradient-text font-display text-sm font-bold">
                      {exp.company}
                    </p>
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {exp.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:max-w-[240px] sm:justify-end">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-[11px] text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive ATS Architecture Flow */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Interactive ATS Pipeline Flow (Click a stage)
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {exp.pipelineSteps.map((step, i) => {
                      const active = activeStage === step;
                      return (
                        <div key={step} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveStage(step)}
                            className={`rounded-xl border px-3 py-1.5 font-mono-code text-[11px] font-semibold transition-all ${
                              active
                                ? 'electric-btn border-transparent'
                                : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            0{i + 1}. {step}
                          </button>
                          {i < exp.pipelineSteps.length - 1 && (
                            <ArrowRight className="hidden h-3.5 w-3.5 text-slate-500 sm:block" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono-code text-xs text-slate-300">
                    <span className="font-bold text-cyan-300">{activeStage}:</span>{' '}
                    {ATS_STAGE_DETAILS[activeStage]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <SpotlightCard className="h-full p-6 sm:p-8" glowColor="var(--aura-a)">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-400">
                04B // Academics
              </span>
              <GraduationCap className="h-5 w-5 text-cyan-400" />
            </div>
            <h2 className="mt-2 font-syne text-3xl font-extrabold tracking-tight text-white">
              Education &amp; Milestones
            </h2>

            <div className="relative mt-6 space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-[var(--accent-1)] before:via-[var(--accent-2)] before:to-transparent">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25"
                >
                  <span
                    style={
                      edu.current
                        ? { backgroundColor: 'var(--accent-2)', boxShadow: '0 0 12px var(--accent-glow)' }
                        : { backgroundColor: 'var(--accent-1)' }
                    }
                    className="absolute top-5 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-[#040711]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-bold ${
                        edu.current
                          ? 'accent-pill border'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono-code text-xs text-white">
                      {edu.scoreLabel}: <span className="text-cyan-300">{edu.scoreValue}</span>
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-300">{edu.institution}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        <motion.div
          id="certifications"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="lg:col-span-6"
        >
          <SpotlightCard className="h-full p-6 sm:p-8" glowColor="var(--aura-b)">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
                05 // Recognition
              </span>
              <Trophy className="h-5 w-5 text-cyan-400" />
            </div>
            <h2 className="mt-2 font-syne text-3xl font-extrabold tracking-tight text-white">
              Hackathons &amp; Awards
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="accent-pill rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-semibold">
                        {item.tag}
                      </span>
                      <Award className="h-4 w-4 text-cyan-400" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-4 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Year // {item.year}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
