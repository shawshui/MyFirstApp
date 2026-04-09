import React from 'react'
import { cn } from '@/utils/cn'
import { Check } from 'lucide-react'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, checked, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className="flex items-center">
        <div className="relative">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className="peer sr-only"
            checked={checked}
            {...props}
          />
          <div
            className={cn(
              'flex h-5 w-5 items-center justify-center rounded border transition-colors',
              'peer-checked:border-blue-600 peer-checked:bg-blue-600',
              'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800',
              'peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500/20',
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              className
            )}
          >
            <Check
              className={cn(
                'h-3.5 w-3.5 text-white transition-opacity',
                checked ? 'opacity-100' : 'opacity-0'
              )}
            />
          </div>
        </div>
        {label && (
          <label htmlFor={checkboxId} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
