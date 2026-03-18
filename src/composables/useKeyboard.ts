import { onMounted, onUnmounted } from 'vue'

export function useKeyboard() {
  const shortcuts = {
    'ctrl+n': () => {
      /* новая задача */
    },
    escape: () => {
      /* закрыть модалку */
    },
    'ctrl+f': () => {
      /* фокус на поиск */
    },
    delete: () => {
      /* удалить выбранную задачу */
    },
  }

  function handleKeydown(event: KeyboardEvent) {
    // Keyboard handling logic
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })
}
