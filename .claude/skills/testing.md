---
name: Testing Guidelines
description: Testing strategy, Vitest and Playwright conventions, and test quality standards for VideoPro
---

# Testing Guidelines

## Test Strategy

| Layer | Tool | What to Test |
|-------|------|-------------|
| Unit | Vitest | Services, utilities, validators, hooks |
| Component | Vitest + Testing Library | Component rendering, user interactions |
| Integration | Vitest | API routes with real(ish) database |
| E2E | Playwright | Critical user flows |

## Vitest Conventions

### File Location
Tests are colocated with source files:
```
src/server/services/video-service.ts
src/server/services/video-service.test.ts
```

### Test Structure
```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest'

describe('VideoService', () => {
  describe('create', () => {
    it('creates a video with valid input', async () => {
      // Arrange
      const input = { title: 'Test Video', description: 'A test' }

      // Act
      const result = await videoService.create(input, userId)

      // Assert
      expect(result.data).toBeDefined()
      expect(result.data.title).toBe('Test Video')
      expect(result.error).toBeUndefined()
    })

    it('returns error for duplicate title', async () => {
      // Test the error path explicitly
      const result = await videoService.create(duplicateInput, userId)
      expect(result.error).toBe('Video with this title already exists')
      expect(result.status).toBe(409)
    })
  })
})
```

### Rules
- Use `describe` blocks for grouping by class/function, nested `describe` for methods
- Test names: `it('does X when Y')` — state behavior, not implementation
- No `test.skip` or `test.todo` without a linked issue
- Mock external services (APIs, file system), but NOT the database in integration tests
- Use `vi.fn()` and `vi.spyOn()` for mocking, never manual stubs
- One assertion per behavior (multiple `expect` calls are fine if testing one behavior)

## Playwright Conventions

### File Location
```
tests/e2e/auth.spec.ts
tests/e2e/video-upload.spec.ts
```

### Structure
```typescript
import { test, expect } from '@playwright/test'

test.describe('Video Upload', () => {
  test.beforeEach(async ({ page }) => {
    // Login and navigate to upload page
    await page.goto('/dashboard/upload')
  })

  test('uploads a video successfully', async ({ page }) => {
    await page.setInputFiles('input[type="file"]', 'tests/fixtures/sample.mp4')
    await page.fill('[name="title"]', 'E2E Test Video')
    await page.click('button[type="submit"]')
    await expect(page.getByText('Upload complete')).toBeVisible()
  })
})
```

## What to Test / What to Skip

### Always Test
- Happy path for every public function/endpoint
- Error handling and edge cases (empty input, unauthorized, not found)
- Business rules and validation logic
- State transitions (draft -> processing -> published)

### Skip Testing
- Third-party library internals
- TypeScript type correctness (the compiler handles this)
- Simple getters/setters with no logic
- CSS styling (use visual regression tools if needed)

## Test Quality Checks
- Every PR must include tests for new behavior
- Tests must be deterministic — no `Math.random()`, no real timestamps, no network calls
- Test data: use factory functions, not shared fixtures that create coupling
