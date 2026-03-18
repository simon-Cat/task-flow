<template>
  <div
    class="task-card"
    :class="[
      'bg-white dark:bg-slate-800',
      'rounded-lg shadow hover:shadow-md',
      'p-3 cursor-pointer transition-all',
      'border-l-4',
      priorityBorderClass,
      isDragging && 'opacity-50'
    ]"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
    @click="openModal"
  >
    <!-- Title -->
    <h3 class="text-sm font-semibold text-slate-900 dark:text-white mb-2 truncate">
      {{ task.title }}
    </h3>

    <!-- Tags -->
    <div v-if="task.tags.length > 0" class="flex flex-wrap gap-1 mb-2">
      <tag-badge
        v-for="tagId in task.tags"
        :key="tagId"
        :tag="getTagById(tagId)"
        :removable="false"
      />
    </div>

    <!-- Priority & Due Date -->
    <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
      <span :class="['px-2 py-1 rounded', priorityBgClass]">
        {{ getPriorityLabel() }}
      </span>
      <span v-if="task.dueDate" class="text-slate-400">
        {{ formatDate(task.dueDate) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTaskStore } from '../../stores/taskStore'
import { useTagStore } from '../../stores/tagStore'
import { useUIStore } from '../../stores/uiStore'
import type { Task } from '../../types'
import TagBadge from '../common/TagBadge.vue'

interface Props {
  task: Task
}

const props = defineProps<Props>()

const taskStore = useTaskStore()
const tagStore = useTagStore()
const uiStore = useUIStore()

const isDragging = ref(false)

const priorityBorderClass = computed(() => {
  const borderColors = {
    low: 'border-emerald-500',
    medium: 'border-amber-500',
    high: 'border-red-500',
  }
  return borderColors[props.task.priority]
})

const priorityBgClass = computed(() => {
  const bgColors = {
    low: 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200',
    medium: 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200',
    high: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
  }
  return bgColors[props.task.priority]
})

function getPriorityLabel(): string {
  const labels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  }
  return labels[props.task.priority]
}

function getTagById(tagId: string) {
  return tagStore.tags.find((t) => t.id === tagId)
}

function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('ru-RU', {
    month: 'short',
    day: 'numeric',
  })
}

function onDragStart(event: DragEvent) {
  isDragging.value = true
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('taskId', props.task.id)
  }
}

function onDragEnd() {
  isDragging.value = false
}

function openModal() {
  taskStore.selectedTask = props.task
  uiStore.openModal()
}
</script>

<style scoped>
.task-card {
  user-select: none;
}

.task-card:hover {
  border-left-width: 6px;
}
</style>
