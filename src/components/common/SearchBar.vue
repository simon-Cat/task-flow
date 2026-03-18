<template>
  <div class="search-bar-container">
    <div class="search-input-wrapper">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
      </svg>
      <input
        v-model="query"
        type="text"
        class="search-input"
        placeholder="Search tasks..."
        @input="handleInput"
      />
      <button
        v-if="query"
        class="clear-button"
        @click="handleClear"
        title="Clear search"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUIStore } from '../../stores/uiStore'

const uiStore = useUIStore()
const query = ref('')

const emit = defineEmits<{
  search: [query: string]
}>()

function handleInput() {
  emit('search', query.value)
  uiStore.setSearch(query.value)
}

function handleClear() {
  query.value = ''
  emit('search', '')
  uiStore.setSearch('')
}
</script>

<style scoped>
.search-bar-container {
  width: 100%;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background-color: #f3f4f6;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.search-input-wrapper:focus-within {
  background-color: #ffffff;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-icon {
  width: 1.25rem;
  height: 1.25rem;
  margin-left: 0.75rem;
  color: #6b7280;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  padding: 0.75rem 0.5rem;
  background: transparent;
  border: none;
  outline: none;
  font-size: 1rem;
  color: #1f2937;
}

.search-input::placeholder {
  color: #9ca3af;
}

.clear-button {
  padding: 0.5rem 0.75rem;
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.clear-button:hover {
  color: #1f2937;
}

@media (prefers-color-scheme: dark) {
  .search-input-wrapper {
    background-color: #1f2937;
    border-color: #374151;
  }

  .search-input-wrapper:focus-within {
    background-color: #111827;
    border-color: #3b82f6;
  }

  .search-icon {
    color: #9ca3af;
  }

  .search-input {
    color: #f3f4f6;
  }

  .search-input::placeholder {
    color: #6b7280;
  }

  .clear-button {
    color: #9ca3af;
  }

  .clear-button:hover {
    color: #f3f4f6;
  }
}
</style>
