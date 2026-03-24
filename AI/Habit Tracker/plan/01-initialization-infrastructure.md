# Phase 1: Project Initialization & Infrastructure

This phase establishes the bedrock of the application. A strong infrastructure ensures the project is scalable, maintainable, and robust against bugs from the start.

## 1. Initialize Next.js Project

- **What:** Setting up the core framework using Next.js 14+ with the App Router.
- **Why:**
  - **App Router:** Leverages React Server Components (RSC) for better performance (less JS sent to the client) and simplified data fetching.
  - **TypeScript:** Adds static typing to JavaScript, catching errors (like `undefined` properties) at compile time rather than runtime.
  - **Tailwind CSS:** A utility-first CSS framework that speeds up styling and ensures consistency via a design system configuration.
  - **Decision vs Material UI:** We chose Tailwind + Shadcn UI over Material UI because it is lighter, server-component friendly, and currently the industry standard for modern Next.js apps.

  - **command**: `npx create-next-app@latest . --typescript --tailwind --eslint`

## 2. Code Quality Tools (The "Safety Net")

- **ESLint:** A static analysis tool that finds problems in code (e.g., unused variables, potential infinite loops).
- **Prettier:** An opinionated code formatter. It ensures that no matter who writes the code, it all looks the same (same indentation, quote style, etc.).
- **Husky & lint-staged:**
  - _Husky_ listens for Git commands (like `git commit`).
  - _lint-staged_ runs linters/formatters ONLY on the files you are currently committing.
  - **Goal:** Prevent "bad" or unformatted code from ever entering the repository.

  **command**: `npm install --save-dev husky lint-staged @commitlint/cli @commitlint/config-conventional prettier prettier-plugin-tailwindcss eslint-config-prettier`

## 3. Project Structure & Architecture

- **Decision:** Feature-based vs. Layer-based.
- **Our Approach:** **Feature-based Architecture**.
  - Instead of grouping by file type (all components in `/components`, all hooks in `/hooks`), we group by feature (e.g., `/features/habits/components`, `/features/habits/hooks`).
  - **Why:** As the app grows, "Habits" logic stays together. You don't have to jump across the entire file tree to change one feature.
  - **Shared/Core:** Common utilities (like buttons, API clients) live in a shared `src/components` or `src/lib` folder.

## 4. Shadcn UI & Layouts

- **What:** A collection of re-usable components (Buttons, Dialogs, Inputs) built on Radix UI (accessible primitives) and Tailwind.
- **Why:** We don't want to reinvent the wheel for a "Dropdown Menu" or "Modal." Shadcn gives us accessible, keyboard-friendly components that we can fully customize (unlike Material UI, which is harder to override).

## 5. CI/CD (GitHub Actions)

- **What:** Continuous Integration / Continuous Deployment.
- **The "Robot Team Member":** It acts as an impartial reviewer for every code change.
- **Logic Checks vs Text Checks:** GitHub by default only checks for _textual_ merge conflicts. CI adds _logical_ checks (does the code actually run?).
- **Where it runs:** On GitHub's servers (runners), spinning up a fresh Virtual Machine (VM) for every push to ensure a clean environment.
- **The Pipeline:**
  1. **Install dependencies.**
  2. **Run Linting:** Check for code style errors.
  3. **Run Type Check:** Check for TypeScript errors.
  4. **Run Tests:** (Added in Phase 7) Ensure nothing broke.
- **Why:** It acts as an automated gatekeeper. If the pipeline fails, we know something is wrong before we deploy.
