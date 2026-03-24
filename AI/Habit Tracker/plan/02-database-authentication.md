# Phase 2: Database & Authentication

This phase turns the static frontend into a dynamic application that remembers users and their data.

## 1. Database Schema Design

We are modeling the "reality" of habit tracking into data structures.

- **Users:** Identity, email, settings (timezone, theme).
- **Habits:** The definitions (e.g., "Drink Water", "Read 30 mins"). Includes metadata like frequency (daily, weekly), color, and target value.
- **HabitLogs:** The actual records of completion.
  - _Structure:_ Linked to a `Habit` and a `User`. Contains a `date` and a `value` (e.g., "completed: true" or "count: 5").
- **Goals:** (Optional initially) Higher-level targets linked to habits.

## 2. PostgreSQL (The Database)

- **What:** A powerful, open-source object-relational database system.
- **Why:**
  - **Relational Integrity:** We need strict rules (e.g., "You can't have a HabitLog for a Habit that doesn't exist"). SQL enforces this.
  - **Complex Queries:** We will need to calculate streaks, completion rates, and historical trends. SQL is optimized for these kinds of aggregations.

## 3. ORM: Prisma

- **What:** Object-Relational Mapper. It lets us write database queries using TypeScript code instead of raw SQL strings.
- **Example:** Instead of `SELECT * FROM users WHERE email = '...'`, we write `db.user.findUnique({ where: { email } })`.
- **Why:**
  - **Type Safety:** If we change the database schema, our code will show errors immediately if it doesn't match.
  - **Migrations:** Prisma manages changes to the database structure (e.g., adding a "category" column to Habits) and keeps the DB in sync.

## 4. Authentication: NextAuth.js (Auth.js)

- **What:** A complete authentication solution for Next.js.
- **Providers:**
  - **Google/GitHub:** "Social Login." We trust Google to verify the user's identity. We just receive a token saying "Yes, this is User X."
  - **Why:** easier for users (no new password to remember), more secure (we don't handle password storage/hashing).
- **Sessions:**
  - We will use **Database Sessions** (storing the login state in the DB) or **JWT** (JSON Web Tokens). For a simple app, JWT is often faster, but Database sessions allow us to revoke access remotely (e.g., "Log out of all devices").

## 5. User Profile & Settings

- **What:** Storing user preferences.
- **Implementation:** A dedicated table or JSON column in the `User` table for things like:
  - `startOfWeek` (Monday vs Sunday)
  - `theme` (Dark/Light)
  - `notificationPreferences`
