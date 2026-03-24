# Phase 5: Analytics & Dashboard

This phase turns data into motivation.

## 1. Aggregation Queries

- **The Goal:** Answer questions like "How well did I do last month?"
- **SQL Power:**
  - `COUNT(*)` of logs grouped by `month`.
  - Comparing `COUNT(logs)` vs `COUNT(days_in_month) * total_habits`.
- **Performance:** For heavy analytics, we might create specific API endpoints that return pre-calculated stats rather than fetching all raw logs and doing math in the browser.

## 2. Visual Dashboard (Recharts)

- **Library:** Recharts (built on D3, but React-friendly).
- **Charts:**
  - **Consistency Line Chart:** Shows completion % over time. Is the user improving?
  - **Completion Donut:** "You hit 80% of your goals this week."
  - **Day-of-Week Bar Chart:** "You are most productive on Tuesdays and least on Fridays." (Insightful for behavioral change).

## 3. "Top Habits" & Gamification

- **Logic:** Rank habits by their current streak or completion rate.
- **UX:** Highlight "At Risk" habits (habits that haven't been done in a while) to prompt action.
- **Badges/Levels:** (Future scope) Awarding simple visual badges for milestones (e.g., "7 Day Streak").
