import { useState, useCallback, useRef, useEffect } from 'react'
import { Task, TaskFormData } from '@/types'
import { createTask } from '@/utils/taskHelpers'
import { loadTasks, saveTasks, loadTags, saveTags } from '@/utils/storage'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [tags, setTags] = useState<string[]>(() => loadTags())

  // Refs to track previous values for optimization
  const prevTasksRef = useRef<Task[]>(tasks)
  const prevTagsRef = useRef<string[]>(tags)

  // Save to localStorage only when tasks or tags actually change
  useEffect(() => {
    if (tasks !== prevTasksRef.current) {
      saveTasks(tasks)
      prevTasksRef.current = tasks
    }

    if (tags !== prevTagsRef.current) {
      saveTags(tags)
      prevTagsRef.current = tags
    }
  }, [tasks, tags])

  const addTask = useCallback(
    (taskData: TaskFormData) => {
      const newTask = createTask(taskData)
      const newTasks = [...tasks, newTask]

      // Extract new tags
      const newTags = Array.from(new Set([...tags, ...taskData.tags]))

      setTasks(newTasks)
      setTags(newTags)
    },
    [tasks, tags]
  )

  const updateTask = useCallback(
    (taskId: string, updates: Partial<Task>) => {
      const newTasks = tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
      setTasks(newTasks)
    },
    [tasks]
  )

  const deleteTask = useCallback(
    (taskId: string) => {
      const newTasks = tasks.filter((task) => task.id !== taskId)
      setTasks(newTasks)
    },
    [tasks]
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
    },
    [tasks]
  )

  const clearCompletedTasks = useCallback(() => {
    const newTasks = tasks.filter((task) => !task.completed)
    setTasks(newTasks)
  }, [tasks])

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
