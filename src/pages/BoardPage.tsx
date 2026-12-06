
import { useState } from 'react'

import BoardSummary from '../components/dashboard/BoardSummary'
import KanbanBoard from '../components/kanban/KanbanBoard'
import type { Task, TaskStatus } from '../types/task'

import {
  getCompletedCount,
  getOverdueCount,
  getUpcomingCount,
  filterTasks,
} from '../utils/taskHelpers'

type StatusFilter = 'all' | TaskStatus

type BoardPageProps = {
  tasks: Task[]
  searchTerm: string
  onDeleteTask: (id: string) => void
  onEditTask: (task: Task) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

function BoardPage({
  tasks,
  searchTerm,
  onDeleteTask,
  onEditTask,
  onStatusChange,
}: BoardPageProps) {
  const [selectedStatus, setSelectedStatus] =
    useState<StatusFilter>('all')

  // Première étape : filtrer par mot-clé
  const keywordFilteredTasks = filterTasks(tasks, searchTerm)

  // Deuxième étape : filtrer par statut
  const filteredTasks = keywordFilteredTasks.filter((task) => {
    return selectedStatus === 'all' || task.status === selectedStatus
  })

  const completedCount = getCompletedCount(tasks)
  const overdueCount = getOverdueCount(tasks)
  const upcomingCount = getUpcomingCount(tasks)

  return (
    <div>
      <BoardSummary
        overdueCount={overdueCount}
        upcomingCount={upcomingCount}
        completedCount={completedCount}
        totalCount={tasks.length}
      />

      <div className="mt-6 mb-4 flex flex-wrap items-center gap-3">
        <label htmlFor="status-filter" className="text-sm font-medium">
          Filtrer par statut :
        </label>

        <select
          id="status-filter"
          value={selectedStatus}
          onChange={(event) =>
            setSelectedStatus(event.target.value as StatusFilter)
          }
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        >
          <option value="all">Toutes les tâches</option>
          <option value="todo">À faire</option>
          <option value="in-progress">En cours</option>
          <option value="done">Terminées</option>
        </select>
      </div>

      <div className="mt-6
      ">
        <KanbanBoard
          tasks={filteredTasks}
          selectedStatus={selectedStatus}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onStatusChange={onStatusChange}
        />
      </div>
    </div>
  )
}

export default BoardPage
