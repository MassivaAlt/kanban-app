
import type { Task } from '../types/task'

export function getCompletedCount(tasks: Task[]) {
  return tasks.filter(
    (task) => task.status === 'done'
  ).length
}

export function getOverdueCount(tasks: Task[]) {
  const today = new Date().toISOString().split('T')[0]

  return tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < today &&
      task.status !== 'done'
  ).length
}

export function getUpcomingCount(tasks: Task[]) {
  const today = new Date().toISOString().split('T')[0]

  return tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate >= today &&
      task.status !== 'done'
  ).length
}

export function filterTasks(tasks: Task[], searchTerm: string) {
  return tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
}
