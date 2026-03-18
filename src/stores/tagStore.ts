import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Tag } from '../types'
import { generateId } from '../utils/uuid'

export const useTagStore = defineStore('tag', () => {
  const tags = ref<Tag[]>([])

  function addTag(name: string, color: string) {
    const newTag: Tag = {
      id: generateId(),
      name: name.trim(),
      color,
    }
    tags.value.push(newTag)
    return newTag
  }

  function updateTag(id: string, updates: Partial<Tag>) {
    const tag = tags.value.find((t) => t.id === id)
    if (tag) {
      Object.assign(tag, updates)
    }
  }

  function deleteTag(id: string) {
    const index = tags.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      tags.value.splice(index, 1)
    }
  }

  return {
    tags,
    addTag,
    updateTag,
    deleteTag,
  }
})
