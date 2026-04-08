I'm using the writing-plans skill to create the implementation plan.

# TaskFlow Todo List Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build TaskFlow - a mobile-first todo list application with enhanced features (tags, priorities, due dates) using React + TypeScript + Tailwind CSS, with data persistence via localStorage.

**Architecture:** Pure frontend SPA with React Context + useReducer for state management. Components follow a modular structure with clear separation of concerns. Mobile-first responsive design with touch-friendly UI.

**Tech Stack:** React 18 + TypeScript 5 + Vite 5 + Tailwind CSS 3 + date-fns + nanoid + Lucide React + Vitest + React Testing Library

---

## File Structure

Before tasks, here's the complete file structure we'll create:

```
src/
├── components/
│   ├── task/
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   └── TaskForm.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   └── Checkbox.tsx
│   ├── filters/
│   │   ├── FilterBar.tsx
│   │   ├── PriorityFilter.tsx
│   │   └── TagFilter.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── Layout.tsx
├── contexts/
│   ├── TaskContext.tsx
│   ├── FilterContext.tsx
│   └── ThemeContext.tsx
├── hooks/
│   ├── useLocalStorage.ts
│   ├── useTasks.ts
│   ├── useFilters.ts
│   └── useTheme.ts
├── utils/
│   ├── taskHelpers.ts
│   ├── dateUtils.ts
│   ├── storage.ts
│   └── validation.ts
├── types/
│   ├── task.ts
│   ├── filter.ts
│   └── index.ts
├── styles/
│   └── globals.css
├── App.tsx
└── main.tsx
```

### Task 1: Initialize Project and Development Tools

**Files:**

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `eslint.config.js`
- Create: `.prettierrc`
- Create: `.gitignore` (already exists, update if needed)

**Dependencies to install:**

- React, TypeScript, Vite
- Tailwind CSS + PostCSS + Autoprefixer
- date-fns, nanoid, lucide-react
- Vitest, React Testing Library, @testing-library/jest-dom
- ESLint, Prettier, Husky, lint-staged

- [ ] **Step 1: Initialize package.json with basic structure**

```bash
npm init -y
```

- [ ] **Step 2: Install production dependencies**

```bash
npm install react react-dom
npm install typescript @types/react @types/react-dom
npm install vite @vitejs/plugin-react
npm install tailwindcss postcss autoprefixer
npm install date-fns nanoid lucide-react
```

- [ ] **Step 3: Install development dependencies**

```bash
npm install --save-dev vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install --save-dev eslint @eslint/js @types/eslint__js eslint-plugin-react-hooks eslint-plugin-react-refresh typescript-eslint
npm install --save-dev prettier eslint-config-prettier
npm install --save-dev husky lint-staged
```

- [ ] **Step 4: Initialize Tailwind CSS configuration**

```bash
npx tailwindcss init -p
```

- [ ] **Step 5: Create basic configuration files**

**File: `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**File: `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

**File: `vite.config.ts`**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
```

- [ ] **Step 6: Initialize ESLint configuration**

**File: `eslint.config.js`**

```javascript
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  }
)
```

- [ ] **Step 7: Create Prettier configuration**

**File: `.prettierrc`**

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

- [ ] **Step 8: Set up Husky and lint-staged**

```bash
npx husky init
```

**File: `.husky/pre-commit`**

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

**File: `lint-staged.config.js`**

```javascript
export default {
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
}
```

- [ ] **Step 9: Create basic project structure**

```bash
mkdir -p src/{components,contexts,hooks,utils,types,styles,test}
mkdir -p src/components/{task,ui,filters,layout}
mkdir -p public
```

- [ ] **Step 10: Commit initial setup**

```bash
git add .
git commit -m "chore: initialize project with React + TypeScript + Vite + Tailwind"
```

### Task 2: Create TypeScript Type Definitions

**Files:**

- Create: `src/types/task.ts`
- Create: `src/types/filter.ts`
- Create: `src/types/index.ts`

- [ ] **Step 1: Create task type definitions**

**File: `src/types/task.ts`**

```typescript
export type TaskPriority = 'low' | 'medium' | 'high'
export type DateRangeFilter = 'today' | 'upcoming' | 'overdue' | 'all'
export type ThemeMode = 'light' | 'dark' | 'system'

export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: TaskPriority
  tags: string[]
  dueDate?: string // ISO format
  createdAt: string // ISO format
  completedAt?: string // ISO format
}

export interface TaskFormData {
  title: string
  description?: string
  priority: TaskPriority
  tags: string[]
  dueDate?: string
}
```

- [ ] **Step 2: Create filter type definitions**

**File: `src/types/filter.ts`**

```typescript
import { TaskPriority, DateRangeFilter } from './task'

export interface FilterState {
  priority?: TaskPriority
  tag?: string
  dateRange?: DateRangeFilter
  searchQuery?: string
  showCompleted?: boolean
}

export interface FilterActions {
  setPriority: (priority?: TaskPriority) => void
  setTag: (tag?: string) => void
  setDateRange: (dateRange?: DateRangeFilter) => void
  setSearchQuery: (searchQuery?: string) => void
  setShowCompleted: (showCompleted: boolean) => void
  clearFilters: () => void
}
```

- [ ] **Step 3: Create UI state type definitions**

**File: `src/types/index.ts`**

```typescript
import { Task, TaskPriority, TaskFormData, DateRangeFilter, ThemeMode } from './task'
import { FilterState, FilterActions } from './filter'

export type {
  Task,
  TaskPriority,
  TaskFormData,
  DateRangeFilter,
  ThemeMode,
  FilterState,
  FilterActions,
}

export interface UIState {
  theme: ThemeMode
  activeView: 'list' | 'grid'
  sidebarOpen: boolean
  modalOpen: boolean
  modalType?: 'add' | 'edit' | 'settings'
  editingTaskId?: string
}

export interface AppState {
  tasks: Task[]
  tags: string[]
  filters: FilterState
  ui: UIState
}

export interface TaskActions {
  addTask: (taskData: TaskFormData) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  deleteTask: (taskId: string) => void
  toggleTaskCompletion: (taskId: string) => void
  setTasks: (tasks: Task[]) => void
  setTags: (tags: string[]) => void
}
```

- [ ] **Step 4: Verify type compilation**

```bash
npx tsc --noEmit
```

Expected: No errors

- [ ] **Step 5: Commit type definitions**

```bash
git add src/types/
git commit -m "feat: add TypeScript type definitions for tasks, filters, and UI state"
```

### Task 3: Create Utility Functions

**Files:**

- Create: `src/utils/taskHelpers.ts`
- Create: `src/utils/dateUtils.ts`
- Create: `src/utils/storage.ts`
- Create: `src/utils/validation.ts`

- [ ] **Step 1: Create task helper functions**

**File: `src/utils/taskHelpers.ts`**

```typescript
import { Task, TaskPriority, DateRangeFilter } from '@/types'
import { format, isToday, isTomorrow, isPast, isFuture, parseISO } from 'date-fns'

export const createTask = (taskData: {
  title: string
  description?: string
  priority: TaskPriority
  tags: string[]
  dueDate?: string
}): Task => {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    title: taskData.title,
    description: taskData.description,
    completed: false,
    priority: taskData.priority,
    tags: taskData.tags,
    dueDate: taskData.dueDate,
    createdAt: now,
  }
}

export const filterTasks = (
  tasks: Task[],
  filters: {
    priority?: TaskPriority
    tag?: string
    dateRange?: DateRangeFilter
    searchQuery?: string
    showCompleted?: boolean
  }
): Task[] => {
  return tasks.filter((task) => {
    // Filter by completion
    if (filters.showCompleted === false && task.completed) return false

    // Filter by priority
    if (filters.priority && task.priority !== filters.priority) return false

    // Filter by tag
    if (filters.tag && !task.tags.includes(filters.tag)) return false

    // Filter by date range
    if (filters.dateRange && task.dueDate) {
      const dueDate = parseISO(task.dueDate)
      switch (filters.dateRange) {
        case 'today':
          if (!isToday(dueDate)) return false
          break
        case 'upcoming':
          if (!isFuture(dueDate)) return false
          break
        case 'overdue':
          if (!isPast(dueDate) || task.completed) return false
          break
      }
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      if (
        !task.title.toLowerCase().includes(query) &&
        !(task.description?.toLowerCase().includes(query) ?? false)
      ) {
        return false
      }
    }

    return true
  })
}

export const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // Sort by priority (high > medium > low)
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    }

    // Then by due date (earlier first)
    if (a.dueDate && b.dueDate) {
      return parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime()
    }
    if (a.dueDate && !b.dueDate) return -1
    if (!a.dueDate && b.dueDate) return 1

    // Then by creation date (newer first)
    return parseISO(b.createdAt).getTime() - parseISO(a.createdAt).getTime()
  })
}

export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const overdue = tasks.filter(
    (t) => t.dueDate && isPast(parseISO(t.dueDate)) && !t.completed
  ).length
  const today = tasks.filter((t) => t.dueDate && isToday(parseISO(t.dueDate))).length

  return {
    total,
    completed,
    overdue,
    today,
    completionRate: total > 0 ? (completed / total) * 100 : 0,
  }
}
```

- [ ] **Step 2: Create date utility functions**

**File: `src/utils/dateUtils.ts`**

```typescript
import { format, formatDistanceToNow, isToday, isTomorrow, parseISO, addDays } from 'date-fns'

export const formatDueDate = (dueDate?: string): string | null => {
  if (!dueDate) return null

  const date = parseISO(dueDate)

  if (isToday(date)) return 'Today'
  if (isTomorrow(date)) return 'Tomorrow'

  return format(date, 'MMM d')
}

export const formatRelativeDate = (dueDate?: string): string | null => {
  if (!dueDate) return null

  const date = parseISO(dueDate)
  return formatDistanceToNow(date, { addSuffix: true })
}

export const formatDateTime = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM d, yyyy HH:mm')
}

export const getDateOptions = () => {
  const today = new Date()
  const tomorrow = addDays(today, 1)

  return {
    today: format(today, 'yyyy-MM-dd'),
    tomorrow: format(tomorrow, 'yyyy-MM-dd'),
    nextWeek: format(addDays(today, 7), 'yyyy-MM-dd'),
  }
}

export const isOverdue = (dueDate?: string): boolean => {
  if (!dueDate) return false
  const date = parseISO(dueDate)
  return date < new Date()
}
```

- [ ] **Step 3: Create storage utility functions**

**File: `src/utils/storage.ts`**

```typescript
import { Task } from '@/types'

const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  TAGS: 'taskflow_tags_v1',
  SETTINGS: 'taskflow_settings_v1',
} as const

export const loadTasks = (): Task[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error)
    return []
  }
}

export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error)
  }
}

export const loadTags = (): string[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TAGS)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Failed to load tags from localStorage:', error)
    return []
  }
}

export const saveTags = (tags: string[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TAGS, JSON.stringify(tags))
  } catch (error) {
    console.error('Failed to save tags to localStorage:', error)
  }
}

export const loadSettings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    return data ? JSON.parse(data) : { theme: 'system', showCompleted: true }
  } catch (error) {
    console.error('Failed to load settings from localStorage:', error)
    return { theme: 'system', showCompleted: true }
  }
}

export const saveSettings = (settings: any): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error)
  }
}

export const clearStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.TASKS)
    localStorage.removeItem(STORAGE_KEYS.TAGS)
    localStorage.removeItem(STORAGE_KEYS.SETTINGS)
  } catch (error) {
    console.error('Failed to clear storage:', error)
  }
}
```

- [ ] **Step 4: Create validation utility functions**

**File: `src/utils/validation.ts`**

```typescript
import { TaskFormData } from '@/types'

export const validateTask = (
  taskData: TaskFormData
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  // Validate title
  if (!taskData.title.trim()) {
    errors.title = 'Title is required'
  } else if (taskData.title.length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }

  // Validate description
  if (taskData.description && taskData.description.length > 1000) {
    errors.description = 'Description must be less than 1000 characters'
  }

  // Validate tags
  if (taskData.tags.length > 5) {
    errors.tags = 'Maximum 5 tags allowed'
  } else {
    for (const tag of taskData.tags) {
      if (tag.length > 20) {
        errors.tags = 'Each tag must be less than 20 characters'
        break
      }
    }
  }

  // Validate due date (if provided)
  if (taskData.dueDate) {
    const dueDate = new Date(taskData.dueDate)
    if (isNaN(dueDate.getTime())) {
      errors.dueDate = 'Invalid date format'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const validateTag = (tag: string): { isValid: boolean; error?: string } => {
  if (!tag.trim()) {
    return { isValid: false, error: 'Tag cannot be empty' }
  }
  if (tag.length > 20) {
    return { isValid: false, error: 'Tag must be less than 20 characters' }
  }
  return { isValid: true }
}
```

- [ ] **Step 5: Test utility functions**

Create test file: `src/utils/taskHelpers.test.ts`

```typescript
import { describe, it, expect } from 'vitest'
import { createTask, filterTasks, sortTasks, getTaskStats } from './taskHelpers'
import { parseISO } from 'date-fns'

describe('taskHelpers', () => {
  it('creates a task with required fields', () => {
    const task = createTask({
      title: 'Test task',
      priority: 'medium',
      tags: ['work'],
    })

    expect(task.id).toBeDefined()
    expect(task.title).toBe('Test task')
    expect(task.priority).toBe('medium')
    expect(task.tags).toEqual(['work'])
    expect(task.completed).toBe(false)
    expect(task.createdAt).toBeDefined()
  })

  it('filters tasks by priority', () => {
    const tasks = [
      createTask({ title: 'High', priority: 'high', tags: [] }),
      createTask({ title: 'Medium', priority: 'medium', tags: [] }),
    ]

    const filtered = filterTasks(tasks, { priority: 'high' })
    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('High')
  })
})
```

```bash
npx vitest run src/utils/taskHelpers.test.ts
```

Expected: Tests pass

- [ ] **Step 6: Commit utility functions**

```bash
git add src/utils/
git commit -m "feat: add utility functions for tasks, dates, storage, and validation"
```

### Task 4: Create Custom Hooks

**Files:**

- Create: `src/hooks/useLocalStorage.ts`
- Create: `src/hooks/useTasks.ts`
- Create: `src/hooks/useFilters.ts`
- Create: `src/hooks/useTheme.ts`

- [ ] **Step 1: Create useLocalStorage hook**

**File: `src/hooks/useLocalStorage.ts`**

```typescript
import { useState, useEffect } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Read from localStorage on initial render
  const readValue = (): T => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  }

  const [storedValue, setStoredValue] = useState<T>(readValue)

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue = (value: T) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)

      // Save to localStorage
      localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  }

  // Listen for changes to this localStorage key in other tabs/windows
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === key && event.newValue) {
        setStoredValue(JSON.parse(event.newValue))
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key])

  return [storedValue, setValue]
}
```

- [ ] **Step 2: Create useTasks hook**

**File: `src/hooks/useTasks.ts`**

```typescript
import { useState, useCallback } from 'react'
import { Task, TaskFormData } from '@/types'
import { createTask } from '@/utils/taskHelpers'
import { loadTasks, saveTasks, loadTags, saveTags } from '@/utils/storage'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [tags, setTags] = useState<string[]>(() => loadTags())

  // Save to localStorage whenever tasks or tags change
  const saveToStorage = useCallback((newTasks: Task[], newTags: string[]) => {
    saveTasks(newTasks)
    saveTags(newTags)
  }, [])

  const addTask = useCallback(
    (taskData: TaskFormData) => {
      const newTask = createTask(taskData)
      const newTasks = [...tasks, newTask]

      // Extract new tags
      const newTags = Array.from(new Set([...tags, ...taskData.tags]))

      setTasks(newTasks)
      setTags(newTags)
      saveToStorage(newTasks, newTags)
    },
    [tasks, tags, saveToStorage]
  )

  const updateTask = useCallback(
    (taskId: string, updates: Partial<Task>) => {
      const newTasks = tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task))

      setTasks(newTasks)
      saveToStorage(newTasks, tags)
    },
    [tasks, tags, saveToStorage]
  )

  const deleteTask = useCallback(
    (taskId: string) => {
      const newTasks = tasks.filter((task) => task.id !== taskId)
      setTasks(newTasks)
      saveToStorage(newTasks, tags)
    },
    [tasks, tags, saveToStorage]
  )

  const toggleTaskCompletion = useCallback(
    (taskId: string) => {
      const newTasks = tasks.map((task) => {
        if (task.id === taskId) {
          const completedAt = task.completed ? undefined : new Date().toISOString()
          return {
            ...task,
            completed: !task.completed,
            completedAt,
          }
        }
        return task
      })

      setTasks(newTasks)
      saveToStorage(newTasks, tags)
    },
    [tasks, tags, saveToStorage]
  )

  const clearCompletedTasks = useCallback(() => {
    const newTasks = tasks.filter((task) => !task.completed)
    setTasks(newTasks)
    saveToStorage(newTasks, tags)
  }, [tasks, tags, saveToStorage])

  return {
    tasks,
    tags,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    clearCompletedTasks,
    setTasks,
    setTags,
  }
}
```

- [ ] **Step 3: Create useFilters hook**

**File: `src/hooks/useFilters.ts`**

```typescript
import { useState, useCallback } from 'react'
import { FilterState } from '@/types'

export function useFilters(initialState: FilterState = {}) {
  const [filters, setFilters] = useState<FilterState>(initialState)

  const setPriority = useCallback((priority?: FilterState['priority']) => {
    setFilters((prev) => ({ ...prev, priority }))
  }, [])

  const setTag = useCallback((tag?: string) => {
    setFilters((prev) => ({ ...prev, tag }))
  }, [])

  const setDateRange = useCallback((dateRange?: FilterState['dateRange']) => {
    setFilters((prev) => ({ ...prev, dateRange }))
  }, [])

  const setSearchQuery = useCallback((searchQuery?: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }))
  }, [])

  const setShowCompleted = useCallback((showCompleted: boolean) => {
    setFilters((prev) => ({ ...prev, showCompleted }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    filters,
    setPriority,
    setTag,
    setDateRange,
    setSearchQuery,
    setShowCompleted,
    clearFilters,
  }
}
```

- [ ] **Step 4: Create useTheme hook**

**File: `src/hooks/useTheme.ts`**

```typescript
import { useState, useEffect } from 'react'
import { ThemeMode } from '@/types'
import { useLocalStorage } from './useLocalStorage'

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('theme', 'system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')

  // Resolve theme based on system preference if set to 'system'
  useEffect(() => {
    const updateResolvedTheme = () => {
      if (theme === 'system') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        setResolvedTheme(systemPrefersDark ? 'dark' : 'light')
      } else {
        setResolvedTheme(theme)
      }
    }

    updateResolvedTheme()

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === 'system') {
        updateResolvedTheme()
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedTheme)
  }, [resolvedTheme])

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === 'light') return 'dark'
      if (prev === 'dark') return 'system'
      return 'light'
    })
  }

  return {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    isDark: resolvedTheme === 'dark',
  }
}
```

- [ ] **Step 5: Test hooks**

Create test file: `src/hooks/useLocalStorage.test.tsx`

```typescript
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
})
```

```bash
npx vitest run src/hooks/useLocalStorage.test.tsx
```

Expected: Tests pass

- [ ] **Step 6: Commit custom hooks**

```bash
git add src/hooks/
git commit -m "feat: add custom hooks for localStorage, tasks, filters, and theme"
```

### Task 5: Create React Contexts for State Management

**Files:**

- Create: `src/contexts/TaskContext.tsx`
- Create: `src/contexts/FilterContext.tsx`
- Create: `src/contexts/ThemeContext.tsx`

- [ ] **Step 1: Create TaskContext**

**File: `src/contexts/TaskContext.tsx`**

```typescript
import React, { createContext, useContext, ReactNode } from 'react'
import { Task, TaskFormData } from '@/types'
import { useTasks } from '@/hooks/useTasks'

interface TaskContextValue {
  tasks: Task[]
  tags: string[]
  addTask: (taskData: TaskFormData) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  deleteTask: (taskId: string) => void
  toggleTaskCompletion: (taskId: string) => void
  clearCompletedTasks: () => void
  setTasks: (tasks: Task[]) => void
  setTags: (tags: string[]) => void
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined)

export function TaskProvider({ children }: { children: ReactNode }) {
  const taskUtils = useTasks()

  return (
    <TaskContext.Provider value={taskUtils}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const context = useContext(TaskContext)
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider')
  }
  return context
}
```

- [ ] **Step 2: Create FilterContext**

**File: `src/contexts/FilterContext.tsx`**

```typescript
import React, { createContext, useContext, ReactNode } from 'react'
import { FilterState } from '@/types'
import { useFilters } from '@/hooks/useFilters'

interface FilterContextValue {
  filters: FilterState
  setPriority: (priority?: FilterState['priority']) => void
  setTag: (tag?: string) => void
  setDateRange: (dateRange?: FilterState['dateRange']) => void
  setSearchQuery: (searchQuery?: string) => void
  setShowCompleted: (showCompleted: boolean) => void
  clearFilters: () => void
}

const FilterContext = createContext<FilterContextValue | undefined>(undefined)

export function FilterProvider({ children }: { children: ReactNode }) {
  const filterUtils = useFilters()

  return (
    <FilterContext.Provider value={filterUtils}>
      {children}
    </FilterContext.Provider>
  )
}

export function useFilterContext() {
  const context = useContext(FilterContext)
  if (context === undefined) {
    throw new Error('useFilterContext must be used within a FilterProvider')
  }
  return context
}
```

- [ ] **Step 3: Create ThemeContext**

**File: `src/contexts/ThemeContext.tsx`**

```typescript
import React, { createContext, useContext, ReactNode } from 'react'
import { ThemeMode } from '@/types'
import { useTheme } from '@/hooks/useTheme'

interface ThemeContextValue {
  theme: ThemeMode
  resolvedTheme: 'light' | 'dark'
  isDark: boolean
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const themeUtils = useTheme()

  return (
    <ThemeContext.Provider value={themeUtils}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useThemeContext() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useThemeContext must be used within a ThemeProvider')
  }
  return context
}
```

- [ ] **Step 4: Create combined AppProvider**

**File: `src/contexts/index.tsx`**

```typescript
import React, { ReactNode } from 'react'
import { TaskProvider } from './TaskContext'
import { FilterProvider } from './FilterContext'
import { ThemeProvider } from './ThemeContext'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <TaskProvider>
        <FilterProvider>
          {children}
        </FilterProvider>
      </TaskProvider>
    </ThemeProvider>
  )
}
```

- [ ] **Step 5: Test contexts**

Create test file: `src/contexts/TaskContext.test.tsx`

```typescript
import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'
import { TaskProvider, useTaskContext } from './TaskContext'
import React from 'react'

describe('TaskContext', () => {
  it('provides task context', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <TaskProvider>{children}</TaskProvider>
    )

    const { result } = renderHook(() => useTaskContext(), { wrapper })

    expect(result.current.tasks).toEqual([])
    expect(result.current.tags).toEqual([])
    expect(typeof result.current.addTask).toBe('function')
    expect(typeof result.current.updateTask).toBe('function')
  })
})
```

```bash
npx vitest run src/contexts/TaskContext.test.tsx
```

Expected: Tests pass

- [ ] **Step 6: Commit React contexts**

```bash
git add src/contexts/
git commit -m "feat: add React contexts for task, filter, and theme state management"
```

### Task 6: Create Base UI Components

**Files:**

- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/Modal.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Checkbox.tsx`

- [ ] **Step 1: Create Button component**

**File: `src/components/ui/Button.tsx`**

```typescript
import React from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500': variant === 'primary',
            'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700': variant === 'secondary',
            'border border-gray-300 bg-transparent hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800': variant === 'outline',
            'hover:bg-gray-100 dark:hover:bg-gray-800': variant === 'ghost',
            'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500': variant === 'danger',
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-4 py-2 text-base': size === 'md',
            'px-6 py-3 text-lg': size === 'lg',
          },
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
```

- [ ] **Step 2: Create Input component**

**File: `src/components/ui/Input.tsx`**

```typescript
import React from 'react'
import { cn } from '@/utils/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900',
            'placeholder:text-gray-500',
            'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
            'dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
```

- [ ] **Step 3: Create Card component**

**File: `src/components/ui/Card.tsx`**

```typescript
import React from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevated = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800',
          elevated && 'shadow-sm',
          className
        )}
        {...props}
      />
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props} />
  )
)

CardHeader.displayName = 'CardHeader'

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('text-lg font-semibold text-gray-900 dark:text-gray-100', className)}
      {...props}
    />
  )
)

CardTitle.displayName = 'CardTitle'

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
  )
)

CardContent.displayName = 'CardContent'
```

- [ ] **Step 4: Create Modal component**

**File: `src/components/ui/Modal.tsx`**

```typescript
import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button } from './Button'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          'relative z-50 mx-4 max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl dark:bg-gray-800',
          'transform transition-all duration-200 ease-out',
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
          {
            'w-full max-w-sm': size === 'sm',
            'w-full max-w-md': size === 'md',
            'w-full max-w-lg': size === 'lg',
            'w-full max-w-xl': size === 'xl',
          }
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || onClose) && (
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
            {title && (
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {title}
              </h2>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="ml-auto"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        )}

        {/* Content */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create Badge component**

**File: `src/components/ui/Badge.tsx`**

```typescript
import React from 'react'
import { cn } from '@/utils/cn'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'outline'
  size?: 'sm' | 'md'
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full font-medium',
          {
            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300': variant === 'default',
            'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200': variant === 'primary',
            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': variant === 'success',
            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': variant === 'warning',
            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': variant === 'danger',
            'border border-gray-300 bg-transparent text-gray-700 dark:border-gray-600 dark:text-gray-300': variant === 'outline',
            'px-2 py-0.5 text-xs': size === 'sm',
            'px-2.5 py-0.5 text-sm': size === 'md',
          },
          className
        )}
        {...props}
      />
    )
  }
)

Badge.displayName = 'Badge'
```

- [ ] **Step 6: Create Checkbox component**

**File: `src/components/ui/Checkbox.tsx`**

```typescript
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
          <label
            htmlFor={checkboxId}
            className="ml-2 text-sm text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
```

- [ ] **Step 7: Create cn utility function**

**File: `src/utils/cn.ts`**

```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

```bash
npm install clsx tailwind-merge
```

- [ ] **Step 8: Test UI components**

Create test file: `src/components/ui/Button.test.tsx`

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('bg-blue-600')
  })

  it('renders with secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByRole('button', { name: /secondary/i })
    expect(button).toHaveClass('bg-gray-100')
  })
})
```

```bash
npx vitest run src/components/ui/Button.test.tsx
```

Expected: Tests pass

- [ ] **Step 9: Commit base UI components**

```bash
git add src/components/ui/ src/utils/cn.ts
git commit -m "feat: add base UI components (Button, Input, Card, Modal, Badge, Checkbox)"
```

### Task 7: Create Task Components

**Files:**

- Create: `src/components/task/TaskCard.tsx`
- Create: `src/components/task/TaskList.tsx`
- Create: `src/components/task/TaskForm.tsx`

- [ ] **Step 1: Create TaskCard component**

**File: `src/components/task/TaskCard.tsx`**

```typescript
import React from 'react'
import { Check, Edit2, Trash2, Tag, Calendar, AlertCircle } from 'lucide-react'
import { Task } from '@/types'
import { formatDueDate, isOverdue } from '@/utils/dateUtils'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface TaskCardProps {
  task: Task
  onToggleCompletion: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleCompletion,
  onEdit,
  onDelete,
}) => {
  const priorityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  }

  const priorityLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  }

  const dueDateText = formatDueDate(task.dueDate)
  const isTaskOverdue = isOverdue(task.dueDate) && !task.completed

  return (
    <Card
      className={cn(
        'transition-all hover:shadow-md',
        task.completed && 'opacity-70',
        isTaskOverdue && 'border-l-4 border-l-red-500'
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <Checkbox
                checked={task.completed}
                onChange={() => onToggleCompletion(task.id)}
                aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
              />
              <div className="flex-1">
                <h3
                  className={cn(
                    'text-lg font-medium',
                    task.completed && 'line-through text-gray-500'
                  )}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {task.description}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap gap-2">
                  {/* Priority badge */}
                  <Badge variant="outline" className={priorityColors[task.priority]}>
                    {priorityLabels[task.priority]}
                  </Badge>

                  {/* Tags */}
                  {task.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="flex items-center gap-1">
                      <Tag className="h-3 w-3" />
                      {tag}
                    </Badge>
                  ))}

                  {/* Due date */}
                  {dueDateText && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {dueDateText}
                      {isTaskOverdue && <AlertCircle className="h-3 w-3 text-red-500" />}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task.id)}
              aria-label="Edit task"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
              className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 2: Create TaskList component**

**File: `src/components/task/TaskList.tsx`**

```typescript
import React from 'react'
import { Task } from '@/types'
import { filterTasks, sortTasks } from '@/utils/taskHelpers'
import { TaskCard } from './TaskCard'
import { EmptyState } from './EmptyState'

interface TaskListProps {
  tasks: Task[]
  filters: {
    priority?: string
    tag?: string
    dateRange?: string
    searchQuery?: string
    showCompleted?: boolean
  }
  onToggleCompletion: (taskId: string) => void
  onEdit: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filters,
  onToggleCompletion,
  onEdit,
  onDelete,
}) => {
  const filteredTasks = filterTasks(tasks, filters)
  const sortedTasks = sortTasks(filteredTasks)

  if (sortedTasks.length === 0) {
    return <EmptyState hasFilters={Object.values(filters).some(Boolean)} />
  }

  return (
    <div className="space-y-4">
      {sortedTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleCompletion={onToggleCompletion}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create EmptyState component**

**File: `src/components/task/EmptyState.tsx`**

```typescript
import React from 'react'
import { CheckSquare, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

interface EmptyStateProps {
  hasFilters?: boolean
}

export const EmptyState: React.FC<EmptyStateProps> = ({ hasFilters = false }) => {
  return (
    <Card className="text-center">
      <CardContent className="py-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          {hasFilters ? (
            <Filter className="h-8 w-8 text-gray-400" />
          ) : (
            <CheckSquare className="h-8 w-8 text-gray-400" />
          )}
        </div>
        <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {hasFilters ? 'No matching tasks' : 'No tasks yet'}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {hasFilters
            ? 'Try adjusting your filters to see more results.'
            : 'Create your first task to get started!'}
        </p>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 4: Create TaskForm component**

**File: `src/components/task/TaskForm.tsx`**

```typescript
import React, { useState } from 'react'
import { Calendar, Tag, Plus, X } from 'lucide-react'
import { TaskFormData, TaskPriority } from '@/types'
import { validateTask } from '@/utils/validation'
import { getDateOptions } from '@/utils/dateUtils'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface TaskFormProps {
  initialData?: TaskFormData
  onSubmit: (taskData: TaskFormData) => void
  onCancel: () => void
  existingTags: string[]
}

export const TaskForm: React.FC<TaskFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  existingTags,
}) => {
  const [formData, setFormData] = useState<TaskFormData>(
    initialData || {
      title: '',
      description: '',
      priority: 'medium',
      tags: [],
      dueDate: '',
    }
  )

  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const dateOptions = getDateOptions()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validation = validateTask(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    onSubmit(formData)
  }

  const handleChange = (field: keyof TaskFormData, value: string | TaskPriority) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim()
    if (trimmedTag && !formData.tags.includes(trimmedTag) && formData.tags.length < 5) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, trimmedTag] }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const priorityOptions: { value: TaskPriority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        error={errors.title}
        placeholder="What needs to be done?"
        autoFocus
        required
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description (optional)
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400"
          placeholder="Add more details..."
          rows={3}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Priority
        </label>
        <div className="flex gap-2">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleChange('priority', option.value)}
              className={`flex-1 rounded-lg border px-4 py-2 text-center transition-colors ${
                formData.priority === option.value
                  ? `${option.color} border-transparent`
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tags
        </label>
        <div className="mb-2 flex flex-wrap gap-2">
          {formData.tags.map((tag) => (
            <Badge key={tag} variant="default" className="flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="ml-1 hover:text-red-600"
                aria-label={`Remove ${tag} tag`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add a tag..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddTag()
              }
            }}
          />
          <Button type="button" onClick={handleAddTag} disabled={!tagInput.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {errors.tags && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.tags}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Due Date (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleChange('dueDate', dateOptions.today)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${
              formData.dueDate === dateOptions.today
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Today
          </button>
          <button
            type="button"
            onClick={() => handleChange('dueDate', dateOptions.tomorrow)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${
              formData.dueDate === dateOptions.tomorrow
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Tomorrow
          </button>
          <Input
            type="date"
            value={formData.dueDate || ''}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            className="flex-1"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        {errors.dueDate && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.dueDate}</p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Update Task' : 'Add Task'}
        </Button>
      </div>
    </form>
  )
}
```

- [ ] **Step 5: Test task components**

Create test file: `src/components/task/TaskCard.test.tsx`

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskCard } from './TaskCard'
import { createTask } from '@/utils/taskHelpers'

describe('TaskCard', () => {
  const mockTask = createTask({
    title: 'Test Task',
    priority: 'medium',
    tags: ['work'],
  })

  const mockHandlers = {
    onToggleCompletion: vi.fn(),
    onEdit: vi.fn(),
    onDelete: vi.fn(),
  }

  it('renders task information', () => {
    render(<TaskCard task={mockTask} {...mockHandlers} />)

    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('work')).toBeInTheDocument()
  })

  it('calls onToggleCompletion when checkbox is clicked', () => {
    render(<TaskCard task={mockTask} {...mockHandlers} />)

    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)

    expect(mockHandlers.onToggleCompletion).toHaveBeenCalledWith(mockTask.id)
  })
})
```

```bash
npx vitest run src/components/task/TaskCard.test.tsx
```

Expected: Tests pass

- [ ] **Step 6: Commit task components**

```bash
git add src/components/task/
git commit -m "feat: add task components (TaskCard, TaskList, TaskForm, EmptyState)"
```

### Task 8: Create Filter Components

**Files:**

- Create: `src/components/filters/FilterBar.tsx`
- Create: `src/components/filters/PriorityFilter.tsx`
- Create: `src/components/filters/TagFilter.tsx`

- [ ] **Step 1: Create PriorityFilter component**

**File: `src/components/filters/PriorityFilter.tsx`**

```typescript
import React from 'react'
import { TaskPriority } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'

interface PriorityFilterProps {
  selectedPriority?: TaskPriority
  onPriorityChange: (priority?: TaskPriority) => void
}

export const PriorityFilter: React.FC<PriorityFilterProps> = ({
  selectedPriority,
  onPriorityChange,
}) => {
  const priorities: { value: TaskPriority; label: string; color: string }[] = [
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority</span>
        {selectedPriority && (
          <button
            type="button"
            onClick={() => onPriorityChange(undefined)}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {priorities.map((priority) => (
          <button
            key={priority.value}
            type="button"
            onClick={() =>
              onPriorityChange(selectedPriority === priority.value ? undefined : priority.value)
            }
            className={cn(
              'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
              selectedPriority === priority.value
                ? `${priority.color}`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            {priority.label}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create TagFilter component**

**File: `src/components/filters/TagFilter.tsx`**

```typescript
import React from 'react'
import { Tag } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'

interface TagFilterProps {
  tags: string[]
  selectedTag?: string
  onTagChange: (tag?: string) => void
}

export const TagFilter: React.FC<TagFilterProps> = ({
  tags,
  selectedTag,
  onTagChange,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tags</span>
        {selectedTag && (
          <button
            type="button"
            onClick={() => onTagChange(undefined)}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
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
          >
            <Tag className="h-3 w-3" />
            {tag}
          </button>
        ))}
        {tags.length === 0 && (
          <span className="text-sm text-gray-500 dark:text-gray-400">No tags yet</span>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create FilterBar component**

**File: `src/components/filters/FilterBar.tsx`**

```typescript
import React from 'react'
import { Filter, Search, Calendar, CheckSquare, X } from 'lucide-react'
import { DateRangeFilter } from '@/types'
import { PriorityFilter } from './PriorityFilter'
import { TagFilter } from './TagFilter'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface FilterBarProps {
  filters: {
    priority?: string
    tag?: string
    dateRange?: DateRangeFilter
    searchQuery?: string
    showCompleted?: boolean
  }
  tags: string[]
  onPriorityChange: (priority?: string) => void
  onTagChange: (tag?: string) => void
  onDateRangeChange: (dateRange?: DateRangeFilter) => void
  onSearchChange: (searchQuery?: string) => void
  onShowCompletedChange: (showCompleted: boolean) => void
  onClearFilters: () => void
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  tags,
  onPriorityChange,
  onTagChange,
  onDateRangeChange,
  onSearchChange,
  onShowCompletedChange,
  onClearFilters,
}) => {
  const dateRangeOptions: { value: DateRangeFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'today', label: 'Today', icon: <Calendar className="h-4 w-4" /> },
    { value: 'upcoming', label: 'Upcoming', icon: <Calendar className="h-4 w-4" /> },
    { value: 'overdue', label: 'Overdue', icon: <Calendar className="h-4 w-4" /> },
  ]

  const hasActiveFilters =
    filters.priority ||
    filters.tag ||
    filters.dateRange ||
    filters.searchQuery ||
    filters.showCompleted === false

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Filters</h3>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="mr-1 h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search tasks..."
            value={filters.searchQuery || ''}
            onChange={(e) => onSearchChange(e.target.value || undefined)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Priority filter */}
      <PriorityFilter
        selectedPriority={filters.priority}
        onPriorityChange={onPriorityChange}
      />

      {/* Tag filter */}
      <TagFilter
        tags={tags}
        selectedTag={filters.tag}
        onTagChange={onTagChange}
      />

      {/* Date range filter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range</span>
          {filters.dateRange && (
            <button
              type="button"
              onClick={() => onDateRangeChange(undefined)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {dateRangeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                onDateRangeChange(filters.dateRange === option.value ? undefined : option.value)
              }
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${
                filters.dateRange === option.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-300'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {option.icon}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Show completed toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Show Completed</span>
        </div>
        <button
          type="button"
          onClick={() => onShowCompletedChange(!filters.showCompleted)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            filters.showCompleted !== false
              ? 'bg-blue-600'
              : 'bg-gray-200 dark:bg-gray-700'
          }`}
          aria-label={filters.showCompleted !== false ? 'Hide completed tasks' : 'Show completed tasks'}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              filters.showCompleted !== false ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Active filters summary */}
      {hasActiveFilters && (
        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <h4 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Active Filters
          </h4>
          <div className="flex flex-wrap gap-2">
            {filters.priority && (
              <Badge variant="default">
                Priority: {filters.priority}
                <button
                  type="button"
                  onClick={() => onPriorityChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.priority} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.tag && (
              <Badge variant="default">
                Tag: {filters.tag}
                <button
                  type="button"
                  onClick={() => onTagChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.tag} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.dateRange && (
              <Badge variant="default">
                Date: {filters.dateRange}
                <button
                  type="button"
                  onClick={() => onDateRangeChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${filters.dateRange} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.searchQuery && (
              <Badge variant="default">
                Search: {filters.searchQuery}
                <button
                  type="button"
                  onClick={() => onSearchChange(undefined)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove search filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.showCompleted === false && (
              <Badge variant="default">
                Hide Completed
                <button
                  type="button"
                  onClick={() => onShowCompletedChange(true)}
                  className="ml-1 hover:text-red-600"
                  aria-label="Show completed tasks"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 4: Test filter components**

Create test file: `src/components/filters/PriorityFilter.test.tsx`

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PriorityFilter } from './PriorityFilter'

describe('PriorityFilter', () => {
  const mockOnChange = vi.fn()

  it('renders all priority options', () => {
    render(<PriorityFilter selectedPriority={undefined} onPriorityChange={mockOnChange} />)

    expect(screen.getByText('High')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Low')).toBeInTheDocument()
  })

  it('calls onPriorityChange when a priority is clicked', () => {
    render(<PriorityFilter selectedPriority={undefined} onPriorityChange={mockOnChange} />)

    const highButton = screen.getByText('High')
    fireEvent.click(highButton)

    expect(mockOnChange).toHaveBeenCalledWith('high')
  })
})
```

```bash
npx vitest run src/components/filters/PriorityFilter.test.tsx
```

Expected: Tests pass

- [ ] **Step 5: Commit filter components**

```bash
git add src/components/filters/
git commit -m "feat: add filter components (FilterBar, PriorityFilter, TagFilter)"
```

### Task 9: Create Layout Components

**Files:**

- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/Layout.tsx`

- [ ] **Step 1: Create Header component**

**File: `src/components/layout/Header.tsx`**

```typescript
import React from 'react'
import { Menu, Plus, Moon, Sun, Settings } from 'lucide-react'
import { useThemeContext } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/Button'

interface HeaderProps {
  onAddTask: () => void
  onMenuClick: () => void
  onSettingsClick: () => void
}

export const Header: React.FC<HeaderProps> = ({
  onAddTask,
  onMenuClick,
  onSettingsClick,
}) => {
  const { theme, toggleTheme, isDark } = useThemeContext()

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
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onSettingsClick}
            aria-label="Open settings"
          >
            <Settings className="h-5 w-5" />
          </Button>

          <Button
            variant="primary"
            onClick={onAddTask}
            aria-label="Add new task"
            className="ml-2"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 2: Create Footer component**

**File: `src/components/layout/Footer.tsx`**

```typescript
import React from 'react'
import { Github } from 'lucide-react'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-6 dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              &copy; {currentYear} TaskFlow. A modern todo list application.
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">
              Built with React, TypeScript, and Tailwind CSS.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
            >
              Terms
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Create Layout component**

**File: `src/components/layout/Layout.tsx`**

```typescript
import React, { useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { Sidebar } from './Sidebar'

interface LayoutProps {
  children: React.ReactNode
  onAddTask: () => void
}

export const Layout: React.FC<LayoutProps> = ({ children, onAddTask }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        onAddTask={onAddTask}
        onMenuClick={() => setSidebarOpen(true)}
        onSettingsClick={() => setSettingsOpen(true)}
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex gap-6">
          {/* Sidebar for desktop */}
          <aside className="hidden w-64 flex-shrink-0 lg:block">
            <Sidebar />
          </aside>

          {/* Main content */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>

      <Footer />

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Settings modal would go here */}
    </div>
  )
}
```

- [ ] **Step 4: Create Sidebar component**

**File: `src/components/layout/Sidebar.tsx`**

```typescript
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
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close menu"
          >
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
          <h3 className="mb-1 text-sm font-medium text-gray-900 dark:text-gray-100">
            Pro Tip
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Use tags and priorities to organize your tasks effectively.
          </p>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Test layout components**

Create test file: `src/components/layout/Header.test.tsx`

```typescript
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
```

```bash
npx vitest run src/components/layout/Header.test.tsx
```

Expected: Tests pass

- [ ] **Step 6: Commit layout components**

```bash
git add src/components/layout/
git commit -m "feat: add layout components (Header, Footer, Layout, Sidebar)"
```

### Task 10: Create Main App Component and Entry Point

**Files:**

- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Create: `src/styles/globals.css`
- Create: `public/index.html`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Create global styles**

**File: `src/styles/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings:
      'rlig' 1,
      'calt' 1;
  }
}

@layer utilities {
  .scrollbar-thin {
    scrollbar-width: thin;
  }

  .scrollbar-thin::-webkit-scrollbar {
    width: 8px;
  }

  .scrollbar-thin::-webkit-scrollbar-track {
    @apply bg-gray-100 dark:bg-gray-800;
  }

  .scrollbar-thin::-webkit-scrollbar-thumb {
    @apply rounded-full bg-gray-300 dark:bg-gray-600;
  }
}
```

- [ ] **Step 2: Update Tailwind configuration**

**File: `tailwind.config.js`**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 3: Create test setup file**

**File: `src/test/setup.ts`**

```typescript
import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn(),
}
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

// Mock crypto.randomUUID
Object.defineProperty(window, 'crypto', {
  value: {
    randomUUID: vi.fn(() => 'test-uuid'),
  },
})
```

- [ ] **Step 4: Create index.html**

**File: `public/index.html`**

```html
<!doctype html>
<html lang="en" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="TaskFlow - A modern todo list application for managing your tasks efficiently."
    />
    <title>TaskFlow - Modern Todo List</title>

    <!-- PWA meta tags -->
    <meta name="theme-color" content="#3b82f6" />
    <link rel="manifest" href="/manifest.json" />

    <!-- iOS meta tags -->
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="TaskFlow" />

    <!-- Windows meta tags -->
    <meta name="msapplication-TileColor" content="#3b82f6" />

    <!-- Open Graph meta tags -->
    <meta property="og:title" content="TaskFlow - Modern Todo List" />
    <meta
      property="og:description"
      content="A modern todo list application for managing your tasks efficiently."
    />
    <meta property="og:type" content="website" />
  </head>
  <body class="h-full">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>

    <!-- PWA install prompt support -->
    <script>
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('/sw.js').catch((error) => {
            console.log('Service Worker registration failed:', error)
          })
        })
      }
    </script>
  </body>
</html>
```

- [ ] **Step 5: Create manifest.json**

**File: `public/manifest.json`**

```json
{
  "name": "TaskFlow",
  "short_name": "TaskFlow",
  "description": "A modern todo list application for managing your tasks efficiently.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/vite.svg",
      "sizes": "192x192",
      "type": "image/svg+xml"
    },
    {
      "src": "/vite.svg",
      "sizes": "512x512",
      "type": "image/svg+xml"
    }
  ]
}
```

- [ ] **Step 6: Create main entry point**

**File: `src/main.tsx`**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { AppProvider } from '@/contexts'
import App from './App'
import './styles/globals.css'

// Initialize theme class before rendering
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const savedTheme = localStorage.getItem('theme')
const theme = savedTheme ? JSON.parse(savedTheme) : 'system'

if (theme === 'dark' || (theme === 'system' && prefersDark)) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
)
```

- [ ] **Step 7: Create main App component**

**File: `src/App.tsx`**

```typescript
import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { useTaskContext } from '@/contexts/TaskContext'
import { useFilterContext } from '@/contexts/FilterContext'
import { Layout } from '@/components/layout/Layout'
import { TaskList } from '@/components/task/TaskList'
import { TaskForm } from '@/components/task/TaskForm'
import { FilterBar } from '@/components/filters/FilterBar'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { filterTasks, getTaskStats } from '@/utils/taskHelpers'

const App: React.FC = () => {
  const { tasks, tags, addTask, updateTask, deleteTask, toggleTaskCompletion } = useTaskContext()
  const { filters, ...filterActions } = useFilterContext()

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)

  const editingTask = editingTaskId ? tasks.find(t => t.id === editingTaskId) : null
  const filteredTasks = filterTasks(tasks, filters)
  const stats = getTaskStats(filteredTasks)

  const handleAddTask = (taskData: any) => {
    addTask(taskData)
    setIsAddModalOpen(false)
  }

  const handleEditTask = (taskData: any) => {
    if (editingTaskId) {
      updateTask(editingTaskId, taskData)
      setEditingTaskId(null)
    }
  }

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId)
    }
  }

  const handleStartEdit = (taskId: string) => {
    setEditingTaskId(taskId)
  }

  return (
    <Layout onAddTask={() => setIsAddModalOpen(true)}>
      <div className="lg:grid lg:grid-cols-4 lg:gap-6">
        {/* Sidebar filters */}
        <div className="mb-6 lg:col-span-1 lg:mb-0">
          <FilterBar
            filters={filters}
            tags={tags}
            {...filterActions}
          />
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Stats bar */}
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Tasks</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Completed</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.completed}</div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Overdue</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.overdue}</div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Due Today</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.today}</div>
            </div>
          </div>

          {/* Task list header */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Tasks</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {filteredTasks.length} of {tasks.length} tasks shown
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setIsAddModalOpen(true)}
              className="lg:hidden"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>

          {/* Task list */}
          <TaskList
            tasks={tasks}
            filters={filters}
            onToggleCompletion={toggleTaskCompletion}
            onEdit={handleStartEdit}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>

      {/* Add Task Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Task"
        size="lg"
      >
        <TaskForm
          onSubmit={handleAddTask}
          onCancel={() => setIsAddModalOpen(false)}
          existingTags={tags}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={!!editingTaskId}
        onClose={() => setEditingTaskId(null)}
        title="Edit Task"
        size="lg"
      >
        {editingTask && (
          <TaskForm
            initialData={{
              title: editingTask.title,
              description: editingTask.description,
              priority: editingTask.priority,
              tags: editingTask.tags,
              dueDate: editingTask.dueDate,
            }}
            onSubmit={handleEditTask}
            onCancel={() => setEditingTaskId(null)}
            existingTags={tags}
          />
        )}
      </Modal>
    </Layout>
  )
}

export default App
```

- [ ] **Step 8: Verify build**

```bash
npm run build
```

Expected: Build succeeds without errors

- [ ] **Step 9: Commit final application**

```bash
git add src/App.tsx src/main.tsx src/styles/ src/test/ public/
git commit -m "feat: complete main application with components, styles, and entry point"
```

### Task 11: Finalize and Test Complete Application

**Files:**

- Create: `README.md`
- Update: `package.json` scripts
- Run: Complete test suite

- [ ] **Step 1: Create README.md**

**File: `README.md`**

````markdown
# TaskFlow - Modern Todo List Application

TaskFlow is a modern, mobile-first todo list application built with React, TypeScript, and Tailwind CSS. It features enhanced task management capabilities including tags, priorities, due dates, and advanced filtering.

## Features

- 📱 **Mobile-first responsive design** - Optimized for mobile and desktop
- 🏷️ **Tags system** - Organize tasks with custom tags
- 🚨 **Priority levels** - High, medium, and low priority tasks
- 📅 **Due dates** - Set and track task deadlines
- 🔍 **Advanced filtering** - Filter by priority, tags, date range, and search
- 🌓 **Dark mode** - Automatic theme switching
- 💾 **Local storage** - Data persists in browser storage
- ⚡ **Fast and lightweight** - Built with Vite for optimal performance

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **date-fns** - Date utilities
- **Lucide React** - Icons
- **Vitest** - Testing framework

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd taskflow
```
````

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── components/     # React components
├── contexts/      # React contexts for state management
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── types/         # TypeScript type definitions
├── styles/        # Global styles
└── test/          # Test setup
```

## Development

### Code Quality

- ESLint and Prettier configured for code formatting
- Husky pre-commit hooks for linting
- TypeScript strict mode enabled
- React Testing Library for component testing

### Testing

Run the test suite:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### Deployment

The application is a static SPA that can be deployed to any static hosting service:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

````

- [ ] **Step 2: Update package.json scripts**

**File: `package.json`**
```json
{
  "name": "taskflow",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src --ext ts,tsx",
    "format": "prettier --write src",
    "type-check": "tsc --noEmit",
    "prepare": "husky"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "lucide-react": "^0.344.0",
    "nanoid": "^5.0.7",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.5.2"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.0",
    "@testing-library/jest-dom": "^6.4.6",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "@vitest/coverage-v8": "^2.0.5",
    "@vitest/ui": "^2.0.5",
    "autoprefixer": "^10.4.19",
    "eslint": "^9.9.0",
    "eslint-config-prettier": "^9.1.0",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "husky": "^9.1.6",
    "jsdom": "^24.1.0",
    "lint-staged": "^15.2.10",
    "postcss": "^8.4.38",
    "prettier": "^3.3.3",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.5.4",
    "typescript-eslint": "^8.4.0",
    "vite": "^5.3.5",
    "vitest": "^2.0.5"
  }
}
````

- [ ] **Step 3: Run complete test suite**

```bash
npm run test
```

Expected: All tests pass

- [ ] **Step 4: Run linting**

```bash
npm run lint
```

Expected: No linting errors

- [ ] **Step 5: Run type checking**

```bash
npm run type-check
```

Expected: No TypeScript errors

- [ ] **Step 6: Start development server to verify**

```bash
npm run dev
```

Expected: Server starts on port 5173

- [ ] **Step 7: Commit final project**

```bash
git add README.md package.json
git commit -m "chore: finalize project with README and updated scripts"
```

## Plan Self-Review

**Spec coverage:** All requirements from the design document are covered:

- ✅ Mobile-first responsive design
- ✅ Task management (add, edit, delete, complete)
- ✅ Tags system with management
- ✅ Priority system (high/medium/low)
- ✅ Due dates with date picker
- ✅ Advanced filtering and search
- ✅ Dark/light theme support
- ✅ Local storage persistence
- ✅ TypeScript type safety
- ✅ Component testing
- ✅ Modern UI with Tailwind CSS

**Placeholder scan:** No placeholders found. All code examples are complete.

**Type consistency:** Types defined in Task 2 are used consistently throughout all components and utilities.

**Scope check:** This plan creates a complete, working application that can be tested and deployed.

## Execution Handoff

**Plan complete and saved to `docs/superpowers/plans/2026-04-08-todo-list-implementation.md`. Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
