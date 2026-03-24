import { auth } from '@/auth'
import { getHabits } from '@/actions/habit'
import { HabitList } from '@/components/habit/HabitList'
import { CreateHabitDialog } from '@/components/habit/CreateHabitDialog'
import { HabitGrid } from '@/components/habit/HabitGrid'
import { UserMenu } from '@/components/layout/UserMenu'
import { redirect } from 'next/navigation'
import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { computeStreaks } from '@/lib/streaks'
import { AnalyticsDashboard } from '@/components/dashboard/AnalyticsDashboard'
import Link from 'next/link'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; start?: string; end?: string }>
}) {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const today = new Date()
  const resolvedSearchParams = await searchParams
  const currentMonthStr = resolvedSearchParams.month || format(today, 'yyyy-MM')
  const rangeStartParam = resolvedSearchParams.start
  const rangeEndParam = resolvedSearchParams.end

  // Validate month string
  let currentMonth = today
  try {
    currentMonth = parseISO(currentMonthStr + '-01')
    if (isNaN(currentMonth.getTime())) {
      currentMonth = today
    }
  } catch {
    currentMonth = today
  }

  const startDate = startOfMonth(currentMonth)
  const endDate = endOfMonth(currentMonth)
  const analyticsStart = rangeStartParam ? parseISO(rangeStartParam) : startDate
  const analyticsEnd = rangeEndParam ? parseISO(rangeEndParam) : endDate

  // Fetch habits with logs (needed for streaks)
  const habits = await getHabits()
  const habitsWithGoal = habits.map((habit) => {
    const { goal, targetCount } = habit as {
      goal?: number
      targetCount?: number | null
    }
    const frequency = habit.frequency === 'CUSTOM' ? 'DAILY' : habit.frequency
    const resolvedGoal = goal ?? targetCount ?? 1
    const streaks = computeStreaks(
      frequency,
      habit.logs.map((log) => ({
        date: log.date,
        value: log.value,
      })),
      resolvedGoal
    )
    return {
      ...habit,
      frequency,
      goal: resolvedGoal,
      logs: habit.logs.map((log) => ({
        ...log,
        completed: log.value > 0,
      })),
      streakCurrent: streaks.current,
      streakBest: streaks.best,
    }
  })

  return (
    <div className="container mx-auto space-y-8 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Habits</h1>
        <div className="flex items-center gap-4">
          <Link
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
            href={`/dashboard/print?month=${format(currentMonth, 'yyyy-MM')}`}
          >
            Print / PDF
          </Link>
          <CreateHabitDialog />
          <UserMenu />
        </div>
      </div>

      <Tabs defaultValue="grid" className="w-full">
        <TabsList>
          <TabsTrigger value="grid">Daily Grid</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="list">Manage Habits</TabsTrigger>
        </TabsList>
        <TabsContent value="grid" className="mt-4">
          <HabitGrid
            habits={habitsWithGoal}
            currentMonthStr={format(currentMonth, 'yyyy-MM')}
          />
        </TabsContent>
        <TabsContent value="analytics" className="mt-4">
          <AnalyticsDashboard
            habits={habitsWithGoal}
            startDate={analyticsStart}
            endDate={analyticsEnd}
          />
        </TabsContent>
        <TabsContent value="list" className="mt-4">
          <HabitList habits={habitsWithGoal} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
