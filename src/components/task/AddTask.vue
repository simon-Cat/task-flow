<template>
  <div class="add-task-container">
    <!-- Expand button or form -->
    <div v-if="!isExpanded" class="add-task-button">
      <button
        class="w-full px-3 py-2 text-left text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2"
        @click="isExpanded = true"
      >
        <span class="text-lg">+</span>
        Add a task
      </button>
    </div>

    <!-- Expanded form -->
    <div v-else class="add-task-form">
      <div class="space-y-3">
        <!-- Title input -->
        <input
          v-model="formData.title"
          ref="titleInput"
          type="text"
          placeholder="Task title"
          class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          @keyup.enter="addTask"
          @keyup.escape="cancelAdd"
        />

        <!-- Description input (optional, collapsible) -->
        <textarea
          v-if="showDescription"
          v-model="formData.description"
          rows="2"
          placeholder="Task description (optional)"
          class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <!-- Priority & Tags row -->
        <div class="flex gap-2 items-center">
          <select
            v-model="formData.priority"
            class="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            v-model="selectedTag"
            class="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            @change="addTagToTask"
          >
            <option value="">Add tag...</option>
            <option
              v-for="tag in availableTags"
              :key="tag.id"
              :value="tag.id"
            >
              {{ tag.name }}
            </option>
          </select>

          <button
            class="px-2 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors"
            title="Add description"
            @click="toggleDescription"
          >
            ⋮
          </button>
        </div>

        <!-- Selected tags -->
        <div v-if="formData.tags.length > 0" class="flex flex-wrap gap-1">
          <tag-badge
            v-for="tagId in formData.tags"
            :key="tagId"
            :tag="getTagById(tagId)"
            @remove="removeTag(tagId)"
          />
        </div>

        <!-- Action buttons -->
        <div class="flex gap-2 justify-end pt-2">
          <button
            class="px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            @click="cancelAdd"
          >
            Cancel
          </button>
          <button
            class="px-3 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="!formData.title.trim()"
            @click="addTask"
          >
            Add Task
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, watch } from 'vue'
import { useTaskStore } from '../../stores/taskStore'
import { useTagStore } from '../../stores/tagStore'
import type { TaskCreateDTO } from '../../types'
import TagBadge from '../common/TagBadge.vue'

interface Props {
  columnId: string
  onTaskAdded?: () => void
}

const props = defineProps<Props>()

const taskStore = useTaskStore()
const tagStore = useTagStore()

const isExpanded = ref(false)
const showDescription = ref(false)
const titleInput = ref<HTMLInputElement>()
const selectedTag = ref('')

const formData = ref({
  title: '',
  description: '',
  tags: [] as string[],
  priority: 'medium' as const,
})

const availableTags = computed(() => {
  return tagStore.tags.filter((t) => !formData.value.tags.includes(t.id))
})

function getTagById(tagId: string) {
  return tagStore.tags.find((t) => t.id === tagId)
}

function toggleDescription() {
  showDescription.value = !showDescription.value
}

function addTagToTask() {
  if (selectedTag.value && !formData.value.tags.includes(selectedTag.value)) {
    formData.value.tags.push(selectedTag.value)
    selectedTag.value = ''
  }
}

function removeTag(tagId: string) {
  const index = formData.value.tags.indexOf(tagId)
  if (index > -1) {
    formData.value.tags.splice(index, 1)
  }
}

function addTask() {
  if (!formData.value.title.trim()) return

  const newTask: TaskCreateDTO = {
    title: formData.value.title.trim(),
    description: formData.value.description || undefined,
    columnId: props.columnId,
    order: 0,
    tags: formData.value.tags,
    priority: formData.value.priority,
  }

  taskStore.addTask(newTask)
  resetForm()
  props.onTaskAdded?.()
}

function cancelAdd() {
  resetForm()
  isExpanded.value = false
}

function resetForm() {
  formData.value = {
    title: '',
    description: '',
    tags: [],
    priority: 'medium',
  }
  showDescription.value = false
  selectedTag.value = ''
}

const focusOnExpand = async () => {
  await nextTick()
  titleInput.value?.focus()
}

// Watch for expand state to focus on input
watch(() => isExpanded.value, focusOnExpand)
</script>

<style scoped>
.add-task-container {
  padding: 0.5rem;
}

.add-task-form {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  padding: 1rem;
}

@media (prefers-color-scheme: dark) {
  .add-task-form {
    background-color: #0f172a;
    border-color: #334155;
  }
}
</style>
