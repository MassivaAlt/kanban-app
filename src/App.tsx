
import './App.css'



import { useState } from 'react'
import Header from './components/layout/Header'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showAddMessage, setShowAddMessage] = useState(false)

  function handleThemeChange() {
    setDarkMode(!darkMode)
  }

  function handleViewChange(view: 'board' | 'calendar') {
    setActiveView(view)
  }

  function handleAddTask() {
    setShowAddMessage(true)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <main className="min-h-screen bg-[var(--background)] p-5 text-[var(--text)]">

        <Header
          darkMode={darkMode}
          onToggleTheme={handleThemeChange}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onAddTask={handleAddTask}
          activeView={activeView}
          onViewChange={handleViewChange}
        />

        <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">

          {activeView === 'board' ? (
            <h2 className="text-xl font-semibold">
              Tableau Kanban
            </h2>
          ) : (
            <h2 className="text-xl font-semibold">
              Vue Calendrier
            </h2>
          )}

          {searchTerm && (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Recherche : {searchTerm}
            </p>
          )}

          {showAddMessage && (
            <p className="mt-3 text-sm text-[var(--primary)]">
              Le formulaire d'ajout de tâche sera bientôt disponible.
            </p>
          )}

        </section>

      </main>
    </div>
  )
}

export default App
