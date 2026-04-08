export type TaskPriority = 'low' | 'medium' | 'high'
export type DateRangeFilter = 'today' | 'upcoming' | 'overdue' | 'all'
export type ThemeMode = 'light' | 'dark' | 'system'

export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: TaskPriority
  tags: string[]
  dueDate?: string // ISO format
  createdAt: string // ISO format
  completedAt?: string // ISO format
}

export interface TaskFormData {
  title: string
  description?: string
  priority: TaskPriority
  tags: string[]
  dueDate?: string
}
