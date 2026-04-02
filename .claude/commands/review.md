---
description: Review current changes for quality, bugs, and security
---

Review all uncommitted changes in this repo. Act as a senior engineer doing a thorough code review.

1. Run `git diff` to see all changes
2. For each changed file, also read the full file for context

Check for:
- **Correctness**: Logic errors, off-by-one, null/undefined handling, race conditions
- **Security**: SQL injection, XSS, command injection, auth bypasses, secret exposure
- **TypeScript**: `any` usage, missing types, incorrect type assertions
- **Performance**: N+1 queries, unnecessary re-renders, missing indexes
- **Tests**: Are changes covered by tests? Are edge cases tested?
- **Consistency**: Does the code follow patterns established in CLAUDE.md and existing code?

Output a structured review:
- **Critical** (must fix before merge)
- **Suggestions** (should fix, not blocking)
- **Nits** (style/preference, optional)

If no issues found, say so explicitly. Do not invent problems.
