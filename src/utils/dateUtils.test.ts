import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  formatDueDate,
  formatRelativeDate,
  formatDateTime,
  getDateOptions,
  isOverdue,
} from './dateUtils'
import { addDays } from 'date-fns'

describe('dateUtils', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // Set to a fixed date for consistent tests
    vi.setSystemTime(new Date('2024-01-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('formatDueDate', () => {
    it('returns null for undefined due date', () => {
      expect(formatDueDate()).toBeNull()
    })

    it('returns "Today" for today\'s date', () => {
      const today = new Date().toISOString()
      expect(formatDueDate(today)).toBe('Today')
    })

    it('returns "Tomorrow" for tomorrow\'s date', () => {
      const tomorrow = addDays(new Date(), 1).toISOString()
      expect(formatDueDate(tomorrow)).toBe('Tomorrow')
    })

    it('returns formatted date for other dates', () => {
      const date = '2024-01-20T12:00:00Z'
      expect(formatDueDate(date)).toBe('Jan 20')
    })
  })

  describe('formatRelativeDate', () => {
    it('returns null for undefined due date', () => {
      expect(formatRelativeDate()).toBeNull()
    })

    it('returns relative date string', () => {
      const tomorrow = addDays(new Date(), 1).toISOString()
      expect(formatRelativeDate(tomorrow)).toBe('in 1 day')
    })
  })

  describe('formatDateTime', () => {
    it('formats date and time correctly', () => {
      const dateString = '2024-01-15T14:30:00Z'
      // The format will show local time, so we need to check it formats correctly
      // without checking exact hour due to timezone differences
      const result = formatDateTime(dateString)
      expect(result).toMatch(/^Jan 15, 2024 \d{2}:\d{2}$/)
    })
  })

  describe('getDateOptions', () => {
    it('returns date options for today, tomorrow, and next week', () => {
      const options = getDateOptions()

      expect(options.today).toBe('2024-01-15')
      expect(options.tomorrow).toBe('2024-01-16')
      expect(options.nextWeek).toBe('2024-01-22')
    })
  })

  describe('isOverdue', () => {
    it('returns false for undefined due date', () => {
      expect(isOverdue()).toBe(false)
    })

    it('returns true for past date', () => {
      const pastDate = '2024-01-10T12:00:00Z'
      expect(isOverdue(pastDate)).toBe(true)
    })

    it('returns false for future date', () => {
      const futureDate = '2024-01-20T12:00:00Z'
      expect(isOverdue(futureDate)).toBe(false)
    })

    it('returns false for current date', () => {
      const currentDate = new Date().toISOString()
      expect(isOverdue(currentDate)).toBe(false)
    })
  })
})
