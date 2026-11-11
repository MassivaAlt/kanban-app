
import { useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import BoardPage from './pages/BoardPage'
import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'
import type { Task } from './types/task'
import CalendarPage from './pages/CalendarPage'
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
  <CalendarPage tasks={tasks} />
)}
      </MainLayout>
    </div>
  )
}

export default App
