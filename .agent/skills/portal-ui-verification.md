# Skill: Portal UI Verification (Playwright)

Use this skill whenever validating UI changes on VeloMetric Client Portal:
1. Run `npm run build` to ensure zero Next.js compilation issues.
2. Run `npx playwright test` to execute both `desktop-chrome` (1440x900) and `mobile-chrome` (390x844) suites.
3. Inspect any visual regression diff images inside `test-results/`.
4. Only run `--update-snapshots` after confirming the visual change matches the approved `spec.md`.
