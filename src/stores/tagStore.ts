import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Tag } from '../types'

export const useTagStore = defineStore('tag', () => {
  const tags = ref<Tag[]>([])

  function addTag(name: string, color: string) {
    // Add tag logic
  }

  function updateTag(id: string, updates: Partial<Tag>) {
    // Update tag logic
  }

  function deleteTag(id: string) {
    // Delete tag logic
  }

  return {
    tags,
    addTag,
    updateTag,
    deleteTag,
  }
})
