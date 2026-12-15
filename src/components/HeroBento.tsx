import { FormEvent, KeyboardEvent, useEffect, useState } from 'react';
import { ArrowDownRight, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface HeroBentoProps {
  onOpenResume: () => void;
  onNotify: (msg: string) => void;
}

interface ShellEntry {
  cmd: string;
  out: string[];
}

const SHELL_COMMANDS = [
  'help',
  'whoami',
  'ls projects',
  'cat experience.log',
  'skills',
  'education',
  'awards',
  'resume',
  'clear',
];

export function HeroBento({ onOpenResume, onNotify }: HeroBentoProps) {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [cmdInput, setCmdInput] = useState('');
  const [shellHistory, setShellHistory] = useState<ShellEntry[]>([
    {
      cmd: 'whoami',
      out: [
        'Arvik Bag — Full-Stack & Python Developer (B.Tech CSBS, Ganpat University)',
        'Prev Intern: Kanishk Services Pvt Ltd (Applicant Tracking System Dev)',
      ],
    },
  ]);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Arvik Bag',
      'N:Bag;Arvik;;;',
      'TITLE:Full-Stack & Python Developer',
      'ORG:Ganpat University (B.Tech CSBS)',
      `TEL;TYPE=CELL:${PROFILE.phone}`,
      `EMAIL;TYPE=WORK:${PROFILE.email}`,
      `URL:${PROFILE.github}`,
      'END:VCARD',
    ].join('\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Arvik_Bag.vcf';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('saved Arvik_Bag.vcf');
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setShellHistory([]);
      return;
    }

    let out: string[] = [];
    if (cmd === 'help') {
      out = [
        'commands: whoami | ls projects | cat experience.log | skills | education | awards | resume | clear',
        'tip: press Tab to autocomplete, or press ? anywhere for keyboard shortcuts.',
      ];
    } else if (cmd === 'whoami') {
      out = [
        `${PROFILE.name} — ${PROFILE.roles[0]} / ${PROFILE.roles[1]}`,
        `email: ${PROFILE.email} | github: github.com/arvikbag`,
      ];
    } else if (cmd === 'ls projects' || cmd === 'projects') {
      out = PROJECTS.map((p) => `${p.number}  ${p.id.padEnd(10)}  [${p.tech.join(', ')}]  ${p.title}`);
    } else if (cmd === 'cat experience.log' || cmd === 'experience') {
      out = EXPERIENCE.map((e) => `[${e.period}] ${e.role} @ ${e.company} — ${e.description}`);
    } else if (cmd === 'skills') {
      out = SKILL_GROUPS.map((g) => `${g.title.padEnd(20)} : ${g.items.map((i) => i.name).join(', ')}`);
    } else if (cmd === 'education') {
      out = EDUCATION.map((e) => `${e.period.padEnd(12)} ${e.degree} (${e.scoreLabel}: ${e.scoreValue})`);
    } else if (cmd === 'awards') {
      out = ACHIEVEMENTS.map((a) => `* ${a.title} [${a.tag}]`);
    } else if (cmd === 'resume') {
      onOpenResume();
      out = ['opening resume.pdf viewer...'];
    } else {
      out = [`zsh: command not found: ${cmd}. type "help".`];
    }

    setShellHistory((prev) => [...prev.slice(-4), { cmd, out }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(cmdInput);
    setCmdInput('');
  };

  const handleTabComplete = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = cmdInput.trim().toLowerCase();
      if (!val) return;
      const match = SHELL_COMMANDS.find((c) => c.startsWith(val));
      if (match) setCmdInput(match);
    }
  };

  return (
    <section id="home" className="border-b border-[var(--border)] pt-10 pb-14 sm:pt-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Raw Editorial Intro + Shell */}
          <div className="lg:col-span-8">
            <div className="font-mono-code flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--ink)]">
                <span className="h-2 w-2 bg-[var(--accent)]" />
                open to sde &amp; internship roles
              </span>
              <span className="text-[var(--border-strong)]">/</span>
              <span>gujarat &amp; kharagpur, in</span>
              <span className="text-[var(--border-strong)]">/</span>
              <span className="tabular-nums">{istTime || '00:00'} IST</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-6xl">
              Arvik Bag
            </h1>
            <p className="font-mono-code mt-2 text-sm text-[var(--accent)] sm:text-base">
              Full-Stack &amp; Python Developer — B.Tech CSBS &apos;26
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Computer Science and Business Systems undergraduate at{' '}
              <span className="text-[var(--ink)]">Ganpat University</span>. Focused on Python
              development, C++/DSA, relational databases, and building clean, practical software—from
              Applicant Tracking Systems to trust-scoring engines.
            </p>

            {/* Clean Action Strip */}
            <div className="font-mono-code mt-6 flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-semibold text-[var(--bg)] transition-opacity hover:opacity-85"
              >
                <span>projects</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>resume.pdf</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                save.vcf
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Minimalist Embedded Interactive Shell */}
            <div className="mt-8 border border-[var(--border)] bg-[var(--bg-elevated)]">
              <div className="font-mono-code flex items-center justify-between border-b border-[var(--border)] px-3.5 py-2 text-[11px] text-[var(--ink-faint)]">
                <span>arvik@dev: ~ (zsh — tab to autocomplete)</span>
                <div className="flex gap-2">
                  {['help', 'ls projects', 'cat experience.log', 'skills'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => executeCommand(q)}
                      className="hidden text-[10px] text-[var(--ink-muted)] hover:text-[var(--accent)] sm:inline"
                    >
                      [{q}]
                    </button>
                  ))}
                </div>
              </div>

              <div className="font-mono-code space-y-2.5 p-3.5 text-xs">
                {shellHistory.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                    <p className="text-[var(--ink-muted)]">
                      <span className="text-[var(--accent)]">$</span> {entry.cmd}
                    </p>
                    {entry.out.map((line, i) => (
                      <p key={i} className="pl-3 text-[var(--ink)]">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}

                <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                  <span className="text-[var(--accent)]">$</span>
                  <input
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    onKeyDown={handleTabComplete}
                    placeholder='type "help", "ls projects", or press Tab...'
                    className="w-full bg-transparent text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
                  />
                </form>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Grayscale-to-Color Architectural Portrait Frame */}
          <div className="lg:col-span-4">
            <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-3">
              <div className="font-mono-code mb-2 flex items-center justify-between text-[10px] text-[var(--ink-faint)]">
                <span>IMG_ARVIK.JPG</span>
                <span>01 / 01</span>
              </div>

              <div className="group relative overflow-hidden border border-[var(--border)] bg-[#f5f1ea]">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="aspect-[4/4.6] w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
                />
              </div>

              <div className="font-mono-code mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)] text-xs">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-2 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <span>github</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    @arvikbag <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-2 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <span>linkedin</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    /in/arvikbag <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
                <div className="flex items-center justify-between py-2 text-[var(--ink-muted)]">
                  <span>rank</span>
                  <span className="text-[var(--accent)]">IIT KGP #8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
