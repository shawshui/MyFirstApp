import React from 'react'
import { Check, Edit2, Trash2, Tag, Calendar, AlertCircle } from 'lucide-react'
import { Task } from '@/types'
import { cn } from '@/utils/cn'
import { formatDueDate, isOverdue } from '@/utils/dateUtils'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'

interface TaskCardProps {
  task: Task
  onToggleComplete: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
  className?: string
}

export const TaskCard = React.forwardRef<HTMLDivElement, TaskCardProps>(
  ({ task, onToggleComplete, onEdit, onDelete, className }, ref) => {
    const priorityColors = {
      high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    }

    const isTaskOverdue = isOverdue(task.dueDate) && !task.completed
    const formattedDueDate = formatDueDate(task.dueDate)

    return (
      <div
        ref={ref}
        className={cn(
          'group relative rounded-lg border bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800',
          task.completed && 'opacity-60',
          className
        )}
      >
        <div className="flex items-start gap-3">
          <Checkbox
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="mt-0.5"
            aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3
                  className={cn(
                    'text-lg font-semibold text-gray-900 dark:text-gray-100',
                    task.completed && 'line-through text-gray-500 dark:text-gray-400'
                  )}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                    {task.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(task.id)}
                  aria-label="Edit task"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(task.id)}
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge className={cn(priorityColors[task.priority], 'font-medium')}>
                {task.priority}
              </Badge>

              {task.tags.length > 0 && (
                <div className="flex items-center gap-1">
                  <Tag className="h-3 w-3 text-gray-400" />
                  {task.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {task.tags.length > 2 && (
                    <span className="text-xs text-gray-500">+{task.tags.length - 2}</span>
                  )}
                </div>
              )}

              {task.dueDate && (
                <div className="flex items-center gap-1 text-sm">
                  <Calendar className="h-3 w-3 text-gray-400" />
                  <span
                    className={cn(
                      'text-gray-600 dark:text-gray-300',
                      isTaskOverdue && 'font-semibold text-red-600 dark:text-red-400'
                    )}
                  >
                    {formattedDueDate}
                    {isTaskOverdue && ' • Overdue'}
                  </span>
                </div>
              )}

              {isTaskOverdue && (
                <div className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400">
                  <AlertCircle className="h-3 w-3" />
                  <span>Overdue</span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
              {task.completedAt && (
                <span className="flex items-center gap-1">
                  <Check className="h-3 w-3" />
                  Completed {new Date(task.completedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
)

TaskCard.displayName = 'TaskCard'
