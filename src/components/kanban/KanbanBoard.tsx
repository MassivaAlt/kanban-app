
import { DndContext, type DragEndEvent } from '@dnd-kit/core'
import type { Task, TaskStatus } from '../../types/task'
import KanbanColumn from './KanbanColumn'

type StatusFilter = 'all' | TaskStatus

type KanbanBoardProps = {
  tasks: Task[]
  selectedStatus: StatusFilter
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

function KanbanBoard({
  tasks,
  selectedStatus,
  onEdit,
  onDelete,
  onStatusChange,
}: KanbanBoardProps) {
  const todoTasks = tasks.filter((task) => task.status === 'todo')

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'in-progress'
  )

  const doneTasks = tasks.filter((task) => task.status === 'done')

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over) return

    const taskId = String(active.id)
    const newStatus = over.id as TaskStatus

    onStatusChange(taskId, newStatus)
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div
        className={`grid grid-cols-1 gap-5 ${
          selectedStatus === 'all' ? 'md:grid-cols-3' : 'md:grid-cols-1'
        }`}
      >
        {(selectedStatus === 'all' || selectedStatus === 'todo') && (
          <KanbanColumn
            status="todo"
            tasks={todoTasks}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}

        {(selectedStatus === 'all' || selectedStatus === 'in-progress') && (
          <KanbanColumn
            status="in-progress"
            tasks={inProgressTasks}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}

        {(selectedStatus === 'all' || selectedStatus === 'done') && (
          <KanbanColumn
            status="done"
            tasks={doneTasks}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </div>
    </DndContext>
  )
}

export default KanbanBoard
