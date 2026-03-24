import { auth } from "@/auth"
import { getHabits } from "@/actions/habit"
import { redirect } from "next/navigation"
import { format, parseISO } from "date-fns"
import { HabitPdfPreview } from "@/components/pdf/HabitPdfPreview"

export default async function PrintPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>
}) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const resolved = await searchParams
  const today = new Date()
  const monthStr = resolved.month || format(today, "yyyy-MM")
  const month = parseISO(monthStr + "-01")

  const habits = await getHabits()
  const habitTitles = habits.map((habit) => habit.title)

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Printable Habit Tracker</h1>
          <p className="text-sm text-muted-foreground">
            {format(month, "MMMM yyyy")} · Pre-filled with your active habits
          </p>
        </div>
      </div>

      <HabitPdfPreview month={month} habits={habitTitles} />
    </div>
  )
}
