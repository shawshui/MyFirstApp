import React, { ReactNode } from 'react'
import { TaskProvider } from './TaskContext'
import { FilterProvider } from './FilterContext'
import { ThemeProvider } from './ThemeContext'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <TaskProvider>
        <FilterProvider>{children}</FilterProvider>
      </TaskProvider>
    </ThemeProvider>
  )
}
