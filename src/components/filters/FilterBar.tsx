import React from 'react'
import { Filter, Search, Calendar, CheckSquare, X } from 'lucide-react'
import { DateRangeFilter, TaskPriority } from '@/types'
import { PriorityFilter } from './PriorityFilter'
import { TagFilter } from './TagFilter'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'

const dateRangeOptions: { value: DateRangeFilter; label: string; icon: React.ReactNode }[] = [
  { value: 'today', label: 'Today', icon: <Calendar className="h-4 w-4" /> },
  { value: 'upcoming', label: 'Upcoming', icon: <Calendar className="h-4 w-4" /> },
  { value: 'overdue', label: 'Overdue', icon: <Calendar className="h-4 w-4" /> },
]

interface FilterBarProps {
  filters: {
    priority?: TaskPriority
    tag?: string
    dateRange?: DateRangeFilter
    searchQuery?: string
    showCompleted?: boolean
  }
  tags: string[]
  onPriorityChange: (priority?: TaskPriority) => void
  onTagChange: (tag?: string) => void
  onDateRangeChange: (dateRange?: DateRangeFilter) => void
  onSearchChange: (searchQuery?: string) => void
  onShowCompletedChange: (showCompleted: boolean) => void
  onClearFilters: () => void
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  tags,
  onPriorityChange,
  onTagChange,
  onDateRangeChange,
  onSearchChange,
  onShowCompletedChange,
  onClearFilters,
}) => {
  const hasActiveFilters =
    filters.priority ||
    filters.tag ||
    filters.dateRange ||
    filters.searchQuery ||
    filters.showCompleted === false

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Filters</h3>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="mr-1 h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search tasks..."
            value={filters.searchQuery || ''}
            onChange={(e) => onSearchChange(e.target.value || undefined)}
            className="pl-10"
            aria-label="Search tasks"
          />
        </div>
      </div>

      {/* Priority filter */}
      <PriorityFilter selectedPriority={filters.priority} onPriorityChange={onPriorityChange} />

      {/* Tag filter */}
      <TagFilter tags={tags} selectedTag={filters.tag} onTagChange={onTagChange} />

      {/* Date range filter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range</span>
          {filters.dateRange && (
            <button
              type="button"
              onClick={() => onDateRangeChange(undefined)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
              aria-label="Clear date range filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {dateRangeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                onDateRangeChange(filters.dateRange === option.value ? undefined : option.value)
              }
              className={cn(
                'flex items-center gap-2 rounded-lg border px-4 py-2',
                filters.dateRange === option.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
              aria-label={`${filters.dateRange === option.value ? 'Remove' : 'Filter by'} ${option.label.toLowerCase()} tasks`}
            >
              {option.icon}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Show completed toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Show Completed
          </span>
        </div>
        <button
          type="button"
          onClick={() => onShowCompletedChange(!filters.showCompleted)}
          className={cn(
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
            filters.showCompleted !== false ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
          )}
          role="switch"
          aria-checked={filters.showCompleted !== false}
          aria-label={
            filters.showCompleted !== false ? 'Hide completed tasks' : 'Show completed tasks'
          }
        >
          <span
            className={cn(
              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
              filters.showCompleted !== false ? 'translate-x-6' : 'translate-x-1'
            )}
          />
        </button>
      </div>

      {/* Active filters summary */}
      {hasActiveFilters && (
        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <h4 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Active Filters
          </h4>
          <div className="flex flex-wrap gap-2">
            {filters.priority && (
              <Badge variant="default">
                Priority: {filters.priority}
                <button
                  type="button"
                  onClick={() => onPriorityChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.priority} priority filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.tag && (
              <Badge variant="default">
                Tag: {filters.tag}
                <button
                  type="button"
                  onClick={() => onTagChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.tag} tag filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.dateRange && (
              <Badge variant="default">
                Date: {filters.dateRange}
                <button
                  type="button"
                  onClick={() => onDateRangeChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.dateRange} date range filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.searchQuery && (
              <Badge variant="default">
                Search: {filters.searchQuery}
                <button
                  type="button"
                  onClick={() => onSearchChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label="Remove search filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.showCompleted === false && (
              <Badge variant="default">
                Hide Completed
                <button
                  type="button"
                  onClick={() => onShowCompletedChange(true)}
                  className="ml-1 hover:text-red-600"
                  aria-label="Show completed tasks"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
