import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from './Header'

// Mock the theme context
vi.mock('@/contexts/ThemeContext', () => ({
  useThemeContext: () => ({
    theme: 'light',
    toggleTheme: vi.fn(),
    isDark: false,
  }),
}))

describe('Header', () => {
  const mockHandlers = {
    onAddTask: vi.fn(),
    onMenuClick: vi.fn(),
    onSettingsClick: vi.fn(),
  }

  it('renders logo and app name', () => {
    render(<Header {...mockHandlers} />)

    expect(screen.getByText('TaskFlow')).toBeInTheDocument()
    expect(screen.getByLabelText('Add new task')).toBeInTheDocument()
  })

  it('calls onAddTask when add button is clicked', () => {
    render(<Header {...mockHandlers} />)

    const addButton = screen.getByLabelText('Add new task')
    fireEvent.click(addButton)

    expect(mockHandlers.onAddTask).toHaveBeenCalled()
  })
})
