# Tests

## Structure

- Unit/integration tests: colocated with source files (`src/**/*.test.ts`)
- E2E tests: `tests/e2e/*.spec.ts`
- Test fixtures: `tests/fixtures/`
- Test utilities: `tests/helpers/`

## Running Tests

```bash
pnpm test              # All unit/integration tests
pnpm test -- --watch   # Watch mode
pnpm test:e2e          # Playwright E2E tests
pnpm test:e2e --ui     # Playwright with UI mode
```

## Writing Tests

See @.claude/skills/testing.md for full conventions.

Key: always run tests after writing them. A test that hasn't been run is not a test.
