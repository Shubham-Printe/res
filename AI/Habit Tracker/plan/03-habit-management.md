# Phase 3: Core Feature - Habit Management

This phase focuses on the "Nouns" of our application: The Habits themselves.

## 1. Backend: CRUD Operations

- **CRUD:** Create, Read, Update, Delete.
- **Implementation:**
  - **Create:** API endpoint or Server Action to insert a new `Habit` record. Validation is key here (e.g., name cannot be empty, frequency must be valid).
  - **Read:** Fetching habits for the current user. Often we need to fetch them _with_ their recent logs.
  - **Update:** Changing the name, color, or goal of a habit.
  - **Delete:** Soft delete (marking as archived) vs Hard delete (removing from DB). Soft delete is safer so users don't lose history accidentally.

## 2. Smart Calendar Control Logic

- **The Problem:** Timezones and "What is today?".
  - If it's 1 AM on Tuesday, do I want to log this for Tuesday or "Late Monday night"?
- **The Solution:**
  - We need a consistent definition of a "Day".
  - Usually, we store dates in UTC in the database (`2023-10-27T00:00:00Z`).
  - The frontend converts this to the user's local time for display.
  - We might implement a "Day starts at 4 AM" logic for night owls.

## 3. Frontend: Modals & Forms

- **UX Pattern:** Using Modals (Dialogs) for creation/editing prevents navigating away from the dashboard context.
- **Form Management:** Using libraries like `react-hook-form` with `zod` for validation.
  - _Why?_ It handles error states ("Name is required") and form submission states ("Saving...") gracefully.

## 4. Mobile-Responsive Navigation

- **Challenge:** Habit trackers are often tabular (Grid view). Tables are terrible on mobile.
- **Strategy:**
  - **Desktop:** Wide matrix view (Habits on left, dates across top).
  - **Mobile:** List view (Habits listed vertically, only showing "Today" or a compact weekly view).
  - **Navigation:** Bottom tab bar for mobile vs Sidebar for desktop.
