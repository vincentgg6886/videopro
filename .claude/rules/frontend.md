---
description: Rules for React components and frontend code
paths:
  - "src/app/**"
  - "src/components/**"
  - "src/hooks/**"
  - "src/stores/**"
---

## Frontend Rules

- Server Components by default. Only add `'use client'` when using hooks, event handlers, or browser APIs.
- Use `function ComponentName()` declarations, not arrow functions for components.
- Props type must be defined inline or as `type XxxProps = {}` above the component (not interface, not in a separate types file unless shared).
- Use Tailwind CSS for styling. No CSS modules, no styled-components, no inline style objects.
- Component files export the component as a named export: `export function VideoCard() {}`
- Pages and layouts are the ONLY exception where default export is used.
- Prefer `useActionState` + Server Actions for form handling over client-side state + fetch.
- Images must use `next/image` with explicit width/height or fill.
- No `useEffect` for data fetching — use Server Components or React Query.
- Zustand stores must be thin: state + simple actions only, no business logic.
