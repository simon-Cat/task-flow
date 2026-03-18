<template>
  <header class="app-header">
    <div class="header-content">
      <div class="header-left">
        <div class="logo">
          <svg class="logo-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 6h14v10H5V9z"/>
            <rect x="5" y="4" width="4" height="2" rx="0.5"/>
            <rect x="11" y="4" width="4" height="2" rx="0.5"/>
          </svg>
          <span class="logo-text">Task Flow</span>
        </div>
      </div>

      <div class="header-center">
        <SearchBar @search="handleSearch" />
      </div>

      <div class="header-right">
        <button
          class="theme-toggle"
          :title="`Switch to ${uiStore.theme === 'light' ? 'dark' : 'light'} theme`"
          @click="uiStore.toggleTheme"
        >
          <svg v-if="uiStore.theme === 'light'" class="theme-icon" viewBox="0 0 24 24" fill="currentColor">
            <!-- Moon icon -->
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
          <svg v-else class="theme-icon" viewBox="0 0 24 24" fill="currentColor">
            <!-- Sun icon -->
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useUIStore } from '../../stores/uiStore'
import SearchBar from '../common/SearchBar.vue'

const uiStore = useUIStore()

function handleSearch(query: string) {
  uiStore.setSearch(query)
}
</script>

<style scoped>
.app-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  max-width: 100%;
}

.header-left {
  flex-shrink: 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  text-decoration: none;
  cursor: pointer;
}

.logo-icon {
  width: 1.75rem;
  height: 1.75rem;
  color: #3b82f6;
}

.logo-text {
  background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-center {
  flex: 1;
  max-width: 400px;
}

.header-right {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background-color: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #1f2937;
}

.theme-toggle:hover {
  background-color: #e5e7eb;
  border-color: #d1d5db;
}

.theme-icon {
  width: 1.25rem;
  height: 1.25rem;
}

@media (max-width: 768px) {
  .app-header {
    padding: 0.75rem 1rem;
  }

  .header-content {
    gap: 1rem;
  }

  .logo-text {
    display: none;
  }

  .header-center {
    max-width: 200px;
  }
}

@media (prefers-color-scheme: dark) {
  .app-header {
    background-color: #111827;
    border-bottom-color: #374151;
  }

  .logo {
    color: #f3f4f6;
  }

  .theme-toggle {
    background-color: #1f2937;
    border-color: #374151;
    color: #f3f4f6;
  }

  .theme-toggle:hover {
    background-color: #374151;
    border-color: #4b5563;
  }
}
</style>
