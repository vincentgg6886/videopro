@AGENTS.md

# VideoPro

Video processing SaaS platform built with Next.js + TypeScript.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js v5
- **State**: Zustand
- **Testing**: Vitest + Playwright
- **Package Manager**: pnpm

## Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm test         # Run unit tests (Vitest)
pnpm test:e2e     # Run E2E tests (Playwright)
pnpm lint         # ESLint check
pnpm format       # Prettier format
pnpm db:push      # Push Prisma schema to database
pnpm db:generate  # Generate Prisma client
pnpm db:studio    # Open Prisma Studio
```

## Architecture

```
src/
├── app/              # Next.js App Router pages and layouts
│   ├── (auth)/       # Auth route group (login, register)
│   ├── (dashboard)/  # Dashboard route group
│   ├── api/          # API routes (Route Handlers)
│   └── layout.tsx    # Root layout
├── components/       # Shared React components
│   ├── ui/           # Base UI components (Button, Input, Modal...)
│   └── features/     # Feature-specific components
├── lib/              # Shared utilities and configs
│   ├── db.ts         # Prisma client singleton
│   ├── auth.ts       # NextAuth config
│   └── utils.ts      # General utilities
├── server/           # Server-side business logic
│   ├── actions/      # Server Actions
│   ├── services/     # Business logic layer
│   └── validators/   # Zod schemas for input validation
├── stores/           # Zustand stores
├── types/            # Shared TypeScript types
└── hooks/            # Custom React hooks
```

## Code Style Rules

- Use named exports, not default exports (except pages and layouts)
- Use `function` declarations for components, arrow functions for callbacks
- Colocate tests next to source files: `Button.tsx` -> `Button.test.tsx`
- Server Components by default; add `'use client'` only when needed
- All API inputs must be validated with Zod schemas in `server/validators/`
- Error handling: use Result pattern (`{ data, error }`) instead of try-catch for business logic
- No `any` type — use `unknown` and narrow with type guards

## Naming Conventions

- Files: `kebab-case.ts` for utilities, `PascalCase.tsx` for components
- Variables/functions: `camelCase`
- Types/interfaces: `PascalCase`, no `I` prefix
- Constants: `UPPER_SNAKE_CASE`
- Database tables: `snake_case` (Prisma handles mapping)
- API routes: `kebab-case` URLs

## Git Workflow

- Branch: `feat/xxx`, `fix/xxx`, `refactor/xxx`
- Commit message: conventional commits (feat:, fix:, refactor:, test:, docs:, chore:)
- One PR per feature/fix, keep PRs small (<300 lines)
- All PRs require passing CI (lint + test + build)

## Important Constraints

- Never commit `.env` or any secrets
- Never use `console.log` in production code — use structured logging
- Never bypass TypeScript strict mode with `@ts-ignore` or `as any`
- Always validate user input at system boundaries (API routes, Server Actions)
- Database queries must go through the service layer, never directly in components
- Prefer Server Components and Server Actions over client-side API calls

## Context Loading

- For API design patterns, see @.claude/skills/api-conventions.md
- For database schema rules, see @.claude/skills/db-schema.md
- For testing guidelines, see @.claude/skills/testing.md
