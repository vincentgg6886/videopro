---
description: Review changed code for reuse, quality, and efficiency, then fix issues
---

Review all uncommitted changes in this repo. Look for:

1. **Dead code**: Unused imports, variables, functions, or types introduced by recent changes
2. **Duplication**: Code that duplicates existing utilities or patterns in the codebase
3. **Over-engineering**: Unnecessary abstractions, premature generalization, or excessive error handling for impossible cases
4. **Simplification opportunities**: Complex logic that can be expressed more simply

For each issue found:
- Explain what's wrong and why
- Fix it directly (don't just suggest)

Run `pnpm lint` and `pnpm test` after making changes to ensure nothing breaks.
