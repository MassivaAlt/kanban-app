
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../ui/Button'

type CalendarHeaderProps = {
  title: string
  onPrevious: () => void
  onNext: () => void
  onToday: () => void
}

function CalendarHeader({
  title,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Période précédente"
            className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)]"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Période suivante"
            className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)]"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <h2 className="text-xl font-semibold capitalize">
          {title}
        </h2>

        <Button
          variant="outline"
          size="sm"
          onClick={onToday}
        >
          Aujourd'hui
        </Button>
      </div>
    </div>
  )
}

export default CalendarHeader
