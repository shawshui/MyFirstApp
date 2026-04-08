import React from 'react'
import { CheckSquare, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

interface EmptyStateProps {
  hasFilters?: boolean
}

export const EmptyState: React.FC<EmptyStateProps> = ({ hasFilters = false }) => {
  return (
    <Card className="text-center">
      <CardContent className="py-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          {hasFilters ? (
            <Filter className="h-8 w-8 text-gray-400" />
          ) : (
            <CheckSquare className="h-8 w-8 text-gray-400" />
          )}
        </div>
        <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {hasFilters ? 'No matching tasks' : 'No tasks yet'}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {hasFilters
            ? 'Try adjusting your filters to see more results.'
            : 'Create your first task to get started!'}
        </p>
      </CardContent>
    </Card>
  )
}
