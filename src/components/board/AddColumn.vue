<template>
  <div class="add-column">
    <!-- Collapsed state -->
    <div v-if="!isExpanded" class="add-column-button">
      <button
        class="btn-add-column"
        @click="isExpanded = true"
      >
        <span class="icon">+</span>
        <span>Add Column</span>
      </button>
    </div>

    <!-- Expanded form state -->
    <div v-else class="add-column-form">
      <div class="form-content">
        <h3 class="form-title">New Column</h3>

        <!-- Column name input -->
        <input
          v-model="columnTitle"
          ref="titleInput"
          type="text"
          placeholder="Column name"
          class="column-input"
          :class="{ 'input-error': errors.title }"
          @keyup.enter="addColumn"
          @keyup.escape="cancel"
        />

        <!-- Error message -->
        <div v-if="errors.title" class="error-message">
          {{ errors.title }}
        </div>

        <!-- Color picker (optional) -->
        <div class="color-picker">
          <label class="color-label">Color (optional):</label>
          <div class="color-options">
            <button
              v-for="color in colors"
              :key="color"
              class="color-option"
              :style="{ backgroundColor: color }"
              :class="{ selected: selectedColor === color }"
              @click="selectedColor = color"
              :title="color"
            />
            <button
              class="color-option none-color"
              :class="{ selected: selectedColor === null }"
              @click="selectedColor = null"
              title="No color"
            >
              None
            </button>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="button-group">
          <button
            class="btn btn-cancel"
            @click="cancel"
          >
            Cancel
          </button>
          <button
            class="btn btn-submit"
            :disabled="!columnTitle.trim()"
            @click="addColumn"
          >
            Add Column
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useBoardStore } from '../../stores/boardStore'

const boardStore = useBoardStore()

const isExpanded = ref(false)
const columnTitle = ref('')
const selectedColor = ref<string | null>(null)
const titleInput = ref<HTMLInputElement>()

const errors = ref({ title: '' })

const colors = [
  '#EF4444',  // red
  '#F59E0B',  // amber
  '#10B981',  // emerald
  '#3B82F6',  // blue
  '#8B5CF6',  // violet
  '#EC4899',  // pink
  '#6B7280',  // gray
]

function addColumn() {
  errors.value.title = ''

  if (!columnTitle.value.trim()) {
    errors.value.title = 'Column name is required'
    return
  }

  if (columnTitle.value.trim().length > 50) {
    errors.value.title = 'Column name must be less than 50 characters'
    return
  }

  boardStore.addColumn(columnTitle.value.trim())
  reset()
}

function cancel() {
  reset()
}

function reset() {
  columnTitle.value = ''
  selectedColor.value = null
  isExpanded.value = false
  errors.value.title = ''
}

const focusOnExpand = async () => {
  if (isExpanded.value) {
    await nextTick()
    titleInput.value?.focus()
  }
}

// Watch for expand state to focus on input
import { watch } from 'vue'
watch(() => isExpanded.value, focusOnExpand)
</script>

<style scoped>
.add-column {
  width: 350px;
  min-width: 350px;
  height: fit-content;
  flex-shrink: 0;
}

.add-column-button {
  padding: 1rem;
  height: 100%;
  display: flex;
  align-items: flex-start;
}

.btn-add-column {
  width: 100%;
  padding: 1rem;
  background: #f3f4f6;
  border: 2px dashed #d1d5db;
  border-radius: 0.5rem;
  cursor: pointer;
  color: #6b7280;
  font-weight: 500;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.btn-add-column:hover {
  background: #e5e7eb;
  border-color: #9ca3af;
  color: #4b5563;
}

.icon {
  font-size: 1.5rem;
}

.add-column-form {
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1rem;
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
}

.column-input {
  width: 100%;
  padding: 0.5rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.375rem;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.column-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.column-input.input-error {
  border-color: #ef4444;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: -0.75rem;
}

.color-picker {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.color-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
}

.color-options {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.color-option {
  width: 2rem;
  height: 2rem;
  border-radius: 0.375rem;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.selected {
  border-color: #1f2937;
  box-shadow: 0 0 0 2px white, 0 0 0 4px #3b82f6;
}

.none-color {
  background: linear-gradient(135deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb),
              linear-gradient(135deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb);
  background-size: 1rem 1rem;
  background-position: 0 0, 0.5rem 0.5rem;
}

.button-group {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-cancel {
  background: #f3f4f6;
  color: #6b7280;
}

.btn-cancel:hover {
  background: #e5e7eb;
  color: #1f2937;
}

.btn-submit {
  background: #3b82f6;
  color: white;
}

.btn-submit:hover:not(:disabled) {
  background: #2563eb;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .btn-add-column {
    background: #334155;
    border-color: #475569;
    color: #94a3b8;
  }

  .btn-add-column:hover {
    background: #475569;
    border-color: #64748b;
    color: #cbd5e1;
  }

  .add-column-form {
    background: #1e293b;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .form-title {
    color: #f1f5f9;
  }

  .column-input {
    background: #0f172a;
    border-color: #334155;
    color: #f1f5f9;
  }

  .column-input:focus {
    border-color: #3b82f6;
  }

  .color-label {
    color: #cbd5e1;
  }

  .btn-cancel {
    background: #334155;
    color: #cbd5e1;
  }

  .btn-cancel:hover {
    background: #475569;
    color: #f1f5f9;
  }

  .btn-submit {
    background: #3b82f6;
    color: white;
  }

  .btn-submit:hover:not(:disabled) {
    background: #2563eb;
  }
}
</style>
