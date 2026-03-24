'use client'

import { useMemo, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  eachDayOfInterval,
  format,
  getDay,
  isAfter,
  isBefore,
  startOfWeek,
} from 'date-fns'

interface HabitLog {
  date: Date
  value: number
}

interface Habit {
  id: string
  title: string
  frequency: 'DAILY' | 'WEEKLY'
  goal: number
  logs: HabitLog[]
  streakCurrent?: number
  streakBest?: number
}

interface AnalyticsDashboardProps {
  habits: Habit[]
  startDate: Date
  endDate: Date
}

const COLORS = ['#10b981', '#e5e7eb'] // green-500, gray-200

export function AnalyticsDashboard({
  habits,
  startDate,
  endDate,
}: AnalyticsDashboardProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [localStart, setLocalStart] = useState(format(startDate, 'yyyy-MM-dd'))
  const [localEnd, setLocalEnd] = useState(format(endDate, 'yyyy-MM-dd'))
  const [sortBy, setSortBy] = useState<'completion' | 'current' | 'best'>(
    'completion'
  )

  const { dailyData, completionRate, topHabits, dayOfWeekData } =
    useMemo(() => {
      const rangeDays = eachDayOfInterval({ start: startDate, end: endDate })

      // Build lookup by date for each habit
      const habitLogMap = new Map<string, Map<string, number>>()
      habits.forEach((habit) => {
        const map = new Map<string, number>()
        habit.logs.forEach((log) => {
          const key = format(log.date, 'yyyy-MM-dd')
          map.set(key, (map.get(key) || 0) + log.value)
        })
        habitLogMap.set(habit.id, map)
      })

      // Daily consistency line chart
      const dailyData = rangeDays.map((day) => {
        const dateKey = format(day, 'yyyy-MM-dd')
        let totalGoals = 0
        let totalCompleted = 0

        habits.forEach((habit) => {
          if (habit.frequency === 'DAILY') {
            totalGoals += habit.goal
            const value = habitLogMap.get(habit.id)?.get(dateKey) || 0
            if (value >= habit.goal) totalCompleted += habit.goal
          } else {
            // Weekly habits are not evaluated per day here
          }
        })

        const percent =
          totalGoals > 0 ? Math.round((totalCompleted / totalGoals) * 100) : 0

        return {
          date: format(day, 'd'),
          percent,
        }
      })

      // Completion rate (overall)
      let totalTargets = 0
      let totalMet = 0

      habits.forEach((habit) => {
        if (habit.frequency === 'DAILY') {
          totalTargets += habit.goal * rangeDays.length
          rangeDays.forEach((day) => {
            const dateKey = format(day, 'yyyy-MM-dd')
            const value = habitLogMap.get(habit.id)?.get(dateKey) || 0
            if (value >= habit.goal) totalMet += habit.goal
          })
        } else if (habit.frequency === 'WEEKLY') {
          // Weekly habit is counted by week blocks
          const weeklyTotals = new Map<string, number>()
          habit.logs.forEach((log) => {
            const weekKey = format(
              startOfWeek(log.date, { weekStartsOn: 1 }),
              'yyyy-MM-dd'
            )
            weeklyTotals.set(
              weekKey,
              (weeklyTotals.get(weekKey) || 0) + log.value
            )
          })
          const weeksInRange = new Set(
            rangeDays.map((day) =>
              format(startOfWeek(day, { weekStartsOn: 1 }), 'yyyy-MM-dd')
            )
          )
          totalTargets += habit.goal * weeksInRange.size
          weeksInRange.forEach((wk) => {
            const value = weeklyTotals.get(wk) || 0
            if (value >= habit.goal) totalMet += habit.goal
          })
        }
      })

      const completionRate =
        totalTargets > 0 ? Math.round((totalMet / totalTargets) * 100) : 0

      // Top habits (by completion rate)
      const topHabits = habits.map((habit) => {
        let target = 0
        let met = 0
        if (habit.frequency === 'DAILY') {
          target = habit.goal * rangeDays.length
          rangeDays.forEach((day) => {
            const dateKey = format(day, 'yyyy-MM-dd')
            const value = habitLogMap.get(habit.id)?.get(dateKey) || 0
            if (value >= habit.goal) met += habit.goal
          })
        } else {
          const weeklyTotals = new Map<string, number>()
          habit.logs.forEach((log) => {
            const weekKey = format(
              startOfWeek(log.date, { weekStartsOn: 1 }),
              'yyyy-MM-dd'
            )
            weeklyTotals.set(
              weekKey,
              (weeklyTotals.get(weekKey) || 0) + log.value
            )
          })
          const weeksInRange = new Set(
            rangeDays.map((day) =>
              format(startOfWeek(day, { weekStartsOn: 1 }), 'yyyy-MM-dd')
            )
          )
          target = habit.goal * weeksInRange.size
          weeksInRange.forEach((wk) => {
            const value = weeklyTotals.get(wk) || 0
            if (value >= habit.goal) met += habit.goal
          })
        }

        const rate = target > 0 ? Math.round((met / target) * 100) : 0
        return {
          id: habit.id,
          title: habit.title,
          rate,
          current: habit.streakCurrent ?? 0,
          best: habit.streakBest ?? 0,
        }
      })

      // Day of week combined (all habits)
      const dayTotals = new Array(7).fill(0)
      habits.forEach((habit) => {
        habit.logs.forEach((log) => {
          if (isBefore(log.date, startDate) || isAfter(log.date, endDate))
            return
          const dayIdx = getDay(log.date) // 0=Sunday
          dayTotals[dayIdx] += log.value
        })
      })

      const dayOfWeekData = [
        { name: 'Sun', value: dayTotals[0] },
        { name: 'Mon', value: dayTotals[1] },
        { name: 'Tue', value: dayTotals[2] },
        { name: 'Wed', value: dayTotals[3] },
        { name: 'Thu', value: dayTotals[4] },
        { name: 'Fri', value: dayTotals[5] },
        { name: 'Sat', value: dayTotals[6] },
      ]

      const sortedTopHabits = [...topHabits].sort((a, b) => {
        if (sortBy === 'current') return b.current - a.current
        if (sortBy === 'best') return b.best - a.best
        return b.rate - a.rate
      })

      return {
        dailyData,
        completionRate,
        topHabits: sortedTopHabits,
        dayOfWeekData,
      }
    }, [habits, startDate, endDate, sortBy])

  const onApplyRange = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('start', localStart)
    params.set('end', localEnd)
    router.push(`/dashboard?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Analytics Range</CardTitle>
          <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-medium">
            Period
          </span>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground text-xs font-medium">
                Start Date
              </label>
              <Input
                type="date"
                value={localStart}
                onChange={(e) => setLocalStart(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground text-xs font-medium">
                End Date
              </label>
              <Input
                type="date"
                value={localEnd}
                onChange={(e) => setLocalEnd(e.target.value)}
              />
            </div>
          </div>
          <Button onClick={onApplyRange} className="md:self-end">
            Apply
          </Button>
        </CardContent>
      </Card>

      <div className="border-t pt-6">
        <div className="grid gap-4 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Daily Consistency</CardTitle>
              <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-medium">
                Trend
              </span>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyData}>
                  <XAxis
                    dataKey="date"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="percent"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Completion Rate</CardTitle>
              <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-medium">
                Summary
              </span>
            </CardHeader>
            <CardContent>
              <div className="relative flex h-[300px] items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Completed', value: completionRate },
                        { name: 'Remaining', value: 100 - completionRate },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      dataKey="value"
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                    >
                      {[0, 1].map((i) => (
                        <Cell key={i} fill={COLORS[i]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold">{completionRate}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Day of Week</CardTitle>
              <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-medium">
                Combined
              </span>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={dayOfWeekData}>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="space-y-3">
              <CardTitle>Top Habits</CardTitle>
              <Select
                value={sortBy}
                onValueChange={(value) => setSortBy(value as typeof sortBy)}
              >
                <SelectTrigger className="w-full md:w-[240px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completion">
                    Completion Rate (Default)
                  </SelectItem>
                  <SelectItem value="current">Current Streak</SelectItem>
                  <SelectItem value="best">Best Streak</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent className="space-y-2">
              {topHabits.slice(0, 5).map((habit) => (
                <div
                  key={habit.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="truncate">{habit.title}</span>
                  {sortBy === 'completion' && (
                    <span className="text-muted-foreground">{habit.rate}%</span>
                  )}
                  {sortBy === 'current' && (
                    <span className="text-muted-foreground">
                      🔥 {habit.current}
                    </span>
                  )}
                  {sortBy === 'best' && (
                    <span className="text-muted-foreground">
                      🏆 {habit.best}
                    </span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
