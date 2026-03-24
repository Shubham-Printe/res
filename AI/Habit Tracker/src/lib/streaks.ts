import {
  addDays,
  differenceInCalendarDays,
  parseISO,
  startOfWeek,
  subDays,
  subWeeks,
} from 'date-fns'

interface HabitLog {
  date: Date
  value: number
}

type Frequency = 'DAILY' | 'WEEKLY'

type Streaks = {
  current: number
  best: number
}

function dateKeyUTC(date: Date) {
  return date.toISOString().slice(0, 10)
}

function normalizeDateUTC(date: Date) {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  )
}

function getDailyCompletedSet(logs: HabitLog[], goal: number) {
  const completed = new Set<string>()
  for (const log of logs) {
    if (log.value >= goal) {
      completed.add(dateKeyUTC(log.date))
    }
  }
  return completed
}

function getWeeklyCompletedSet(logs: HabitLog[], goal: number) {
  const weeklyTotals = new Map<string, number>()
  for (const log of logs) {
    const normalized = normalizeDateUTC(log.date)
    const weekStart = startOfWeek(normalized, { weekStartsOn: 1 })
    const weekKey = dateKeyUTC(weekStart)
    weeklyTotals.set(weekKey, (weeklyTotals.get(weekKey) || 0) + log.value)
  }

  const completed = new Set<string>()
  for (const [weekKey, total] of weeklyTotals.entries()) {
    if (total >= goal) {
      completed.add(weekKey)
    }
  }
  return completed
}

function computeCurrentStreakDaily(completed: Set<string>) {
  if (completed.size === 0) return 0

  let cursor = normalizeDateUTC(new Date())
  let cursorKey = dateKeyUTC(cursor)

  if (!completed.has(cursorKey)) {
    cursor = subDays(cursor, 1)
    cursorKey = dateKeyUTC(cursor)
  }

  let streak = 0
  while (completed.has(cursorKey)) {
    streak += 1
    cursor = subDays(cursor, 1)
    cursorKey = dateKeyUTC(cursor)
  }

  return streak
}

function computeBestStreakDaily(completed: Set<string>) {
  if (completed.size === 0) return 0

  const dates = Array.from(completed)
    .map((d) => parseISO(d))
    .sort((a, b) => a.getTime() - b.getTime())

  let best = 1
  let current = 1

  for (let i = 1; i < dates.length; i += 1) {
    const diff = differenceInCalendarDays(dates[i], dates[i - 1])
    if (diff === 1) {
      current += 1
    } else {
      best = Math.max(best, current)
      current = 1
    }
  }

  return Math.max(best, current)
}

function computeCurrentStreakWeekly(completed: Set<string>) {
  if (completed.size === 0) return 0

  let cursor = normalizeDateUTC(new Date())
  let weekStart = startOfWeek(cursor, { weekStartsOn: 1 })
  let weekKey = dateKeyUTC(weekStart)

  if (!completed.has(weekKey)) {
    cursor = subWeeks(cursor, 1)
    weekStart = startOfWeek(cursor, { weekStartsOn: 1 })
    weekKey = dateKeyUTC(weekStart)
  }

  let streak = 0
  while (completed.has(weekKey)) {
    streak += 1
    cursor = subWeeks(cursor, 1)
    weekStart = startOfWeek(cursor, { weekStartsOn: 1 })
    weekKey = dateKeyUTC(weekStart)
  }

  return streak
}

function computeBestStreakWeekly(completed: Set<string>) {
  if (completed.size === 0) return 0

  const weeks = Array.from(completed)
    .map((d) => parseISO(d))
    .sort((a, b) => a.getTime() - b.getTime())

  let best = 1
  let current = 1

  for (let i = 1; i < weeks.length; i += 1) {
    const diff = differenceInCalendarDays(weeks[i], weeks[i - 1])
    if (diff === 7) {
      current += 1
    } else {
      best = Math.max(best, current)
      current = 1
    }
  }

  return Math.max(best, current)
}

export function computeStreaks(
  frequency: Frequency,
  logs: HabitLog[],
  goal: number
): Streaks {
  if (frequency === 'WEEKLY') {
    const completedWeeks = getWeeklyCompletedSet(logs, goal)
    return {
      current: computeCurrentStreakWeekly(completedWeeks),
      best: computeBestStreakWeekly(completedWeeks),
    }
  }

  const completedDays = getDailyCompletedSet(logs, goal)
  return {
    current: computeCurrentStreakDaily(completedDays),
    best: computeBestStreakDaily(completedDays),
  }
}
