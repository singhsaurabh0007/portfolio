import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, ShieldCheck, Award, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { VERIFIED_CODING_STATS } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { LeetCodeIcon, GfgIcon } from '../ui/Icons';

export function CodingSection() {
  const { leetcode, gfg, lastVerified } = VERIFIED_CODING_STATS;
  const combinedTotal = leetcode.totalSolved + gfg.totalSolved;

  const lcData = [
    { name: 'Easy', value: leetcode.easy, color: '#10B981' },
    { name: 'Medium', value: leetcode.medium, color: '#F59E0B' },
    { name: 'Hard', value: leetcode.hard, color: '#EF4444' },
  ];

  return (
    <section id="coding" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Problem Solving & Coding Journey"
          title="Consistent algorithmic practice across platforms."
          description="Live browser fetches to LeetCode and GeeksforGeeks are restricted by CORS, so figures below reflect a verified snapshot from public profiles."
        />

        {/* Overview Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="surface-panel mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-6"
        >
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Combined Verified Solved
            </p>
            <p className="mt-1 font-mono-tabular text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {combinedTotal}{' '}
              <span className="text-sm font-normal text-[var(--text-secondary)]">
                problems ({leetcode.totalSolved} LeetCode + {gfg.totalSolved} GeeksforGeeks)
              </span>
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
            <Info className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>
              Snapshot verified <strong className="text-[var(--text-primary)]">{lastVerified}</strong>
            </span>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="surface-panel flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                    <LeetCodeIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">LeetCode</h3>
                    <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
                      @{leetcode.username}
                    </p>
                  </div>
                </div>
                <a
                  href={leetcode.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-amber-400/50 hover:text-[var(--text-primary)]"
                >
                  Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid items-center gap-5 sm:grid-cols-[170px_1fr]">
                <div className="relative h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={lcData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={68}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {lcData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-strong)',
                          borderRadius: '10px',
                          fontSize: '12px',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
                      {leetcode.totalSolved}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)]">Solved</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {lcData.map((item) => {
                    const pct = Math.round((item.value / leetcode.totalSolved) * 100);
                    return (
                      <div key={item.name}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-medium text-[var(--text-secondary)]">
                            {item.name}
                          </span>
                          <span className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                            {item.value}{' '}
                            <span className="font-normal text-[var(--text-muted)]">({pct}%)</span>
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${pct}%`, backgroundColor: item.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                    #{leetcode.globalRanking.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">Global Rank</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                    {leetcode.activeDays} days
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">Active Days</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="font-mono-tabular text-sm font-semibold text-[var(--text-primary)]">
                    {leetcode.acceptedSubmissions}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">Accepted Subs</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
              {leetcode.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-300"
                >
                  <Award className="h-3 w-3" /> {badge}
                </span>
              ))}
              <span className="ml-auto inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[var(--text-muted)]">
                <Flame className="h-3.5 w-3.5 text-orange-400" />
                {leetcode.currentStreak}d streak
              </span>
            </div>
          </motion.div>

          {/* GeeksforGeeks Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="surface-panel flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <GfgIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      GeeksforGeeks
                    </h3>
                    <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
                      @{gfg.username}
                    </p>
                  </div>
                </div>
                <a
                  href={gfg.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-emerald-400/50 hover:text-[var(--text-primary)]"
                >
                  Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Problems Solved
                  </p>
                  <p className="mt-1 font-mono-tabular text-3xl font-semibold text-[var(--text-primary)]">
                    {gfg.totalSolved}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Coding Score
                  </p>
                  <p className="mt-1 font-mono-tabular text-3xl font-semibold text-emerald-400">
                    {gfg.codingScore}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Institute Rank
                  </p>
                  <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
                    #{gfg.instituteRank}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{gfg.institute}</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    POTD Best Streak
                  </p>
                  <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
                    {gfg.longestPotdStreak} days
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Public activity log</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <p>
                Verified directly from public profile data. Note: Contest rating is omitted because no rated LeetCode contests are recorded yet.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
