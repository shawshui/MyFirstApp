import { describe, it, expect } from 'vitest'
import { createTask, filterTasks, sortTasks, getTaskStats } from './taskHelpers'

describe('taskHelpers', () => {
  it('creates a task with required fields', () => {
    const task = createTask({
      title: 'Test task',
      priority: 'medium',
      tags: ['work'],
    })

    expect(task.id).toBeDefined()
    expect(typeof task.id).toBe('string')
    expect(task.id.length).toBeGreaterThan(0)
    expect(task.title).toBe('Test task')
    expect(task.priority).toBe('medium')
    expect(task.tags).toEqual(['work'])
    expect(task.completed).toBe(false)
    expect(task.createdAt).toBeDefined()
  })

  it('filters tasks by priority', () => {
    const tasks = [
      createTask({ title: 'High', priority: 'high', tags: [] }),
      createTask({ title: 'Medium', priority: 'medium', tags: [] }),
    ]

    const filtered = filterTasks(tasks, { priority: 'high' })
    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('High')
  })

  it('filters tasks by tag', () => {
    const tasks = [
      createTask({ title: 'Task 1', priority: 'medium', tags: ['work'] }),
      createTask({ title: 'Task 2', priority: 'medium', tags: ['personal'] }),
    ]

    const filtered = filterTasks(tasks, { tag: 'work' })
    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('Task 1')
  })

  it('filters tasks by search query', () => {
    const tasks = [
      createTask({
        title: 'Buy groceries',
        priority: 'medium',
        tags: [],
        description: 'Milk and eggs',
      }),
      createTask({
        title: 'Finish report',
        priority: 'high',
        tags: [],
        description: 'Quarterly report',
      }),
    ]

    const filtered = filterTasks(tasks, { searchQuery: 'groceries' })
    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('Buy groceries')
  })

  it('sorts tasks by priority', () => {
    const tasks = [
      createTask({ title: 'Low', priority: 'low', tags: [] }),
      createTask({ title: 'High', priority: 'high', tags: [] }),
      createTask({ title: 'Medium', priority: 'medium', tags: [] }),
    ]

    const sorted = sortTasks(tasks)
    expect(sorted[0].priority).toBe('high')
    expect(sorted[1].priority).toBe('medium')
    expect(sorted[2].priority).toBe('low')
  })

  it('calculates task statistics', () => {
    const tasks = [
      createTask({ title: 'Task 1', priority: 'high', tags: [] }),
      createTask({ title: 'Task 2', priority: 'medium', tags: [] }),
    ]

    // Mark one task as completed
    tasks[0].completed = true

    const stats = getTaskStats(tasks)
    expect(stats.total).toBe(2)
    expect(stats.completed).toBe(1)
    expect(stats.completionRate).toBe(50)
  })

  it('handles null/undefined tasks in filterTasks', () => {
    // @ts-expect-error testing null case
    expect(filterTasks(null, {})).toEqual([])
    // @ts-expect-error testing undefined case
    expect(filterTasks(undefined, {})).toEqual([])
    expect(filterTasks([], {})).toEqual([])
  })
})
