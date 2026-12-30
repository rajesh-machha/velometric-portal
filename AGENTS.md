# AGENTS.md — Instructions for Google Antigravity & Coding Agents

You are working inside **VeloMetric Client Portal**, a Next.js (TypeScript) + Tailwind CSS v4 web application governed by **Spec-Driven Development (SDD)**.

## Mandatory Reading Order Before Making Changes
1. Read `constitution.md` for non-negotiable rules.
2. Read the active feature's `spec.md`, `plan.md`, and `tasks.md` under `specs/`.
3. Check `.agent/rules/design-system.md` before modifying any UI component.

## Working Rules
- **Stay strictly inside scope:** Do not refactor unrelated files or implement anything listed under `Non-Goals` in `spec.md`.
- **Use existing tokens:** Never hardcode hex values when a semantic Tailwind v4 token exists in `src/app/globals.css`.
- **Verify your work:** After every implementation step, run:
  ```bash
  npm run typecheck && npm run lint && npm run build
  ```
- **Visual safety:** For any UI change, run `npm run test:e2e` to confirm desktop (`1440x900`) and mobile (`390x844`) layouts pass Playwright checks.
- **Update task status:** Check off completed items in `specs/<active>/tasks.md`.

## Available Antigravity Workflows
- `.agent/workflows/speckit-specify.md` — Draft a new feature specification (`spec.md`).
- `.agent/workflows/speckit-plan.md` — Create technical architecture plan (`plan.md`).
- `.agent/workflows/speckit-tasks.md` — Break plan into atomic tasks (`tasks.md`).
- `.agent/workflows/speckit-bugfix.md` — Execute structured root-cause bug fixing.
