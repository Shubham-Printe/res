# Phase 4: Core Feature - Daily Tracking (The Grid)

This is the heart of the application: The interactive grid where users actually track their progress.

## 1. Data Structure: Sparse Matrix

- **Concept:** We do NOT create a database row for every habit for every day. That would be millions of empty rows.
- **Implementation:** We only store **HabitLogs** for days where action occurred.
- **The Grid Logic:**
  - Frontend generates a list of dates (e.g., Jan 1 to Jan 7).
  - Frontend fetches all existing logs for that week.
  - For each cell (Habit + Date), we check: "Does a log exist?"
    - Yes -> Render filled state (Green check).
    - No -> Render empty state (Grey box).

## 2. Optimistic UI Updates

- **Problem:** Waiting 200ms for the server to say "Saved" makes the app feel sluggish.
- **Solution:** Optimistic Updates.
  1. User clicks the checkbox.
  2. **Immediately** visually toggle the checkbox to "Checked".
  3. Send the request to the server in the background.
  4. If the server request _fails_, automatically revert the checkbox to "Unchecked" and show an error.
- **Result:** The app feels instant, like a local native app.

## 3. Streak Calculation Logic

- **Complexity:** Calculating streaks efficiently.
- **Algorithm:**
  - _Current Streak:_ Count consecutive days backwards from today (or yesterday, if today isn't done yet) where `completed = true`.
  - _Best Streak:_ requires iterating through the entire history of the habit.
- **Optimization:** We might cache the "Current Streak" on the Habit record itself and update it whenever a log changes, so we don't have to recalculate it every time we load the dashboard.

## 4. Interactive Matrix View

- **Virtualization:** If a user tracks for 3 years, rendering 1000 columns will crash the browser.
- **Technique:** "Windowing" or "Virtualization". Only render the DOM elements for the dates currently visible on screen.
