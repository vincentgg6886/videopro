# Server-Side Code

All server-side business logic lives here. This code NEVER runs in the browser.

## Structure

- `actions/` — Server Actions (form mutations called from React components)
- `services/` — Business logic layer (pure logic, database queries, external API calls)
- `validators/` — Zod schemas for input validation (shared between actions and route handlers)

## Dependency Rules

```
Route Handlers → validators → services → db
Server Actions → validators → services → db
```

- Services can import from `lib/` and `types/`
- Services CANNOT import from `components/`, `stores/`, `hooks/`, or `app/`
- Validators are pure Zod schemas — no side effects, no database calls
