import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskCard } from './TaskCard'
import { createTask } from '@/utils/taskHelpers'

describe('TaskCard', () => {
  const mockTask = createTask({
    title: 'Test Task',
    priority: 'medium',
    tags: ['work'],
  })

  const mockHandlers = {
    onToggleCompletion: vi.fn(),
    onEdit: vi.fn(),
    onDelete: vi.fn(),
  }

  it('renders task information', () => {
    render(<TaskCard task={mockTask} {...mockHandlers} />)

    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('work')).toBeInTheDocument()
  })

  it('calls onToggleCompletion when checkbox is clicked', () => {
    render(<TaskCard task={mockTask} {...mockHandlers} />)

    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)

    expect(mockHandlers.onToggleCompletion).toHaveBeenCalledWith(mockTask.id)
  })
})
