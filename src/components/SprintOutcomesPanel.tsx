import { SprintOutcome } from "@/data/portalData";

export function SprintOutcomesPanel({ outcomes }: { outcomes: SprintOutcome[] }) {
  return (
    <section
      aria-labelledby="sprint-heading"
      className="rounded-xl border border-line bg-surface p-5 shadow-xs"
    >
      <h2 id="sprint-heading" className="mb-4 text-base font-semibold text-ink">
        Sprint Outcomes
      </h2>
      <div className="space-y-3">
        {outcomes.map((o) => (
          <div
            key={o.id}
            className="rounded-lg border border-line bg-canvas p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                {o.sprint} · {o.focus}
              </span>
              <span className="rounded bg-surface px-2 py-0.5 text-xs font-semibold tabular-nums text-ink border border-line">
                {o.impactMetric}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-ink-muted">{o.deliveredValue}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
