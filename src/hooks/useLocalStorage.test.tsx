import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('returns initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('initial')
  })

  it('returns stored value from localStorage', () => {
    localStorage.setItem('test-key', JSON.stringify('stored-value'))
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('stored-value')
  })

  it('sets value and persists to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    act(() => {
      result.current[1]('new-value')
    })

    expect(result.current[0]).toBe('new-value')
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify('new-value'))
  })

  it('handles functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 0))

    act(() => {
      result.current[1]((prev) => prev + 1)
    })

    expect(result.current[0]).toBe(1)
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify(1))
  })

  it('handles complex objects', () => {
    const initialValue = { name: 'test', count: 0 }
    const { result } = renderHook(() => useLocalStorage('test-key', initialValue))

    act(() => {
      result.current[1]({ name: 'updated', count: 1 })
    })

    expect(result.current[0]).toEqual({ name: 'updated', count: 1 })
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify({ name: 'updated', count: 1 }))
  })

  it('handles errors when reading from localStorage', () => {
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const originalGetItem = window.localStorage.getItem
    window.localStorage.getItem = vi.fn(() => {
      throw new Error('Read error')
    })

    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('initial')
    expect(consoleWarnSpy).toHaveBeenCalled()

    window.localStorage.getItem = originalGetItem
    consoleWarnSpy.mockRestore()
  })

  it('handles errors when writing to localStorage', () => {
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const originalSetItem = window.localStorage.setItem
    window.localStorage.setItem = vi.fn(() => {
      throw new Error('Write error')
    })

    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    act(() => {
      result.current[1]('new-value')
    })

    expect(result.current[0]).toBe('new-value')
    expect(consoleWarnSpy).toHaveBeenCalled()

    window.localStorage.setItem = originalSetItem
    consoleWarnSpy.mockRestore()
  })
})
