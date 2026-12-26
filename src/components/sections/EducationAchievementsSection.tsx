import { motion } from 'framer-motion';
import { GraduationCap, Trophy, CheckCircle2, Calendar } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationAchievementsSection() {
  return (
    <section id="achievements" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Education & Achievements"
          title="Academic foundation and competitive highlight."
          description="Only verified education milestones and earned competition results."
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Education Timeline */}
          <div className="space-y-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              Education
            </div>

            <div className="relative space-y-4 border-l border-[var(--border-strong)] pl-6">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="surface-panel relative rounded-2xl p-5"
                >
                  <span
                    className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg)] ${
                      item.current ? 'bg-[var(--accent)] shadow-[0_0_12px_rgba(99,102,241,0.7)]' : 'bg-[var(--border-strong)]'
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {item.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                      <Calendar className="h-3 w-3 text-[var(--accent)]" />
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.institution}
                  </p>
                  <p className="mt-2 inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tabular text-xs font-semibold text-indigo-400">
                    {item.metric}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievement Showcase */}
          <div className="space-y-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Trophy className="h-4 w-4 text-amber-400" />
              Recognition
            </div>

            {ACHIEVEMENTS.map((ach) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-[var(--bg-elevated)] p-6 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-500/12 blur-[70px]"
                />
                <div className="relative">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                      {ach.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-amber-400">{ach.organizer}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {ach.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5">
                    {ach.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
