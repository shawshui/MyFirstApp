import { TaskFormData } from '@/types'

export const validateTask = (
  taskData: TaskFormData
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  // Validate title
  if (!taskData.title.trim()) {
    errors.title = 'Title is required'
  } else if (taskData.title.length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }

  // Validate description
  if (taskData.description && taskData.description.length > 1000) {
    errors.description = 'Description must be less than 1000 characters'
  }

  // Validate tags
  if (taskData.tags.length > 5) {
    errors.tags = 'Maximum 5 tags allowed'
  } else {
    for (const tag of taskData.tags) {
      if (tag.length > 20) {
        errors.tags = 'Each tag must be less than 20 characters'
        break
      }
    }
  }

  // Validate due date (if provided)
  if (taskData.dueDate) {
    const dueDate = new Date(taskData.dueDate)
    if (isNaN(dueDate.getTime())) {
      errors.dueDate = 'Invalid date format'
    } else {
      // Compare dates without time to avoid timezone issues
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      dueDate.setHours(0, 0, 0, 0)

      if (dueDate < today) {
        errors.dueDate = 'Due date cannot be in the past'
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const validateTag = (tag: string): { isValid: boolean; error?: string } => {
  if (!tag.trim()) {
    return { isValid: false, error: 'Tag cannot be empty' }
  }
  if (tag.length > 20) {
    return { isValid: false, error: 'Tag must be less than 20 characters' }
  }
  return { isValid: true }
}
