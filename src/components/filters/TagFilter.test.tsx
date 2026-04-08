import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TagFilter } from './TagFilter'

describe('TagFilter', () => {
  const mockOnChange = vi.fn()
  const sampleTags = ['work', 'personal', 'shopping']

  it('renders all tag buttons', () => {
    render(<TagFilter tags={sampleTags} selectedTag={undefined} onTagChange={mockOnChange} />)

    expect(screen.getByText('work')).toBeInTheDocument()
    expect(screen.getByText('personal')).toBeInTheDocument()
    expect(screen.getByText('shopping')).toBeInTheDocument()
  })

  it('renders tag icons', () => {
    render(<TagFilter tags={sampleTags} selectedTag={undefined} onTagChange={mockOnChange} />)

    const tagButtons = screen.getAllByRole('button')
    // Should have 3 tag buttons
    expect(tagButtons).toHaveLength(3)
  })

  it('calls onTagChange when a tag is clicked', () => {
    render(<TagFilter tags={sampleTags} selectedTag={undefined} onTagChange={mockOnChange} />)

    const workButton = screen.getByText('work')
    fireEvent.click(workButton)

    expect(mockOnChange).toHaveBeenCalledWith('work')
  })

  it('calls onTagChange with undefined when clicking selected tag', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const workButton = screen.getByText('work')
    fireEvent.click(workButton)

    expect(mockOnChange).toHaveBeenCalledWith(undefined)
  })

  it('shows clear button when a tag is selected', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    expect(screen.getByText('Clear')).toBeInTheDocument()
  })

  it('does not show clear button when no tag is selected', () => {
    render(<TagFilter tags={sampleTags} selectedTag={undefined} onTagChange={mockOnChange} />)

    expect(screen.queryByText('Clear')).not.toBeInTheDocument()
  })

  it('calls onTagChange with undefined when clear button is clicked', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const clearButton = screen.getByText('Clear')
    fireEvent.click(clearButton)

    expect(mockOnChange).toHaveBeenCalledWith(undefined)
  })

  it('shows "No tags yet" message when tags array is empty', () => {
    render(<TagFilter tags={[]} selectedTag={undefined} onTagChange={mockOnChange} />)

    expect(screen.getByText('No tags yet')).toBeInTheDocument()
  })

  it('applies selected styling to selected tag', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const workButton = screen.getByText('work')
    expect(workButton).toHaveClass('bg-blue-100')
  })

  it('applies unselected styling to unselected tags', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const personalButton = screen.getByText('personal')
    expect(personalButton).toHaveClass('bg-gray-100')
  })

  it('has proper aria-label for tag buttons', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const workButton = screen.getByText('work')
    expect(workButton).toHaveAttribute('aria-label', 'Deselect work tag')

    const personalButton = screen.getByText('personal')
    expect(personalButton).toHaveAttribute('aria-label', 'Select personal tag')
  })

  it('has proper aria-label for clear button', () => {
    render(<TagFilter tags={sampleTags} selectedTag="work" onTagChange={mockOnChange} />)

    const clearButton = screen.getByText('Clear')
    expect(clearButton).toHaveAttribute('aria-label', 'Clear tag filter')
  })

  it('has aria-live on empty state message', () => {
    render(<TagFilter tags={[]} selectedTag={undefined} onTagChange={mockOnChange} />)

    const emptyMessage = screen.getByText('No tags yet')
    expect(emptyMessage).toHaveAttribute('aria-live', 'polite')
  })
})
