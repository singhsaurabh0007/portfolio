import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Image as ImageIcon,
  Route,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, SECONDARY_PROJECTS } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon } from '../ui/Icons';
import { SkillBridgePreview } from '../interactive/SkillBridgePreview';
import { ResQRouteLab } from '../interactive/ResQRouteLab';

export function ProjectsSection() {
  const [resqView, setResqView] = useState<'screenshot' | 'lab'>('screenshot');

  const skillBridge = FLAGSHIP_PROJECTS.find((p) => p.slug === 'skillbridge-ai')!;
  const resQRoute = FLAGSHIP_PROJECTS.find((p) => p.slug === 'resqroute')!;

  return (
    <section id="projects" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Project Showcase"
          title="Engineering case studies, not card templates."
          description="Every description, schema, algorithm, and metric below was verified directly from source repositories. Flagship builds come first."
        />

        {/* Flagship 1: SkillBridge AI */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/35 bg-indigo-500/10 px-3 py-1 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-400">
                    Flagship 01
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {skillBridge.category} · {skillBridge.year}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {skillBridge.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-indigo-400">{skillBridge.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                  {skillBridge.shortDescription}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {skillBridge.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3"
                    >
                      <p className="font-mono-tabular text-lg font-semibold text-[var(--text-primary)]">
                        {m.value}
                      </p>
                      <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {skillBridge.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={`/projects/${skillBridge.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
                >
                  Read Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={skillBridge.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Source Code
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </div>
            </div>

            <div>
              <SkillBridgePreview />
            </div>
          </div>
        </motion.article>

        {/* Flagship 2: ResQRoute */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-16 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-3 py-1 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-400">
                  Flagship 02
                </span>
                <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                  {resQRoute.category} · {resQRoute.year}
                </span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {resQRoute.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-sky-400">{resQRoute.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {resQRoute.shortDescription}
              </p>
            </div>

            {/* Switcher between real screenshot & live interactive lab */}
            <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1 text-xs">
              <button
                type="button"
                onClick={() => setResqView('screenshot')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${
                  resqView === 'screenshot'
                    ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" /> Real Screenshot
              </button>
              <button
                type="button"
                onClick={() => setResqView('lab')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${
                  resqView === 'lab'
                    ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Route className="h-3.5 w-3.5" /> Interactive Lab
              </button>
            </div>
          </div>

          {resqView === 'screenshot' && resQRoute.screenshot ? (
            <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
              <img
                src={resQRoute.screenshot.src}
                alt={resQRoute.screenshot.alt}
                className="aspect-[16/8.2] w-full object-cover object-top"
                loading="lazy"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2.5 text-[11px] text-[var(--text-secondary)]">
                <span>{resQRoute.screenshot.caption}</span>
              </figcaption>
            </figure>
          ) : (
            <ResQRouteLab compact />
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {resQRoute.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
              >
                <p className="font-mono-tabular text-lg font-semibold text-[var(--text-primary)]">
                  {m.value}
                </p>
                <p className="text-xs font-medium text-[var(--text-secondary)]">{m.label}</p>
                {m.note && <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">{m.note}</p>}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
            <div className="flex flex-wrap gap-1.5">
              {resQRoute.techStack.slice(0, 8).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/projects/${resQRoute.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
              >
                Read Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={resQRoute.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Source Code
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Secondary Projects */}
        <div className="mb-6 flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-[var(--accent)]" />
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            More Engineering Projects
          </h3>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SECONDARY_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-panel group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </div>

                <h4 className="text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {project.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{project.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>

                {project.slug === 'heartify' && (
                  <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[10.5px] leading-snug text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                    Academic screening prototype — not clinically validated or medical advice.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tabular text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                >
                  Case Study <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Repo
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
