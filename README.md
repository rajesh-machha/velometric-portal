# VeloMetric Client Portal — Agentic SDD Reference Project

A complete, production-ready reference repository demonstrating the **4-Phase Agentic Spec-Driven Development (SDD)** methodology tailored for **Google Antigravity** and **GitHub Spec Kit**.

**Domain:** Outcome-based software consulting & delivery portal showcasing live delivery milestones, SLA compliance, sprint outcomes, and an Invoice & Retainer Tracker.  
**Tech Stack:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4, Playwright (E2E + Visual Regression), GitHub Actions CI/CD.

---

## Quick Start

### 1. Prerequisites
- **Node.js** 20+ (22 LTS recommended)
- **npm** 10+
- **Git**
- **Google Antigravity** (open this root folder directly in Antigravity)
- *(Optional)* GitHub **Spec Kit** CLI (`uv tool install specify-cli --from git+https://github.com/github/spec-kit.git`)

### 2. Install & Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 3. Run Quality Checks & Visual Regression (Phase 3)
```bash
# Type-check & lint
npm run typecheck
npm run lint

# Build production bundle
npm run build

# Install Playwright browsers (first time only)
npx playwright install --with-deps chromium

# Run E2E + Visual Regression tests
npm run test:e2e
```
To update golden baseline screenshots after an approved UI change:
```bash
npx playwright test --update-snapshots
```

---

## Using This Repository in Google Antigravity

Open the `velometric-portal/` folder in **Google Antigravity**. Antigravity automatically discovers:
- **`AGENTS.md`** & **`constitution.md`**: Non-negotiable engineering rules, stack constraints, and architecture boundaries.
- **`.agent/rules/`**: Always-on workspace rules (design tokens, TypeScript strictness, Spec-First enforcement).
- **`.agent/workflows/`**: Slash-style workflows (`/specify`, `/plan`, `/tasks`, `/bugfix`, `/release`) mapped directly to **GitHub Spec Kit** artifacts in `specs/`.
- **`.agent/skills/`**: Reusable domain skill instructions for building portal components and running visual QA.

### Typical Antigravity SDD Loop
1. **Specify:** Run `/specify` (from `.agent/workflows/speckit-specify.md`) to draft `specs/00X-feature/spec.md` with acceptance criteria and non-goals.
2. **Plan:** Run `/plan` to create `plan.md` covering data models, components, and trade-offs.
3. **Tasks:** Run `/tasks` to break the plan into atomic checklist items in `tasks.md`.
4. **Implement:** Ask your Antigravity agent to execute `tasks.md` strictly adhering to `constitution.md` and `AGENTS.md`.
5. **Verify:** Run `npm run typecheck && npm run lint && npm run build && npm run test:e2e`.
6. **Review & Ship:** Open a PR; GitHub Actions validates build, lint, Playwright desktop/mobile visual diffs, and deploys a preview environment.

---

## Repository Structure

```text
velometric-portal/
├── .agent/
│   ├── rules/
│   │   ├── design-system.md          # Brand tokens & Tailwind v4 rules
│   │   └── sdd-guardrails.md         # Spec-first & non-goal enforcement
│   ├── workflows/
│   │   ├── speckit-specify.md        # Create spec.md
│   │   ├── speckit-plan.md           # Create plan.md
│   │   ├── speckit-tasks.md          # Create tasks.md
│   │   └── speckit-bugfix.md         # Root-cause -> scoped fix -> verify
│   └── skills/
│       └── portal-ui-verification.md # Playwright desktop/mobile QA skill
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── feature_request.yml
│   │   └── bug_report.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── ci.yml                    # Phase 4: Build, Lint, Playwright, Deploy
├── docs/
│   └── adr/
│       └── 0001-nextjs-tailwind-v4.md
├── specs/                            # GitHub Spec Kit artifacts
│   ├── 001-delivery-portal-baseline/
│   │   ├── spec.md
│   │   ├── plan.md
│   │   └── tasks.md
│   └── 002-invoice-retainer-tracker/
│       ├── spec.md
│       ├── plan.md
│       └── tasks.md
├── src/
│   ├── app/
│   │   ├── globals.css               # Phase 1: Tailwind v4 @theme brand tokens
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Live portal dashboard
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── MetricCard.tsx
│   │   ├── MilestoneTimeline.tsx
│   │   ├── SlaCompliancePanel.tsx
│   │   ├── SprintOutcomesPanel.tsx
│   │   └── InvoiceRetainerTracker.tsx
│   ├── data/
│   │   └── portalData.ts             # Typed mock engagement data
│   └── lib/
│       └── format.ts                 # Currency & date formatters
├── tests/
│   └── e2e/
│       └── portal.spec.ts            # Playwright E2E + visual regression
├── AGENTS.md                         # Universal agent instructions
├── constitution.md                   # Project Constitution (Phase 1)
├── next.config.ts
├── package.json
├── playwright.config.ts
├── postcss.config.mjs
└── tsconfig.json
```
