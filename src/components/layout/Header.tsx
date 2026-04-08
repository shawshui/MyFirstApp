import React from 'react'
import { Menu, Plus, Moon, Sun, Settings } from 'lucide-react'
import { useThemeContext } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/Button'

interface HeaderProps {
  onAddTask: () => void
  onMenuClick: () => void
  onSettingsClick: () => void
}

export const Header: React.FC<HeaderProps> = ({ onAddTask, onMenuClick, onSettingsClick }) => {
  const { toggleTheme, isDark } = useThemeContext()

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left side: Menu button and logo */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">TaskFlow</h1>
          </div>
        </div>

        {/* Right side: Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <Button variant="ghost" size="sm" onClick={onSettingsClick} aria-label="Open settings">
            <Settings className="h-5 w-5" />
          </Button>

          <Button variant="primary" onClick={onAddTask} aria-label="Add new task" className="ml-2">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>
    </header>
  )
}
