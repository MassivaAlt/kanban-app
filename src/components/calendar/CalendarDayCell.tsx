
import type { Task } from '../../types/task'
import { isTaskOverdue } from '../../utils/calendarHelpers'

type CalendarDayCellProps = {
  date: Date
  currentMonth: number
  tasks: Task[]
  today: string
}

function CalendarDayCell({
  date,
  currentMonth,
  tasks,
  today,
}: CalendarDayCellProps) {
  const dateKey = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

  const isToday = dateKey === today
  const isCurrentMonth = date.getMonth() === currentMonth

  function getTaskColor(task: Task) {
    if (isTaskOverdue(task)) return 'bg-[var(--urgent)]'
    if (task.status === 'done') return 'bg-[var(--success)]'
    if (task.status === 'in-progress') return 'bg-[var(--warning)]'

    return 'bg-[var(--primary)]'
  }

  return (
    <div
      className={`
        flex min-h-28 flex-col rounded-xl border p-2
        ${isCurrentMonth
          ? 'border-[var(--border)]'
          : 'border-[var(--border)] opacity-40'}
        ${isToday
          ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
          : ''}
      `}
    >
      <span
        className={`
          flex h-7 w-7 items-center justify-center rounded-full text-sm
          ${isToday
            ? 'bg-[var(--primary)] font-semibold text-white'
            : 'text-[var(--text)]'}
        `}
      >
        {date.getDate()}
      </span>

      <div className="mt-auto flex flex-wrap gap-1">
        {tasks.slice(0, 6).map((task) => (
          <span
            key={task.id}
            title={task.title}
            className={`h-2 w-2 rounded-full ${getTaskColor(task)}`}
          />
        ))}

        {tasks.length > 6 && (
          <span className="text-xs text-[var(--text-muted)]">
            +{tasks.length - 6}
          </span>
        )}
      </div>
    </div>
  )
}

export default CalendarDayCell
