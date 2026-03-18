import { ref, computed } from 'vue'

export function useSearch() {
  const searchQuery = ref('')

  const searchResults = computed(() => {
    // Search logic
    return []
  })

  function highlightMatch(text: string): string {
    return text
  }

  return { searchQuery, searchResults, highlightMatch }
}
