"use client";

import { useState } from "react";
import { Invoice, InvoiceStatus, RetainerSummary } from "@/data/portalData";
import { formatCurrency } from "@/lib/format";

type FilterOption = "All" | InvoiceStatus;

const statusPill: Record<InvoiceStatus, string> = {
  Paid: "bg-status-healthy-bg text-status-healthy",
  Pending: "bg-status-watch-bg text-status-watch",
  Overdue: "bg-status-risk-bg text-status-risk",
};

interface Props {
  retainer: RetainerSummary;
  invoices: Invoice[];
}

export function InvoiceRetainerTracker({ retainer, invoices }: Props) {
  const [filter, setFilter] = useState<FilterOption>("All");

  const remainingHours = retainer.hoursAllocated - retainer.hoursConsumed;
  const utilizationPct = Math.round(
    (retainer.hoursConsumed / retainer.hoursAllocated) * 100
  );

  const visibleInvoices =
    filter === "All"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const filters: FilterOption[] = ["All", "Paid", "Pending", "Overdue"];

  return (
    <section
      aria-labelledby="retainer-heading"
      className="rounded-xl border border-line bg-surface p-5 shadow-xs"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="retainer-heading" className="text-base font-semibold text-ink">
            Invoice &amp; Retainer Tracker
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            {retainer.planName} · {retainer.cycleLabel}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter invoices by status"
          className="flex flex-wrap gap-2"
        >
          {filters.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setFilter(opt)}
              aria-pressed={filter === opt}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent ${
                filter === opt
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-line bg-canvas text-ink-muted hover:text-ink"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Retainer Utilization Bar */}
      <div className="mt-5 rounded-lg border border-line bg-canvas p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium text-ink">
            Monthly Retainer Utilization ({formatCurrency(retainer.monthlyFee)})
          </span>
          <span className="tabular-nums text-ink-muted">
            {retainer.hoursConsumed} / {retainer.hoursAllocated} hrs (
            {remainingHours} hrs remaining)
          </span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-brand-accent"
            style={{ width: `${utilizationPct}%` }}
          />
        </div>
      </div>

      {/* Invoice Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-ink-muted">
              <th className="py-2.5 pr-4 font-medium">Invoice ID</th>
              <th className="py-2.5 pr-4 font-medium">Period</th>
              <th className="py-2.5 pr-4 font-medium">Amount</th>
              <th className="py-2.5 pr-4 font-medium">Due Date</th>
              <th className="py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visibleInvoices.map((inv) => (
              <tr key={inv.id} data-testid={`invoice-row-${inv.id}`}>
                <td className="py-3 pr-4 font-medium tabular-nums text-ink">
                  {inv.id}
                </td>
                <td className="py-3 pr-4 text-ink-muted">{inv.period}</td>
                <td className="py-3 pr-4 font-medium tabular-nums text-ink">
                  {formatCurrency(inv.amount)}
                </td>
                <td className="py-3 pr-4 tabular-nums text-ink-muted">
                  {inv.dueDate}
                </td>
                <td className="py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusPill[inv.status]}`}
                  >
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
