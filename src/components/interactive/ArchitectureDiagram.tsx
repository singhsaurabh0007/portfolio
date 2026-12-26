import { ArrowDown, ArrowRight } from 'lucide-react';

interface Layer {
  title: string;
  tech: string;
  items: string[];
}

export function ArchitectureDiagram({
  layers,
  accent,
  title,
}: {
  layers: Layer[];
  accent: string;
  title: string;
}) {
  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            System Architecture
          </span>
          <h3 className="mt-0.5 text-base font-semibold text-[var(--text-primary)]">{title}</h3>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tabular text-[10px] text-[var(--text-secondary)]"
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
          Verified from repo source
        </span>
      </div>

      <div className="space-y-3">
        {layers.map((layer, idx) => (
          <div key={layer.title}>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--border-strong)]">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-mono-tabular flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {layer.title}
                  </span>
                </div>
                <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                  {layer.tech}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {layer.items.map((item, i) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                      {item}
                    </span>
                    {i < layer.items.length - 1 && (
                      <ArrowRight className="hidden h-3 w-3 text-[var(--text-muted)] sm:inline" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {idx < layers.length - 1 && (
              <div className="flex justify-center py-1">
                <ArrowDown className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
