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
import { TaskFormData, Task } from '@/types'

const App: React.FC = () => {
  const { tasks, tags, addTask, updateTask, deleteTask, toggleTaskCompletion } = useTaskContext()
  const {
    filters,
    setPriority,
    setTag,
    setDateRange,
    setSearchQuery,
    setShowCompleted,
    clearFilters,
  } = useFilterContext()

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)

  const editingTask = editingTaskId ? tasks.find((t) => t.id === editingTaskId) : null
  const filteredTasks = filterTasks(tasks, filters)
  const stats = getTaskStats(filteredTasks)

  const handleAddTask = (taskData: TaskFormData) => {
    addTask(taskData)
    setIsAddModalOpen(false)
  }

  const handleEditTask = (taskData: TaskFormData) => {
    if (editingTaskId) {
      // Convert TaskFormData to Partial<Task> for updateTask
      const updates: Partial<Task> = {
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        tags: taskData.tags,
        dueDate: taskData.dueDate,
      }
      updateTask(editingTaskId, updates)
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
            onPriorityChange={setPriority}
            onTagChange={setTag}
            onDateRangeChange={setDateRange}
            onSearchChange={setSearchQuery}
            onShowCompletedChange={setShowCompleted}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Stats bar */}
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Tasks</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.total}
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Completed</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.completed}
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Overdue</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.overdue}
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
              <div className="text-sm text-gray-500 dark:text-gray-400">Due Today</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.today}
              </div>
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
            <Button variant="primary" onClick={() => setIsAddModalOpen(true)} className="lg:hidden">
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
