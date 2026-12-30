# Rule: Spec-First Guardrails

- Never invent unapproved features or modify data schemas without first updating `specs/<NNN>/spec.md` and `plan.md`.
- When asked to implement a feature without an existing spec, pause and prompt to run `.agent/workflows/speckit-specify.md`.
- Preserve all mock data determinism in `src/data/portalData.ts` so Playwright visual snapshots remain reproducible across environments.
