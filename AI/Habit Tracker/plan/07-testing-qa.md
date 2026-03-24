# Phase 7: Testing & QA

Software without tests is like a car without brakes. You might go fast, but you'll eventually crash.

## 1. Unit Testing (Vitest + React Testing Library)

- **Scope:** Testing individual "units" of code in isolation.
- **What to test:**
  - **Utilities:** The `calculateStreak` function. Does it handle leap years? Does it handle missing days correctly?
  - **Components:** Does the `Button` render the correct text? does it fire the `onClick` handler?
- **Tools:**
  - **Vitest:** A fast test runner that replaces Jest (optimized for Vite/Next.js).
  - **React Testing Library:** Helps us test components "as the user sees them" (e.g., "Find button with text 'Save'").

## 2. E2E Testing (Playwright)

- **Scope:** Testing the entire application flow from start to finish.
- **What to test:**
  - "A user can sign up, create a habit, and mark it as done."
  - "A user cannot access the dashboard without logging in."
- **How it works:** Playwright launches a real browser (headless), clicks buttons, types text, and checks if the correct things appear on screen.

## 3. Why invest time here?

- **Refactoring:** We can change the underlying code structure, run the tests, and if they pass, we know we haven't broken the app.
- **Documentation:** Tests serve as "living documentation" of how the system is _supposed_ to behave.
