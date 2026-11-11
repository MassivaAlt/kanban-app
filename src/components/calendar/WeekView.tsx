
import type { Task } from '../../types/task'
import {
  getDateKey,
  getWeekDays,
  getTasksForDate,
} from '../../utils/calendarHelpers'
import TaskCalendarCard from './TaskCalendarCard'

type WeekViewProps = {
  currentDate: Date
  tasks: Task[]
  onSelectDate: (date: Date) => void
}

function WeekView({
  currentDate,
  tasks,
  onSelectDate,
}: WeekViewProps) {
  const weekDays = getWeekDays(currentDate)
  const today = getDateKey(new Date())

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-7">
      {weekDays.map((date) => {
        const dayTasks = getTasksForDate(tasks, date)
        const dateKey = getDateKey(date)
        const isToday = dateKey === today

        return (
          <div
            key={dateKey}
            className="min-h-64 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
          >
            <div className="mb-3 border-b border-[var(--border)] pb-3 text-center">
              <p className="text-xs text-[var(--text-muted)]">
                {date.toLocaleDateString('fr-FR', {
                  weekday: 'short',
                })}
              </p>

              <button
                type="button"
                onClick={() => onSelectDate(date)}
                className={`mt-1 flex h-9 w-9 mx-auto items-center justify-center rounded-full text-lg font-semibold hover:bg-[var(--surface-hover)] ${
                  isToday
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text)]'
                }`}
              >
                {date.getDate()}
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {dayTasks.length > 0 ? (
                dayTasks.map((task) => (
                  <TaskCalendarCard
                    key={task.id}
                    task={task}
                    compact
                  />
                ))
              ) : (
                <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                  Aucune tâche
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default WeekView
