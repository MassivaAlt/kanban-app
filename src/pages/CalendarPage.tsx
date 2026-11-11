
import { useState } from 'react'
import CalendarHeader from '../components/calendar/CalendarHeader'
import CalendarToolbar, {
  type CalendarView,
} from '../components/calendar/CalendarToolbar'
import CalendarLegend from '../components/calendar/CalendarLegend'
import CalendarWeekdays from '../components/calendar/CalendarWeekdays'

function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [activeView, setActiveView] = useState<CalendarView>('month')

  const title = currentDate.toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  })

  function changeMonth(direction: number) {
    setCurrentDate((date) =>
      new Date(date.getFullYear(), date.getMonth() + direction, 1)
    )
  }

  function goToToday() {
    setCurrentDate(new Date())
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <CalendarHeader
          title={title}
          onPrevious={() => changeMonth(-1)}
          onNext={() => changeMonth(1)}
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
          <CalendarWeekdays />
        </div>

        <div className="mt-4 text-center text-sm text-[var(--text-muted)]">
          La grille du calendrier sera ajoutée prochainement.
          <p className="mt-2">
            Vue sélectionnée : {activeView}
          </p>
        </div>
      </div>
    </div>
  )
}

export default CalendarPage
