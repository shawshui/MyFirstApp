import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PriorityFilter } from './PriorityFilter'

describe('PriorityFilter', () => {
  const mockOnChange = vi.fn()

  it('renders all priority options', () => {
    render(<PriorityFilter selectedPriority={undefined} onPriorityChange={mockOnChange} />)

    expect(screen.getByText('High')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Low')).toBeInTheDocument()
  })

  it('calls onPriorityChange when a priority is clicked', () => {
    render(<PriorityFilter selectedPriority={undefined} onPriorityChange={mockOnChange} />)

    const highButton = screen.getByText('High')
    fireEvent.click(highButton)

    expect(mockOnChange).toHaveBeenCalledWith('high')
  })
})
