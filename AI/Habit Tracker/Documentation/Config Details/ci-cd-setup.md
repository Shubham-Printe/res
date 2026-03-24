# GitHub Actions CI Configuration Setup

## Overview

Continuous Integration (CI) is the practice of automating the integration of code changes from multiple contributors into a single software project. This configuration file defines a "Workflow" that runs automatically on GitHub servers whenever code is pushed. It acts as an impartial referee, ensuring that no broken code is merged into the main branch.

## Configuration Breakdown (`.github/workflows/ci.yml`)

### 1. Triggers (`on`)

```yaml
on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]
```

- **What it does:** Tells GitHub _when_ to wake up the robot.
- **Push**: Runs whenever you push code directly to the `main` branch.
- **Pull Request**: Runs whenever someone opens a PR targeting `main`. This is crucial because it allows us to block the merge if the tests fail.

### 2. The Job Environment (`jobs: build`)

```yaml
runs-on: ubuntu-latest
```

- **What it does:** Spins up a fresh Virtual Machine (VM) running the latest version of Ubuntu Linux.
- **Why:** This ensures tests run in a clean, neutral environment. It eliminates the "it works on my machine" problem where code might work for you because of a locally installed tool but fail for everyone else.

### 3. The Steps

The workflow executes these commands in order. If _any_ step fails (returns a non-zero exit code), the entire job stops and is marked as **Failed ❌**.

#### Step A: Checkout Code

```yaml
- uses: actions/checkout@v4
```

- Downloads your repository's code into the VM.

#### Step B: Setup Node.js

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: '18'
    cache: 'npm'
```

- Installs Node.js v18.
- **Cache**: Cleverly saves your `node_modules` so subsequent runs are faster (it doesn't have to re-download 500MB of packages every time).

#### Step C: Clean Install

```yaml
- run: npm ci
```

- **`npm ci` vs `npm install`**: `ci` (Clean Install) is stricter. It installs _exactly_ what is in `package-lock.json`. It guarantees that the CI server uses the exact same package versions as you do.

#### Step D: The Quality Checks

```yaml
- run: npm run lint
- run: npx tsc --noEmit
- run: npm run build
```

1.  **Lint**: Checks for code style issues and potential bugs using ESLint.
2.  **Type Check**: `tsc --noEmit` runs the TypeScript compiler but doesn't output files. It just checks for type errors (e.g., passing a string to a function that expects a number).
3.  **Build**: Attempts to compile the entire application. This catches deep integration issues that linter/types might miss (e.g., configuring a plugin incorrectly).
