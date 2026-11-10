
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import BoardSummary from './components/kanban/BoardSummary'
import KanbanBoard from './components/kanban/KanbanBoard'
import TaskForm from './components/tasks/TaskForm'
import { useTasks } from './hooks/useTasks'
import { useTheme } from './hooks/useTheme'
import type { Task } from './types/task'

import {
  getCompletedCount,
  getOverdueCount,
  getUpcomingCount,
  filterTasks,
} from './utils/taskHelpers'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeView, setActiveView] = useState<'board' | 'calendar'>('board')
  const [showTaskForm, setShowTaskForm] = useState(false)

  const { darkMode, toggleTheme } = useTheme()
  const { tasks, addTask, deleteTask } = useTasks()

  const filteredTasks = filterTasks(tasks, searchTerm)

  const completedCount = getCompletedCount(tasks)
  const overdueCount = getOverdueCount(tasks)
  const upcomingCount = getUpcomingCount(tasks)

  function handleEdit(task: Task) {
    console.log('Tâche à modifier :', task)
  }

  function handleAddTask(
    taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ) {
    addTask(taskData)
    setShowTaskForm(false)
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
