# Rule: Brand Design System (Tailwind CSS v4)

Always apply these rules when creating or updating UI components:
- Use semantic surface & ink classes mapped from `src/app/globals.css` (`bg-canvas`, `bg-surface`, `text-ink`, `text-ink-muted`, `border-line`).
- Use status tokens (`text-status-healthy`, `text-status-watch`, `text-status-risk`) strictly for SLA, milestone, and invoice states.
- Use `tabular-nums` on all numeric KPIs, currency amounts, SLA percentages, and invoice IDs so tables and cards align cleanly.
- Ensure every interactive control has an accessible label and visible focus ring.
