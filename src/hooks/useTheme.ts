import { useState, useEffect, useCallback } from 'react'
import { ThemeMode } from '@/types'
import { useLocalStorage } from './useLocalStorage'

// Constants for theme values
const THEME_MODES = {
  LIGHT: 'light' as ThemeMode,
  DARK: 'dark' as ThemeMode,
  SYSTEM: 'system' as ThemeMode,
} as const

const RESOLVED_THEMES = {
  LIGHT: 'light' as const,
  DARK: 'dark' as const,
}

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('theme', THEME_MODES.SYSTEM)
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(RESOLVED_THEMES.LIGHT)

  // Resolve theme based on system preference if set to 'system'
  useEffect(() => {
    // SSR check
    if (typeof window === 'undefined') return

    const updateResolvedTheme = () => {
      if (theme === THEME_MODES.SYSTEM) {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        setResolvedTheme(systemPrefersDark ? RESOLVED_THEMES.DARK : RESOLVED_THEMES.LIGHT)
      } else {
        // theme is guaranteed to be 'light' or 'dark' here because we checked for 'system' above
        setResolvedTheme(theme as 'light' | 'dark')
      }
    }

    updateResolvedTheme()

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === THEME_MODES.SYSTEM) {
        updateResolvedTheme()
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])

  // Apply theme class to document root
  useEffect(() => {
    // SSR check
    if (typeof document === 'undefined') return

    const root = document.documentElement
    root.classList.remove(RESOLVED_THEMES.LIGHT, RESOLVED_THEMES.DARK)
    root.classList.add(resolvedTheme)
  }, [resolvedTheme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      if (prev === THEME_MODES.LIGHT) return THEME_MODES.DARK
      if (prev === THEME_MODES.DARK) return THEME_MODES.SYSTEM
      return THEME_MODES.LIGHT
    })
  }, [setTheme])

  return {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    isDark: resolvedTheme === RESOLVED_THEMES.DARK,
  }
}
