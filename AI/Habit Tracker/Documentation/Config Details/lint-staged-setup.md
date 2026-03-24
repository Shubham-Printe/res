# Lint-Staged Configuration Setup

## Overview

Lint-staged is a tool that allows us to run linters (like ESLint and Prettier) _only_ on the files that are currently staged in Git (the files you ran `git add` on). This makes pre-commit checks incredibly fast.

## Configuration Rules (`.lintstagedrc`)

### 1. `*.{js,jsx,ts,tsx}`

This rule matches all JavaScript and TypeScript files.

- **`eslint --fix`**:
  - Runs the static analyzer to check for bugs.
  - The `--fix` flag tells ESLint to automatically repair simple issues (e.g., converting `let` to `const` if the variable is never reassigned).
- **`prettier --write`**:
  - Formats the code according to our `.prettierrc` rules.
  - The `--write` flag saves the changes back to the file immediately.

### 2. `*.{json,css,md}`

This rule matches config files, stylesheets, and documentation.

- **`prettier --write`**:
  - We don't run ESLint here (because they aren't JS files), but we still want them perfectly formatted.

## The Workflow

1. You edit `page.tsx` and `README.md`.
2. You run `git add .`
3. You run `git commit`.
4. Lint-staged wakes up:
   - It sees `page.tsx` -> Runs ESLint + Prettier.
   - It sees `README.md` -> Runs Prettier.
   - It ignores `layout.tsx` (because you didn't touch it).
5. If errors are found that can't be auto-fixed, the commit is blocked.
