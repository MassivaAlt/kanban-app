
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import TaskForm from '../components/tasks/TaskForm'
import type { Task } from '../types/task'

type NewTaskPageProps = {
  onAddTask: (
    task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
  ) => Promise<boolean>
}

function NewTaskPage({ onAddTask }: NewTaskPageProps) {
  const navigate = useNavigate()

  async function handleSubmit(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
  ) {
    const success = await onAddTask(taskData)

    if (success) {
      navigate('/')
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="mb-5 flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--primary)]"
      >
        <ArrowLeft size={18} />
        Retour au tableau
      </button>

      <TaskForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
      />
    </div>
  )
}

export default NewTaskPage
