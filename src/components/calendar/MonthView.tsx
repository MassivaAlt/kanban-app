
import type { Task } from '../../types/task'
import {
  getDateKey,
  getMonthCalendarDays,
  getTasksForDate,
} from '../../utils/calendarHelpers'
import CalendarDayCell from './CalendarDayCell'
import CalendarWeekdays from './CalendarWeekdays'

type MonthViewProps = {
  currentDate: Date
  tasks: Task[]
}

function MonthView({ currentDate, tasks }: MonthViewProps) {
  const calendarDays = getMonthCalendarDays(currentDate)
  const today = getDateKey(new Date())

  return (
    <div>
      <CalendarWeekdays />

      <div className="mt-2 grid grid-cols-7 gap-2">
        {calendarDays.map((date) => (
          <CalendarDayCell
            key={getDateKey(date)}
            date={date}
            currentMonth={currentDate.getMonth()}
            tasks={getTasksForDate(tasks, date)}
            today={today}
          />
        ))}
      </div>
    </div>
  )
}

export default MonthView
