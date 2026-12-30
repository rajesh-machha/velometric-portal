import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { SlaCompliancePanel } from "@/components/SlaCompliancePanel";
import { SprintOutcomesPanel } from "@/components/SprintOutcomesPanel";
import { InvoiceRetainerTracker } from "@/components/InvoiceRetainerTracker";
import {
  invoices,
  milestones,
  retainerSummary,
  slaMetrics,
  sprintOutcomes,
} from "@/data/portalData";

export default function HomePage() {
  const completedCount = milestones.filter(
    (m) => m.status === "Completed"
  ).length;
  const burnPct = Math.round(
    (retainerSummary.hoursConsumed / retainerSummary.hoursAllocated) * 100
  );

  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section
          aria-label="Key delivery metrics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <MetricCard
            label="Completed Milestones"
            value={`${completedCount} / ${milestones.length}`}
            helper="Tracked via Spec Kit tasks"
          />
          <MetricCard
            label="Production SLA"
            value="99.96%"
            helper="Target: 99.9% uptime"
          />
          <MetricCard
            label="PR Rework Reduction"
            value="-34%"
            helper="Since Spec-Driven adoption"
          />
          <MetricCard
            label="Retainer Burn"
            value={`${burnPct}%`}
            helper={`${retainerSummary.hoursConsumed} of ${retainerSummary.hoursAllocated} hrs used`}
          />
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <MilestoneTimeline items={milestones} />
          </div>
          <div className="space-y-6">
            <SlaCompliancePanel metrics={slaMetrics} />
            <SprintOutcomesPanel outcomes={sprintOutcomes} />
          </div>
        </div>

        <InvoiceRetainerTracker retainer={retainerSummary} invoices={invoices} />
      </main>
    </div>
  );
}
