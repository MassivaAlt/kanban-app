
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

  const { darkMode, toggleTheme } = useTheme()
  const { tasks, addTask, deleteTask } = useTasks()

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
        {showTaskForm && (
          <div className="mb-6">
            <TaskForm
              onSubmit={handleAddTask}
              onCancel={() => setShowTaskForm(false)}
            />
          </div>
        )}

        {activeView === 'board' && (
          <BoardPage
            tasks={tasks}
            searchTerm={searchTerm}
            onDeleteTask={deleteTask}
          />
        )}

        {activeView === 'calendar' && (
          <CalendarPage tasks={tasks} />
        )}
      </MainLayout>
    </div>
  )
}

export default App
