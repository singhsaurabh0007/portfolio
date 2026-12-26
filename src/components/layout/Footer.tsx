import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_META } from '../../data/profile';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, GfgIcon } from '../ui/Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {SITE_META.name}
            <span className="ml-2 font-mono-tabular text-xs font-normal text-[var(--text-muted)]">
              // B.E. CSE ’27
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Built with React, TypeScript, Tailwind CSS & Framer Motion. © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={SITE_META.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_META.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_META.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <LeetCodeIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_META.social.gfg}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GeeksforGeeks"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <GfgIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE_META.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={SITE_META.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
          >
            Resume <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
