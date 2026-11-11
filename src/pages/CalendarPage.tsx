
import { useState } from 'react'
import type { Task } from '../types/task'

import CalendarHeader from '../components/calendar/CalendarHeader'
import CalendarToolbar, {
  type CalendarView,
} from '../components/calendar/CalendarToolbar'
import CalendarLegend from '../components/calendar/CalendarLegend'
import MonthView from '../components/calendar/MonthView'
import WeekView from '../components/calendar/WeekView'

type CalendarPageProps = {
  tasks: Task[]
}

function CalendarPage({ tasks }: CalendarPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [activeView, setActiveView] = useState<CalendarView>('month')

  const title = currentDate.toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  })

  function changePeriod(direction: number) {
    setCurrentDate((date) => {
      if (activeView === 'month') {
        return new Date(
          date.getFullYear(),
          date.getMonth() + direction,
          1
        )
      }

      const newDate = new Date(date)

      if (activeView === 'week') {
        newDate.setDate(newDate.getDate() + direction * 7)
      } else {
        newDate.setDate(newDate.getDate() + direction)
      }

      return newDate
    })
  }

  function goToToday() {
    setCurrentDate(new Date())
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <CalendarHeader
          title={title}
          onPrevious={() => changePeriod(-1)}
          onNext={() => changePeriod(1)}
          onToday={goToToday}
        />

        <CalendarToolbar
          activeView={activeView}
          onViewChange={setActiveView}
        />
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <CalendarLegend />

        <div className="mt-5">
          {activeView === 'month' && (
            <MonthView
              currentDate={currentDate}
              tasks={tasks}
            />
          )}

          {activeView === 'week' && (
            <WeekView
              currentDate={currentDate}
              tasks={tasks}
            />
          )}

          {activeView === 'day' && (
            <p className="py-10 text-center text-sm text-[var(--text-muted)]">
              La vue jour sera bientôt disponible.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CalendarPage
