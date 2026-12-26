import { motion } from 'framer-motion';
import { Code2, Cpu, Server, Layout, Sparkles, Cloud, type LucideIcon } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Cpu,
  Server,
  Layout,
  Sparkles,
  Cloud,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Languages, foundations, and engineering stack."
          description="Grouped by domain—no arbitrary proficiency percentages or inflated ratings."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-panel group rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{category.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
