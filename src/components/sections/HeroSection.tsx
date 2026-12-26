import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Terminal, MapPin, GraduationCap, Award } from 'lucide-react';
import { SITE_META, VERIFIED_CODING_STATS } from '../../data/profile';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, GfgIcon } from '../ui/Icons';

export function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Atmospheric lighting + precision grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid mask-radial-fade opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--glow-a) 0%, var(--glow-b) 45%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          {/* Left column: Identity & CTAs */}
          <div>
            {/* Availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[var(--text-primary)]">{SITE_META.statusLabel}</span>
              <span className="hidden text-[var(--text-muted)] sm:inline">· SDE-1 / Backend ’27</span>
            </motion.div>

            {/* Primary headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]"
            >
              {SITE_META.headline}
              <span className="mt-2 block text-gradient-accent">
                Building software. Solving problems.
              </span>
              <span className="mt-1 block text-2xl font-normal tracking-tight text-[var(--text-secondary)] sm:text-3xl lg:text-[2.1rem]">
                Exploring what’s next.
              </span>
            </motion.h1>

            {/* Supporting introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {SITE_META.intro}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(99,102,241,0.65)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(99,102,241,0.8)]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={SITE_META.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" />
                Download Resume
              </a>
            </motion.div>

            {/* Social profiles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Profiles
              </span>
              <span className="h-px w-4 bg-[var(--border-strong)]" />
              {[
                { label: 'GitHub', href: SITE_META.social.github, Icon: GitHubIcon },
                { label: 'LinkedIn', href: SITE_META.social.linkedin, Icon: LinkedInIcon },
                { label: 'LeetCode', href: SITE_META.social.leetcode, Icon: LeetCodeIcon },
                { label: 'GeeksforGeeks', href: SITE_META.social.gfg, Icon: GfgIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Engineering Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            {/* Window chrome */}
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  saurabh@portfolio:~
                </span>
              </div>
              <span className="rounded-md bg-[var(--emerald-soft)] px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-[var(--emerald)]">
                B.E. CSE ’27
              </span>
            </div>

            {/* Structured JSON-inspired identity readout */}
            <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono-tabular text-[12px] leading-relaxed text-[var(--text-secondary)]">
              <code>
                <span className="text-[var(--text-muted)]">{'// engineer.config.ts'}</span>
                {'\n'}
                <span className="text-indigo-600 dark:text-indigo-400">const</span> engineer = {'{'}
                {'\n'}
                {'  '}name: <span className="text-emerald-700 dark:text-emerald-400">'Saurabh Singh'</span>,{'\n'}
                {'  '}focus: [<span className="text-sky-700 dark:text-sky-400">'Backend'</span>, <span className="text-sky-700 dark:text-sky-400">'C++'</span>, <span className="text-sky-700 dark:text-sky-400">'Applied AI'</span>],{'\n'}
                {'  '}cgpa: <span className="text-amber-700 dark:text-amber-400">8.83</span>,{'\n'}
                {'  '}flagships: [<span className="text-emerald-700 dark:text-emerald-400">'SkillBridge AI'</span>, <span className="text-emerald-700 dark:text-emerald-400">'ResQRoute'</span>],{'\n'}
                {'  '}win: <span className="text-emerald-700 dark:text-emerald-400">'CodeWars 3.0'</span>,{'\n'}
                {'}'};
              </code>
            </pre>

            {/* Verified quick metrics */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Verified DSA
                </p>
                <p className="mt-1 font-mono-tabular text-xl font-semibold text-[var(--text-primary)]">
                  {VERIFIED_CODING_STATS.leetcode.totalSolved + VERIFIED_CODING_STATS.gfg.totalSolved}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">LC 238 · GFG 153</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  ResQRoute Graph
                </p>
                <p className="mt-1 font-mono-tabular text-xl font-semibold text-[var(--text-primary)]">
                  71.6k
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">nodes · 15.01 ms</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3.5 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Chitkara University, Himachal Pradesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span>Winner — CodeWars 3.0 (Coding Ninjas)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                <span>Open to remote & on-site roles across India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
