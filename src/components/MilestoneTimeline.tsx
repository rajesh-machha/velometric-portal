import { Milestone, MilestoneStatus } from "@/data/portalData";

const badgeStyles: Record<MilestoneStatus, string> = {
  Completed: "bg-status-healthy-bg text-status-healthy",
  "In Progress": "bg-blue-50 text-brand-accent",
  "At Risk": "bg-status-risk-bg text-status-risk",
};

export function MilestoneTimeline({ items }: { items: Milestone[] }) {
  return (
    <section
      aria-labelledby="milestones-heading"
      className="rounded-xl border border-line bg-surface p-5 shadow-xs"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2
          id="milestones-heading"
          className="text-base font-semibold text-ink"
        >
          Live Delivery Milestones
        </h2>
        <span className="text-xs text-ink-muted tabular-nums">
          {items.length} tracked
        </span>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-line bg-canvas p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium tabular-nums text-ink-muted">
                  {item.id} · {item.owner} · Due {item.targetDate}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {item.title}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles[item.status]}`}
              >
                {item.status}
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-brand-accent transition-all"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
