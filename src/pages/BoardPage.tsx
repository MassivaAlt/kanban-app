
import BoardSummary from '../components/kanban/BoardSummary'
import KanbanBoard from '../components/kanban/KanbanBoard'
import TaskForm from '../components/tasks/TaskForm'
import type { Task } from '../types/task'
import {
  getCompletedCount,
  getOverdueCount,
  getUpcomingCount,
  filterTasks,
} from '../utils/taskHelpers'

type BoardPageProps = {
  tasks: Task[]
  searchTerm: string
  showTaskForm: boolean
  onAddTask: (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  onDeleteTask: (id: string) => void
  onCloseTaskForm: () => void
}

function BoardPage({
  tasks,
  searchTerm,
  showTaskForm,
  onAddTask,
  onDeleteTask,
  onCloseTaskForm,
}: BoardPageProps) {

  const filteredTasks = filterTasks(tasks, searchTerm)

  const completedCount = getCompletedCount(tasks)
  const overdueCount = getOverdueCount(tasks)
  const upcomingCount = getUpcomingCount(tasks)

  function handleAddTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    onAddTask(taskData)
    onCloseTaskForm()
  }

  function handleEdit(task: Task) {
    console.log('Tâche à modifier :', task)
  }

  return (
    <div>
      <BoardSummary
        overdueCount={overdueCount}
        upcomingCount={upcomingCount}
        completedCount={completedCount}
        totalCount={tasks.length}
      />

      {showTaskForm && (
        <div className="mb-6 mt-6">
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={onCloseTaskForm}
          />
        </div>
      )}

      <div className="mt-6">
        <KanbanBoard
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={onDeleteTask}
        />
      </div>
    </div>
  )
}

export default BoardPage
