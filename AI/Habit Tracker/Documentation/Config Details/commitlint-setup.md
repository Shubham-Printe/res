# Commitlint Configuration Setup

## Overview

Commitlint is a tool that checks if your commit messages meet the "Conventional Commits" standard. It prevents vague commit messages like "fix" or "update", forcing a structured history that is easier to read and can even be used to auto-generate changelogs.

## Configuration Rules (`commitlint.config.js`)

### 1. `extends: ['@commitlint/config-conventional']`

We rely on the industry-standard "Conventional Commits" preset.

#### The Format

Messages must follow this structure:

```
type(scope?): subject
```

#### Allowed Types

- **feat**: A new feature (e.g., `feat: add login page`)
- **fix**: A bug fix (e.g., `fix: navigation on mobile`)
- **docs**: Documentation only changes (e.g., `docs: update readme`)
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools and libraries (e.g., `chore: update dependencies`)

#### Why use this?

1.  **Readability:** Looking at `git log`, you can instantly see _what_ happened (feat vs fix).
2.  **Automation:** Tools can read these types. For example, a release tool can say "Since the last release, there were 3 `feat` and 2 `fix`, so this is a Minor version bump (v1.1.0)."
