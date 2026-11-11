
import type { Task } from '../types/task'

// Convertir une date en format YYYY-MM-DD
export function getDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Obtenir les 42 jours affichés dans un calendrier mensuel
export function getMonthCalendarDays(date: Date): Date[] {
  const firstDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    1
  )

  // Le calendrier commence le lundi
  const dayOfWeek = (firstDay.getDay() + 6) % 7

  const startDate = new Date(firstDay)
  startDate.setDate(firstDay.getDate() - dayOfWeek)

  return Array.from({ length: 42 }, (_, index) => {
    const currentDay = new Date(startDate)
    currentDay.setDate(startDate.getDate() + index)

    return currentDay
  })
}

// Obtenir les 7 jours de la semaine
export function getWeekDays(date: Date): Date[] {
  const currentDay = new Date(date)

  // Trouver le lundi de la semaine
  const dayOfWeek = (currentDay.getDay() + 6) % 7
  currentDay.setDate(currentDay.getDate() - dayOfWeek)

  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(currentDay)
    day.setDate(currentDay.getDate() + index)

    return day
  })
}

// Récupérer les tâches prévues pour une date
export function getTasksForDate(
  tasks: Task[],
  date: Date
): Task[] {
  const dateKey = getDateKey(date)

  return tasks.filter((task) => task.dueDate === dateKey)
}

// Vérifier si une tâche est en retard
export function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'done') {
    return false
  }

  const today = getDateKey(new Date())

  return task.dueDate < today
}
