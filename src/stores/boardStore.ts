import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Column, Board } from '../types'

export const useBoardStore = defineStore('board', () => {
  const columns = ref<Column[]>([])
  const activeBoard = ref<Board | null>(null)

  const sortedColumns = computed(() => [...columns.value].sort((a, b) => a.order - b.order))

  function getColumnById(id: string) {
    return columns.value.find((c) => c.id === id)
  }

  function addColumn(title: string) {
    // Add column logic
  }

  function removeColumn(id: string) {
    // Remove column logic
  }

  function reorderColumns(fromIndex: number, toIndex: number) {
    // Reorder columns logic
  }

  function updateColumn(id: string, updates: Partial<Column>) {
    // Update column logic
  }

  return {
    columns,
    activeBoard,
    sortedColumns,
    getColumnById,
    addColumn,
    removeColumn,
    reorderColumns,
    updateColumn,
  }
})
