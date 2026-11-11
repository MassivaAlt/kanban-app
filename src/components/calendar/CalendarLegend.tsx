
type CalendarLegendProps = {
  compact?: boolean
}

function CalendarLegend({ compact = false }: CalendarLegendProps) {
  const items = [
    { label: 'À faire', color: 'bg-[var(--primary)]' },
    { label: 'En cours', color: 'bg-[var(--warning)]' },
    { label: 'Terminé', color: 'bg-[var(--success)]' },
    { label: 'En retard', color: 'bg-[var(--urgent)]' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />

          <span
            className={`text-[var(--text-muted)] ${
              compact ? 'text-xs' : 'text-sm'
            }`}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default CalendarLegend
