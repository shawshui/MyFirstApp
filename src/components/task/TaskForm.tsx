import React, { useState } from 'react'
import { Calendar, Tag, Plus, X } from 'lucide-react'
import { TaskFormData, TaskPriority } from '@/types'
import { validateTask } from '@/utils/validation'
import { getDateOptions } from '@/utils/dateUtils'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface TaskFormProps {
  initialData?: TaskFormData
  onSubmit: (taskData: TaskFormData) => void
  onCancel: () => void
  existingTags: string[]
}

export const TaskForm: React.FC<TaskFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  existingTags,
}) => {
  // existingTags is available for future enhancements like tag suggestions
  console.log('Available tags:', existingTags)
  const [formData, setFormData] = useState<TaskFormData>(
    initialData || {
      title: '',
      description: '',
      priority: 'medium',
      tags: [],
      dueDate: '',
    }
  )

  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const dateOptions = getDateOptions()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validation = validateTask(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    onSubmit(formData)
  }

  const handleChange = (field: keyof TaskFormData, value: string | TaskPriority) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim()
    if (trimmedTag && !formData.tags.includes(trimmedTag) && formData.tags.length < 5) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, trimmedTag] }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const priorityOptions: { value: TaskPriority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        error={errors.title}
        placeholder="What needs to be done?"
        autoFocus
        required
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description (optional)
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400"
          placeholder="Add more details..."
          rows={3}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Priority
        </label>
        <div className="flex gap-2">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleChange('priority', option.value)}
              className={`flex-1 rounded-lg border px-4 py-2 text-center transition-colors ${
                formData.priority === option.value
                  ? `${option.color} border-transparent`
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tags
        </label>
        <div className="mb-2 flex flex-wrap gap-2">
          {formData.tags.map((tag) => (
            <Badge key={tag} variant="default" className="flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="ml-1 hover:text-red-600"
                aria-label={`Remove ${tag} tag`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add a tag..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddTag()
              }
            }}
          />
          <Button type="button" onClick={handleAddTag} disabled={!tagInput.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {errors.tags && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.tags}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Due Date (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleChange('dueDate', dateOptions.today)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${
              formData.dueDate === dateOptions.today
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Today
          </button>
          <button
            type="button"
            onClick={() => handleChange('dueDate', dateOptions.tomorrow)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${
              formData.dueDate === dateOptions.tomorrow
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Tomorrow
          </button>
          <Input
            type="date"
            value={formData.dueDate || ''}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            className="flex-1"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        {errors.dueDate && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.dueDate}</p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Update Task' : 'Add Task'}
        </Button>
      </div>
    </form>
  )
}
