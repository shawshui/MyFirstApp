import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { TaskCard } from './TaskCard'
import { Task } from '@/types'

const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'Test description',
  completed: false,
  priority: 'medium',
  tags: ['work', 'urgent'],
  dueDate: '2024-12-31',
  createdAt: '2024-01-01T00:00:00.000Z',
}

const mockTaskCompleted: Task = {
  ...mockTask,
  completed: true,
  completedAt: '2024-01-02T00:00:00.000Z',
}

const mockTaskHighPriority: Task = {
  ...mockTask,
  priority: 'high',
}

const mockTaskNoDueDate: Task = {
  ...mockTask,
  dueDate: undefined,
}

const mockTaskNoTags: Task = {
  ...mockTask,
  tags: [],
}

describe('TaskCard', () => {
  const mockOnToggleComplete = vi.fn()
  const mockOnEdit = vi.fn()
  const mockOnDelete = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders task information correctly', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
    expect(screen.getByText('medium')).toBeInTheDocument()
    expect(screen.getByText('work')).toBeInTheDocument()
    expect(screen.getByText('urgent')).toBeInTheDocument()
    // The date shows "Dec 31 • Overdue" because the task is overdue
    expect(screen.getByText(/Dec 31/)).toBeInTheDocument()
    expect(screen.getByText(/Created/)).toBeInTheDocument()
  })

  it('shows completed task with line-through style', () => {
    render(
      <TaskCard
        task={mockTaskCompleted}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    const title = screen.getByText('Test Task')
    expect(title).toHaveClass('line-through')
    expect(screen.getByText(/Completed/)).toBeInTheDocument()
  })

  it('calls onToggleComplete when checkbox is clicked', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    const checkbox = screen.getByRole('checkbox', { name: /mark task as complete/i })
    fireEvent.click(checkbox)
    expect(mockOnToggleComplete).toHaveBeenCalledWith('1')
  })

  it('calls onEdit when edit button is clicked', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    const editButton = screen.getByRole('button', { name: /edit task/i })
    fireEvent.click(editButton)
    expect(mockOnEdit).toHaveBeenCalledWith('1')
  })

  it('calls onDelete when delete button is clicked', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    const deleteButton = screen.getByRole('button', { name: /delete task/i })
    fireEvent.click(deleteButton)
    expect(mockOnDelete).toHaveBeenCalledWith('1')
  })

  it('shows correct priority badge color for high priority', () => {
    render(
      <TaskCard
        task={mockTaskHighPriority}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    const badge = screen.getByText('high')
    expect(badge).toHaveClass('bg-red-100', 'text-red-800')
  })

  it('handles task without due date', () => {
    render(
      <TaskCard
        task={mockTaskNoDueDate}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.queryByText(/Today|Tomorrow|Dec/)).not.toBeInTheDocument()
  })

  it('handles task without tags', () => {
    render(
      <TaskCard
        task={mockTaskNoTags}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.queryByText('work')).not.toBeInTheDocument()
    expect(screen.queryByText('urgent')).not.toBeInTheDocument()
  })

  it('shows only first 2 tags and count for tasks with many tags', () => {
    const taskWithManyTags: Task = {
      ...mockTask,
      tags: ['work', 'urgent', 'personal', 'shopping', 'health'],
    }

    render(
      <TaskCard
        task={taskWithManyTags}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.getByText('work')).toBeInTheDocument()
    expect(screen.getByText('urgent')).toBeInTheDocument()
    expect(screen.queryByText('personal')).not.toBeInTheDocument()
    expect(screen.getByText('+3')).toBeInTheDocument()
  })

  it('shows overdue warning when task is overdue', () => {
    const overdueTask: Task = {
      ...mockTask,
      dueDate: '2023-01-01', // Past date
    }

    render(
      <TaskCard
        task={overdueTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    // Use getAllByText since there are multiple "Overdue" elements
    expect(screen.getAllByText(/Overdue/).length).toBeGreaterThan(0)
  })

  it('does not show overdue warning for completed tasks', () => {
    const overdueCompletedTask: Task = {
      ...mockTaskCompleted,
      dueDate: '2023-01-01', // Past date
    }

    render(
      <TaskCard
        task={overdueCompletedTask}
        onToggleComplete={mockOnToggleComplete}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    )

    expect(screen.queryByText(/Overdue/)).not.toBeInTheDocument()
  })
})
