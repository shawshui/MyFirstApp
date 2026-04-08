import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFilters } from './useFilters'
import { FilterState } from '@/types'

describe('useFilters', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('uses empty object as default initial state', () => {
    const { result } = renderHook(() => useFilters())

    expect(result.current.filters).toEqual({})
  })

  it('uses provided initial state', () => {
    const initialState: FilterState = {
      priority: 'high',
      tag: 'work',
      showCompleted: false,
    }

    const { result } = renderHook(() => useFilters(initialState))

    expect(result.current.filters).toEqual(initialState)
  })

  it('sets priority filter', () => {
    const { result } = renderHook(() => useFilters())

    act(() => {
      result.current.setPriority('high')
    })

    expect(result.current.filters.priority).toBe('high')

    act(() => {
      result.current.setPriority(undefined)
    })

    expect(result.current.filters.priority).toBeUndefined()
  })

  it('sets tag filter', () => {
    const { result } = renderHook(() => useFilters())

    act(() => {
      result.current.setTag('work')
    })

    expect(result.current.filters.tag).toBe('work')

    act(() => {
      result.current.setTag(undefined)
    })

    expect(result.current.filters.tag).toBeUndefined()
  })

  it('sets date range filter', () => {
    const { result } = renderHook(() => useFilters())

    act(() => {
      result.current.setDateRange('today')
    })

    expect(result.current.filters.dateRange).toBe('today')

    act(() => {
      result.current.setDateRange(undefined)
    })

    expect(result.current.filters.dateRange).toBeUndefined()
  })

  it('sets search query', () => {
    const { result } = renderHook(() => useFilters())

    act(() => {
      result.current.setSearchQuery('important')
    })

    expect(result.current.filters.searchQuery).toBe('important')

    act(() => {
      result.current.setSearchQuery(undefined)
    })

    expect(result.current.filters.searchQuery).toBeUndefined()
  })

  it('sets show completed filter', () => {
    const { result } = renderHook(() => useFilters())

    act(() => {
      result.current.setShowCompleted(true)
    })

    expect(result.current.filters.showCompleted).toBe(true)

    act(() => {
      result.current.setShowCompleted(false)
    })

    expect(result.current.filters.showCompleted).toBe(false)
  })

  it('clears all filters to empty object regardless of initial state', () => {
    const initialState: FilterState = {
      priority: 'medium',
      showCompleted: true,
    }

    const { result } = renderHook(() => useFilters(initialState))

    // Set some additional filters
    act(() => {
      result.current.setPriority('high')
      result.current.setTag('work')
      result.current.setSearchQuery('test')
    })

    expect(result.current.filters).toEqual({
      priority: 'high',
      tag: 'work',
      searchQuery: 'test',
      showCompleted: true, // From initial state
    })

    // Clear filters - should reset to empty object, not initialState
    act(() => {
      result.current.clearFilters()
    })

    expect(result.current.filters).toEqual({})
  })

  it('maintains other filters when setting one', () => {
    const { result } = renderHook(() => useFilters())

    // Set multiple filters
    act(() => {
      result.current.setPriority('high')
      result.current.setTag('work')
      result.current.setShowCompleted(false)
    })

    expect(result.current.filters).toEqual({
      priority: 'high',
      tag: 'work',
      showCompleted: false,
    })

    // Update just the priority
    act(() => {
      result.current.setPriority('low')
    })

    expect(result.current.filters).toEqual({
      priority: 'low',
      tag: 'work',
      showCompleted: false,
    })
  })

  it('handles functional updates correctly', () => {
    const { result } = renderHook(() => useFilters({ priority: 'medium' }))

    // This test ensures that the setters properly merge with previous state
    act(() => {
      result.current.setPriority('high')
      result.current.setTag('work')
    })

    expect(result.current.filters).toEqual({
      priority: 'high',
      tag: 'work',
    })

    // Clear priority but keep tag
    act(() => {
      result.current.setPriority(undefined)
    })

    expect(result.current.filters).toEqual({
      priority: undefined,
      tag: 'work',
    })
  })

  it('resets to empty object when no initial state provided', () => {
    const { result } = renderHook(() => useFilters())

    // Set some filters
    act(() => {
      result.current.setPriority('high')
      result.current.setTag('work')
    })

    expect(result.current.filters).toEqual({
      priority: 'high',
      tag: 'work',
    })

    // Clear filters
    act(() => {
      result.current.clearFilters()
    })

    expect(result.current.filters).toEqual({})
  })
})
