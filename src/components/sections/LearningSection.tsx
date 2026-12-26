import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { CURRENTLY_LEARNING } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function LearningSection() {
  return (
    <section id="learning" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Currently Learning"
          title="Active areas of exploration."
          description="Technologies and engineering concepts I am actively studying—distinct from production strengths."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CURRENTLY_LEARNING.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="surface-panel-subtle group rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Compass className="h-3 w-3" />
                  {item.tag}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/60" />
              </div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
