import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, TaskCreateDTO, TaskUpdateDTO } from '../types'
import { generateId } from '../utils/uuid'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const selectedTask = ref<Task | null>(null)

  function getTasksByColumn(columnId: string) {
    return tasks.value.filter((t) => t.columnId === columnId).sort((a, b) => a.order - b.order)
  }

  const filteredTasks = computed(() => {
    // Apply filters
    return tasks.value
  })

  function addTask(task: TaskCreateDTO) {
    const columnTasks = getTasksByColumn(task.columnId)
    const newOrder = columnTasks.length

    const newTask: Task = {
      id: generateId(),
      title: task.title,
      description: task.description,
      columnId: task.columnId,
      order: newOrder,
      tags: task.tags || [],
      priority: task.priority || 'medium',
      dueDate: task.dueDate,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    tasks.value.push(newTask)
    return newTask
  }

  function updateTask(id: string, updates: TaskUpdateDTO) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) {
      Object.assign(task, updates, { updatedAt: new Date() })
    }
  }

  function deleteTask(id: string) {
    const index = tasks.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      const deletedTask = tasks.value.splice(index, 1)[0]
      if (deletedTask) {
        // Recalculate order for tasks in the same column
        const columnTasks = tasks.value.filter((t) => t.columnId === deletedTask.columnId)
        columnTasks.forEach((t, idx) => {
          t.order = idx
        })
      }
    }
  }

  function moveTask(taskId: string, toColumnId: string, newOrder: number) {
    const task = tasks.value.find((t) => t.id === taskId)
    if (task) {
      const oldColumnId = task.columnId
      task.columnId = toColumnId
      task.order = newOrder
      task.updatedAt = new Date()

      // Recalculate orders for both columns
      if (oldColumnId !== toColumnId) {
        const oldColumnTasks = tasks.value.filter((t) => t.columnId === oldColumnId)
        oldColumnTasks.forEach((t, idx) => {
          t.order = idx
        })
      }

      const newColumnTasks = tasks.value.filter((t) => t.columnId === toColumnId)
      newColumnTasks.forEach((t, idx) => {
        t.order = idx
      })
    }
  }

  function reorderTasks(columnId: string, fromIndex: number, toIndex: number) {
    const columnTasks = getTasksByColumn(columnId)
    if (fromIndex < 0 || fromIndex >= columnTasks.length || toIndex < 0 || toIndex >= columnTasks.length) {
      return
    }

    const movedTask = columnTasks[fromIndex]
    if (!movedTask) return

    columnTasks.splice(fromIndex, 1)
    columnTasks.splice(toIndex, 0, movedTask)

    // Update order values
    columnTasks.forEach((task, idx) => {
      task.order = idx
    })
  }

  return {
    tasks,
    selectedTask,
    getTasksByColumn,
    filteredTasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks,
  }
})
