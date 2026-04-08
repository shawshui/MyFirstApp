import React, { createContext, useContext, ReactNode } from 'react'
import { Task, TaskFormData } from '@/types'
import { useTasks } from '@/hooks/useTasks'

interface TaskContextValue {
  tasks: Task[]
  tags: string[]
  addTask: (taskData: TaskFormData) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  deleteTask: (taskId: string) => void
  toggleTaskCompletion: (taskId: string) => void
  clearCompletedTasks: () => void
  setTasks: (tasks: Task[]) => void
  setTags: (tags: string[]) => void
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined)

export function TaskProvider({ children }: { children: ReactNode }) {
  const taskUtils = useTasks()

  return <TaskContext.Provider value={taskUtils}>{children}</TaskContext.Provider>
}

export function useTaskContext() {
  const context = useContext(TaskContext)
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider')
  }
  return context
}
