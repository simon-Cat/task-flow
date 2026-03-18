<script setup lang="ts">
import AppHeader from './components/layout/AppHeader.vue'
import AppSidebar from './components/layout/AppSidebar.vue'
import BoardView from './components/board/BoardView.vue'
</script>

<template>
  <div class="app">
    <AppHeader />
    <div class="app-container">
      <AppSidebar />
      <main class="app-main">
        <BoardView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #ffffff;
}

.app-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.app-main {
  flex: 1;
  overflow: auto;
}

@media (prefers-color-scheme: dark) {
  .app {
    background-color: #111827;
  }
}
</style>
