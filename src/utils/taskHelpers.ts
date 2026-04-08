import { Task, TaskPriority, DateRangeFilter } from '@/types'
import { isToday, isPast, isFuture, parseISO } from 'date-fns'
import { nanoid } from 'nanoid'

export const createTask = (taskData: {
  title: string
  description?: string
  priority: TaskPriority
  tags: string[]
  dueDate?: string
}): Task => {
  const now = new Date().toISOString()
  return {
    id: nanoid(),
    title: taskData.title,
    description: taskData.description,
    completed: false,
    priority: taskData.priority,
    tags: taskData.tags,
    dueDate: taskData.dueDate,
    createdAt: now,
  }
}

export const filterTasks = (
  tasks: Task[],
  filters: {
    priority?: TaskPriority
    tag?: string
    dateRange?: DateRangeFilter
    searchQuery?: string
    showCompleted?: boolean
  }
): Task[] => {
  if (!tasks) return []

  return tasks.filter((task) => {
    // Filter by completion
    if (filters.showCompleted === false && task.completed) return false

    // Filter by priority
    if (filters.priority && task.priority !== filters.priority) return false

    // Filter by tag
    if (filters.tag && !task.tags.includes(filters.tag)) return false

    // Filter by date range
    if (filters.dateRange && task.dueDate) {
      const dueDate = parseISO(task.dueDate)
      switch (filters.dateRange) {
        case 'today':
          if (!isToday(dueDate)) return false
          break
        case 'upcoming':
          if (!isFuture(dueDate)) return false
          break
        case 'overdue':
          if (!isPast(dueDate) || task.completed) return false
          break
      }
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      if (
        !task.title.toLowerCase().includes(query) &&
        !(task.description?.toLowerCase().includes(query) ?? false)
      ) {
        return false
      }
    }

    return true
  })
}

export const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // Sort by priority (high > medium > low)
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    }

    // Then by due date (earlier first)
    if (a.dueDate && b.dueDate) {
      return parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime()
    }
    if (a.dueDate && !b.dueDate) return -1
    if (!a.dueDate && b.dueDate) return 1

    // Then by creation date (newer first)
    return parseISO(b.createdAt).getTime() - parseISO(a.createdAt).getTime()
  })
}

export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const overdue = tasks.filter(
    (t) => t.dueDate && isPast(parseISO(t.dueDate)) && !t.completed
  ).length
  const today = tasks.filter((t) => t.dueDate && isToday(parseISO(t.dueDate))).length

  return {
    total,
    completed,
    overdue,
    today,
    completionRate: total > 0 ? (completed / total) * 100 : 0,
  }
}
