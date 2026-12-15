import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send, Share2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter({ onNotify }: { onNotify: (msg: string) => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');

  const handleCopy = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      onNotify(`Copied ${val}`);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry — ${name.trim() || 'Hello'}`);
    const mailBody = encodeURIComponent(body.trim() || 'Hi Arvik, I checked out your portfolio!');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${mailBody}`;
  };

  return (
    <>
      <section id="contact" className="section-mint py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="studio-card rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Contact
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                Let&apos;s build something{' '}
                <span className="font-serif-display relative inline-block font-normal italic text-[var(--accent-warm)]">
                  great together.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 12"
                    fill="none"
                    className="mt-0.5 h-2.5 w-full overflow-visible"
                  >
                    <motion.path
                      d="M2 8 C50 2, 120 11, 178 4"
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
                I&apos;m open to software development internships, full-stack / Python roles, and
                collaborations. Reach out via email, phone, or social links.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                  <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[var(--ink-faint)]">Email</p>
                      <p className="truncate text-xs font-bold text-[var(--ink)]">{PROFILE.email}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    className="ml-2 rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="Copy Email"
                  >
                    {copied === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                  <a href={PROFILE.phoneHref} className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[var(--ink-faint)]">Phone</p>
                      <p className="truncate text-xs font-bold text-[var(--ink)]">{PROFILE.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    className="ml-2 rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="Copy Phone"
                  >
                    {copied === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="studio-card-hover flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--ink)]">
                      <Github className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--ink-faint)]">GitHub</p>
                      <p className="text-xs font-bold text-[var(--ink)]">github.com/arvikbag</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-faint)]" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="studio-card-hover flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--ink-faint)]">LinkedIn</p>
                      <p className="text-xs font-bold text-[var(--ink)]">linkedin.com/in/arvikbag</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-faint)]" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5 lg:col-span-5"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--ink)]">Send a Quick Note</h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Compose a direct message to my inbox.
                </p>

                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Hey Arvik, let's connect..."
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                Send Email
              </button>
            </form>
          </div>
        </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ink)] font-serif-display text-sm italic text-[var(--bg)]">
              ab
            </span>
            <span className="text-sm font-bold text-[var(--ink)]">{PROFILE.name}</span>
          </div>

          <p className="text-xs text-[var(--ink-muted)]">
            &copy; {new Date().getFullYear()} Arvik Bag • arvikbag.me
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleCopy('url', window.location.href)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <Share2 className="h-3 w-3 text-[var(--accent)]" />
              <span>{copied === 'url' ? 'Link Copied' : 'Share'}</span>
            </button>
            <p className="font-mono-code hidden text-[11px] text-[var(--ink-faint)] sm:block">
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">/</kbd> or{' '}
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">?</kbd>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
