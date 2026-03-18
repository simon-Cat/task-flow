<template>
  <teleport to="body">
    <transition name="modal">
      <div
        v-if="uiStore.isModalOpen && taskStore.selectedTask"
        class="modal-overlay"
        @click.self="closeModal"
      >
        <div class="modal-content">
          <!-- Header -->
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              Edit Task
            </h2>
            <button
              class="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              @click="closeModal"
            >
              ✕
            </button>
          </div>

          <!-- Form -->
          <div class="space-y-4">
            <!-- Title -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Title
              </label>
              <input
                v-model="formData.title"
                type="text"
                class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter task title"
              />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Description
              </label>
              <textarea
                v-model="formData.description"
                rows="3"
                class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter task description"
              />
            </div>

            <!-- Priority -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Priority
              </label>
              <div class="flex gap-2">
                <button
                  v-for="p in priorities"
                  :key="p"
                  :class="[
                    'px-3 py-2 rounded border-2 transition-all',
                    formData.priority === p
                      ? priorityActiveClass[p]
                      : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400'
                  ]"
                  @click="formData.priority = p"
                >
                  {{ getPriorityLabel(p) }}
                </button>
              </div>
            </div>

            <!-- Tags -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Tags
              </label>
              <div class="flex flex-wrap gap-2 mb-2">
                <tag-badge
                  v-for="tagId in formData.tags"
                  :key="tagId"
                  :tag="getTagById(tagId)"
                  @remove="removeTag(tagId)"
                />
              </div>
              <select
                v-if="availableTags.length > 0"
                class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                @change="addTag"
              >
                <option value="">Add a tag...</option>
                <option
                  v-for="tag in availableTags"
                  :key="tag.id"
                  :value="tag.id"
                >
                  {{ tag.name }}
                </option>
              </select>
            </div>

            <!-- Due Date -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Due Date
              </label>
              <input
                v-model="dueDateString"
                type="date"
                class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2 justify-end mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              class="px-4 py-2 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              @click="closeModal"
            >
              Cancel
            </button>
            <button
              class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              @click="deleteTask"
            >
              Delete
            </button>
            <button
              class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              @click="saveTask"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { useTaskStore } from '../../stores/taskStore'
import { useTagStore } from '../../stores/tagStore'
import { useUIStore } from '../../stores/uiStore'
import type { Task, TaskUpdateDTO } from '../../types'
import TagBadge from '../common/TagBadge.vue'

const taskStore = useTaskStore()
const tagStore = useTagStore()
const uiStore = useUIStore()

const priorities = ['low', 'medium', 'high'] as const

const formData = reactive<{
  title: string
  description: string
  tags: string[]
  priority: 'low' | 'medium' | 'high'
}>({
  title: '',
  description: '',
  tags: [],
  priority: 'medium',
})

const dueDateString = ref<string>('')

const priorityActiveClass = {
  low: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-100',
  medium: 'border-amber-500 bg-amber-50 dark:bg-amber-900 text-amber-700 dark:text-amber-100',
  high: 'border-red-500 bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-100',
}

watch(
  () => taskStore.selectedTask,
  (task) => {
    if (task) {
      formData.title = task.title
      formData.description = task.description ?? ''
      formData.tags = [...task.tags]
      formData.priority = task.priority
      if (task.dueDate) {
        const isoString = new Date(task.dueDate).toISOString()
        dueDateString.value = isoString.substring(0, 10)
      } else {
        dueDateString.value = ''
      }
    }
  },
  { immediate: true }
)

const availableTags = computed(() => {
  return tagStore.tags.filter((t) => !formData.tags.includes(t.id))
})

function getTagById(tagId: string) {
  return tagStore.tags.find((t) => t.id === tagId)
}

function getPriorityLabel(priority: Task['priority']): string {
  const labels = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  }
  return labels[priority]
}

function addTag(event: Event) {
  const target = event.target as HTMLSelectElement
  if (target.value) {
    formData.tags.push(target.value)
    target.value = ''
  }
}

function removeTag(tagId: string) {
  const index = formData.tags.indexOf(tagId)
  if (index > -1) {
    formData.tags.splice(index, 1)
  }
}

function saveTask() {
  if (!taskStore.selectedTask) return

  const updates: TaskUpdateDTO = {
    title: formData.title,
    tags: formData.tags,
    priority: formData.priority,
  }

  if (formData.description) {
    updates.description = formData.description
  }

  if (dueDateString.value) {
    updates.dueDate = new Date(dueDateString.value)
  }

  taskStore.updateTask(taskStore.selectedTask.id, updates)
  closeModal()
}

function deleteTask() {
  if (!taskStore.selectedTask) return
  if (confirm('Are you sure you want to delete this task?')) {
    taskStore.deleteTask(taskStore.selectedTask.id)
    closeModal()
  }
}

function closeModal() {
  uiStore.closeModal()
  taskStore.selectedTask = null
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal-content {
  background: white;
  border-radius: 0.5rem;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .modal-content {
    background-color: #1e293b;
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-to,
.modal-leave-from {
  opacity: 1;
}
</style>
