import { TaskPriority, DateRangeFilter } from './task'

export interface FilterState {
  priority?: TaskPriority
  tag?: string
  dateRange?: DateRangeFilter
  searchQuery?: string
  showCompleted?: boolean
}

export interface FilterActions {
  setPriority: (priority?: TaskPriority) => void
  setTag: (tag?: string) => void
  setDateRange: (dateRange?: DateRangeFilter) => void
  setSearchQuery: (searchQuery?: string) => void
  setShowCompleted: (showCompleted: boolean) => void
  clearFilters: () => void
}
