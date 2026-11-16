
import { useState } from 'react'
import type { Task } from '../types/task'

import CalendarHeader from '../components/calendar/CalendarHeader'
import CalendarToolbar, {
  type CalendarView,
} from '../components/calendar/CalendarToolbar'
import CalendarLegend from '../components/calendar/CalendarLegend'
import MonthView from '../components/calendar/MonthView'
import WeekView from '../components/calendar/WeekView'
import DayView from '../components/calendar/DayView'

import { getWeekDays } from '../utils/calendarHelpers'
import BoardSummary from '../components/dashboard/BoardSummary'
import {
  getCompletedCount,
  getOverdueCount,
  getUpcomingCount,
} from '../utils/taskHelpers'
type CalendarPageProps = {
  tasks: Task[]
  onEditTask: (task: Task) => void
}

function CalendarPage({ tasks, onEditTask }: CalendarPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [activeView, setActiveView] = useState<CalendarView>('month')
const completedCount = getCompletedCount(tasks)
const overdueCount = getOverdueCount(tasks)
const upcomingCount = getUpcomingCount(tasks)
  function getCalendarTitle() {
    if (activeView === 'month') {
      return currentDate.toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric',
      })
    }

    if (activeView === 'day') {
      return currentDate.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    }

    const weekDays = getWeekDays(currentDate)
    const firstDay = weekDays[0]
    const lastDay = weekDays[6]

    const firstDate = firstDay.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
    })

    const lastDate = lastDay.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

    return `Du ${firstDate} au ${lastDate}`
  }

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

  function selectDay(date: Date) {
  setCurrentDate(date)
  setActiveView('day')
}

  return (
    <div className="flex flex-col gap-5">
      <BoardSummary
  overdueCount={overdueCount}
  upcomingCount={upcomingCount}
  completedCount={completedCount}
  totalCount={tasks.length}
/>
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        <CalendarHeader
          title={getCalendarTitle()}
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
              onSelectDate={selectDay}
            />
          )}

          {activeView === 'week' && (
            <WeekView
              currentDate={currentDate}
              tasks={tasks}
              onSelectDate={selectDay}
              
            />
          )}

          {activeView === 'day' && (
            <DayView
              currentDate={currentDate}
              tasks={tasks}
              onEditTask={onEditTask}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default CalendarPage
