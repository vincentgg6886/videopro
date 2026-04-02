---
description: Rules for API routes and server-side code
paths:
  - "src/app/api/**"
  - "src/server/**"
---

## API & Server Rules

- Every Route Handler must: (1) check auth, (2) validate input with Zod, (3) call service layer, (4) return consistent response shape.
- All input validation schemas live in `src/server/validators/`. Never validate inline.
- Services return `Result<T>` type, never throw for expected business errors.
- Use `db.$transaction()` for any operation that touches multiple tables.
- Log all errors with context (userId, action, input summary) — never log sensitive data (passwords, tokens).
- Rate limiting and auth middleware are handled at the middleware.ts level, not in individual routes.
- Never import from `src/components/` or `src/stores/` in server code.
- Database queries must use `select` to limit returned fields — never `findMany()` without select on large tables.
