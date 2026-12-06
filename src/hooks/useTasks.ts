
import { useEffect, useState } from 'react'
import type { Task, TaskStatus } from '../types/task'

const API_URL = 'http://localhost:3000/tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Récupérer les tâches depuis l'API au démarrage
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Impossible de récupérer les tâches')
        }

        const data: Task[] = await response.json()
        setTasks(data)
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : 'Une erreur est survenue'
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Ajouter une tâche
  async function addTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    const now = new Date().toISOString()

    const newTask = {
      ...taskData,
      createdAt: now,
      updatedAt: now,
    }

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTask),
    })

    if (!response.ok) {
      throw new Error("Impossible d'ajouter la tâche")
    }

    const savedTask: Task = await response.json()

    setTasks((currentTasks) => [...currentTasks, savedTask])
  }

  // Modifier une tâche
  async function updateTask(updatedTask: Task) {
    const taskToUpdate = {
      ...updatedTask,
      updatedAt: new Date().toISOString(),
    }

    const response = await fetch(`${API_URL}/${updatedTask.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskToUpdate),
    })

    if (!response.ok) {
      throw new Error('Impossible de modifier la tâche')
    }

    const savedTask: Task = await response.json()

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === savedTask.id ? savedTask : task
      )
    )
  }

  // Modifier le statut d'une tâche (Drag & Drop)
  async function updateTaskStatus(id: string, status: TaskStatus) {
    const task = tasks.find((task) => task.id === id)

    if (!task || task.status === status) return

    await updateTask({
      ...task,
      status,
    })
  }

  // Supprimer une tâche
  async function deleteTask(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Impossible de supprimer la tâche')
    }

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    )
  }

  return {
    tasks,
    isLoading,
    error,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  }
}
