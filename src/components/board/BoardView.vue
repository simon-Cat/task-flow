<template>
  <div class="board-view">
    <!-- Board container with horizontal scroll -->
    <div class="board-container">
      <div class="board-scroll">
        <column-list />
        <add-column />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBoardStore } from '../../stores/boardStore'
import { useUIStore } from '../../stores/uiStore'
import ColumnList from './ColumnList.vue'
import AddColumn from './AddColumn.vue'

const boardStore = useBoardStore()
const uiStore = useUIStore()

const columns = computed(() => boardStore.sortedColumns)
</script>

<style scoped>
.board-view {
  height: 100%;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.board-container {
  flex: 1;
  overflow: auto;
  padding: 1rem;
}

.board-scroll {
  display: flex;
  gap: 1rem;
  min-width: min-content;
  height: 100%;
}
</style>
