import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Code2,
  Wrench,
  Clock,
  Info,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import { getProjectBySlug, PROJECTS, RESQROUTE_BENCHMARK_SAMPLE } from '../data/projects';
import { GitHubIcon } from '../components/ui/Icons';
import { ArchitectureDiagram } from '../components/interactive/ArchitectureDiagram';
import { SkillBridgePreview } from '../components/interactive/SkillBridgePreview';
import { ResQRouteLab } from '../components/interactive/ResQRouteLab';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[65vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Project not found</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          The requested case study could not be located.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </main>
    );
  }

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard ignored
    }
  };

  const benchTimeData = [
    { name: 'Dijkstra', ms: RESQROUTE_BENCHMARK_SAMPLE.dijkstra.executionTimeMs, color: '#38BDF8' },
    { name: 'A* (Haversine)', ms: RESQROUTE_BENCHMARK_SAMPLE.astar.executionTimeMs, color: '#6366F1' },
  ];

  const benchNodesData = [
    { name: 'Dijkstra', nodes: RESQROUTE_BENCHMARK_SAMPLE.dijkstra.nodesExplored, color: '#38BDF8' },
    { name: 'A* (Haversine)', nodes: RESQROUTE_BENCHMARK_SAMPLE.astar.nodesExplored, color: '#6366F1' },
  ];

  return (
    <main className="pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to all projects
        </Link>

        {/* Hero header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-6 border-b border-[var(--border)] pb-10"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: project.accent }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
              {project.tier === 'flagship' ? 'Flagship Case Study' : 'Project Case Study'}
            </span>
            <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {project.category} · {project.year}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium" style={{ color: project.accent }}>
            {project.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              <GitHubIcon className="h-4 w-4" />
              View Repository on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent)]"
              >
                Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 font-mono-tabular text-[11px] text-[var(--text-muted)]">
                <Info className="h-3.5 w-3.5" /> No hosted demo URL in repository
              </span>
            )}
          </div>

          {/* Metrics strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="surface-panel rounded-2xl p-4"
              >
                <p className="font-mono-tabular text-xl font-semibold text-[var(--text-primary)]">
                  {m.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">{m.label}</p>
                {m.note && <p className="mt-1 text-[10.5px] leading-snug text-[var(--text-muted)]">{m.note}</p>}
              </div>
            ))}
          </div>
        </motion.header>

        {/* Heartify academic disclaimer */}
        {project.disclaimer && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{project.disclaimer}</span>
          </div>
        )}

        {/* Problem & Solution */}
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="surface-panel rounded-2xl p-6">
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Problem Statement
            </span>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problemStatement}
            </p>
          </div>
          <div className="surface-panel rounded-2xl p-6">
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
              Engineering Solution
            </span>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Flagship-specific visual showcase */}
        {project.slug === 'skillbridge-ai' && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
              Interactive Skill Matching & Roadmap Preview
            </h2>
            <SkillBridgePreview />
          </section>
        )}

        {project.slug === 'resqroute' && (
          <section className="mt-10 space-y-8">
            {project.screenshot && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
                  Actual Application Screenshot
                </h2>
                <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
                  <img
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    className="w-full object-cover"
                  />
                  <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    {project.screenshot.caption}
                  </figcaption>
                </figure>
              </div>
            )}

            <div>
              <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
                Interactive Dijkstra vs. A* Pathfinding Lab
              </h2>
              <ResQRouteLab />
            </div>

            {/* Documented Sonipat Benchmark Comparison */}
            <div className="surface-panel rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Documented Sample Benchmark · {RESQROUTE_BENCHMARK_SAMPLE.source}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    Dijkstra vs. A* — {RESQROUTE_BENCHMARK_SAMPLE.city}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Graph: {RESQROUTE_BENCHMARK_SAMPLE.graphNodes.toLocaleString()} nodes,{' '}
                    {RESQROUTE_BENCHMARK_SAMPLE.graphEdges.toLocaleString()} directed edges · Same optimal path ({RESQROUTE_BENCHMARK_SAMPLE.distanceM} m / {RESQROUTE_BENCHMARK_SAMPLE.travelTimeS} s).
                  </p>
                </div>
                <span className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tabular text-[10px] text-[var(--text-muted)]">
                  Single documented test case
                </span>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
                    Execution Time (ms — lower is faster)
                  </p>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={benchTimeData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(val: unknown) => [`${val} ms`, 'Execution Time']}
                          contentStyle={{
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-strong)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="ms" radius={[6, 6, 0, 0]} barSize={46}>
                          {benchTimeData.map((d) => (
                            <Cell key={d.name} fill={d.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
                    Nodes Explored (lower is more focused)
                  </p>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={benchNodesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(val: unknown) => [Number(val).toLocaleString(), 'Nodes Explored']}
                          contentStyle={{
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-strong)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="nodes" radius={[6, 6, 0, 0]} barSize={46}>
                          {benchNodesData.map((d) => (
                            <Cell key={d.name} fill={d.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* System Architecture Diagram */}
        <section className="mt-10">
          <p className="mb-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.architectureSummary}
          </p>
          <ArchitectureDiagram
            title={`${project.title} — Layered Flow`}
            layers={project.architectureLayers}
            accent={project.accent}
          />
        </section>

        {/* Tech Stack breakdown */}
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
            Verified Technology Stack
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.stackGroups.map((sg) => (
              <div key={sg.group} className="surface-panel rounded-2xl p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <Wrench className="h-3.5 w-3.5" style={{ color: project.accent }} />
                  {sg.group}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {sg.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--text-secondary)]"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implemented vs Planned / Limitations */}
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="surface-panel rounded-2xl p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Implemented Features
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.implementedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-2xl p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <Clock className="h-4 w-4 text-amber-400" />
              Current Limitations & Planned Work
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.plannedOrLimitations.map((lim) => (
                <li key={lim} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Engineering Challenges */}
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
            Technical Challenges & Decisions
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {project.challenges.map((ch) => (
              <div key={ch.title} className="surface-panel rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{ch.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {ch.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Verbatim Source Code Snippet */}
        <section className="mt-10">
          <div className="surface-panel overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4" style={{ color: project.accent }} />
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {project.codeSnippet.title}
                </span>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  ({project.codeSnippet.file})
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto bg-[var(--bg)] p-4 font-mono-tabular text-[12px] leading-relaxed text-[var(--text-primary)]">
              <code>{project.codeSnippet.code}</code>
            </pre>
            <p className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--text-secondary)]">
              {project.codeSnippet.explanation}
            </p>
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav className="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="surface-panel group rounded-2xl p-5 transition hover:border-[var(--accent)]"
          >
            <span className="inline-flex items-center gap-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              <ArrowLeft className="h-3 w-3" /> Previous Project
            </span>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              {prevProject.title}
            </p>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-panel group rounded-2xl p-5 text-right transition hover:border-[var(--accent)]"
          >
            <span className="inline-flex items-center gap-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Next Project <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-1 text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </main>
  );
}
