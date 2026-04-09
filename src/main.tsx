import React from 'react'
import ReactDOM from 'react-dom/client'
import { AppProvider } from '@/contexts'
import App from './App'
import './styles/globals.css'

// Initialize theme class before rendering
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const savedTheme = localStorage.getItem('theme')
let theme = 'system'

if (savedTheme) {
  try {
    // Try to parse as JSON first (for backward compatibility)
    theme = JSON.parse(savedTheme)
  } catch {
    // If parsing fails, use the raw string value
    theme = savedTheme
  }
}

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
