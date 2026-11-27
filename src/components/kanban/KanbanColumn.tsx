
import { Circle, Clock3, CheckCircle2 } from 'lucide-react'
import { useDroppable } from '@dnd-kit/core'
import type { Task, TaskStatus } from '../../types/task'
import TaskCard from './TaskCard'

type KanbanColumnProps = {
  status: TaskStatus
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

function KanbanColumn({
  status,
  tasks,
  onEdit,
  onDelete,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  })

  const statusInfo = {
    todo: {
      label: 'À faire',
      icon: Circle,
    },
    'in-progress': {
      label: 'En cours',
      icon: Clock3,
    },
    done: {
      label: 'Terminées',
      icon: CheckCircle2,
    },
  }

  const currentStatus = statusInfo[status]
  const StatusIcon = currentStatus.icon

  return (
    <section
      ref={setNodeRef}
      className={`min-w-0 rounded-2xl border p-4 transition-colors ${
        isOver
          ? 'border-[var(--primary)] bg-[var(--surface-hover)]'
          : 'border-[var(--border)] bg-[var(--surface)]'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StatusIcon
            size={18}
            className="text-[var(--primary)]"
          />

          <h2 className="font-semibold text-[var(--text)]">
            {currentStatus.label}
          </h2>
        </div>

        <span className="rounded-full bg-[var(--surface-hover)] px-2.5 py-1 text-xs text-[var(--text-muted)]">
          {tasks.length}
        </span>
      </div>

      <div className="mt-4 flex min-h-32 flex-col gap-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p className="py-6 text-center text-sm text-[var(--text-muted)]">
            Aucune tâche
          </p>
        )}
      </div>
    </section>
  )
}

export default KanbanColumn
