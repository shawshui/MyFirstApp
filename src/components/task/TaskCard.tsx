import React from 'react'
import { Edit2, Trash2, Tag, Calendar, AlertCircle } from 'lucide-react'
import { Task } from '@/types'
import { formatDueDate, isOverdue } from '@/utils/dateUtils'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface TaskCardProps {
  task: Task
  onToggleCompletion: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleCompletion,
  onEdit,
  onDelete,
}) => {
  const priorityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  }

  const priorityLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  }

  const dueDateText = formatDueDate(task.dueDate)
  const isTaskOverdue = isOverdue(task.dueDate) && !task.completed

  return (
    <Card
      className={cn(
        'transition-all hover:shadow-md',
        task.completed && 'opacity-70',
        isTaskOverdue && 'border-l-4 border-l-red-500'
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <Checkbox
                checked={task.completed}
                onChange={() => onToggleCompletion(task.id)}
                aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
              />
              <div className="flex-1">
                <h3
                  className={cn(
                    'text-lg font-medium',
                    task.completed && 'line-through text-gray-500'
                  )}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {task.description}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap gap-2">
                  {/* Priority badge */}
                  <Badge variant="outline" className={priorityColors[task.priority]}>
                    {priorityLabels[task.priority]}
                  </Badge>

                  {/* Tags */}
                  {task.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="flex items-center gap-1">
                      <Tag className="h-3 w-3" />
                      {tag}
                    </Badge>
                  ))}

                  {/* Due date */}
                  {dueDateText && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {dueDateText}
                      {isTaskOverdue && <AlertCircle className="h-3 w-3 text-red-500" />}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-1">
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
              className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
