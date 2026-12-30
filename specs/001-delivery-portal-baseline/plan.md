# Plan 001: Delivery Portal Baseline

## Architecture
- `src/data/portalData.ts`: Single typed source of truth for milestones, SLAs, and sprint outcomes.
- `src/components/Header.tsx`: Brand mark, client engagement header, and live status badge.
- `src/components/MetricCard.tsx`: Reusable KPI card with `tabular-nums`.
- `src/components/MilestoneTimeline.tsx`: Milestone tracker table/list with status pills.
- `src/components/SlaCompliancePanel.tsx`: SLA progress bars and threshold coloring.
- `src/components/SprintOutcomesPanel.tsx`: Sprint outcome cards.

## Testing Strategy
- Playwright E2E verifies all sections render with expected headings and no console errors.
- Playwright captures desktop and mobile golden snapshots of the full page.
