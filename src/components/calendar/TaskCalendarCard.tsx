
import type { Task } from '../../types/task'
import { isTaskOverdue } from '../../utils/calendarHelpers'

type TaskCalendarCardProps = {
  task: Task
  compact?: boolean
}

function TaskCalendarCard({
  task,
  compact = false,
}: TaskCalendarCardProps) {
  const overdue = isTaskOverdue(task)

  const colors = {
    todo: 'border-[var(--primary)] bg-[var(--badge-normal)]',
    'in-progress': 'border-[var(--warning)] bg-[var(--badge-warning)]',
    done: 'border-[var(--success)] bg-[var(--badge-success)]',
  }

  const taskColor = overdue
    ? 'border-[var(--urgent)] bg-[var(--badge-urgent)]'
    : colors[task.status]

  return (
    <div
      title={task.title}
      className={`rounded-md border-l-2 px-2 py-1 ${taskColor}`}
    >
      <p className={`truncate font-medium text-[var(--text)] ${
        compact ? 'text-xs' : 'text-sm'
      }`}>
        {task.title}
      </p>

      {!compact && (
        <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
          {task.category}
        </p>
      )}
    </div>
  )
}

export default TaskCalendarCard
