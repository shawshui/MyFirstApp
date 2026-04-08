import React from 'react'
import { Task } from '@/types'
import { TaskCard } from './TaskCard'
import { EmptyState } from './EmptyState'

interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
  emptyStateMessage?: string
  className?: string
}

export const TaskList = ({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
  emptyStateMessage = 'No tasks found',
  className,
}: TaskListProps) => {
  if (tasks.length === 0) {
    return <EmptyState message={emptyStateMessage} />
  }

  return (
    <div className={className}>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}
