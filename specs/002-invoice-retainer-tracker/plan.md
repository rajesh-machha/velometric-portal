# Plan 002: Invoice & Retainer Tracker

## Component Design
- `src/components/InvoiceRetainerTracker.tsx` (`"use client"` for interactive status filtering).
- `src/lib/format.ts`: Currency formatting helper using `Intl.NumberFormat`.
- Add `retainerSummary` and `invoices` arrays to `src/data/portalData.ts`.

## Testing Strategy
- Playwright test clicks the `Paid` and `Pending` filter pills and asserts the exact invoice rows shown.
