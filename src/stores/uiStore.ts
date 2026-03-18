import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Task } from '../types'

export const useUIStore = defineStore('ui', () => {
  const searchQuery = ref('')
  const activeFilters = ref({
    tags: [] as string[],
    priority: null as Task['priority'] | null,
  })
  const isModalOpen = ref(false)
  const theme = ref<'light' | 'dark'>('light')

  function setSearch(query: string) {
    searchQuery.value = query
  }

  function toggleTagFilter(tagId: string) {
    const index = activeFilters.value.tags.indexOf(tagId)
    if (index > -1) {
      activeFilters.value.tags.splice(index, 1)
    } else {
      activeFilters.value.tags.push(tagId)
    }
  }

  function setPriorityFilter(priority: Task['priority'] | null) {
    activeFilters.value.priority = priority
  }

  function clearFilters() {
    activeFilters.value.tags = []
    activeFilters.value.priority = null
  }

  function openModal() {
    isModalOpen.value = true
  }

  function closeModal() {
    isModalOpen.value = false
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return {
    searchQuery,
    activeFilters,
    isModalOpen,
    theme,
    setSearch,
    toggleTagFilter,
    setPriorityFilter,
    clearFilters,
    openModal,
    closeModal,
    toggleTheme,
  }
})
