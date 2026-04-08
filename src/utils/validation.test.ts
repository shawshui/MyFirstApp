import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { validateTask, validateTag } from './validation'
import { TaskFormData } from '@/types'

describe('validation', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // Set to a fixed date for consistent tests
    vi.setSystemTime(new Date('2024-01-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('validateTask', () => {
    it('returns valid for correct task data', () => {
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: 'Test Description',
        priority: 'medium',
        tags: ['work'],
        dueDate: '2024-01-20',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('returns error for empty title', () => {
      const taskData: TaskFormData = {
        title: '',
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: '',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.title).toBe('Title is required')
    })

    it('returns error for title too long', () => {
      const longTitle = 'a'.repeat(201)
      const taskData: TaskFormData = {
        title: longTitle,
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: '',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.title).toBe('Title must be less than 200 characters')
    })

    it('returns error for description too long', () => {
      const longDescription = 'a'.repeat(1001)
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: longDescription,
        priority: 'medium',
        tags: [],
        dueDate: '',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.description).toBe('Description must be less than 1000 characters')
    })

    it('returns error for too many tags', () => {
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: ['tag1', 'tag2', 'tag3', 'tag4', 'tag5', 'tag6'],
        dueDate: '',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.tags).toBe('Maximum 5 tags allowed')
    })

    it('returns error for tag too long', () => {
      const longTag = 'a'.repeat(21)
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [longTag],
        dueDate: '',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.tags).toBe('Each tag must be less than 20 characters')
    })

    it('returns error for invalid date format', () => {
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: 'invalid-date',
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.dueDate).toBe('Invalid date format')
    })

    it('returns error for past due date', () => {
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: '2024-01-10', // Past date
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(false)
      expect(result.errors.dueDate).toBe('Due date cannot be in the past')
    })

    it('accepts valid future date', () => {
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: '2024-01-20', // Future date
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it("accepts today's date", () => {
      const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD format
      const taskData: TaskFormData = {
        title: 'Test Task',
        description: '',
        priority: 'medium',
        tags: [],
        dueDate: today,
      }

      const result = validateTask(taskData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual({})
    })
  })

  describe('validateTag', () => {
    it('returns valid for correct tag', () => {
      const result = validateTag('work')
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('returns error for empty tag', () => {
      const result = validateTag('')
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Tag cannot be empty')
    })

    it('returns error for tag too long', () => {
      const longTag = 'a'.repeat(21)
      const result = validateTag(longTag)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Tag must be less than 20 characters')
    })

    it('returns valid for tag with exactly 20 characters', () => {
      const tag = 'a'.repeat(20)
      const result = validateTag(tag)
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })
  })
})
