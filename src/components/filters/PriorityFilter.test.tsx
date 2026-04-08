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

  it('calls onPriorityChange with undefined when clicking selected priority', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const highButton = screen.getByText('High')
    fireEvent.click(highButton)

    expect(mockOnChange).toHaveBeenCalledWith(undefined)
  })

  it('shows clear button when a priority is selected', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    expect(screen.getByText('Clear')).toBeInTheDocument()
  })

  it('does not show clear button when no priority is selected', () => {
    render(<PriorityFilter selectedPriority={undefined} onPriorityChange={mockOnChange} />)

    expect(screen.queryByText('Clear')).not.toBeInTheDocument()
  })

  it('calls onPriorityChange with undefined when clear button is clicked', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const clearButton = screen.getByText('Clear')
    fireEvent.click(clearButton)

    expect(mockOnChange).toHaveBeenCalledWith(undefined)
  })

  it('applies selected styling to selected priority', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const highButton = screen.getByText('High')
    expect(highButton).toHaveClass('bg-red-100')
  })

  it('applies unselected styling to unselected priorities', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const mediumButton = screen.getByText('Medium')
    expect(mediumButton).toHaveClass('bg-gray-100')
  })

  it('has proper aria-label for priority buttons', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const highButton = screen.getByText('High')
    expect(highButton).toHaveAttribute('aria-label', 'Deselect high priority')

    const mediumButton = screen.getByText('Medium')
    expect(mediumButton).toHaveAttribute('aria-label', 'Select medium priority')
  })

  it('has proper aria-label for clear button', () => {
    render(<PriorityFilter selectedPriority="high" onPriorityChange={mockOnChange} />)

    const clearButton = screen.getByText('Clear')
    expect(clearButton).toHaveAttribute('aria-label', 'Clear priority filter')
  })
})
