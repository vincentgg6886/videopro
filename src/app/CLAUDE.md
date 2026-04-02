# Frontend (App Router)

This directory uses Next.js App Router conventions.

## Structure

- `(auth)/` — Route group for login, register, forgot-password (no auth required)
- `(dashboard)/` — Route group for authenticated pages (layout includes sidebar + header)
- `api/` — Route Handlers for REST endpoints
- `layout.tsx` — Root layout with providers (auth, theme, toast)
- `globals.css` — Tailwind imports and CSS custom properties

## Rules

- Every page must export `metadata` or `generateMetadata` for SEO
- Loading states: create `loading.tsx` for pages with async data
- Error boundaries: create `error.tsx` for pages that might fail
- Route groups `(name)` for shared layouts — do NOT create unnecessary nesting
