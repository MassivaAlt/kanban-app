
import type { Task } from '../../types/task'
import KanbanColumn from './KanbanColumn'

type KanbanBoardProps = {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
}: KanbanBoardProps) {

  const todoTasks = tasks.filter(
    (task) => task.status === 'todo'
  )

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'in-progress'
  )

  const doneTasks = tasks.filter(
    (task) => task.status === 'done'
  )

  
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

      <KanbanColumn
        status="todo"
        tasks={todoTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <KanbanColumn
        status="in-progress"
        tasks={inProgressTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <KanbanColumn
        status="done"
        tasks={doneTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />

    </div>
  )
}

export default KanbanBoard
