import { ref } from 'vue'

export function useDragDrop() {
  const isDragging = ref(false)
  const draggedItem = ref<any>(null)

  function onDragStart(event: DragEvent, item: any) {
    isDragging.value = true
    draggedItem.value = item
  }

  function onDragEnd(event: DragEvent) {
    isDragging.value = false
    draggedItem.value = null
  }

  function onDrop(event: DragEvent, targetColumnId: string) {
    // Drop logic
  }

  return { isDragging, draggedItem, onDragStart, onDragEnd, onDrop }
}
