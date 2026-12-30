# Spec 001: Delivery Portal Baseline

## Problem Statement
Consulting clients need a single, real-time executive dashboard to inspect live delivery milestones, SLA compliance metrics, and sprint outcomes without sifting through slide decks or email threads.

## Acceptance Criteria
1. Displays four top-level KPI summary cards: On-Time Milestones, SLA Uptime, Sprint Velocity, and Retainer Burn.
2. Renders a **Live Delivery Milestones** timeline showing milestone title, owner, target date, and status badge (`Completed`, `In Progress`, `At Risk`).
3. Renders an **SLA Compliance** panel showing metric name, target, current value, and health status.
4. Renders a **Sprint Outcomes** panel summarizing delivered value and key KPI impact per sprint.
5. Layout adapts cleanly between Desktop (`1440x900`) and Mobile (`390x844`) with zero horizontal overflow.

## Non-Goals
- No live backend database or authentication in v0.1.0-baseline (uses typed static dataset for deterministic visual baselines).
- No client-side editing or mutation of milestone dates.
