
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import AppRouter from './router/AppRouter'
import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')

  const navigate = useNavigate()

  const { darkMode, toggleTheme } = useTheme()

  const {
    tasks,
    isLoading,
    error,
    actionError,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  } = useTasks()

  return (
    <div className={darkMode ? 'dark' : ''}>
      <MainLayout
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddTask={() => navigate('/new')}
        activeView={activeView}
        onViewChange={(view) => {
          setActiveView(view)
          navigate('/')
        }}
      >
        {actionError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500"
          >
            <p className="font-semibold">
              Une erreur est survenue
            </p>
            <p className="mt-1">{actionError}</p>
          </div>
        )}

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
          <AppRouter
            tasks={tasks}
            searchTerm={searchTerm}
            activeView={activeView}
            onDeleteTask={deleteTask}
            onStatusChange={updateTaskStatus}
            onAddTask={addTask}
            onUpdateTask={updateTask}
          />
        )}
      </MainLayout>
    </div>
  )
}

export default App
