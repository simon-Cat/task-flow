<template>
  <div class="column-list">
    <transition-group name="list" tag="div" class="columns-container">
      <column-item
        v-for="column in columns"
        :key="column.id"
        :column="column"
        draggable="true"
        @dragstart="onColumnDragStart($event, column)"
        @dragover="onColumnDragOver"
        @drop="onColumnDrop($event, column)"
        @dragend="onColumnDragEnd"
      />
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBoardStore } from '../../stores/boardStore'
import type { Column } from '../../types'
import ColumnItem from './ColumnItem.vue'

const boardStore = useBoardStore()

const columns = computed(() => boardStore.sortedColumns)
const draggedColumn = ref<Column | null>(null)
const draggedOverColumn = ref<Column | null>(null)

function onColumnDragStart(event: DragEvent, column: Column) {
  draggedColumn.value = column
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('columnId', column.id)
  }
}

function onColumnDragOver(event: DragEvent) {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

function onColumnDrop(event: DragEvent, targetColumn: Column) {
  event.preventDefault()

  if (!draggedColumn.value || draggedColumn.value.id === targetColumn.id) {
    return
  }

  const fromIndex = columns.value.indexOf(draggedColumn.value)
  const toIndex = columns.value.indexOf(targetColumn)

  if (fromIndex !== -1 && toIndex !== -1) {
    boardStore.reorderColumns(fromIndex, toIndex)
  }
}

function onColumnDragEnd() {
  draggedColumn.value = null
  draggedOverColumn.value = null
}
</script>

<style scoped>
.column-list {
  display: flex;
  gap: 1rem;
  height: 100%;
}

.columns-container {
  display: flex;
  gap: 1rem;
  height: 100%;
}

.list-move {
  transition: transform 0.2s ease;
}
</style>
