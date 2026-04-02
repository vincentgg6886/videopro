---
description: Fix a GitHub issue end-to-end
---

Given issue number: $ARGUMENTS

1. Fetch the issue details: `gh issue view $ARGUMENTS`
2. Create a feature branch: `git checkout -b fix/$ARGUMENTS`
3. **Explore Phase**: Read all relevant files to understand the problem. Use subagents for broad investigation.
4. **Plan Phase**: Enter Plan Mode. Design the fix approach. Consider edge cases. Exit plan mode when ready.
5. **Implement Phase**: Make the changes. Write or update tests that verify the fix.
6. **Verify Phase**:
   - Run `pnpm lint` and fix any issues
   - Run `pnpm test` and ensure all tests pass
   - Run `pnpm build` and ensure it succeeds
7. Commit with message: `fix: <description> (closes #$ARGUMENTS)`
8. Push and create PR linking the issue

If tests fail, fix the root cause — do not skip tests or weaken assertions.
