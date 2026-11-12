
import type { Task } from '../types/task'



export const START_HOUR = 8
export const END_HOUR = 20
export const HOUR_HEIGHT = 64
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


// Convertir une heure HH:mm en nombre de minutes
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

// Préparer les tâches qui doivent apparaître dans le planning
export function getScheduledTasks(tasks: Task[]) {
  return tasks
    .filter((task) => {
      if (!task.startTime) return false

      const start = timeToMinutes(task.startTime)

      return start >= START_HOUR * 60 && start < END_HOUR * 60
    })
    .map((task) => {
      const start = timeToMinutes(task.startTime!)
      const end = task.endTime
        ? timeToMinutes(task.endTime)
        : start + 60

      return {
        task,
        start,
        end: Math.max(start + 30, end),
      }
    })
    .sort((a, b) => a.start - b.start)
}

// Positionner les tâches sans les superposer lorsqu'elles se chevauchent
export function positionScheduledTasks(tasks: ReturnType<typeof getScheduledTasks>) {
  const laneEnds: number[] = []

  const positionedTasks = tasks.map((item) => {
    let lane = laneEnds.findIndex((end) => end <= item.start)

    if (lane === -1) {
      lane = laneEnds.length
    }

    laneEnds[lane] = item.end

    return {
      ...item,
      lane,
    }
  })

  return {
    tasks: positionedTasks,
    laneCount: Math.max(1, laneEnds.length),
  }
}

// Calculer la position verticale d'une tâche
export function getTaskSchedulePosition(start: number, end: number) {
  const top =
    ((start - START_HOUR * 60) / 60) * HOUR_HEIGHT

  const height = Math.max(
    32,
    ((Math.min(end, END_HOUR * 60) - start) / 60) * HOUR_HEIGHT
  )

  return { top, height }
}

// Récupérer les tâches qui ne peuvent pas être placées dans le planning
export function getUnplannedTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => {
    if (!task.startTime) return true

    const start = timeToMinutes(task.startTime)

    return start < START_HOUR * 60 || start >= END_HOUR * 60
  })
}
