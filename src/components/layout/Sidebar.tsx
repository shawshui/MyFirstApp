import React from 'react'
import { X, Home, Calendar, CheckSquare, Tag, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface SidebarProps {
  onClose?: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const menuItems = [
    { icon: <Home className="h-5 w-5" />, label: 'Dashboard', active: true },
    { icon: <Calendar className="h-5 w-5" />, label: 'Today' },
    { icon: <CheckSquare className="h-5 w-5" />, label: 'Completed' },
    { icon: <Tag className="h-5 w-5" />, label: 'Tags' },
    { icon: <BarChart3 className="h-5 w-5" />, label: 'Statistics' },
  ]

  return (
    <div className="flex h-full flex-col border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Menu</h2>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close menu">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
              item.active
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer section */}
      <div className="border-t border-gray-200 p-4 dark:border-gray-700">
        <div className="rounded-lg bg-gray-100 p-3 dark:bg-gray-800">
          <h3 className="mb-1 text-sm font-medium text-gray-900 dark:text-gray-100">Pro Tip</h3>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Use tags and priorities to organize your tasks effectively.
          </p>
        </div>
      </div>
    </div>
  )
}
