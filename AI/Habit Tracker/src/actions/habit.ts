'use server'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { habitSchema, HabitInput } from '@/lib/schemas'

export async function createHabit(data: HabitInput) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('Unauthorized')
  }

  const validData = habitSchema.parse(data)

  const habit = await prisma.habit.create({
    data: {
      ...validData,
      userId: session.user.id,
    },
  })

  revalidatePath('/dashboard')
  return habit
}

export async function getHabits(startDate?: Date, endDate?: Date) {
  const session = await auth()
  if (!session?.user?.id) return []

  const dateFilter =
    startDate && endDate
      ? {
          date: {
            gte: startDate,
            lte: endDate,
          },
        }
      : {}

  const habits = await prisma.habit.findMany({
    where: {
      userId: session.user.id,
      archived: false,
    },
    orderBy: { createdAt: 'desc' },
    include: {
      logs: {
        where: dateFilter,
        orderBy: { date: 'desc' },
      },
    },
  })

  return habits
}

export async function updateHabit(id: string, data: Partial<HabitInput>) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('Unauthorized')
  }

  const habit = await prisma.habit.findUnique({
    where: { id },
  })

  if (!habit || habit.userId !== session.user.id) {
    throw new Error('Unauthorized')
  }

  const updated = await prisma.habit.update({
    where: { id },
    data,
  })

  revalidatePath('/dashboard')
  return updated
}

export async function deleteHabit(id: string) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('Unauthorized')
  }

  const habit = await prisma.habit.findUnique({
    where: { id },
  })

  if (!habit || habit.userId !== session.user.id) {
    throw new Error('Unauthorized')
  }

  await prisma.habit.update({
    where: { id },
    data: { archived: true },
  })

  revalidatePath('/dashboard')
}

export async function logHabit(
  habitId: string,
  date: Date | string,
  completed: boolean = true,
  value: number = 1
) {
  const session = await auth()
  if (!session?.user?.id) throw new Error('Unauthorized')

  const habit = await prisma.habit.findUnique({ where: { id: habitId } })
  if (!habit || habit.userId !== session.user.id)
    throw new Error('Unauthorized')

  if (value < 0) {
    throw new Error('Invalid value')
  }

  const { goal, targetCount } = habit as {
    goal?: number
    targetCount?: number | null
  }
  const resolvedGoal = goal ?? targetCount ?? 1

  if (value > resolvedGoal) {
    throw new Error('Value exceeds goal')
  }

  // Normalize date to midnight UTC
  const normalizedDate = new Date(date)
  // Ensure we are working with the date part only, stripping time
  const dateOnly = new Date(
    Date.UTC(
      normalizedDate.getFullYear(),
      normalizedDate.getMonth(),
      normalizedDate.getDate()
    )
  )

  const log = await prisma.habitLog.upsert({
    where: {
      habitId_date: {
        habitId,
        date: dateOnly,
      },
    },
    update: {
      value,
    },
    create: {
      habitId,
      date: dateOnly,
      value,
    },
  })

  revalidatePath('/dashboard')
  return log
}
