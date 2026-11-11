
import type { Task } from '../../types/task'
import { getTasksForDate } from '../../utils/calendarHelpers'
import TaskCalendarCard from './TaskCalendarCard'

type DayViewProps = {
  currentDate: Date
  tasks: Task[]
}

function DayView({ currentDate, tasks }: DayViewProps) {
  const dayTasks = getTasksForDate(tasks, currentDate)

  const dateTitle = currentDate.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
        <div>
          <h3 className="text-lg font-semibold capitalize text-[var(--text)]">
            {dateTitle}
          </h3>

          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {dayTasks.length} tâche(s) prévue(s)
          </p>
        </div>
      </div>

      {dayTasks.length > 0 ? (
        <div className="flex flex-col gap-3">
          {dayTasks.map((task) => (
            <TaskCalendarCard
              key={task.id}
              task={task}
            />
          ))}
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
