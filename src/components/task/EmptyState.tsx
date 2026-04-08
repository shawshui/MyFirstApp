import React from 'react'
import { CheckSquare, Filter } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface EmptyStateProps {
  message: string
  showAction?: boolean
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState = ({
  message,
  showAction = false,
  actionLabel = 'Create your first task',
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-8 text-center dark:border-gray-600">
      <div className="rounded-full bg-gray-100 p-4 dark:bg-gray-800">
        <CheckSquare className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-gray-100">{message}</h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        {message.includes('filter') || message.includes('search')
          ? 'Try adjusting your filters or search terms'
          : 'Get started by creating a new task'}
      </p>
      {showAction && onAction && (
        <Button className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
      {message.includes('filter') && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <Filter className="h-4 w-4" />
          <span>No tasks match your current filters</span>
        </div>
      )}
    </div>
  )
}
