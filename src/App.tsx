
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
      </MainLayout>
    </div>
  )
}

export default App
