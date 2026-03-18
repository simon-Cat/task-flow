import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Column, Board } from '../types'
import { generateId } from '../utils/uuid'

export const useBoardStore = defineStore('board', () => {
  const columns = ref<Column[]>([])
  const activeBoard = ref<Board | null>(null)

  const sortedColumns = computed(() => [...columns.value].sort((a, b) => a.order - b.order))

  function getColumnById(id: string) {
    return columns.value.find((c) => c.id === id)
  }

  function addColumn(title: string) {
    const maxOrder = columns.value.length > 0
      ? Math.max(...columns.value.map(c => c.order)) + 1
      : 0

    const newColumn: Column = {
      id: generateId(),
      title: title.trim(),
      order: maxOrder,
    }

    columns.value.push(newColumn)
  }

  function removeColumn(id: string) {
    const index = columns.value.findIndex(c => c.id === id)
    if (index !== -1) {
      columns.value.splice(index, 1)
      // Recalculate orders
      columns.value.forEach((c, idx) => {
        c.order = idx
      })
    }
  }

  function reorderColumns(fromIndex: number, toIndex: number) {
    const sortedCols = sortedColumns.value
    if (fromIndex < 0 || fromIndex >= sortedCols.length || toIndex < 0 || toIndex >= sortedCols.length) {
      return
    }

    const [movedColumn] = sortedCols.splice(fromIndex, 1)
    sortedCols.splice(toIndex, 0, movedColumn)

    // Update order values
    sortedCols.forEach((col, idx) => {
      col.order = idx
    })
  }

  function updateColumn(id: string, updates: Partial<Column>) {
    const column = getColumnById(id)
    if (column) {
      Object.assign(column, updates)
    }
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
