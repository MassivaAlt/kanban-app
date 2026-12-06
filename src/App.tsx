
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import TaskForm from './components/tasks/TaskForm'
import BoardPage from './pages/BoardPage'
import CalendarPage from './pages/CalendarPage'
import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'
import type { Task } from './types/task'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const { darkMode, toggleTheme } = useTheme()

  const {
    tasks,
    isLoading,
    error,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  } = useTasks()

  function handleAddTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    addTask(taskData)
    closeTaskForm()
  }

  function handleEditTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    if (!selectedTask) return

    updateTask({
      ...selectedTask,
      ...taskData,
    })

    closeTaskForm()
  }

  function openEditForm(task: Task) {
    setSelectedTask(task)
    setShowTaskForm(true)
  }

  function closeTaskForm() {
    setShowTaskForm(false)
    setSelectedTask(null)
  }

  function handleTaskSubmit(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    if (selectedTask) {
      handleEditTask(taskData)
    } else {
      handleAddTask(taskData)
    }
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <MainLayout
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddTask={() => {
          setSelectedTask(null)
          setShowTaskForm(true)
        }}
        activeView={activeView}
        onViewChange={setActiveView}
      >
        {isLoading ? (
          <div className="flex min-h-64 items-center justify-center">
            <p className="text-sm text-[var(--text-muted)]">
              Chargement des tâches...
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500"
          >
            <p className="font-semibold">
              Impossible de charger les tâches
            </p>
            <p className="mt-1">{error}</p>
            <p className="mt-2">
              Vérifie que le serveur JSON Server est bien démarré.
            </p>
          </div>
        ) : (
          <>
            {showTaskForm && (
              <div className="mb-6">
                <TaskForm
                  key={selectedTask?.id ?? 'new-task'}
                  initialTask={selectedTask ?? undefined}
                  onSubmit={handleTaskSubmit}
                  onCancel={closeTaskForm}
                />
              </div>
            )}

            {activeView === 'board' && (
              <BoardPage
                tasks={tasks}
                searchTerm={searchTerm}
                onDeleteTask={deleteTask}
                onEditTask={openEditForm}
                onStatusChange={updateTaskStatus}
              />
            )}

            {activeView === 'calendar' && (
              <CalendarPage
                tasks={tasks}
                onEditTask={openEditForm}
              />
            )}
          </>
        )}
      </MainLayout>
    </div>
  )
}

export default App
