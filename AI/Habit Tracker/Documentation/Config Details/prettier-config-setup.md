# Prettier Configuration Setup

## Overview

Prettier is an opinionated code formatter. It removes all original styling and prints consistent code that conforms to the configured rules. We use it to stop all debates about code style in code reviews.

## Configuration Rules (`.prettierrc`)

### 1. `semi: false`

- **What it does:** Removes semicolons at the end of statements.
- **Why:** Modern JavaScript/TypeScript has Automatic Semicolon Insertion (ASI). Removing them reduces visual noise and makes the code look cleaner and more modern.
- **Example:**

  ```javascript
  // semi: true
  const name = 'John'

  // semi: false
  const name = 'John'
  ```

### 2. `singleQuote: true`

- **What it does:** Forces the use of single quotes `'` instead of double quotes `"` for strings.
- **Why:** In HTML/JSX, attributes uses double quotes (e.g., `<div class="p-4">`). Using single quotes for JS strings makes it easier to write strings containing HTML without escaping.
- **Example:**

  ```javascript
  // singleQuote: false
  const greeting = 'Hello World'

  // singleQuote: true
  const greeting = 'Hello World'
  ```

### 3. `tabWidth: 2`

- **What it does:** Sets the indentation level to 2 spaces.
- **Why:** 2 spaces is the standard for modern JavaScript/React development (Google, Facebook, Airbnb style guides). 4 spaces creates too much deep indentation in nested React components.

### 4. `trailingComma: "es5"`

- **What it does:** Adds a comma at the end of objects/arrays (where valid in ES5).
- **Why:** This makes git diffs cleaner. When you add a new item to the end of a list, you only see 1 green added line, instead of 1 red line (adding the comma) and 1 green line.
- **Example:**

  ```javascript
  // Without trailing comma:
  const user = {
    name: 'John',
    age: 30, // <- Modifying this line later causes a git diff change
  }

  // With trailing comma:
  const user = {
    name: 'John',
    age: 30, // <- Ready for new properties below without touching this line
  }
  ```

### 5. `plugins: ["prettier-plugin-tailwindcss"]`

- **What it does:** Automatically sorts Tailwind CSS classes in a standard order.
- **Why:** Keeps the HTML clean. It ensures `p-4 flex` and `flex p-4` are always written the same way, preventing merge conflicts and mental overhead.
