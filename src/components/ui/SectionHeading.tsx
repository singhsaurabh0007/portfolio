import { motion } from 'framer-motion';

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-[var(--accent)]">{index}</span>
        <span className="h-px w-6 bg-[var(--border-strong)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{description}</p>
      )}
    </motion.div>
  );
}
