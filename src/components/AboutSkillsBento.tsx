import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Cpu, MessageSquare, Sparkles } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const RECRUITER_QA = [
  {
    id: 'why-hire',
    q: 'Why hire Arvik for an SDE / Internship?',
    a: 'Arvik combines industry internship experience (Full-Stack Developer Intern at Kanishk Services Pvt Ltd working on ATS development) with strong CS fundamentals in DSA, DBMS, Python, C++, and JavaScript.',
    tags: ['ATS Internship', 'Problem Solver', 'Full-Stack'],
  },
  {
    id: 'stack',
    q: 'What is his core tech stack?',
    a: 'His primary stack spans Python, C/C++, JavaScript, HTML/CSS, and MySQL, alongside Linux & Windows environments, Git/GitHub, VS Code, and Google Workspace.',
    tags: ['Python', 'C++', 'JavaScript', 'Linux'],
  },
  {
    id: 'hackathons',
    q: 'Tell me about his hackathon experience.',
    a: 'He achieved 8th Place (National Rank) at StratQuest — IIT Kharagpur, and competed in FedEx SMART Hackathon 2026, EnCode 2026: Code To Innovate, and Equity Research Challenge 2025–26.',
    tags: ['IIT Kharagpur #8', 'FedEx SMART 2026', 'EnCode 2026'],
  },
  {
    id: 'academics',
    q: 'What is his degree & academic background?',
    a: 'He is a 4th-year B.Tech student in Computer Science and Business Systems (2022–2026) at U.V. Patel College of Engineering, Ganpat University (CGPA: 6.78/10), following 85% in Class XII (PCMB).',
    tags: ['B.Tech CSBS', 'Ganpat University', '2022–2026'],
  },
];

const ORBIT_NODES = [
  { name: 'Python', angle: 0, ring: 'outer', detail: 'Primary backend scripting, logic & automation' },
  { name: 'C++', angle: 72, ring: 'outer', detail: 'Built ATM Banking System & algorithmic DSA solutions' },
  { name: 'JavaScript', angle: 144, ring: 'outer', detail: 'Powers CineSage Movie Recommender & TrustLens engine' },
  { name: 'MySQL', angle: 216, ring: 'outer', detail: 'Relational schema modeling, queries & DBMS concepts' },
  { name: 'DSA', angle: 288, ring: 'outer', detail: 'Data structures, complexity & competitive coding' },
  { name: 'HTML', angle: 30, ring: 'inner', detail: 'Semantic responsive web architecture' },
  { name: 'CSS', angle: 150, ring: 'inner', detail: 'Modern UI styling & fluid layouts' },
  { name: 'Git', angle: 270, ring: 'inner', detail: 'Version control & collaborative GitHub workflows' },
];

export function AboutSkillsBento() {
  const [selectedQA, setSelectedQA] = useState(RECRUITER_QA[0]);
  const [selectedSkill, setSelectedSkill] = useState(ORBIT_NODES[0]);

  const handleSelectAnySkill = (name: string, note: string) => {
    const existing = ORBIT_NODES.find((n) => n.name === name);
    if (existing) {
      setSelectedSkill(existing);
    } else {
      setSelectedSkill({ name, angle: 0, ring: 'outer', detail: note });
    }
  };

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Recruiter Q&A + About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <SpotlightCard
            className="flex h-full flex-col justify-between p-6 sm:p-8"
            glowColor="rgba(59, 130, 246, 0.2)"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-400">
                  01 // Interactive Brief
                </span>
                <Bot className="h-4 w-4 text-cyan-400" />
              </div>

              <h2 className="mt-3 font-syne text-3xl font-extrabold tracking-tight text-white">
                Ask About{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Arvik
                </span>
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Click a recruiter prompt below for instant answers sourced from my profile.
              </p>

              {/* Prompt Selector Pills */}
              <div className="mt-5 space-y-2">
                {RECRUITER_QA.map((item) => {
                  const active = item.id === selectedQA.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedQA(item)}
                      className={`flex w-full items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-blue-400/50 bg-blue-500/15 text-white shadow-[0_0_24px_rgba(37,99,235,0.2)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <MessageSquare className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{item.q}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Answer Box */}
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-[#040814]/85 p-4">
              <div className="flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3 w-3" />
                <span>Verified Profile Response</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedQA.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2"
                >
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    {selectedQA.a}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {selectedQA.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono-code text-[10px] text-blue-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: Orbital Tech Constellation + All Skills Matrix */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="lg:col-span-7"
        >
          <SpotlightCard
            className="flex h-full flex-col justify-between p-6 sm:p-8"
            glowColor="rgba(6, 182, 212, 0.2)"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
                    02 // Orbital Tech Stack
                  </span>
                  <h2 className="mt-1 font-syne text-3xl font-extrabold tracking-tight text-white">
                    Skills Constellation
                  </h2>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-[11px] text-slate-300">
                  Click any node to inspect
                </span>
              </div>

              {/* Interactive Orbital Diagram + Live Inspector */}
              <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                {/* Orbital Solar System */}
                <div className="relative mx-auto flex h-[270px] w-[270px] items-center justify-center md:col-span-6">
                  {/* Outer Orbit Ring */}
                  <div className="animate-orbit-cw absolute inset-0 rounded-full border border-blue-500/25">
                    {ORBIT_NODES.filter((n) => n.ring === 'outer').map((node) => {
                      const rad = (node.angle * Math.PI) / 180;
                      const x = 50 + 49 * Math.cos(rad);
                      const y = 50 + 49 * Math.sin(rad);
                      const isSelected = selectedSkill.name === node.name;
                      return (
                        <div
                          key={node.name}
                          style={{ left: `${x}%`, top: `${y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(node)}
                            className={`animate-orbit-ccw rounded-full border px-2.5 py-1 font-mono-code text-[10px] font-bold whitespace-nowrap transition-all ${
                              isSelected
                                ? 'border-cyan-300 bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.7)]'
                                : 'border-blue-400/35 bg-[#0b1326] text-blue-200 hover:border-cyan-400 hover:text-white'
                            }`}
                          >
                            {node.name}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Inner Orbit Ring */}
                  <div className="animate-orbit-ccw absolute inset-[54px] rounded-full border border-dashed border-cyan-400/25">
                    {ORBIT_NODES.filter((n) => n.ring === 'inner').map((node) => {
                      const rad = (node.angle * Math.PI) / 180;
                      const x = 50 + 49 * Math.cos(rad);
                      const y = 50 + 49 * Math.sin(rad);
                      const isSelected = selectedSkill.name === node.name;
                      return (
                        <div
                          key={node.name}
                          style={{ left: `${x}%`, top: `${y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(node)}
                            className={`animate-orbit-cw rounded-full border px-2 py-0.5 font-mono-code text-[10px] font-semibold whitespace-nowrap transition-all ${
                              isSelected
                                ? 'border-blue-300 bg-blue-500 text-white shadow-[0_0_16px_rgba(59,130,246,0.8)]'
                                : 'border-white/20 bg-[#0b1326] text-slate-300 hover:border-cyan-400'
                            }`}
                          >
                            {node.name}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Glowing Core */}
                  <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-blue-400/40 bg-gradient-to-br from-blue-600/30 to-cyan-500/20 text-center shadow-[0_0_32px_rgba(37,99,235,0.45)] backdrop-blur-md">
                    <Cpu className="h-4 w-4 text-cyan-300" />
                    <span className="font-mono-code mt-1 text-[9px] font-bold tracking-wider text-white">
                      CORE
                    </span>
                  </div>
                </div>

                {/* Live Selected Skill Inspector */}
                <div className="space-y-3 md:col-span-6">
                  <div className="rounded-2xl border border-blue-400/25 bg-[#060b19]/90 p-4">
                    <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      Selected Node
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      {selectedSkill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {selectedSkill.detail}
                    </p>
                  </div>

                  {/* Full Categorized Chips */}
                  <div className="space-y-2">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.id} className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-code mr-1 text-[10px] text-slate-500">
                          {group.title}:
                        </span>
                        {group.items.map((item) => {
                          const active = selectedSkill.name === item.name;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => handleSelectAnySkill(item.name, item.note)}
                              className={`rounded-lg border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                active
                                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-blue-400/40 hover:text-white'
                              }`}
                            >
                              {item.name}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
