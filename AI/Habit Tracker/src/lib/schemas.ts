import { z } from 'zod'

export const habitSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  frequency: z.enum(['DAILY', 'WEEKLY']),
  goal: z.coerce.number().min(1).default(1),
  color: z.string().optional(),
})

export type HabitInput = z.infer<typeof habitSchema>
