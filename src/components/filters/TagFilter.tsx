import React from 'react'
import { Tag } from 'lucide-react'
import { cn } from '@/utils/cn'

interface TagFilterProps {
  tags: string[]
  selectedTag?: string
  onTagChange: (tag?: string) => void
}

export const TagFilter: React.FC<TagFilterProps> = React.memo(
  ({ tags, selectedTag, onTagChange }) => {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tags</span>
          {selectedTag && (
            <button
              type="button"
              onClick={() => onTagChange(undefined)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
              aria-label="Clear tag filter"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagChange(selectedTag === tag ? undefined : tag)}
              className={cn(
                'flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                selectedTag === tag
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              )}
              aria-label={`${selectedTag === tag ? 'Deselect' : 'Select'} ${tag} tag`}
            >
              <Tag className="h-3 w-3" />
              {tag}
            </button>
          ))}
          {tags.length === 0 && (
            <span className="text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
              No tags yet
            </span>
          )}
        </div>
      </div>
    )
  }
)
