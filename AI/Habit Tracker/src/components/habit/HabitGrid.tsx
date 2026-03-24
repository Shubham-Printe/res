'use client'

import { useOptimistic, useTransition } from 'react'
import { format, getDaysInMonth, parseISO } from 'date-fns'
import { Checkbox } from '@/components/ui/checkbox'
import { logHabit } from '@/actions/habit'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface HabitLog {
  date: Date
  completed: boolean
  value: number
}

interface Habit {
  id: string
  title: string
  goal: number
  logs: HabitLog[]
  streakCurrent?: number
}

interface HabitGridProps {
  habits: Habit[]
  currentMonthStr: string // "2024-01"
}

export function HabitGrid({ habits, currentMonthStr }: HabitGridProps) {
  const router = useRouter()
  const { toast } = useToast()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isPending, startTransition] = useTransition()

  const currentMonth = parseISO(currentMonthStr + '-01')
  const daysInMonth = getDaysInMonth(currentMonth)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const [optimisticHabits, addOptimisticLog] = useOptimistic(
    habits,
    (
      state,
      {
        habitId,
        dateStr,
        completed,
        value,
      }: { habitId: string; dateStr: string; completed: boolean; value: number }
    ) => {
      return state.map((habit) => {
        if (habit.id === habitId) {
          const existingLogIndex = habit.logs.findIndex((l) =>
            l.date.toISOString().startsWith(dateStr)
          )

          const newLogs = [...habit.logs]
          if (existingLogIndex >= 0) {
            newLogs[existingLogIndex] = {
              ...newLogs[existingLogIndex],
              completed,
              value,
            }
          } else {
            newLogs.push({ date: new Date(dateStr), completed, value })
          }
          return { ...habit, logs: newLogs }
        }
        return habit
      })
    }
  )

  const toggleHabit = async (
    habitId: string,
    day: number,
    completed: boolean,
    value: number
  ) => {
    const dateObj = new Date(currentMonth)
    dateObj.setDate(day)
    const dateStr = format(dateObj, 'yyyy-MM-dd')

    startTransition(() => {
      addOptimisticLog({ habitId, dateStr, completed, value })
    })

    try {
      await logHabit(habitId, dateStr, completed, value)
    } catch (e) {
      const message =
        e instanceof Error ? e.message : 'Unable to save habit log'
      toast({
        title: 'Update failed',
        description: message,
        variant: 'destructive',
      })
    }
  }

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentMonth)
    newDate.setMonth(newDate.getMonth() + offset)
    router.push(`/dashboard?month=${format(newDate, 'yyyy-MM')}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => changeMonth(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => changeMonth(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="bg-background sticky left-0 z-10 min-w-[150px] border-r p-2">
                Habit
              </th>
              {days.map((d) => (
                <th
                  key={d}
                  className="text-muted-foreground min-w-[32px] border-r p-1 text-center font-normal"
                >
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {optimisticHabits.map((habit) => (
              <tr
                key={habit.id}
                className="hover:bg-muted/50 border-b last:border-0"
              >
                <td
                  className="bg-background sticky left-0 z-10 max-w-[220px] border-r p-2 font-medium"
                  title={habit.title}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate">{habit.title}</span>
                    {typeof habit.streakCurrent === 'number' && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                        {habit.streakCurrent === 0 ? '🧊' : '🔥'}{' '}
                        {habit.streakCurrent}
                      </span>
                    )}
                  </div>
                  {habit.goal > 1 && (
                    <span className="text-muted-foreground text-xs">
                      (Goal: {habit.goal})
                    </span>
                  )}
                </td>
                {days.map((d) => {
                  const dateObj = new Date(currentMonth)
                  dateObj.setDate(d)
                  const dateStr = format(dateObj, 'yyyy-MM-dd')

                  const log = habit.logs.find((l) =>
                    l.date.toISOString().startsWith(dateStr)
                  )
                  const currentValue = log?.value || 0
                  const isCompleted = log?.completed || false

                  return (
                    <td key={d} className="h-10 w-8 border-r p-0 text-center">
                      {habit.goal === 1 ? (
                        <div className="flex h-full items-center justify-center">
                          <Checkbox
                            checked={!!isCompleted}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                toast({
                                  title: 'Goal completed',
                                  description: `${habit.title} completed for today.`,
                                })
                              }
                              toggleHabit(
                                habit.id,
                                d,
                                !!checked,
                                !!checked ? 1 : 0
                              )
                            }}
                          />
                        </div>
                      ) : (
                        <div className="group relative flex h-full w-full items-center justify-center">
                          {/* Always Visible Value */}
                          <span
                            className={cn(
                              'text-xs font-medium select-none',
                              currentValue >= habit.goal
                                ? 'font-bold text-green-600'
                                : currentValue > 0
                                  ? 'text-blue-600'
                                  : 'text-gray-300'
                            )}
                          >
                            {currentValue}
                          </span>

                          {/* Floating Controls (Tooltip Style) */}
                          <div className="bg-popover text-popover-foreground absolute top-0 left-1/2 z-50 hidden min-w-[48px] -translate-x-1/2 -translate-y-[75%] items-center justify-center gap-1 rounded-md border p-1 shadow-md group-hover:flex">
                            <button
                              className={cn(
                                'rounded-sm p-1 transition-colors',
                                currentValue === 0
                                  ? 'text-muted-foreground cursor-not-allowed'
                                  : 'hover:bg-muted text-red-500'
                              )}
                              disabled={currentValue === 0}
                              onClick={(e) => {
                                e.stopPropagation() // Prevent row click if any
                                const newValue = Math.max(0, currentValue - 1)
                                toggleHabit(
                                  habit.id,
                                  d,
                                  newValue >= habit.goal,
                                  newValue
                                )
                              }}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <button
                              className={cn(
                                'rounded-sm p-1 transition-colors',
                                currentValue >= habit.goal
                                  ? 'text-muted-foreground cursor-not-allowed'
                                  : 'hover:bg-muted text-green-500'
                              )}
                              disabled={currentValue >= habit.goal}
                              onClick={(e) => {
                                e.stopPropagation()
                                const newValue = currentValue + 1
                                if (newValue === habit.goal) {
                                  toast({
                                    title: 'Goal completed',
                                    description: `${habit.title} reached its goal for this period.`,
                                  })
                                }
                                toggleHabit(
                                  habit.id,
                                  d,
                                  newValue >= habit.goal,
                                  newValue
                                )
                              }}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
