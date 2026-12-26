import { motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, Loader2, RefreshCw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { SITE_META } from '../../data/profile';
import { useGitHubActivity } from '../../hooks/useGitHubActivity';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon } from '../ui/Icons';

function formatRelativeDate(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.max(0, Math.floor(diffMs / 86400000));
  if (days < 1) return 'today';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function GitHubActivitySection() {
  const { loading, isLive, error, publicRepos, contributionsTotal, repos, languages, calendar } =
    useGitHubActivity();

  const totalBytes = languages.reduce((acc, l) => acc + l.bytes, 0) || 1;
  const topLanguages = languages.slice(0, 6).map((l) => ({
    ...l,
    pct: Math.round((l.bytes / totalBytes) * 1000) / 10,
  }));

  // Render recent 28 weeks (196 days) of contributions if live calendar loaded
  const recentCalendar = calendar.slice(-196);
  const levelClass = (lvl: number) => {
    switch (lvl) {
      case 1:
        return 'bg-emerald-500/30';
      case 2:
        return 'bg-emerald-500/55';
      case 3:
        return 'bg-emerald-500/80';
      case 4:
        return 'bg-emerald-400';
      default:
        return 'bg-[var(--bg-subtle)]';
    }
  };

  return (
    <section id="github" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="GitHub Activity"
          title="Open-source repositories and language footprint."
          description="Fetched live from GitHub’s public REST API with graceful fallback—no private tokens exposed."
        />

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
              {loading ? (
                <Loader2 className="h-3 w-3 animate-spin text-[var(--accent)]" />
              ) : (
                <span
                  className={`h-2 w-2 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-amber-400'}`}
                />
              )}
              {loading ? 'Syncing GitHub…' : isLive ? 'Live GitHub Data' : 'Verified Snapshot'}
            </span>
            {error && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                <RefreshCw className="h-3 w-3" /> {error}
              </span>
            )}
          </div>

          <a
            href={SITE_META.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            github.com/{SITE_META.githubUsername}
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Metrics + Heatmap + Languages */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="surface-panel rounded-2xl p-5">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Public Repositories
                </p>
                <p className="mt-1 font-mono-tabular text-3xl font-semibold text-[var(--text-primary)]">
                  {publicRepos}
                </p>
              </div>
              <div className="surface-panel rounded-2xl p-5">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Last Year Contributions
                </p>
                <p className="mt-1 font-mono-tabular text-3xl font-semibold text-emerald-400">
                  {contributionsTotal}
                </p>
              </div>
            </div>

            {/* Contribution calendar */}
            <div className="surface-panel rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Contribution Calendar
                </h3>
                <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                  Last 28 weeks
                </span>
              </div>

              {loading ? (
                <div className="flex h-24 items-center justify-center text-xs text-[var(--text-muted)]">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading calendar…
                </div>
              ) : recentCalendar.length > 0 ? (
                <div className="overflow-x-auto pb-1">
                  <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[360px]">
                    {recentCalendar.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                        className={`h-3 w-3 rounded-[3px] transition-transform hover:scale-125 ${levelClass(day.level)}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-xs text-[var(--text-secondary)]">
                  Contribution heatmap unavailable right now. View live activity on{' '}
                  <a
                    href={SITE_META.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] underline underline-offset-2"
                  >
                    GitHub
                  </a>
                  .
                </div>
              )}
            </div>

            {/* Languages bar chart */}
            <div className="surface-panel rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Languages Across Repositories
                </h3>
                <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                  By byte share
                </span>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topLanguages} layout="vertical" margin={{ left: 8, right: 16 }}>
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={92}
                      tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(val: unknown) => [`${val}%`, 'Share']}
                      contentStyle={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <Bar dataKey="pct" radius={[0, 6, 6, 0]} barSize={14}>
                      {topLanguages.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Right: Recent repositories */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Public Repositories
                </h3>
              </div>
              <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                Sorted by recent push
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {repos.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {repo.description || 'Repository hosted on GitHub.'}
                  </p>
                  <div className="mt-2 flex items-center gap-3 font-mono-tabular text-[10.5px] text-[var(--text-muted)]">
                    {repo.language && <span>{repo.language}</span>}
                    <span>Updated {formatRelativeDate(repo.updated_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
