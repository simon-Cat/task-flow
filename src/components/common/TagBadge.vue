<template>
  <div
    v-if="tag"
    class="tag-badge"
    :style="{ backgroundColor: backgroundColor, color: textColor }"
  >
    <span class="tag-name">{{ tag.name }}</span>
    <button
      v-if="removable"
      class="tag-remove"
      @click="onRemove"
    >
      ✕
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Tag } from '../../types'

interface Props {
  tag?: Tag
  removable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  removable: false,
})

const emit = defineEmits<{
  remove: []
}>()

const backgroundColor = computed(() => {
  if (!props.tag) return '#6B7280'
  // Convert hex color to a lighter shade for background
  return props.tag.color + '20' // Add transparency
})

const textColor = computed(() => {
  if (!props.tag) return '#4B5563'
  // Use the color itself for text
  return props.tag.color
})

function onRemove(e: Event) {
  e.stopPropagation()
  emit('remove')
}
</script>

<style scoped>
.tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  transition: opacity 0.15s ease;
}

.tag-badge:hover {
  opacity: 0.8;
}

.tag-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  padding: 0;
  margin: -0.25rem -0.25rem -0.25rem 0.25rem;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  line-height: 1;
  opacity: 0.7;
  transition: opacity 0.15s ease;
}

.tag-remove:hover {
  opacity: 1;
}
</style>
