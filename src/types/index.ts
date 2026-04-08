export type Priority = 'low' | 'medium' | 'high'
export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  priority: Priority
  status: TaskStatus
  dueDate?: Date
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface FilterOptions {
  status?: TaskStatus
  priority?: Priority
  tags?: string[]
  search?: string
}
