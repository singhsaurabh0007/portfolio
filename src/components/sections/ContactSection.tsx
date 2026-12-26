import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, ArrowUpRight, Send, Info } from 'lucide-react';
import { SITE_META } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openedMailto, setOpenedMailto] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setOpenedMailto(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const bodyLines = [
      `Hi Saurabh,`,
      ``,
      message.trim(),
      ``,
      `—`,
      `Name: ${name.trim()}`,
      `Reply-to: ${email.trim()}`,
    ].join('\n');

    const mailtoHref = `mailto:${encodeURIComponent(SITE_META.email)}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setOpenedMailto(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let’s Build Something Great Together."
          description="I’m always interested in connecting with developers, engineers, recruiters, and people working on interesting technology."
        />

        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <div className="surface-panel rounded-2xl p-6">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Direct Email
              </p>
              <a
                href={`mailto:${SITE_META.email}`}
                className="mt-2 block break-all text-base font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
              >
                {SITE_META.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-3.5 w-3.5" /> Open Mail App
                </a>
              </div>
            </div>

            <div className="surface-panel rounded-2xl p-6">
              <p className="mb-3 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Connect Online
              </p>
              <div className="space-y-2.5">
                <a
                  href={SITE_META.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 text-sky-400" />
                    LinkedIn · /in/singhsaurabh0007
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
                <a
                  href={SITE_META.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
                >
                  <span className="flex items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4" />
                    GitHub · @singhsaurabh0007
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Honest mailto draft launcher) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="surface-panel rounded-2xl p-6 sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Draft a Message
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Opens your default email client with your message pre-filled (no server-side form backend configured).
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="SDE-1 Opportunity / Collaboration / Chat"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or question…"
                className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {error && (
              <p className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
                {error}
              </p>
            )}

            {openedMailto && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-2 text-xs text-[var(--text-primary)]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>
                  Your email client should open with this draft ready to send. If it didn’t open automatically, copy{' '}
                  <span className="font-mono-tabular">{SITE_META.email}</span> directly.
                </span>
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Open in Email Client
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
