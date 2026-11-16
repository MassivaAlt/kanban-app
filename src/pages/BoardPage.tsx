
import BoardSummary from '../components/dashboard/BoardSummary'
import KanbanBoard from '../components/kanban/KanbanBoard'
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
  onDeleteTask: (id: string) => void
  onEditTask: (task: Task) => void
}

function BoardPage({
  tasks,
  searchTerm,
  onDeleteTask,
  onEditTask,
}: BoardPageProps) {
  const filteredTasks = filterTasks(tasks, searchTerm)

  const completedCount = getCompletedCount(tasks)
  const overdueCount = getOverdueCount(tasks)
  const upcomingCount = getUpcomingCount(tasks)

  function handleEdit(task: Task) {
    onEditTask(task)
  }

  return (
    <div>
      <BoardSummary
        overdueCount={overdueCount}
        upcomingCount={upcomingCount}
        completedCount={completedCount}
        totalCount={tasks.length}
      />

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
