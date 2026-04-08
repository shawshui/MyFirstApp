import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'

// Mock must be hoisted - use vi.hoisted to define the mock before the mock statement
// @ts-expect-error - vi.hoisted is not in TypeScript definitions
const mockUseLocalStorage = vi.hoisted(() => vi.fn())
// @ts-expect-error - vi.hoisted is not in TypeScript definitions
const mockSetTheme = vi.hoisted(() => vi.fn())

vi.mock('./useLocalStorage', () => ({
  useLocalStorage: mockUseLocalStorage,
}))

describe('useTheme', () => {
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

  it('initializes with system theme by default', () => {
    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('system')
    expect(result.current.resolvedTheme).toBe('light')
    expect(result.current.isDark).toBe(false)
  })

  it('initializes with stored theme', () => {
    mockUseLocalStorage.mockReturnValue(['dark', mockSetTheme])

    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('dark')
    expect(result.current.resolvedTheme).toBe('dark')
    expect(result.current.isDark).toBe(true)
  })

  it('resolves system theme based on prefers-color-scheme', () => {
    // Mock dark mode preference
    matchMediaMock.mockReturnValue({
      matches: true, // Prefers dark
      addEventListener: addEventListenerMock,
      removeEventListener: removeEventListenerMock,
    })

    const { result } = renderHook(() => useTheme())

    expect(result.current.resolvedTheme).toBe('dark')
    expect(result.current.isDark).toBe(true)
  })

  it('toggles theme through cycle', () => {
    mockUseLocalStorage.mockReturnValue(['light', mockSetTheme])
    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(mockSetTheme).toHaveBeenCalledWith(expect.any(Function))
  })

  it('applies theme class to document root', () => {
    mockUseLocalStorage.mockReturnValue(['dark', mockSetTheme])

    renderHook(() => useTheme())

    expect(document.documentElement.classList.remove).toHaveBeenCalledWith('light', 'dark')
    expect(document.documentElement.classList.add).toHaveBeenCalledWith('dark')
  })

  it('sets theme directly using setTheme', () => {
    mockUseLocalStorage.mockReturnValue(['light', mockSetTheme])

    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.setTheme('dark')
    })

    expect(mockSetTheme).toHaveBeenCalledWith('dark')
  })

  it('memoizes toggleTheme function', () => {
    mockUseLocalStorage.mockReturnValue(['light', mockSetTheme])

    const { result, rerender } = renderHook(() => useTheme())

    const firstToggle = result.current.toggleTheme

    rerender()

    const secondToggle = result.current.toggleTheme

    expect(firstToggle).toBe(secondToggle)
  })
})
