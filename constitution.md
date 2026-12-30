# Project Constitution — VeloMetric Client Portal

**Status:** Active (v1.0.0)  
**Baseline Tag:** `v0.1.0-baseline`

This constitution defines non-negotiable engineering principles for all human contributors and AI agents (including Google Antigravity). No pull request or agent task may violate these rules without an explicit Architecture Decision Record (ADR) approved by a maintainer.

## 1. Technology Stack Constraints
- **Framework:** Next.js 15+ (App Router only; no Pages Router).
- **Language:** TypeScript with `strict: true`. No `any` types without explicit justification.
- **Styling:** Tailwind CSS v4 using `@theme` tokens defined in `src/app/globals.css`. Do not introduce inline hex colors, CSS-in-JS libraries, or competing component frameworks.
- **Testing:** Playwright for E2E and desktop/mobile visual regression testing.

## 2. Spec-Driven Development (SDD) Rule
- No feature code may be written unless a corresponding `spec.md`, `plan.md`, and `tasks.md` exist inside `specs/<NNN>-<slug>/`.
- Every spec must define testable **Acceptance Criteria** and explicit **Non-Goals**.
- Bug fixes must follow `.agent/workflows/speckit-bugfix.md`: document root cause before applying the minimal scoped fix.

## 3. UI & Brand Design System
- Use semantic design tokens (`--color-brand-primary`, `--color-surface`, `--color-status-ok`, etc.).
- Maintain responsive parity across **Desktop (1440x900)** and **Mobile (390x844)**.
- Meet WCAG 2.1 AA contrast ratios and preserve keyboard navigation focus rings.

## 4. Quality & Release Acceptance Gates
Every PR targeting `main` must pass:
1. `npm run typecheck` (zero TypeScript errors)
2. `npm run lint` (zero lint errors)
3. `npm run build` (clean Next.js production build)
4. `npm run test:e2e` (all Playwright E2E and visual diff assertions green)

## 5. Versioning & Branching
- **Branching:** GitHub Flow (`feat/<spec-id>-<slug>`, `fix/<issue>-<slug>`). Direct pushes to `main` are disallowed.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- **Versioning:** Semantic Versioning (`MAJOR.MINOR.PATCH`).
