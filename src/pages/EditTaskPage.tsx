
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import TaskForm from '../components/tasks/TaskForm'
import type { Task } from '../types/task'

type EditTaskPageProps = {
  tasks: Task[]
  onUpdateTask: (
    task: Task,
  ) => Promise<boolean>
}

function EditTaskPage({ tasks, onUpdateTask }: EditTaskPageProps) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const task = tasks.find((task) => task.id === id)

  if (!task) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Tâche introuvable
        </h2>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-5 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm text-white"
        >
          Retour au tableau
        </button>
      </div>
    )
  }

  const taskToEdit: Task = task

  async function handleSubmit(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
  ) {
    const success = await onUpdateTask({
      ...taskToEdit,
      ...taskData,
    })

    if (success) {
      navigate('/')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => navigate(`/task/${task.id}`)}
        className="mb-5 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--primary)]"
      >
        <ArrowLeft size={18} />
        Retour aux détails
      </button>

      <TaskForm
        key={task.id}
        initialTask={task}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/task/${task.id}`)}
      />
    </div>
  )
}

export default EditTaskPage
