import React from 'react'
import { Task, TaskPriority, DateRangeFilter } from '@/types'
import { filterTasks, sortTasks } from '@/utils/taskHelpers'
import { TaskCard } from './TaskCard'
import { EmptyState } from './EmptyState'

interface TaskListProps {
  tasks: Task[]
  filters: {
    priority?: TaskPriority
    tag?: string
    dateRange?: DateRangeFilter
    searchQuery?: string
    showCompleted?: boolean
  }
  onToggleCompletion: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filters,
  onToggleCompletion,
  onEdit,
  onDelete,
}) => {
  const filteredTasks = filterTasks(tasks, filters)
  const sortedTasks = sortTasks(filteredTasks)

  if (sortedTasks.length === 0) {
    return <EmptyState hasFilters={Object.values(filters).some(Boolean)} />
  }

  return (
    <div className="space-y-4">
      {sortedTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleCompletion={onToggleCompletion}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
