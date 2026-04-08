import { Task, TaskPriority, TaskFormData, DateRangeFilter, ThemeMode } from './task'
import { FilterState, FilterActions } from './filter'
import React from 'react'

export type {
  Task,
  TaskPriority,
  TaskFormData,
  DateRangeFilter,
  ThemeMode,
  FilterState,
  FilterActions,
}

export interface UIState {
  theme: ThemeMode
  activeView: 'list' | 'grid'
  sidebarOpen: boolean
  modalOpen: boolean
  modalType?: 'add' | 'edit' | 'settings'
  editingTaskId?: string
}

export interface AppState {
  tasks: Task[]
  tags: string[]
  filters: FilterState
  ui: UIState
}

export interface TaskActions {
  addTask: (taskData: TaskFormData) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  deleteTask: (taskId: string) => void
  toggleTaskCompletion: (taskId: string) => void
  clearCompletedTasks: () => void
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
  setTags: React.Dispatch<React.SetStateAction<string[]>>
}
