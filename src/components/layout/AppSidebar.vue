<template>
  <aside class="app-sidebar">
    <div class="sidebar-content">
      <!-- Filter Section -->
      <div class="sidebar-section">
        <h2 class="section-title">Filters</h2>
        <FilterDropdown />
      </div>

      <!-- Tags Section -->
      <div class="sidebar-section">
        <div class="tags-header">
          <h2 class="section-title">Tags</h2>
          <button
            class="add-tag-btn"
            @click="showAddTagForm = !showAddTagForm"
            title="Add new tag"
          >
            +
          </button>
        </div>

        <!-- Add Tag Form -->
        <div v-if="showAddTagForm" class="add-tag-form">
          <input
            v-model="newTagName"
            type="text"
            class="tag-input"
            placeholder="Tag name..."
            maxlength="20"
            @keydown.enter="addNewTag"
            @keydown.escape="cancelAddTag"
          />
          <div class="color-picker">
            <button
              v-for="color in colorOptions"
              :key="color"
              class="color-option"
              :style="{ backgroundColor: color }"
              :class="{ active: selectedColor === color }"
              @click="selectedColor = color"
              :title="`Color ${color}`"
            />
          </div>
          <div class="form-actions">
            <button class="btn-create" @click="addNewTag">Create</button>
            <button class="btn-cancel" @click="cancelAddTag">Cancel</button>
          </div>
        </div>

        <!-- Tags List -->
        <div
          v-if="tagStore.tags.length > 0"
          class="tags-list"
        >
          <button
            v-for="tag in tagStore.tags"
            :key="tag.id"
            class="tag-item"
            :style="{ backgroundColor: `${tag.color}20`, borderColor: tag.color }"
            @click="toggleTagSelection(tag.id)"
            :class="{ active: selectedTags.includes(tag.id) }"
          >
            <span class="tag-dot" :style="{ backgroundColor: tag.color }"></span>
            <span class="tag-name">{{ tag.name }}</span>
            <button
              class="tag-remove"
              @click.stop="deleteTag(tag.id)"
              title="Delete tag"
            >
              ✕
            </button>
          </button>
        </div>
        <div v-else class="empty-state">
          No tags yet
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="sidebar-section">
        <h2 class="section-title">Stats</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-value">{{ totalTasks }}</div>
            <div class="stat-label">Total Tasks</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ activeTasks }}</div>
            <div class="stat-label">Active</div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTagStore } from '../../stores/tagStore'
import { useTaskStore } from '../../stores/taskStore'
import FilterDropdown from '../common/FilterDropdown.vue'

const tagStore = useTagStore()
const taskStore = useTaskStore()

const showAddTagForm = ref(false)
const newTagName = ref('')
const selectedColor = ref('#3b82f6')
const selectedTags = ref<string[]>([])

const colorOptions = [
  '#EF4444', // red
  '#F59E0B', // amber
  '#10B981', // emerald
  '#3B82F6', // blue
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#6B7280', // gray
]

const totalTasks = computed(() => taskStore.tasks.length)
const activeTasks = computed(() => {
  return taskStore.tasks.filter(t => t.priority === 'high').length
})

function addNewTag() {
  if (!newTagName.value.trim()) return

  tagStore.addTag(newTagName.value, selectedColor.value)
  newTagName.value = ''
  selectedColor.value = '#3b82f6'
  showAddTagForm.value = false
}

function cancelAddTag() {
  newTagName.value = ''
  selectedColor.value = '#3b82f6'
  showAddTagForm.value = false
}

function toggleTagSelection(tagId: string) {
  const index = selectedTags.value.indexOf(tagId)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tagId)
  }
}

function deleteTag(tagId: string) {
  tagStore.deleteTag(tagId)
  const index = selectedTags.value.indexOf(tagId)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  }
}
</script>

<style scoped>
.app-sidebar {
  width: 280px;
  background-color: #f9fafb;
  border-right: 1px solid #e5e7eb;
  padding: 1.5rem 1rem;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.section-title {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.tags-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.add-tag-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  background-color: #3b82f6;
  border: none;
  border-radius: 0.375rem;
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-tag-btn:hover {
  background-color: #2563eb;
  transform: scale(1.05);
}

.add-tag-form {
  padding: 0.75rem;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tag-input {
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-family: inherit;
}

.tag-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

.color-picker {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.color-option {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.active {
  border-color: #1f2937;
  box-shadow: 0 0 0 1px #ffffff;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

.btn-create,
.btn-cancel {
  flex: 1;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-create {
  background-color: #10b981;
  color: #ffffff;
}

.btn-create:hover {
  background-color: #059669;
}

.btn-cancel {
  background-color: #e5e7eb;
  color: #374151;
}

.btn-cancel:hover {
  background-color: #d1d5db;
}

.tags-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background-color: #ffffff;
  border: 2px solid transparent;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
  transition: all 0.2s ease;
}

.tag-item:hover {
  transform: translateX(2px);
}

.tag-item.active {
  border-color: currentColor;
  box-shadow: inset 0 0 0 1px currentColor;
}

.tag-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  flex-shrink: 0;
}

.tag-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tag-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  background: none;
  border: none;
  color: #9ca3af;
  font-size: 0.875rem;
  cursor: pointer;
  border-radius: 0.25rem;
  transition: all 0.2s ease;
}

.tag-remove:hover {
  background-color: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.empty-state {
  padding: 1rem;
  text-align: center;
  color: #9ca3af;
  font-size: 0.875rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.stat-item {
  padding: 0.75rem;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  text-align: center;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #3b82f6;
}

.stat-label {
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

@media (prefers-color-scheme: dark) {
  .app-sidebar {
    background-color: #111827;
    border-right-color: #374151;
  }

  .section-title {
    color: #d1d5db;
  }

  .add-tag-form {
    background-color: #1f2937;
    border-color: #374151;
  }

  .tag-input {
    background-color: #111827;
    border-color: #4b5563;
    color: #f3f4f6;
  }

  .tag-input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }

  .tag-item {
    background-color: #1f2937;
    color: #f3f4f6;
  }

  .tag-remove {
    color: #6b7280;
  }

  .tag-remove:hover {
    background-color: rgba(239, 68, 68, 0.2);
    color: #fca5a5;
  }

  .btn-cancel {
    background-color: #374151;
    color: #f3f4f6;
  }

  .btn-cancel:hover {
    background-color: #4b5563;
  }

  .empty-state {
    color: #6b7280;
  }

  .stat-item {
    background-color: #1f2937;
    border-color: #374151;
  }
}

@media (max-width: 1024px) {
  .app-sidebar {
    width: 200px;
  }
}

@media (max-width: 640px) {
  .app-sidebar {
    display: none;
  }
}
</style>
