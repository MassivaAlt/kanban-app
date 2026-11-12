
import type { Task } from '../../types/task'
import { isTaskOverdue } from '../../utils/calendarHelpers'
import {
  START_HOUR,
  END_HOUR,
  HOUR_HEIGHT,
  getScheduledTasks,
  positionScheduledTasks,
  getTaskSchedulePosition,
  getUnplannedTasks,
} from '../../utils/calendarHelpers'

type DayScheduleProps = {
  tasks: Task[]
}

function DaySchedule({ tasks }: DayScheduleProps) {
  const hours = Array.from(
    { length: END_HOUR - START_HOUR },
    (_, index) => START_HOUR + index
  )

  const scheduledTasks = getScheduledTasks(tasks)
  const { tasks: positionedTasks, laneCount } =
    positionScheduledTasks(scheduledTasks)

  const unplannedTasks = getUnplannedTasks(tasks)

  function getTaskColor(task: Task) {
    if (isTaskOverdue(task)) {
      return 'border-[var(--urgent)] bg-[var(--badge-urgent)]'
    }

    if (task.status === 'done') {
      return 'border-[var(--success)] bg-[var(--badge-success)]'
    }

    if (task.status === 'in-progress') {
      return 'border-[var(--warning)] bg-[var(--badge-warning)]'
    }

    return 'border-[var(--primary)] bg-[var(--badge-normal)]'
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <h4 className="mb-4 font-semibold text-[var(--text)]">
        Planning de la journée
      </h4>

      <div className="flex">
        <div className="w-16 shrink-0">
          {hours.map((hour) => (
            <div
              key={hour}
              className="text-sm text-[var(--text-muted)]"
              style={{ height: HOUR_HEIGHT }}
            >
              {String(hour).padStart(2, '0')}:00
            </div>
          ))}
        </div>

        <div
          className="relative flex-1 border-l border-[var(--border)]"
          style={{ height: hours.length * HOUR_HEIGHT }}
        >
          {hours.map((hour) => (
            <div
              key={hour}
              className="absolute left-0 right-0 border-t border-[var(--border)]"
              style={{
                top: (hour - START_HOUR) * HOUR_HEIGHT,
              }}
            />
          ))}

          {positionedTasks.map(({ task, start, end, lane }) => {
            const { top, height } =
              getTaskSchedulePosition(start, end)

            return (
              <div
                key={task.id}
                title={task.title}
                className={`absolute z-10 overflow-hidden rounded-md border-l-4 p-2 ${getTaskColor(task)}`}
                style={{
                  top,
                  height,
                  left: `${(lane / laneCount) * 100}%`,
                  width: `${100 / laneCount}%`,
                }}
              >
                <p className="truncate text-xs font-semibold text-[var(--text)]">
                  {task.title}
                </p>

                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {task.startTime} - {task.endTime || 'Non définie'}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {unplannedTasks.length > 0 && (
        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <h5 className="mb-3 text-sm font-semibold text-[var(--text)]">
            Tâches sans créneau dans le planning
          </h5>

          <div className="flex flex-col gap-2">
            {unplannedTasks.map((task) => (
              <div
                key={task.id}
                className={`rounded-md border-l-4 p-3 ${getTaskColor(task)}`}
              >
                <p className="text-sm font-medium text-[var(--text)]">
                  {task.title}
                </p>

                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {task.startTime || 'Aucun horaire défini'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DaySchedule
