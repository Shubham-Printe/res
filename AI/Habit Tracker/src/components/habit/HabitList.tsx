'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { deleteHabit } from '@/actions/habit'
import { CreateHabitDialog } from './CreateHabitDialog'

interface Habit {
  id: string
  title: string
  frequency: 'DAILY' | 'WEEKLY'
  goal: number
  streakCurrent?: number
  streakBest?: number
}

export function HabitList({ habits }: { habits: Habit[] }) {
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      await deleteHabit(id)
    }
  }

  if (habits.length === 0) {
    return (
      <div className="text-muted-foreground py-10 text-center">
        No habits yet. Create one to get started!
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {habits.map((habit) => (
          <Card key={habit.id} className="relative">
            <div className="absolute top-4 right-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setEditingHabit(habit)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-600"
                    onClick={() => handleDelete(habit.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <CardHeader>
              <CardTitle>{habit.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Goal: {habit.goal} / {habit.frequency.toLowerCase()}
              </p>
              <div className="text-muted-foreground mt-2 flex gap-3 text-xs">
                <span>Current Streak: {habit.streakCurrent ?? 0}</span>
                <span>Best Streak: {habit.streakBest ?? 0}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog Logic */}
      {editingHabit && (
        <CreateHabitDialog
          habitToEdit={editingHabit}
          open={!!editingHabit}
          onOpenChange={(open) => !open && setEditingHabit(null)}
        />
      )}
    </>
  )
}
