# Husky Configuration Setup

## Overview

Husky is a tool that allows us to run scripts (hooks) at specific points in the Git workflow. We use it to enforce our quality standards automatically.

## Hooks Configured

### 1. `pre-commit`

- **When it runs:** Immediately after you type `git commit` but _before_ the commit is actually created.
- **The Command:** `npx lint-staged`
- **What happens:**
  1. It checks `.lintstagedrc` to see which files are being committed.
  2. It runs Prettier and ESLint on those files.
  3. If there is an error (e.g., syntax error), the commit is **aborted**. You must fix the error and try again.

### 2. `commit-msg`

- **When it runs:** After the `pre-commit` check passes, when you enter your commit message.
- **The Command:** `npx --no -- commitlint --edit ${1}`
- **What happens:**
  1. It takes the text message you typed.
  2. It feeds it to `commitlint` (using `commitlint.config.js`).
  3. If you typed "added login", it fails and says "Subject must start with a verb" or "Type must be one of [feat, fix...]".
  4. If you typed "feat: add login page", it passes and the commit is saved.

## Why this matters

These two files serve as the "Bouncers" of our codebase. They physically prevent bad code or bad commit history from entering the repository, saving us headaches during Code Review.
