import { ref, onMounted, watch } from 'vue'

export function useStorage<T>(key: string, defaultValue: T) {
  const data = ref<T>(defaultValue)

  onMounted(() => {
    // Load from storage
  })

  watch(
    data,
    (newValue) => {
      // Save to storage
    },
    { deep: true },
  )

  function save() {
    // Save logic
  }

  function load() {
    // Load logic
  }

  function clear() {
    // Clear logic
  }

  return { data, save, load, clear }
}
