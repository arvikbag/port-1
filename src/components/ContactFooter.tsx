import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter({ onNotify }: { onNotify: (msg: string) => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');

  const handleCopy = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      onNotify(`copied ${val}`);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry — ${name.trim() || 'Hello'}`);
    const mailBody = encodeURIComponent(body.trim() || 'Hi Arvik, saw your portfolio!');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${mailBody}`;
  };

  return (
    <>
      <section id="contact" className="py-14 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-b border-[var(--border)] pb-3">
            <span className="font-mono-code text-xs text-[var(--accent)]">05 // contact</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
              Get In Touch
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                Open to software development internships, full-stack / Python roles, and
                engineering collaborations. Direct channels below:
              </p>

              <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-code text-xs">
                <div className="flex items-center justify-between p-3.5">
                  <span className="text-[var(--ink-faint)]">email</span>
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${PROFILE.email}`} className="text-[var(--ink)] hover:underline">
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      className="text-[var(--ink-muted)] hover:text-[var(--accent)]"
                      aria-label="Copy Email"
                    >
                      {copied === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5">
                  <span className="text-[var(--ink-faint)]">phone</span>
                  <div className="flex items-center gap-3">
                    <a href={PROFILE.phoneHref} className="text-[var(--ink)] hover:underline">
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      className="text-[var(--ink-muted)] hover:text-[var(--accent)]"
                      aria-label="Copy Phone"
                    >
                      {copied === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 hover:bg-[var(--bg-hover)]"
                >
                  <span className="text-[var(--ink-faint)]">github</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    github.com/arvikbag <ExternalLink className="h-3 w-3" />
                  </span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 hover:bg-[var(--bg-hover)]"
                >
                  <span className="text-[var(--ink-faint)]">linkedin</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    linkedin.com/in/arvikbag <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-elevated)] p-4 lg:col-span-5"
            >
              <div className="space-y-3">
                <p className="font-mono-code text-xs font-semibold text-[var(--ink)]">
                  send_note.sh
                </p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  className="font-mono-code w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="message..."
                  className="font-mono-code w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="font-mono-code mt-3 w-full border border-[var(--ink)] bg-[var(--ink)] py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-85"
              >
                open_mail_client()
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
