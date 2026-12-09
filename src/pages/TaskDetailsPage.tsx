
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, CalendarDays, Clock } from 'lucide-react'
import type { Task } from '../types/task'

type TaskDetailsPageProps = {
  tasks: Task[]
}

function TaskDetailsPage({ tasks }: TaskDetailsPageProps) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  // Retrouver la tâche correspondant à l'identifiant de l'URL
  const task = tasks.find((task) => task.id === id)

  // Si aucune tâche ne correspond
  if (!task) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Tâche introuvable
        </h2>

        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Cette tâche n'existe pas ou a été supprimée.
        </p>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-5 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
        >
          Retour au tableau
        </button>
      </div>
    )
  }

  const statusLabels = {
    todo: 'À faire',
    'in-progress': 'En cours',
    done: 'Terminée',
  }

  const priorityLabels = {
    low: 'Basse',
    medium: 'Moyenne',
    high: 'Urgente',
  }

  function formatDate(date?: string) {
    if (!date) return 'Non définie'

    const [year, month, day] = date.split('-')
    return `${day}/${month}/${year}`
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* En-tête */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--primary)]"
        >
          <ArrowLeft size={18} />
          Retour au tableau
        </button>

        <button
          type="button"
          onClick={() => navigate(`/edit/${task.id}`)}
          className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
        >
          <Pencil size={16} />
          Modifier
        </button>
      </div>

      {/* Informations principales */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--text-muted)]">
              Détails de la tâche
            </p>

            <h1 className="mt-2 text-2xl font-bold text-[var(--text)]">
              {task.title}
            </h1>
          </div>

          <span className="rounded-full bg-[var(--surface-hover)] px-3 py-1 text-sm text-[var(--text)]">
            {statusLabels[task.status]}
          </span>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <h2 className="font-semibold text-[var(--text)]">
            Description
          </h2>

          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-muted)]">
            {task.description || 'Aucune description.'}
          </p>
        </div>

        {/* Informations complémentaires */}
        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-[var(--text-muted)]">
              Catégorie
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {task.category}
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--text-muted)]">
              Priorité
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {priorityLabels[task.priority]}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <CalendarDays size={16} />
              Date limite
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {formatDate(task.dueDate)}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <Clock size={16} />
              Horaires
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {task.startTime || '--:--'} à {task.endTime || '--:--'}
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--text-muted)]">
              Créée le
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {formatDate(task.createdAt.slice(0, 10))}
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--text-muted)]">
              Dernière modification
            </p>
            <p className="mt-1 font-medium text-[var(--text)]">
              {formatDate(task.updatedAt.slice(0, 10))}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskDetailsPage
