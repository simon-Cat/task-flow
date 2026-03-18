<template>
  <div class="column-item">
    <!-- Column header -->
    <div class="column-header">
      <div class="header-content">
        <div v-if="!isEditing" class="column-title-row">
          <h2 class="column-title">{{ column.title }}</h2>
          <span class="task-count">{{ taskCount }}</span>
        </div>

        <input
          v-else
          v-model="editingTitle"
          ref="editInput"
          type="text"
          class="column-title-input"
          @keyup.enter="saveTitle"
          @keyup.escape="cancelEdit"
          @blur="saveTitle"
        />
      </div>

      <!-- Column actions -->
      <div class="column-actions">
        <button
          v-if="!isEditing"
          class="action-btn"
          title="Rename column"
          @click="startEdit"
        >
          ✎
        </button>
        <button
          class="action-btn delete-btn"
          title="Delete column"
          @click="deleteColumn"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- Column color indicator -->
    <div v-if="column.color" class="color-indicator" :style="{ backgroundColor: column.color }"></div>

    <!-- Tasks list with drag-and-drop -->
    <div class="column-body">
      <div
        class="tasks-container"
        @dragover.prevent="onTaskDragOver"
        @drop="onTaskDrop"
      >
        <task-card
          v-for="task in columnTasks"
          :key="task.id"
          :task="task"
          draggable="true"
          @dragstart="onTaskDragStart($event, task)"
        />

        <div v-if="columnTasks.length === 0" class="empty-state">
          No tasks yet
        </div>
      </div>

      <!-- Add task button -->
      <add-task :column-id="column.id" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { useBoardStore } from '../../stores/boardStore'
import { useTaskStore } from '../../stores/taskStore'
import type { Column, Task } from '../../types'
import TaskCard from '../task/TaskCard.vue'
import AddTask from '../task/AddTask.vue'

interface Props {
  column: Column
}

const props = defineProps<Props>()

const boardStore = useBoardStore()
const taskStore = useTaskStore()

const isEditing = ref(false)
const editingTitle = ref(props.column.title)
const editInput = ref<HTMLInputElement>()
const draggedTask = ref<Task | null>(null)

const columnTasks = computed(() => taskStore.getTasksByColumn(props.column.id))
const taskCount = computed(() => columnTasks.value.length)

function startEdit() {
  isEditing.value = true
  editingTitle.value = props.column.title
  nextTick(() => {
    editInput.value?.select()
  })
}

function saveTitle() {
  const newTitle = editingTitle.value.trim()
  if (newTitle && newTitle !== props.column.title) {
    boardStore.updateColumn(props.column.id, { title: newTitle })
  }
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
  editingTitle.value = props.column.title
}

function deleteColumn() {
  if (confirm(`Delete column "${props.column.title}"? All tasks will be removed.`)) {
    boardStore.removeColumn(props.column.id)
  }
}

function onTaskDragStart(event: DragEvent, task: Task) {
  draggedTask.value = task
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('taskId', task.id)
    event.dataTransfer.setData('fromColumnId', props.column.id)
  }
}

function onTaskDragOver(event: DragEvent) {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

function onTaskDrop(event: DragEvent) {
  event.preventDefault()
  const taskId = event.dataTransfer?.getData('taskId')
  const fromColumnId = event.dataTransfer?.getData('fromColumnId')

  if (taskId && fromColumnId) {
    const newOrder = columnTasks.value.length
    taskStore.moveTask(taskId, props.column.id, newOrder)
  }
}
</script>

<style scoped>
.column-item {
  width: 350px;
  min-width: 350px;
  height: 100%;
  background: white;
  dark:bg-slate-700;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s ease;
}

.column-item:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.header-content {
  flex: 1;
  min-width: 0;
}

.column-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.column-title {
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.column-title-input {
  width: 100%;
  padding: 0.25rem 0.5rem;
  border: 2px solid #3b82f6;
  border-radius: 0.25rem;
  font-size: 1rem;
  font-weight: 600;
}

.task-count {
  background: #f3f4f6;
  color: #6b7280;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
}

.column-actions {
  display: flex;
  gap: 0.25rem;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

.action-btn {
  padding: 0.25rem 0.5rem;
  background: #f3f4f6;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  color: #6b7280;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #e5e7eb;
  color: #1f2937;
}

.action-btn.delete-btn:hover {
  background: #fee2e2;
  color: #dc2626;
}

.color-indicator {
  height: 2px;
  flex-shrink: 0;
}

.column-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tasks-container {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.empty-state {
  padding: 1rem;
  text-align: center;
  color: #9ca3af;
  font-size: 0.875rem;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .column-item {
    background: #1e293b;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .column-header {
    border-bottom-color: #334155;
  }

  .column-title {
    color: #f1f5f9;
  }

  .task-count {
    background: #334155;
    color: #cbd5e1;
  }

  .action-btn {
    background: #334155;
    color: #94a3b8;
  }

  .action-btn:hover {
    background: #475569;
    color: #f1f5f9;
  }

  .action-btn.delete-btn:hover {
    background: #7f1d1d;
    color: #fca5a5;
  }
}
</style>
