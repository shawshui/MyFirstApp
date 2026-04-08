import { format, formatDistanceToNow, isToday, isTomorrow, parseISO, addDays } from 'date-fns'

export const formatDueDate = (dueDate?: string): string | null => {
  if (!dueDate) return null

  const date = parseISO(dueDate)

  if (isToday(date)) return 'Today'
  if (isTomorrow(date)) return 'Tomorrow'

  return format(date, 'MMM d')
}

export const formatRelativeDate = (dueDate?: string): string | null => {
  if (!dueDate) return null

  const date = parseISO(dueDate)
  return formatDistanceToNow(date, { addSuffix: true })
}

export const formatDateTime = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM d, yyyy HH:mm')
}

export const getDateOptions = () => {
  const today = new Date()
  const tomorrow = addDays(today, 1)

  return {
    today: format(today, 'yyyy-MM-dd'),
    tomorrow: format(tomorrow, 'yyyy-MM-dd'),
    nextWeek: format(addDays(today, 7), 'yyyy-MM-dd'),
  }
}

export const isOverdue = (dueDate?: string): boolean => {
  if (!dueDate) return false
  const date = parseISO(dueDate)
  return date < new Date()
}
