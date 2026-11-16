
import { AlertTriangle, Clock, TrendingUp } from 'lucide-react'

type BoardSummaryProps = {
  overdueCount: number
  upcomingCount: number
  completedCount: number
  totalCount: number
}

function BoardSummary({
  overdueCount,
  upcomingCount,
  completedCount,
  totalCount,
}: BoardSummaryProps) {

  const progress = totalCount > 0
    ? Math.round((completedCount / totalCount) * 100)
    : 0

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

      {/* Message Syva */}
      <div className="flex items-center gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 md:col-span-2">

        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-hover)]">
          <TrendingUp size={32} className="text-[var(--primary)]" />
        </div>

        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">
            SYVA DIT
          </p>

          <h2 className="mt-1 text-lg font-bold">
            {overdueCount > 0
              ? `${overdueCount} tâches en retard — on s’y met ensemble ?`
              : 'Tout avance bien, continue comme ça !'}
          </h2>
        </div>

      </div>

      {/* Alertes */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">

        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--text-muted)]">
            Alertes
          </h3>

          <AlertTriangle size={19} className="text-[var(--urgent)]" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">

          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-[var(--urgent)]">
              {overdueCount}
            </span>
            <span className="text-sm text-[var(--text-muted)]">
              en retard
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-[var(--warning)]">
              {upcomingCount}
            </span>
            <span className="flex items-center gap-1 text-sm text-[var(--text-muted)]">
              <Clock size={14} />
              bientôt
            </span>
          </div>

        </div>

      </div>

      {/* Progression */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">

        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--text-muted)]">
            Progression
          </h3>

          <span className="text-lg font-bold text-[var(--success)]">
            {progress}%
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-[var(--surface-hover)]">
          <div
            className="h-full rounded-full bg-[var(--success)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-[var(--text-muted)]">
          {completedCount} sur {totalCount} terminées
        </p>

      </div>

    </section>
  )
}

export default BoardSummary
