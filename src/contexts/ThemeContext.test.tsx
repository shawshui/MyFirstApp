import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import { ThemeProvider, useThemeContext } from './ThemeContext'
import React from 'react'

// Mock must be hoisted - use vi.hoisted to define the mock before the mock statement
const mockUseLocalStorage = vi.hoisted(() => vi.fn())
const mockSetTheme = vi.hoisted(() => vi.fn())

vi.mock('@/hooks/useLocalStorage', () => ({
  useLocalStorage: mockUseLocalStorage,
}))

describe('ThemeContext', () => {
  let matchMediaMock: ReturnType<typeof vi.fn>
  let addEventListenerMock: ReturnType<typeof vi.fn>
  let removeEventListenerMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    vi.clearAllMocks()

    // Reset the mock
    mockUseLocalStorage.mockReturnValue(['system', mockSetTheme])

    // Mock matchMedia
    matchMediaMock = vi.fn()
    addEventListenerMock = vi.fn()
    removeEventListenerMock = vi.fn()

    matchMediaMock.mockReturnValue({
      matches: false,
      addEventListener: addEventListenerMock,
      removeEventListener: removeEventListenerMock,
    })

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: matchMediaMock,
    })

    // Mock document.documentElement
    Object.defineProperty(document, 'documentElement', {
      writable: true,
      value: {
        classList: {
          remove: vi.fn(),
          add: vi.fn(),
        },
      },
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('provides theme context', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ThemeProvider>{children}</ThemeProvider>
    )

    const { result } = renderHook(() => useThemeContext(), { wrapper })

    expect(['light', 'dark', 'system']).toContain(result.current.theme)
    expect(['light', 'dark']).toContain(result.current.resolvedTheme)
    expect(typeof result.current.isDark).toBe('boolean')
    expect(typeof result.current.setTheme).toBe('function')
    expect(typeof result.current.toggleTheme).toBe('function')
  })

  it('throws error when used outside ThemeProvider', () => {
    // Suppress the expected error in console
    const originalError = console.error
    console.error = vi.fn()

    expect(() => {
      renderHook(() => useThemeContext())
    }).toThrow('useThemeContext must be used within a ThemeProvider')

    console.error = originalError
  })
})
