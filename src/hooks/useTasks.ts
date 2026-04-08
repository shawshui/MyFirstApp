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
