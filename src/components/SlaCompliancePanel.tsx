import { SlaMetric } from "@/data/portalData";

export function SlaCompliancePanel({ metrics }: { metrics: SlaMetric[] }) {
  return (
    <section
      aria-labelledby="sla-heading"
      className="rounded-xl border border-line bg-surface p-5 shadow-xs"
    >
      <h2 id="sla-heading" className="mb-4 text-base font-semibold text-ink">
        SLA Compliance
      </h2>
      <div className="space-y-4">
        {metrics.map((m) => (
          <div key={m.id}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-ink">{m.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  m.health === "Healthy"
                    ? "bg-status-healthy-bg text-status-healthy"
                    : "bg-status-watch-bg text-status-watch"
                }`}
              >
                {m.current} / {m.target}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full ${
                  m.health === "Healthy"
                    ? "bg-status-healthy"
                    : "bg-status-watch"
                }`}
                style={{ width: `${m.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
