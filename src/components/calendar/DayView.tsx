
import { useState } from 'react'
import { Pencil } from 'lucide-react'
import type { Task } from '../../types/task'
import { getTasksForDate } from '../../utils/calendarHelpers'

import DaySchedule from './DaySchedule'

type DayViewProps = {
  currentDate: Date
  tasks: Task[]
  onEditTask: (task: Task) => void
}

function DayView({ currentDate, tasks, onEditTask }: DayViewProps) {
  const dayTasks = getTasksForDate(tasks, currentDate)

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(
    dayTasks[0]?.id ?? null
  )

  const selectedTask =
    dayTasks.find((task) => task.id === selectedTaskId) ?? dayTasks[0]

  const dateTitle = currentDate.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  function getStatusLabel(status: Task['status']) {
    if (status === 'todo') return 'À faire'
    if (status === 'in-progress') return 'En cours'
    return 'Terminé'
  }

  function getPriorityLabel(priority: Task['priority']) {
    if (priority === 'high') return 'Haute'
    if (priority === 'medium') return 'Normale'
    return 'Basse'
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-[var(--border)] pb-4">
        <h3 className="text-lg font-semibold capitalize text-[var(--text)]">
          {dateTitle}
        </h3>

        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {dayTasks.length} tâche(s) prévue(s)
        </p>
      </div>

      {dayTasks.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-[var(--text)]">
              Tâches de la journée
            </h4>

            <DaySchedule tasks={dayTasks} />

            {dayTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => setSelectedTaskId(task.id)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  selectedTask?.id === task.id
                    ? 'border-[var(--primary)] bg-[var(--surface-hover)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                <p className="font-medium text-[var(--text)]">
                  {task.title}
                </p>

                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {task.category}
                </p>

                <span className="mt-3 inline-block text-xs text-[var(--primary)]">
                  {getStatusLabel(task.status)}
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="font-semibold text-[var(--text)]">
                Détails de la tâche
              </h4>

              {selectedTask && (
                <button
                  type="button"
                  onClick={() => onEditTask(selectedTask)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <Pencil size={16} />
                  Modifier
                </button>
              )}
            </div>

            {selectedTask && (
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-sm text-[var(--text-muted)]">Titre</p>
                  <p className="mt-1 font-medium text-[var(--text)]">
                    {selectedTask.title}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[var(--text-muted)]">
                    Description
                  </p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {selectedTask.description || 'Aucune description'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[var(--text-muted)]">
                    Catégorie
                  </p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {selectedTask.category}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[var(--text-muted)]">Statut</p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {getStatusLabel(selectedTask.status)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[var(--text-muted)]">Priorité</p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {getPriorityLabel(selectedTask.priority)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[var(--text-muted)]">
                    Date limite
                  </p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {selectedTask.dueDate || 'Non définie'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--border)] px-4 py-12 text-center">
          <p className="font-medium text-[var(--text)]">
            Aucune tâche prévue
          </p>

          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Il n'y a pas de tâche pour cette journée.
          </p>
        </div>
      )}
    </div>
  )
}

export default DayView
