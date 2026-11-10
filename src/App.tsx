
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import BoardPage from './pages/BoardPage'
import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'
import type { Task } from './types/task'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showTaskForm, setShowTaskForm] = useState(false)

  const { darkMode, toggleTheme } = useTheme()
  const { tasks, addTask, deleteTask } = useTasks()

  function handleAddTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    addTask(taskData)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <MainLayout
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddTask={() => setShowTaskForm(true)}
        activeView={activeView}
        onViewChange={setActiveView}
      >
        {activeView === 'board' && (
          <BoardPage
            tasks={tasks}
            searchTerm={searchTerm}
            showTaskForm={showTaskForm}
            onAddTask={handleAddTask}
            onDeleteTask={deleteTask}
            onCloseTaskForm={() => setShowTaskForm(false)}
          />
        )}

        {activeView === 'calendar' && (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-xl font-semibold">
              Vue Calendrier
            </h2>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              La vue calendrier sera développée prochainement.
            </p>
          </section>
        )}
      </MainLayout>
    </div>
  )
}

export default App
