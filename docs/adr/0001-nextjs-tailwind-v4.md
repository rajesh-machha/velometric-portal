# ADR 0001: Next.js App Router + Tailwind CSS v4 + Playwright Baseline

- **Status:** Accepted
- **Date:** 2026-12-30

## Context
We need a deterministic, modern web stack for the VeloMetric Client Portal that works seamlessly with Google Antigravity agents, enforces machine-readable brand tokens, and supports automated desktop/mobile visual regression in CI.

## Decision
1. Use **Next.js 15 (App Router)** with strict **TypeScript**.
2. Use **Tailwind CSS v4** CSS-first `@theme` tokens inside `src/app/globals.css`.
3. Use **Playwright** for both functional E2E tests and golden screenshot diffs across `1440x900` (Desktop) and `390x844` (Mobile).

## Consequences
- Zero runtime CSS-in-JS overhead.
- Agents can read `src/app/globals.css` directly as the single source of truth for brand tokens.
- Visual regressions are caught automatically before merging to `main`.
