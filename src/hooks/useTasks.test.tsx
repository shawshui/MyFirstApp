import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTasks } from './useTasks'
import { createTask } from '@/utils/taskHelpers'
import { loadTasks, saveTasks, loadTags, saveTags } from '@/utils/storage'
import { TaskFormData } from '@/types'

// Mock the storage utilities
vi.mock('@/utils/storage', () => ({
  loadTasks: vi.fn(),
  saveTasks: vi.fn(),
  loadTags: vi.fn(),
  saveTags: vi.fn(),
}))

// Mock the taskHelpers
vi.mock('@/utils/taskHelpers', () => ({
  createTask: vi.fn(),
}))

describe('useTasks', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    // Default mock implementations
    ;(loadTasks as Mock).mockReturnValue([])
    ;(loadTags as Mock).mockReturnValue([])
    ;(saveTasks as Mock).mockImplementation(() => {})
    ;(saveTags as Mock).mockImplementation(() => {})
    ;(createTask as Mock).mockImplementation((data: TaskFormData) => ({
      id: 'test-id',
      title: data.title,
      description: data.description || '',
      priority: data.priority || 'medium',
      tags: data.tags || [],
      completed: false,
      createdAt: '2024-01-01T00:00:00.000Z',
      completedAt: undefined,
    }))
  })

  it('loads initial tasks and tags from storage', () => {
    const mockTasks = [
      { id: '1', title: 'Test Task 1', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
    ]
    const mockTags = ['work', 'personal']

    ;(loadTasks as Mock).mockReturnValue(mockTasks)
    ;(loadTags as Mock).mockReturnValue(mockTags)

    const { result } = renderHook(() => useTasks())

    expect(result.current.tasks).toEqual(mockTasks)
    expect(result.current.tags).toEqual(mockTags)
    expect(loadTasks).toHaveBeenCalled()
    expect(loadTags).toHaveBeenCalled()
  })

  it('adds a new task', () => {
    const { result } = renderHook(() => useTasks())

    const taskData = {
      title: 'New Task',
      description: 'Task description',
      priority: 'high' as const,
      tags: ['work', 'urgent'],
    }

    act(() => {
      result.current.addTask(taskData)
    })

    expect(createTask).toHaveBeenCalledWith(taskData)
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].title).toBe('New Task')
    expect(result.current.tags).toEqual(['work', 'urgent'])
  })

  it('updates an existing task', () => {
    const initialTasks = [
      { id: '1', title: 'Task 1', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
      { id: '2', title: 'Task 2', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
    ]

    ;(loadTasks as Mock).mockReturnValue(initialTasks)

    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.updateTask('1', { title: 'Updated Task 1', priority: 'high' })
    })

    expect(result.current.tasks).toHaveLength(2)
    expect(result.current.tasks[0].title).toBe('Updated Task 1')
    expect(result.current.tasks[0].priority).toBe('high')
    expect(result.current.tasks[1].title).toBe('Task 2') // Unchanged
  })

  it('deletes a task', () => {
    const initialTasks = [
      { id: '1', title: 'Task 1', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
      { id: '2', title: 'Task 2', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
    ]

    ;(loadTasks as Mock).mockReturnValue(initialTasks)

    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.deleteTask('1')
    })

    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].id).toBe('2')
  })

  it('toggles task completion', () => {
    const initialTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: false,
        createdAt: '2024-01-01T00:00:00.000Z',
        completedAt: undefined,
      },
    ]

    ;(loadTasks as Mock).mockReturnValue(initialTasks)

    const { result } = renderHook(() => useTasks())

    // Mock Date for consistent testing
    const mockDate = '2024-01-02T00:00:00.000Z'
    vi.useFakeTimers()
    vi.setSystemTime(new Date(mockDate))

    act(() => {
      result.current.toggleTaskCompletion('1')
    })

    expect(result.current.tasks[0].completed).toBe(true)
    expect(result.current.tasks[0].completedAt).toBe(mockDate)

    // Toggle back
    act(() => {
      result.current.toggleTaskCompletion('1')
    })

    expect(result.current.tasks[0].completed).toBe(false)
    expect(result.current.tasks[0].completedAt).toBeUndefined()

    // Restore Date
    vi.useRealTimers()
  })

  it('clears completed tasks', () => {
    const initialTasks = [
      { id: '1', title: 'Task 1', completed: true, createdAt: '2024-01-01T00:00:00.000Z' },
      { id: '2', title: 'Task 2', completed: false, createdAt: '2024-01-01T00:00:00.000Z' },
      { id: '3', title: 'Task 3', completed: true, createdAt: '2024-01-01T00:00:00.000Z' },
    ]

    ;(loadTasks as Mock).mockReturnValue(initialTasks)

    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.clearCompletedTasks()
    })

    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].id).toBe('2')
    expect(result.current.tasks[0].completed).toBe(false)
  })

  it('handles storage errors gracefully', () => {
    // Mock initial load to succeed
    ;(loadTasks as Mock).mockReturnValue([])
    ;(loadTags as Mock).mockReturnValue([])

    // Mock save to fail silently (simulating the real saveTasks error handling)
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    ;(saveTasks as Mock).mockImplementation(() => {
      // The real saveTasks logs to console.error and returns void
      console.error('Failed to save tasks to localStorage: Storage error')
    })

    // Render hook - this should not throw
    expect(() => {
      renderHook(() => useTasks())
    }).not.toThrow()

    // The hook should still work even if storage operations fail
    const { result } = renderHook(() => useTasks())

    // Adding a task should still work (state updates, storage fails silently)
    act(() => {
      result.current.addTask({
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [],
      })
    })

    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].title).toBe('Test Task')

    consoleErrorSpy.mockRestore()
  })

  it('deduplicates tags when adding tasks', () => {
    const initialTags = ['work', 'personal']
    ;(loadTags as Mock).mockReturnValue(initialTags)

    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask({
        title: 'Task 1',
        description: '',
        priority: 'medium',
        tags: ['work', 'urgent'], // 'work' is duplicate
      })
    })

    expect(result.current.tags).toEqual(['work', 'personal', 'urgent'])
  })
})
