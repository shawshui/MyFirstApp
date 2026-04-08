import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { TaskProvider, useTaskContext } from './TaskContext'
import React from 'react'

describe('TaskContext', () => {
  it('provides task context', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <TaskProvider>{children}</TaskProvider>
    )

    const { result } = renderHook(() => useTaskContext(), { wrapper })

    expect(result.current.tasks).toEqual([])
    expect(result.current.tags).toEqual([])
    expect(typeof result.current.addTask).toBe('function')
    expect(typeof result.current.updateTask).toBe('function')
    expect(typeof result.current.deleteTask).toBe('function')
    expect(typeof result.current.toggleTaskCompletion).toBe('function')
    expect(typeof result.current.clearCompletedTasks).toBe('function')
    expect(typeof result.current.setTasks).toBe('function')
    expect(typeof result.current.setTags).toBe('function')
  })

  it('throws error when used outside TaskProvider', () => {
    // Suppress the expected error in console
    const originalError = console.error
    console.error = vi.fn()

    expect(() => {
      renderHook(() => useTaskContext())
    }).toThrow('useTaskContext must be used within a TaskProvider')

    console.error = originalError
  })
})
