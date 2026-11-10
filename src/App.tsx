
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import BoardSummary from './components/kanban/BoardSummary'
import KanbanBoard from './components/kanban/KanbanBoard'
import { useTasks } from './hooks/useTasks'
import type { Task } from './types/task'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showAddMessage, setShowAddMessage] = useState(false)

  const { tasks, deleteTask } = useTasks()

  function handleEdit(task: Task) {
    console.log('Tâche à modifier :', task)
  }

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const completedCount = tasks.filter(
    (task: Task) => task.status === 'done'
  ).length

  const overdueCount = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < new Date().toISOString().split('T')[0] &&
      task.status !== 'done'
  ).length

  const upcomingCount = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate >= new Date().toISOString().split('T')[0] &&
      task.status !== 'done'
  ).length

  return (
    <div className={darkMode ? 'dark' : ''}>
      <MainLayout
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddTask={() => setShowAddMessage(true)}
        activeView={activeView}
        onViewChange={setActiveView}
      >
        <BoardSummary
          overdueCount={overdueCount}
          upcomingCount={upcomingCount}
          completedCount={completedCount}
          totalCount={tasks.length}
        />

        {activeView === 'board' && (
          <div className="mt-6">
            <KanbanBoard
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={deleteTask}
            />
          </div>
        )}

        {activeView === 'calendar' && (
          <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-xl font-semibold">
              Vue Calendrier
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              La vue calendrier sera développée prochainement.
            </p>
          </section>
        )}

        {showAddMessage && (
          <p className="mt-4 text-sm text-[var(--primary)]">
            Le formulaire d'ajout sera bientôt disponible.
          </p>
        )}
      </MainLayout>
    </div>
  )
}

export default App
