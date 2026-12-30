import { ShieldCheck } from "lucide-react";
import { engagementMeta } from "@/data/portalData";

export function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white">
              VM
            </span>
            <span className="text-lg font-semibold tracking-tight text-ink">
              VeloMetric
            </span>
            <span className="rounded-full bg-status-healthy-bg px-2.5 py-0.5 text-xs font-medium text-status-healthy">
              {engagementMeta.baselineTag}
            </span>
          </div>
          <h1 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">
            {engagementMeta.clientName} — {engagementMeta.programName}
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink-muted sm:self-auto">
          <ShieldCheck className="h-4 w-4 text-brand-accent" />
          <span>{engagementMeta.phase}</span>
        </div>
      </div>
    </header>
  );
}
