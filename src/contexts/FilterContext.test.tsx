import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { FilterProvider, useFilterContext } from './FilterContext'
import React from 'react'

describe('FilterContext', () => {
  it('provides filter context', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <FilterProvider>{children}</FilterProvider>
    )

    const { result } = renderHook(() => useFilterContext(), { wrapper })

    expect(result.current.filters).toEqual({})
    expect(typeof result.current.setPriority).toBe('function')
    expect(typeof result.current.setTag).toBe('function')
    expect(typeof result.current.setDateRange).toBe('function')
    expect(typeof result.current.setSearchQuery).toBe('function')
    expect(typeof result.current.setShowCompleted).toBe('function')
    expect(typeof result.current.clearFilters).toBe('function')
  })

  it('throws error when used outside FilterProvider', () => {
    // Suppress the expected error in console
    const originalError = console.error
    console.error = vi.fn()

    expect(() => {
      renderHook(() => useFilterContext())
    }).toThrow('useFilterContext must be used within a FilterProvider')

    console.error = originalError
  })
})
