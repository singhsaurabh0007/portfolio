import { motion } from 'framer-motion';
import { ABOUT_FACTS, ABOUT_PARAGRAPHS } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering fundamentals first, practical systems always."
          description="How I approach software development, backend architecture, and continuous growth."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)]"
          >
            {ABOUT_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="mt-6 flex flex-wrap gap-2 pt-2">
              {['Problem-Solving Mindset', 'Clean Layering', 'Backend Systems', 'C++ & DSA', 'Applied GenAI'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-[11px] text-[var(--text-primary)]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="surface-panel grid grid-cols-1 divide-y divide-[var(--border)] overflow-hidden rounded-2xl sm:grid-cols-2 sm:divide-y-0"
          >
            {ABOUT_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`p-5 transition-colors hover:bg-[var(--bg-subtle)] ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border)]' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-[var(--border)]' : ''}`}
              >
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {fact.label}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {fact.value}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{fact.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
