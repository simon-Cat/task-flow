import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, TaskCreateDTO, TaskUpdateDTO } from '../types'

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
    // Add task logic
  }

  function updateTask(id: string, updates: TaskUpdateDTO) {
    // Update task logic
  }

  function deleteTask(id: string) {
    // Delete task logic
  }

  function moveTask(taskId: string, toColumnId: string, newOrder: number) {
    // Move task logic
  }

  function reorderTasks(columnId: string, fromIndex: number, toIndex: number) {
    // Reorder tasks logic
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
