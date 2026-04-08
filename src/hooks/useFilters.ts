import { useState, useCallback } from 'react'
import { FilterState } from '@/types'

export function useFilters(initialState: FilterState = {}) {
  const [filters, setFilters] = useState<FilterState>(initialState)

  const setPriority = useCallback((priority?: FilterState['priority']) => {
    setFilters((prev) => ({ ...prev, priority }))
  }, [])

  const setTag = useCallback((tag?: string) => {
    setFilters((prev) => ({ ...prev, tag }))
  }, [])

  const setDateRange = useCallback((dateRange?: FilterState['dateRange']) => {
    setFilters((prev) => ({ ...prev, dateRange }))
  }, [])

  const setSearchQuery = useCallback((searchQuery?: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }))
  }, [])

  const setShowCompleted = useCallback((showCompleted: boolean) => {
    setFilters((prev) => ({ ...prev, showCompleted }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    filters,
    setPriority,
    setTag,
    setDateRange,
    setSearchQuery,
    setShowCompleted,
    clearFilters,
  }
}
