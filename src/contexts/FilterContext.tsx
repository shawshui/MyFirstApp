import React, { createContext, useContext, ReactNode } from 'react'
import { FilterState } from '@/types'
import { useFilters } from '@/hooks/useFilters'

interface FilterContextValue {
  filters: FilterState
  setPriority: (priority?: FilterState['priority']) => void
  setTag: (tag?: string) => void
  setDateRange: (dateRange?: FilterState['dateRange']) => void
  setSearchQuery: (searchQuery?: string) => void
  setShowCompleted: (showCompleted: boolean) => void
  clearFilters: () => void
}

const FilterContext = createContext<FilterContextValue | undefined>(undefined)

export function FilterProvider({ children }: { children: ReactNode }) {
  const filterUtils = useFilters()

  return <FilterContext.Provider value={filterUtils}>{children}</FilterContext.Provider>
}

export function useFilterContext() {
  const context = useContext(FilterContext)
  if (context === undefined) {
    throw new Error('useFilterContext must be used within a FilterProvider')
  }
  return context
}
