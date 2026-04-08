import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  loadTasks,
  saveTasks,
  loadTags,
  saveTags,
  loadSettings,
  saveSettings,
  clearStorage,
  STORAGE_KEYS,
} from './storage'
import { Task } from '@/types'

describe('storage', () => {
  let mockLocalStorage: { [key: string]: string }
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    mockLocalStorage = {}
    // Mock console.error to avoid test noise
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    // Mock localStorage
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key: string) => mockLocalStorage[key] || null),
      setItem: vi.fn((key: string, value: string) => {
        mockLocalStorage[key] = value
      }),
      removeItem: vi.fn((key: string) => {
        delete mockLocalStorage[key]
      }),
      clear: vi.fn(() => {
        mockLocalStorage = {}
      }),
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    consoleErrorSpy.mockRestore()
  })

  describe('STORAGE_KEYS', () => {
    it('should export STORAGE_KEYS constant', () => {
      expect(STORAGE_KEYS).toBeDefined()
      expect(STORAGE_KEYS.TASKS).toBe('taskflow_tasks_v1')
      expect(STORAGE_KEYS.TAGS).toBe('taskflow_tags_v1')
      expect(STORAGE_KEYS.SETTINGS).toBe('taskflow_settings_v1')
    })
  })

  describe('loadTasks', () => {
    it('returns empty array when no tasks in storage', () => {
      expect(loadTasks()).toEqual([])
    })

    it('returns parsed tasks from storage', () => {
      const tasks: Task[] = [
        {
          id: '1',
          title: 'Test Task',
          description: 'Test Description',
          completed: false,
          priority: 'medium',
          tags: ['work'],
          dueDate: '2024-01-20T12:00:00Z',
          createdAt: '2024-01-15T12:00:00Z',
        },
      ]

      mockLocalStorage[STORAGE_KEYS.TASKS] = JSON.stringify(tasks)
      expect(loadTasks()).toEqual(tasks)
    })

    it('returns empty array on parse error', () => {
      mockLocalStorage[STORAGE_KEYS.TASKS] = 'invalid json'
      expect(loadTasks()).toEqual([])
      expect(console.error).toHaveBeenCalledWith(
        'Failed to load tasks from localStorage:',
        expect.any(Error)
      )
    })
  })

  describe('saveTasks', () => {
    it('saves tasks to localStorage', () => {
      const tasks: Task[] = [
        {
          id: '1',
          title: 'Test Task',
          description: 'Test Description',
          completed: false,
          priority: 'medium',
          tags: ['work'],
          dueDate: '2024-01-20T12:00:00Z',
          createdAt: '2024-01-15T12:00:00Z',
        },
      ]

      saveTasks(tasks)
      expect(localStorage.setItem).toHaveBeenCalledWith(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
    })

    it('handles save errors gracefully', () => {
      vi.mocked(localStorage.setItem).mockImplementationOnce(() => {
        throw new Error('Storage full')
      })

      const tasks: Task[] = []
      expect(() => saveTasks(tasks)).not.toThrow()
      expect(console.error).toHaveBeenCalledWith(
        'Failed to save tasks to localStorage:',
        expect.any(Error)
      )
    })
  })

  describe('loadTags', () => {
    it('returns empty array when no tags in storage', () => {
      expect(loadTags()).toEqual([])
    })

    it('returns parsed tags from storage', () => {
      const tags = ['work', 'personal', 'urgent']
      mockLocalStorage[STORAGE_KEYS.TAGS] = JSON.stringify(tags)
      expect(loadTags()).toEqual(tags)
    })
  })

  describe('saveTags', () => {
    it('saves tags to localStorage', () => {
      const tags = ['work', 'personal']
      saveTags(tags)
      expect(localStorage.setItem).toHaveBeenCalledWith(STORAGE_KEYS.TAGS, JSON.stringify(tags))
    })
  })

  describe('loadSettings', () => {
    it('returns default settings when no settings in storage', () => {
      expect(loadSettings()).toEqual({
        theme: 'system',
        showCompleted: true,
      })
    })

    it('returns parsed settings from storage', () => {
      const settings = { theme: 'dark', showCompleted: false }
      mockLocalStorage[STORAGE_KEYS.SETTINGS] = JSON.stringify(settings)
      expect(loadSettings()).toEqual(settings)
    })
  })

  describe('saveSettings', () => {
    it('saves settings to localStorage', () => {
      const settings = { theme: 'light', showCompleted: true }
      saveSettings(settings)
      expect(localStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify(settings)
      )
    })
  })

  describe('clearStorage', () => {
    it('clears all storage keys', () => {
      // Set up some data
      mockLocalStorage[STORAGE_KEYS.TASKS] = '[]'
      mockLocalStorage[STORAGE_KEYS.TAGS] = '[]'
      mockLocalStorage[STORAGE_KEYS.SETTINGS] = '{}'

      clearStorage()

      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.TASKS)
      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.TAGS)
      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.SETTINGS)
    })
  })
})
