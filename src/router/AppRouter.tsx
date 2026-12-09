
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import BoardPage from '../pages/BoardPage'
import CalendarPage from '../pages/CalendarPage'
import NewTaskPage from '../pages/NewTaskPage'
import TaskDetailsPage from '../pages/TaskDetailsPage'
import EditTaskPage from '../pages/EditTaskPage'
import type { Task, TaskStatus } from '../types/task'

type AppRouterProps = {
  tasks: Task[]
  searchTerm: string
  activeView: 'board' | 'calendar'
  onDeleteTask: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
  onAddTask: (
    task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
  ) => Promise<boolean>
  onUpdateTask: (task: Task) => Promise<boolean>
}

function AppRouter({
  tasks,
  searchTerm,
  activeView,
  onDeleteTask,
  onStatusChange,
  onAddTask,
  onUpdateTask,
}: AppRouterProps) {
  const navigate = useNavigate()

  function handleEditTask(task: Task) {
    navigate(`/edit/${task.id}`)
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          activeView === 'board' ? (
            <BoardPage
              tasks={tasks}
              searchTerm={searchTerm}
              onDeleteTask={onDeleteTask}
              onEditTask={handleEditTask}
              onStatusChange={onStatusChange}
            />
          ) : (
            <CalendarPage
              tasks={tasks}
              onEditTask={handleEditTask}
            />
          )
        }
      />

      <Route
        path="/new"
        element={<NewTaskPage onAddTask={onAddTask} />}
      />

      <Route
        path="/task/:id"
        element={<TaskDetailsPage tasks={tasks} />}
      />

      <Route
        path="/edit/:id"
        element={
          <EditTaskPage
            tasks={tasks}
            onUpdateTask={onUpdateTask}
          />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter
