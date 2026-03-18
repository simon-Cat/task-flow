<template>
  <div class="filter-dropdown">
    <button
      class="filter-trigger"
      @click="toggleDropdown"
      :class="{ active: isOpen }"
    >
      <svg class="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.586a1 1 0 0 1-.293.707l-6.414 6.414a1 1 0 0 0-.293.707V17l-4 4v-6.586a1 1 0 0 0-.293-.707L3.293 7.293A1 1 0 0 1 3 6.586V4z"></path>
      </svg>
      <span>{{ filterLabel }}</span>
      <svg class="chevron-icon" :class="{ open: isOpen }" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <div v-if="isOpen" class="filter-menu">
      <div class="filter-section">
        <h3 class="section-title">Priority</h3>
        <div class="option-group">
          <label class="checkbox-option">
            <input
              type="checkbox"
              :checked="activePriority === 'low'"
              @change="setPriorityFilter('low')"
            />
            <span class="priority-badge low">Low</span>
          </label>
          <label class="checkbox-option">
            <input
              type="checkbox"
              :checked="activePriority === 'medium'"
              @change="setPriorityFilter('medium')"
            />
            <span class="priority-badge medium">Medium</span>
          </label>
          <label class="checkbox-option">
            <input
              type="checkbox"
              :checked="activePriority === 'high'"
              @change="setPriorityFilter('high')"
            />
            <span class="priority-badge high">High</span>
          </label>
        </div>
      </div>

      <div class="filter-section">
        <h3 class="section-title">Tags</h3>
        <div class="option-group">
          <label
            v-for="tag in tagStore.tags"
            :key="tag.id"
            class="checkbox-option"
          >
            <input
              type="checkbox"
              :checked="activeTagFilters.includes(tag.id)"
              @change="toggleTagFilter(tag.id)"
            />
            <span class="tag-label" :style="{ color: tag.color }">
              {{ tag.name }}
            </span>
          </label>
        </div>
      </div>

      <div class="filter-actions">
        <button
          v-if="hasActiveFilters"
          class="clear-filters-btn"
          @click="clearAllFilters"
        >
          Clear all
        </button>
      </div>
    </div>

    <div v-if="isOpen" class="filter-backdrop" @click="closeDropdown"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUIStore } from '../../stores/uiStore'
import { useTagStore } from '../../stores/tagStore'

const uiStore = useUIStore()
const tagStore = useTagStore()

const isOpen = ref(false)

const activePriority = computed(() => uiStore.activeFilters.priority)
const activeTagFilters = computed(() => uiStore.activeFilters.tags)

const hasActiveFilters = computed(() => {
  return activePriority.value !== null || activeTagFilters.value.length > 0
})

const filterLabel = computed(() => {
  if (!hasActiveFilters.value) return 'Filter'
  const count = (activePriority.value ? 1 : 0) + activeTagFilters.value.length
  return `Filter (${count})`
})

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

function closeDropdown() {
  isOpen.value = false
}

function setPriorityFilter(priority: 'low' | 'medium' | 'high') {
  const newPriority = activePriority.value === priority ? null : priority
  uiStore.setPriorityFilter(newPriority)
}

function toggleTagFilter(tagId: string) {
  uiStore.toggleTagFilter(tagId)
}

function clearAllFilters() {
  uiStore.clearFilters()
  closeDropdown()
}
</script>

<style scoped>
.filter-dropdown {
  position: relative;
}

.filter-trigger {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
  transition: all 0.2s ease;
}

.filter-trigger:hover {
  background-color: #e5e7eb;
}

.filter-trigger.active {
  background-color: #dbeafe;
  border-color: #3b82f6;
  color: #1e40af;
}

.filter-icon {
  width: 1rem;
  height: 1rem;
}

.chevron-icon {
  width: 1rem;
  height: 1rem;
  transition: transform 0.2s ease;
}

.chevron-icon.open {
  transform: rotate(180deg);
}

.filter-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  z-index: 40;
  min-width: 250px;
  animation: fadeIn 0.15s ease-out;
}

.filter-section {
  padding: 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.filter-section:last-child {
  border-bottom: none;
}

.section-title {
  margin: 0 0 0.75rem 0;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.option-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkbox-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  color: #1f2937;
}

.checkbox-option input[type="checkbox"] {
  width: 1rem;
  height: 1rem;
  cursor: pointer;
  accent-color: #3b82f6;
}

.priority-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #ffffff;
}

.priority-badge.low {
  background-color: #10b981;
}

.priority-badge.medium {
  background-color: #f59e0b;
}

.priority-badge.high {
  background-color: #ef4444;
}

.tag-label {
  font-weight: 500;
}

.filter-actions {
  padding: 0.75rem 1rem;
  border-top: 1px solid #f3f4f6;
}

.clear-filters-btn {
  width: 100%;
  padding: 0.5rem;
  background-color: #fecaca;
  border: none;
  border-radius: 0.375rem;
  color: #7f1d1d;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.clear-filters-btn:hover {
  background-color: #fca5a5;
}

.filter-backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-color-scheme: dark) {
  .filter-trigger {
    background-color: #1f2937;
    border-color: #374151;
    color: #f3f4f6;
  }

  .filter-trigger:hover {
    background-color: #374151;
  }

  .filter-trigger.active {
    background-color: #0c4a6e;
    border-color: #3b82f6;
    color: #bfdbfe;
  }

  .filter-menu {
    background-color: #111827;
    border-color: #374151;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
  }

  .filter-section {
    border-bottom-color: #1f2937;
  }

  .section-title {
    color: #9ca3af;
  }

  .checkbox-option {
    color: #f3f4f6;
  }

  .clear-filters-btn {
    background-color: #7f1d1d;
    color: #fca5a5;
  }

  .clear-filters-btn:hover {
    background-color: #991b1b;
  }
}
</style>
