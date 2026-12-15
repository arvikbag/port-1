import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function ContactFooter({ onNotify }: { onNotify: (msg: string) => void }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify(`Copied ${value}`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleQuickMail = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      message.trim() || 'Hi Arvik, I checked out your portfolio and would love to connect!'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <SpotlightCard className="p-6 sm:p-10" glowColor="rgba(6, 182, 212, 0.2)">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  06 // Get In Touch
                </span>
                <h2 className="mt-2 font-syne text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    unforgettable.
                  </span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  I&apos;m open to software development internships, entry-level SDE roles,
                  collaborations, and hackathon teams.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-400/40">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-code text-[10px] uppercase text-slate-400">
                          Email
                        </p>
                        <p className="truncate text-xs font-semibold text-white">{PROFILE.email}</p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      className="ml-2 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                      aria-label="Copy Email"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/40">
                    <a href={PROFILE.phoneHref} className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-code text-[10px] uppercase text-slate-400">
                          Phone
                        </p>
                        <p className="truncate text-xs font-semibold text-white">{PROFILE.phone}</p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      className="ml-2 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                      aria-label="Copy Phone"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:border-blue-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                        <Github className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[10px] uppercase text-slate-400">
                          GitHub
                        </p>
                        <p className="text-xs font-semibold text-white">github.com/arvikbag</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                        <Linkedin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[10px] uppercase text-slate-400">
                          LinkedIn
                        </p>
                        <p className="text-xs font-semibold text-white">linkedin.com/in/arvikbag</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleQuickMail}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050914]/80 p-5 lg:col-span-5"
              >
                <div>
                  <p className="font-display text-lg font-bold text-white">Quick Note</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Send a direct message straight to my inbox.
                  </p>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor="senderName"
                        className="font-mono-code block text-[11px] text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="senderName"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Recruiter / Founder / Peer"
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quickMessage"
                        className="font-mono-code block text-[11px] text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="quickMessage"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hey Arvik, let's talk about an SDE opportunity..."
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="electric-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold"
                >
                  <Send className="h-4 w-4" />
                  Send via Email Client
                </button>
              </form>
            </div>
          </SpotlightCard>
        </motion.div>
      </section>

      <footer className="border-t border-white/10 bg-black/40 py-6 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#06b6d4] font-syne text-xs font-extrabold text-white">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-sm font-bold text-white">{PROFILE.name}</span>
          </div>

          <p className="font-mono-code text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Arvik Bag • arvikbag.me
          </p>

          <p className="font-mono-code text-[11px] text-slate-500">
            Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-slate-300">Ctrl+K</kbd> for shortcuts
          </p>
        </div>
      </footer>
    </>
  );
}
