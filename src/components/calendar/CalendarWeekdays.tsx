
type CalendarWeekdaysProps = {
  short?: boolean
}

function CalendarWeekdays({ short = true }: CalendarWeekdaysProps) {
  const days = [
    { short: 'Lun', full: 'Lundi' },
    { short: 'Mar', full: 'Mardi' },
    { short: 'Mer', full: 'Mercredi' },
    { short: 'Jeu', full: 'Jeudi' },
    { short: 'Ven', full: 'Vendredi' },
    { short: 'Sam', full: 'Samedi' },
    { short: 'Dim', full: 'Dimanche' },
  ]

  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => (
        <div
          key={day.short}
          className="py-2 text-center text-xs font-semibold text-[var(--text-muted)]"
        >
          {short ? day.short : day.full}
        </div>
      ))}
    </div>
  )
}

export default CalendarWeekdays
