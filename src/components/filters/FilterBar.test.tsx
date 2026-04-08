import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FilterBar } from './FilterBar'

describe('FilterBar', () => {
  const mockHandlers = {
    onPriorityChange: vi.fn(),
    onTagChange: vi.fn(),
    onDateRangeChange: vi.fn(),
    onSearchChange: vi.fn(),
    onShowCompletedChange: vi.fn(),
    onClearFilters: vi.fn(),
  }

  const defaultFilters = {
    priority: undefined,
    tag: undefined,
    dateRange: undefined,
    searchQuery: undefined,
    showCompleted: undefined,
  }

  const sampleTags = ['work', 'personal']

  it('renders all filter sections', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.getByText('Filters')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Search tasks...')).toBeInTheDocument()
    expect(screen.getByText('Priority')).toBeInTheDocument()
    expect(screen.getByText('Tags')).toBeInTheDocument()
    expect(screen.getByText('Date Range')).toBeInTheDocument()
    expect(screen.getByText('Show Completed')).toBeInTheDocument()
  })

  it('renders priority filter options', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.getByText('High')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Low')).toBeInTheDocument()
  })

  it('renders tag filter options', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.getByText('work')).toBeInTheDocument()
    expect(screen.getByText('personal')).toBeInTheDocument()
  })

  it('renders date range filter options', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(screen.getByText('Upcoming')).toBeInTheDocument()
    expect(screen.getByText('Overdue')).toBeInTheDocument()
  })

  it('calls onSearchChange when typing in search input', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    const searchInput = screen.getByPlaceholderText('Search tasks...')
    fireEvent.change(searchInput, { target: { value: 'test search' } })

    expect(mockHandlers.onSearchChange).toHaveBeenCalledWith('test search')
  })

  it('calls onSearchChange with undefined when clearing search', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, searchQuery: 'test' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const searchInput = screen.getByPlaceholderText('Search tasks...')
    fireEvent.change(searchInput, { target: { value: '' } })

    expect(mockHandlers.onSearchChange).toHaveBeenCalledWith(undefined)
  })

  it('calls onShowCompletedChange when toggle is clicked', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    const toggleButton = screen.getByRole('switch')
    fireEvent.click(toggleButton)

    // When showCompleted is undefined (default), !undefined is true
    expect(mockHandlers.onShowCompletedChange).toHaveBeenCalledWith(true)
  })

  it('shows clear all button when filters are active', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, priority: 'high' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    expect(screen.getByText('Clear All')).toBeInTheDocument()
  })

  it('does not show clear all button when no filters are active', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.queryByText('Clear All')).not.toBeInTheDocument()
  })

  it('calls onClearFilters when clear all button is clicked', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, priority: 'high' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const clearAllButton = screen.getByText('Clear All')
    fireEvent.click(clearAllButton)

    expect(mockHandlers.onClearFilters).toHaveBeenCalled()
  })

  it('shows active filters summary when filters are active', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, priority: 'high', tag: 'work' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    expect(screen.getByText('Active Filters')).toBeInTheDocument()
    expect(screen.getByText('Priority: high')).toBeInTheDocument()
    expect(screen.getByText('Tag: work')).toBeInTheDocument()
  })

  it('does not show active filters summary when no filters are active', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    expect(screen.queryByText('Active Filters')).not.toBeInTheDocument()
  })

  it('calls onPriorityChange when priority filter is cleared from active filters', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, priority: 'high' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const clearPriorityButton = screen.getByLabelText('Remove high priority filter')
    fireEvent.click(clearPriorityButton)

    expect(mockHandlers.onPriorityChange).toHaveBeenCalledWith(undefined)
  })

  it('calls onTagChange when tag filter is cleared from active filters', () => {
    render(
      <FilterBar filters={{ ...defaultFilters, tag: 'work' }} tags={sampleTags} {...mockHandlers} />
    )

    const clearTagButton = screen.getByLabelText('Remove work tag filter')
    fireEvent.click(clearTagButton)

    expect(mockHandlers.onTagChange).toHaveBeenCalledWith(undefined)
  })

  it('calls onDateRangeChange when date range filter is cleared from active filters', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, dateRange: 'today' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const clearDateButton = screen.getByLabelText('Remove today date range filter')
    fireEvent.click(clearDateButton)

    expect(mockHandlers.onDateRangeChange).toHaveBeenCalledWith(undefined)
  })

  it('calls onSearchChange when search filter is cleared from active filters', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, searchQuery: 'test' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const clearSearchButton = screen.getByLabelText('Remove search filter')
    fireEvent.click(clearSearchButton)

    expect(mockHandlers.onSearchChange).toHaveBeenCalledWith(undefined)
  })

  it('calls onShowCompletedChange when hide completed filter is cleared from active filters', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, showCompleted: false }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    // Use getAllByLabelText and select the second one (the clear button in active filters)
    const clearCompletedButtons = screen.getAllByLabelText('Show completed tasks')
    expect(clearCompletedButtons).toHaveLength(2)

    // The second button is the clear button in the active filters section
    const clearButtonInActiveFilters = clearCompletedButtons[1]
    fireEvent.click(clearButtonInActiveFilters)

    expect(mockHandlers.onShowCompletedChange).toHaveBeenCalledWith(true)
  })

  it('has proper aria-label for search input', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    const searchInput = screen.getByLabelText('Search tasks')
    expect(searchInput).toBeInTheDocument()
  })

  it('has proper aria-label for date range buttons', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    const todayButton = screen.getByText('Today')
    expect(todayButton).toHaveAttribute('aria-label', 'Filter by today tasks')
  })

  it('has proper aria-label for date range clear button', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, dateRange: 'today' }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const clearButton = screen.getByText('Clear')
    expect(clearButton).toHaveAttribute('aria-label', 'Clear date range filter')
  })

  it('has role="switch" and aria-checked on show completed toggle', () => {
    render(<FilterBar filters={defaultFilters} tags={sampleTags} {...mockHandlers} />)

    const toggleButton = screen.getByRole('switch')
    expect(toggleButton).toHaveAttribute('aria-checked', 'true')
  })

  it('shows correct aria-checked value for show completed toggle', () => {
    render(
      <FilterBar
        filters={{ ...defaultFilters, showCompleted: false }}
        tags={sampleTags}
        {...mockHandlers}
      />
    )

    const toggleButton = screen.getByRole('switch')
    expect(toggleButton).toHaveAttribute('aria-checked', 'false')
  })
})
