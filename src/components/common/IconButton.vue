<template>
  <div class="icon-button-wrapper">
    <button
      class="icon-button"
      :class="[
        `size-${size}`,
        `variant-${variant}`,
        { disabled: disabled }
      ]"
      :disabled="disabled"
      :title="tooltip"
      @click="handleClick"
    >
      <svg
        v-if="icon"
        :viewBox="viewBox"
        :class="`icon-${size}`"
      >
        <use :xlink:href="`#icon-${icon}`"></use>
      </svg>
      <span v-if="!iconOnly && label" class="button-label">{{ label }}</span>
    </button>
    <div v-if="tooltip && showTooltip" class="tooltip">{{ tooltip }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

type Size = 'sm' | 'md' | 'lg'
type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'

interface Props {
  icon?: string
  label?: string
  tooltip?: string
  size?: Size
  variant?: Variant
  disabled?: boolean
  iconOnly?: boolean
  viewBox?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'secondary',
  iconOnly: true,
  viewBox: '0 0 24 24',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const showTooltip = ref(false)

function handleClick(event: MouseEvent) {
  if (!props.disabled) {
    emit('click', event)
  }
}

function onMouseEnter() {
  if (props.tooltip) {
    showTooltip.value = true
  }
}

function onMouseLeave() {
  showTooltip.value = false
}
</script>

<style scoped>
.icon-button-wrapper {
  position: relative;
  display: inline-flex;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: none;
  border-radius: 0.375rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
}

.icon-button:hover:not(:disabled) {
  transform: translateY(-1px);
}

.icon-button:active:not(:disabled) {
  transform: translateY(0);
}

.icon-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Size variants */
.size-sm {
  width: 2rem;
  height: 2rem;
  padding: 0.25rem;
}

.size-md {
  width: 2.5rem;
  height: 2.5rem;
  padding: 0.5rem;
}

.size-lg {
  width: 3rem;
  height: 3rem;
  padding: 0.75rem;
}

.icon-sm {
  width: 1rem;
  height: 1rem;
}

.icon-md {
  width: 1.25rem;
  height: 1.25rem;
}

.icon-lg {
  width: 1.5rem;
  height: 1.5rem;
}

/* Color variants */
.variant-primary {
  background-color: #3b82f6;
  color: #ffffff;
}

.variant-primary:hover:not(:disabled) {
  background-color: #2563eb;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

.variant-secondary {
  background-color: #e5e7eb;
  color: #1f2937;
}

.variant-secondary:hover:not(:disabled) {
  background-color: #d1d5db;
}

.variant-danger {
  background-color: #fecaca;
  color: #dc2626;
}

.variant-danger:hover:not(:disabled) {
  background-color: #fca5a5;
}

.variant-ghost {
  background-color: transparent;
  color: #6b7280;
}

.variant-ghost:hover:not(:disabled) {
  background-color: #f3f4f6;
  color: #1f2937;
}

.button-label {
  font-size: 0.875rem;
}

.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 0.5rem;
  padding: 0.5rem 0.75rem;
  background-color: #1f2937;
  color: #ffffff;
  font-size: 0.75rem;
  border-radius: 0.375rem;
  white-space: nowrap;
  z-index: 40;
  pointer-events: none;
  animation: slideIn 0.15s ease-out;
}

.tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: #1f2937;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@media (prefers-color-scheme: dark) {
  .variant-primary {
    background-color: #2563eb;
  }

  .variant-primary:hover:not(:disabled) {
    background-color: #1d4ed8;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
  }

  .variant-secondary {
    background-color: #374151;
    color: #f3f4f6;
  }

  .variant-secondary:hover:not(:disabled) {
    background-color: #4b5563;
  }

  .variant-danger {
    background-color: #7f1d1d;
    color: #fca5a5;
  }

  .variant-danger:hover:not(:disabled) {
    background-color: #991b1b;
  }

  .variant-ghost {
    color: #9ca3af;
  }

  .variant-ghost:hover:not(:disabled) {
    background-color: #1f2937;
    color: #f3f4f6;
  }

  .tooltip {
    background-color: #374151;
    color: #f3f4f6;
  }

  .tooltip::after {
    border-top-color: #374151;
  }
}
</style>
