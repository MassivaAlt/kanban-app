
import { useEffect, useState } from 'react'
import type { Task, TaskStatus } from '../types/task'

const API_URL = 'http://localhost:3000/tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  // Récupérer les tâches depuis l'API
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
): Promise<boolean> {
  setActionError(null)

  try {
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

    return true
  } catch (error) {
    setActionError(
      error instanceof Error
        ? error.message
        : "Une erreur est survenue lors de l'ajout"
    )

    return false
  }
}


  // Modifier une tâche
  async function updateTask(updatedTask: Task): Promise<boolean> {
    setActionError(null)

    try {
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
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'Une erreur est survenue lors de la modification'
      )
      return false
    }
    return true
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
    setActionError(null)

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Impossible de supprimer la tâche')
      }

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
      )
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'Une erreur est survenue lors de la suppression'
      )
    }
  }

  return {
    tasks,
    isLoading,
    error,
    actionError,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  }
}
