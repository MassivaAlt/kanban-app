
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import BoardSummary from './components/kanban/BoardSummary'
import KanbanBoard from './components/kanban/KanbanBoard'
import TaskForm from './components/tasks/TaskForm'
import { useTasks } from './hooks/useTasks'
import type { Task } from './types/task'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showTaskForm, setShowTaskForm] = useState(false)

  const { tasks, addTask, deleteTask } = useTasks()

  function handleEdit(task: Task) {
    console.log('Tâche à modifier :', task)
  }

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const completedCount = tasks.filter(
    (task) => task.status === 'done'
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

  function handleAddTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) {
    addTask(taskData)
    setShowTaskForm(false)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <MainLayout
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddTask={() => setShowTaskForm(true)}
        activeView={activeView}
        onViewChange={setActiveView}
      >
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
              onCancel={() => setShowTaskForm(false)}
            />
          </div>
        )}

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
      </MainLayout>
    </div>
  )
}

export default App
