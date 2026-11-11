
import Button from '../ui/Button'

export type CalendarView = 'month' | 'week' | 'day'

type CalendarToolbarProps = {
  activeView: CalendarView
  onViewChange: (view: CalendarView) => void
}

function CalendarToolbar({
  activeView,
  onViewChange,
}: CalendarToolbarProps) {
  const views: { label: string; value: CalendarView }[] = [
    { label: 'Mois', value: 'month' },
    { label: 'Semaine', value: 'week' },
    { label: 'Jour', value: 'day' },
  ]

  return (
    <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
      {views.map((view) => (
        <Button
          key={view.value}
          size="sm"
          variant={activeView === view.value ? 'default' : 'ghost'}
          onClick={() => onViewChange(view.value)}
        >
          {view.label}
        </Button>
      ))}
    </div>
  )
}

export default CalendarToolbar
