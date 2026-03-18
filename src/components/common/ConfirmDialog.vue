<template>
  <div v-if="isOpen" class="confirm-dialog-overlay">
    <div class="confirm-dialog" @click.stop>
      <div class="dialog-content">
        <div class="dialog-icon" :class="type">
          <svg v-if="type === 'warning'" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path>
          </svg>
          <svg v-else-if="type === 'error'" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
          </svg>
        </div>

        <h2 class="dialog-title">{{ title }}</h2>
        <p v-if="message" class="dialog-message">{{ message }}</p>

        <div class="dialog-actions">
          <button
            class="btn btn-secondary"
            @click="handleCancel"
          >
            {{ cancelLabel }}
          </button>
          <button
            class="btn btn-primary"
            :class="{ danger: type === 'error' }"
            @click="handleConfirm"
          >
            {{ confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'

type DialogType = 'warning' | 'error' | 'info'

interface Props {
  modelValue: boolean
  title: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  type?: DialogType
}

const props = withDefaults(defineProps<Props>(), {
  confirmLabel: 'Confirm',
  cancelLabel: 'Cancel',
  type: 'warning',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  cancel: []
}>()

const isOpen = computed({
  get() {
    return props.modelValue
  },
  set(value: boolean) {
    emit('update:modelValue', value)
  },
})

watch(isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

function handleConfirm() {
  emit('confirm')
  isOpen.value = false
}

function handleCancel() {
  emit('cancel')
  isOpen.value = false
}
</script>

<style scoped>
.confirm-dialog-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  animation: fadeIn 0.15s ease-out;
}

.confirm-dialog {
  background-color: #ffffff;
  border-radius: 0.5rem;
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
  max-width: 24rem;
  width: 90%;
  padding: 2rem;
  animation: slideIn 0.2s ease-out;
}

.dialog-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.dialog-icon {
  width: 3rem;
  height: 3rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  color: #f59e0b;
}

.dialog-icon.error {
  background-color: #fee2e2;
  color: #ef4444;
}

.dialog-icon.warning {
  background-color: #fef3c7;
  color: #f59e0b;
}

.dialog-icon.info {
  background-color: #dbeafe;
  color: #3b82f6;
}

.dialog-icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.dialog-title {
  margin: 0 0 0.5rem 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
}

.dialog-message {
  margin: 0 0 1.5rem 0;
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
}

.dialog-actions {
  display: flex;
  gap: 0.75rem;
  width: 100%;
}

.btn {
  flex: 1;
  padding: 0.625rem 1rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: #1f2937;
}

.btn-secondary:hover {
  background-color: #d1d5db;
}

.btn-primary {
  background-color: #3b82f6;
  color: #ffffff;
}

.btn-primary:hover {
  background-color: #2563eb;
}

.btn-primary.danger {
  background-color: #ef4444;
}

.btn-primary.danger:hover {
  background-color: #dc2626;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-color-scheme: dark) {
  .confirm-dialog-overlay {
    background-color: rgba(0, 0, 0, 0.7);
  }

  .confirm-dialog {
    background-color: #111827;
  }

  .dialog-title {
    color: #f3f4f6;
  }

  .dialog-message {
    color: #9ca3af;
  }

  .dialog-icon.error {
    background-color: #7f1d1d;
  }

  .dialog-icon.warning {
    background-color: #78350f;
  }

  .dialog-icon.info {
    background-color: #0c4a6e;
  }

  .btn-secondary {
    background-color: #374151;
    color: #f3f4f6;
  }

  .btn-secondary:hover {
    background-color: #4b5563;
  }

  .btn-primary {
    background-color: #2563eb;
  }

  .btn-primary:hover {
    background-color: #1d4ed8;
  }

  .btn-primary.danger {
    background-color: #dc2626;
  }

  .btn-primary.danger:hover {
    background-color: #b91c1c;
  }
}
</style>
