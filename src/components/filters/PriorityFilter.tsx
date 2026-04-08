import React from 'react'
import { TaskPriority } from '@/types'
import { cn } from '@/utils/cn'

interface PriorityFilterProps {
  selectedPriority?: TaskPriority
  onPriorityChange: (priority?: TaskPriority) => void
}

export const PriorityFilter: React.FC<PriorityFilterProps> = React.memo(
  ({ selectedPriority, onPriorityChange }) => {
    const priorities: { value: TaskPriority; label: string; color: string }[] = [
      { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
      { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
      { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    ]

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority</span>
          {selectedPriority && (
            <button
              type="button"
              onClick={() => onPriorityChange(undefined)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
              aria-label="Clear priority filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {priorities.map((priority) => (
            <button
              key={priority.value}
              type="button"
              onClick={() =>
                onPriorityChange(selectedPriority === priority.value ? undefined : priority.value)
              }
              className={cn(
                'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                selectedPriority === priority.value
                  ? `${priority.color}`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
              aria-label={`${selectedPriority === priority.value ? 'Deselect' : 'Select'} ${priority.label.toLowerCase()} priority`}
            >
              {priority.label}
            </button>
          ))}
        </div>
      </div>
    )
  }
)
