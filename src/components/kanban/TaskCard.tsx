
import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import type { Task } from '../../types/task'
import Badge from '../ui/Badge'

type TaskCardProps = {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {

  const priorityVariant = {
    high: 'urgent',
    medium: 'normal',
    low: 'low',
  } as const

  const priorityLabel = {
    high: 'Urgent',
    medium: 'Normal',
    low: 'Basse',
  } as const

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--primary)]">

      <div className="flex items-start justify-between gap-2">

        <h3 className="font-semibold text-[var(--text)]">
          {task.title}
        </h3>

        <Badge variant={priorityVariant[task.priority]}>
          {priorityLabel[task.priority]}
        </Badge>

      </div>

      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
        {task.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

        <Badge variant="tag">
          {task.category}
        </Badge>

        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
            <CalendarDays size={14} />
            {new Date(task.dueDate).toLocaleDateString('fr-FR')}
          </span>
        )}

      </div>

      <div className="mt-4 flex justify-end gap-2 border-t border-[var(--border)] pt-3">

        <button
          onClick={() => onEdit(task)}
          className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--primary)]"
          aria-label="Modifier la tâche"
        >
          <Pencil size={16} />
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--urgent)]"
          aria-label="Supprimer la tâche"
        >
          <Trash2 size={16} />
        </button>

      </div>

    </article>
  )
}

export default TaskCard
