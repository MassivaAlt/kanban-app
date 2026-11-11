
import type { Task } from '../../types/task'
import TaskCalendarCard from './TaskCalendarCard'

type DayScheduleProps = {
  tasks: Task[]
}

function DaySchedule({ tasks }: DayScheduleProps) {
  const hours = Array.from(
    { length: 12 },
    (_, index) => index + 8
  )

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <h4 className="mb-4 font-semibold text-[var(--text)]">
        Planning de la journée
      </h4>

      <div className="flex flex-col">
        {hours.map((hour) => {
          const hourTasks = tasks.filter((task) => {
            if (!task.startTime) return false

            return Number(task.startTime.split(':')[0]) === hour
          })

          return (
            <div
              key={hour}
              className="flex min-h-16 border-t border-[var(--border)]"
            >
              <div className="w-16 shrink-0 pt-2 text-sm text-[var(--text-muted)]">
                {String(hour).padStart(2, '0')}:00
              </div>

              <div className="flex flex-1 flex-col gap-2 py-2">
                {hourTasks.map((task) => (
                  <div key={task.id}>
                    <TaskCalendarCard task={task} />

                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {task.startTime} - {task.endTime || 'Non définie'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DaySchedule
