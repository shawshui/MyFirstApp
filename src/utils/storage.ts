import { Task } from '@/types'

export const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  TAGS: 'taskflow_tags_v1',
  SETTINGS: 'taskflow_settings_v1',
} as const

export const loadTasks = (): Task[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error)
    return []
  }
}

export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error)
  }
}

export const loadTags = (): string[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TAGS)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Failed to load tags from localStorage:', error)
    return []
  }
}

export const saveTags = (tags: string[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TAGS, JSON.stringify(tags))
  } catch (error) {
    console.error('Failed to save tags to localStorage:', error)
  }
}

export const loadSettings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    return data ? JSON.parse(data) : { theme: 'system', showCompleted: true }
  } catch (error) {
    console.error('Failed to load settings from localStorage:', error)
    return { theme: 'system', showCompleted: true }
  }
}

export const saveSettings = (settings: { theme: string; showCompleted: boolean }): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error)
  }
}

export const clearStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.TASKS)
    localStorage.removeItem(STORAGE_KEYS.TAGS)
    localStorage.removeItem(STORAGE_KEYS.SETTINGS)
  } catch (error) {
    console.error('Failed to clear storage:', error)
  }
}
