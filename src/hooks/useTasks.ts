
import { useState } from 'react'
import type { Task, TaskStatus } from '../types/task'
import { initialTasks } from '../data/initialTasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function addTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    const now = new Date().toISOString()

    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  function updateTask(updatedTask: Task) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id
          ? { ...updatedTask, updatedAt: new Date().toISOString() }
          : task
      )
    )
  }

  function updateTaskStatus(id: string, status: TaskStatus) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    )
  }

  function deleteTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    )
  }

  return {
    tasks,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  }
}
