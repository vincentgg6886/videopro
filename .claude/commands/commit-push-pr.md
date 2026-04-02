---
description: Commit, push, and create PR in one step
---

Follow these steps:

1. Run `git status` and `git diff --staged` to understand the changes
2. Run `git log --oneline -5` to see recent commit style
3. Stage all relevant changed files (DO NOT stage .env or sensitive files)
4. Write a conventional commit message (feat:/fix:/refactor: etc.) that describes the WHY, not the WHAT
5. Commit the changes
6. Push to the current branch with `-u` flag
7. Create a PR using `gh pr create` with:
   - A short title (under 70 chars)
   - A body with ## Summary (2-3 bullets) and ## Test Plan
8. Return the PR URL

Important: If any step fails, stop and report the error. Do not force-push or skip hooks.
