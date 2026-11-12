
import { useState } from 'react'
import type { Task, TaskPriority, TaskStatus } from '../../types/task'
import Button from '../ui/Button'

type TaskFormProps = {
  onSubmit: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

function TaskForm({ onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [status, setStatus] = useState<TaskStatus>('todo')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (title.trim() === '' || category.trim() === '') {
      return
    }

    if (startTime && endTime && endTime <= startTime) {
      return
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      category: category.trim(),
      dueDate: dueDate || undefined,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      status,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <h2 className="mb-5 text-xl font-semibold text-[var(--text)]">
        Nouvelle tâche
      </h2>

      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Titre
          </label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nom de la tâche"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Description
          </label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Décrire la tâche..."
            rows={3}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Priorité
          </label>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value as TaskPriority)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)]"
          >
            <option value="low">Basse</option>
            <option value="normal">Normale</option>
            <option value="high">Urgente</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Catégorie
          </label>
          <input
            type="text"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Exemple : Développement"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Date limite
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">
              Heure de début
            </label>
            <input
              type="time"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text)]">
              Heure de fin
            </label>
            <input
              type="time"
              value={endTime}
              min={startTime || undefined}
              onChange={(event) => setEndTime(event.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text)]">
            Statut
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as TaskStatus)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[var(--text)]"
          >
            <option value="todo">À faire</option>
            <option value="in-progress">En cours</option>
            <option value="done">Terminée</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Annuler
        </Button>

        <Button type="submit">
          Ajouter la tâche
        </Button>
      </div>
    </form>
  )
}

export default TaskForm
