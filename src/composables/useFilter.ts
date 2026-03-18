import { ref } from 'vue'

export function useFilter() {
  const activeTagFilters = ref<string[]>([])
  const activePriorityFilter = ref<'low' | 'medium' | 'high' | null>(null)
  const showOverdue = ref(false)

  function applyFilters(tasks: any[]) {
    // Filter logic
    return tasks
  }

  function clearAllFilters() {
    activeTagFilters.value = []
    activePriorityFilter.value = null
    showOverdue.value = false
  }

  return { activeTagFilters, activePriorityFilter, showOverdue, applyFilters, clearAllFilters }
}
