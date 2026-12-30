---
description: Structured root-cause bug fixing workflow
---

1. Reproduce the bug and capture failing evidence (Playwright assertion or console output).
2. Document **Root Cause Analysis** before editing any production file.
3. Apply the smallest scoped fix that resolves the root cause without violating `constitution.md`.
4. Add or update a regression test in `tests/e2e/portal.spec.ts`.
5. Run `npm run typecheck && npm run lint && npm run build && npm run test:e2e`.
