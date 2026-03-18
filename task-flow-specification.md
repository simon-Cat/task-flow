# Task Flow

## Kanban-доска с drag-and-drop

**Техническая спецификация проекта**

---

## 1. Обзор проекта

Task Flow — минималистичный таск-трекер в стиле Trello, позволяющий организовать задачи по колонкам статусов. Приложение поддерживает перетаскивание карточек между колонками, фильтрацию по тегам и полнотекстовый поиск. Все данные сохраняются локально.

---

## 2. Технологический стек

| Категория | Технология |
|-----------|------------|
| Framework | Vue 3 + Composition API + `<script setup>` |
| State Management | Pinia |
| Drag & Drop | VueDraggable / @vueuse/integrations |
| Типизация | TypeScript |
| Стилизация | Tailwind CSS |
| Хранение данных | LocalStorage / IndexedDB |
| Сборка | Vite |
| Тестирование | Vitest + Vue Test Utils |

---

## 3. Структура папок

```
task-flow/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── main.css
│   │       └── variables.css
│   ├── components/
│   │   ├── board/
│   │   │   ├── BoardView.vue
│   │   │   ├── ColumnList.vue
│   │   │   ├── ColumnItem.vue
│   │   │   └── AddColumn.vue
│   │   ├── task/
│   │   │   ├── TaskCard.vue
│   │   │   ├── TaskModal.vue
│   │   │   └── AddTask.vue
│   │   ├── common/
│   │   │   ├── TagBadge.vue
│   │   │   ├── SearchBar.vue
│   │   │   ├── FilterDropdown.vue
│   │   │   ├── ConfirmDialog.vue
│   │   │   └── IconButton.vue
│   │   └── layout/
│   │       ├── AppHeader.vue
│   │       └── AppSidebar.vue
│   ├── composables/
│   │   ├── useDragDrop.ts
│   │   ├── useSearch.ts
│   │   ├── useFilter.ts
│   │   ├── useStorage.ts
│   │   └── useKeyboard.ts
│   ├── stores/
│   │   ├── boardStore.ts
│   │   ├── taskStore.ts
│   │   ├── tagStore.ts
│   │   └── uiStore.ts
│   ├── types/
│   │   ├── board.ts
│   │   ├── task.ts
│   │   ├── tag.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── storage.ts
│   │   ├── uuid.ts
│   │   └── date.ts
│   ├── App.vue
│   └── main.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

---

## 4. Компоненты

### 4.1 Board компоненты

| Компонент | Описание |
|-----------|----------|
| `BoardView.vue` | Основной контейнер доски. Управляет списком колонок, фильтрацией и поиском. Отвечает за горизонтальный скролл. |
| `ColumnList.vue` | Обёртка для списка колонок с поддержкой drag-and-drop для сортировки колонок. |
| `ColumnItem.vue` | Отдельная колонка. Содержит заголовок, список задач, кнопку добавления. Поддерживает переименование и удаление. |
| `AddColumn.vue` | Форма создания новой колонки с валидацией названия. |

### 4.2 Task компоненты

| Компонент | Описание |
|-----------|----------|
| `TaskCard.vue` | Карточка задачи. Показывает название, теги, приоритет. Поддерживает drag-and-drop, клик открывает модалку. |
| `TaskModal.vue` | Модальное окно редактирования задачи: название, описание, теги, приоритет, дедлайн. |
| `AddTask.vue` | Инлайн-форма для быстрого добавления задачи в колонку. |

### 4.3 Common компоненты

| Компонент | Описание |
|-----------|----------|
| `TagBadge.vue` | Цветной бейдж тега с возможностью удаления. |
| `SearchBar.vue` | Поле поиска с иконкой и кнопкой очистки. |
| `FilterDropdown.vue` | Выпадающий список для фильтрации по тегам/приоритету. |
| `ConfirmDialog.vue` | Модалка подтверждения удаления. |
| `IconButton.vue` | Кнопка с иконкой и тултипом. |

### 4.4 Layout компоненты

| Компонент | Описание |
|-----------|----------|
| `AppHeader.vue` | Шапка приложения: логотип, поиск, переключатель темы. |
| `AppSidebar.vue` | Боковая панель с фильтрами и списком тегов. |

---

## 5. TypeScript типы

### types/task.ts

```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  order: number;
  tags: string[];
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

type TaskCreateDTO = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;
type TaskUpdateDTO = Partial<Omit<Task, 'id' | 'createdAt'>>;
```

### types/board.ts

```typescript
interface Column {
  id: string;
  title: string;
  order: number;
  color?: string;
}

interface Board {
  id: string;
  name: string;
  columns: Column[];
  createdAt: Date;
}
```

### types/tag.ts

```typescript
interface Tag {
  id: string;
  name: string;
  color: string;
}

// Предустановленные цвета тегов
type TagColor = 
  | '#EF4444'  // red
  | '#F59E0B'  // amber
  | '#10B981'  // emerald
  | '#3B82F6'  // blue
  | '#8B5CF6'  // violet
  | '#EC4899'  // pink
  | '#6B7280'; // gray
```

---

## 6. Pinia Stores

### boardStore.ts

```typescript
import { defineStore } from 'pinia';

export const useBoardStore = defineStore('board', {
  state: () => ({
    columns: [] as Column[],
    activeBoard: null as Board | null,
  }),
  
  getters: {
    sortedColumns: (state) => 
      [...state.columns].sort((a, b) => a.order - b.order),
    getColumnById: (state) => (id: string) => 
      state.columns.find(c => c.id === id),
  },
  
  actions: {
    addColumn(title: string) { /* ... */ },
    removeColumn(id: string) { /* ... */ },
    reorderColumns(fromIndex: number, toIndex: number) { /* ... */ },
    updateColumn(id: string, updates: Partial<Column>) { /* ... */ },
  },
});
```

### taskStore.ts

```typescript
export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[],
    selectedTask: null as Task | null,
  }),
  
  getters: {
    getTasksByColumn: (state) => (columnId: string) =>
      state.tasks
        .filter(t => t.columnId === columnId)
        .sort((a, b) => a.order - b.order),
    filteredTasks: (state) => { /* применение фильтров */ },
  },
  
  actions: {
    addTask(task: TaskCreateDTO) { /* ... */ },
    updateTask(id: string, updates: TaskUpdateDTO) { /* ... */ },
    deleteTask(id: string) { /* ... */ },
    moveTask(taskId: string, toColumnId: string, newOrder: number) { /* ... */ },
    reorderTasks(columnId: string, fromIndex: number, toIndex: number) { /* ... */ },
  },
});
```

### tagStore.ts

```typescript
export const useTagStore = defineStore('tag', {
  state: () => ({
    tags: [] as Tag[],
  }),
  
  actions: {
    addTag(name: string, color: string) { /* ... */ },
    updateTag(id: string, updates: Partial<Tag>) { /* ... */ },
    deleteTag(id: string) { /* ... */ },
  },
});
```

### uiStore.ts

```typescript
export const useUIStore = defineStore('ui', {
  state: () => ({
    searchQuery: '',
    activeFilters: {
      tags: [] as string[],
      priority: null as Task['priority'] | null,
    },
    isModalOpen: false,
    theme: 'light' as 'light' | 'dark',
  }),
  
  actions: {
    setSearch(query: string) { /* ... */ },
    toggleTagFilter(tagId: string) { /* ... */ },
    setPriorityFilter(priority: Task['priority'] | null) { /* ... */ },
    clearFilters() { /* ... */ },
    openModal() { /* ... */ },
    closeModal() { /* ... */ },
    toggleTheme() { /* ... */ },
  },
});
```

---

## 7. Composables

### useDragDrop.ts

Логика drag-and-drop для задач и колонок. Интеграция с VueDraggable.

```typescript
export function useDragDrop() {
  const isDragging = ref(false);
  const draggedItem = ref<Task | Column | null>(null);
  
  function onDragStart(event: DragEvent, item: Task | Column) { /* ... */ }
  function onDragEnd(event: DragEvent) { /* ... */ }
  function onDrop(event: DragEvent, targetColumnId: string) { /* ... */ }
  
  return { isDragging, draggedItem, onDragStart, onDragEnd, onDrop };
}
```

### useSearch.ts

Полнотекстовый поиск по задачам с дебаунсингом.

```typescript
export function useSearch() {
  const searchQuery = ref('');
  const debouncedQuery = refDebounced(searchQuery, 300);
  
  const searchResults = computed(() => {
    if (!debouncedQuery.value) return [];
    // поиск по title и description
  });
  
  function highlightMatch(text: string) { /* подсветка совпадений */ }
  
  return { searchQuery, searchResults, highlightMatch };
}
```

### useFilter.ts

Фильтрация задач по тегам, приоритету, дедлайну.

```typescript
export function useFilter() {
  const activeTagFilters = ref<string[]>([]);
  const activePriorityFilter = ref<Task['priority'] | null>(null);
  const showOverdue = ref(false);
  
  function applyFilters(tasks: Task[]) { /* ... */ }
  function clearAllFilters() { /* ... */ }
  
  return { activeTagFilters, activePriorityFilter, showOverdue, applyFilters, clearAllFilters };
}
```

### useStorage.ts

Абстракция над LocalStorage/IndexedDB.

```typescript
export function useStorage<T>(key: string, defaultValue: T) {
  const data = ref<T>(defaultValue);
  
  // Загрузка при инициализации
  onMounted(() => { /* ... */ });
  
  // Автосохранение при изменениях
  watch(data, (newValue) => { /* ... */ }, { deep: true });
  
  function save() { /* ... */ }
  function load() { /* ... */ }
  function clear() { /* ... */ }
  
  return { data, save, load, clear };
}
```

### useKeyboard.ts

Горячие клавиши для навигации и действий.

```typescript
export function useKeyboard() {
  const shortcuts = {
    'ctrl+n': () => { /* новая задача */ },
    'escape': () => { /* закрыть модалку */ },
    'ctrl+f': () => { /* фокус на поиск */ },
    'delete': () => { /* удалить выбранную задачу */ },
  };
  
  onMounted(() => {
    window.addEventListener('keydown', handleKeydown);
  });
  
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
  });
}
```

---

## 8. План разработки

### Этап 1: Базовая структура (2-3 дня)

1. Инициализация проекта: Vite + Vue 3 + TypeScript
2. Настройка Tailwind CSS
3. Создание базовых типов (Task, Column, Tag)
4. Настройка Pinia stores с LocalStorage

### Этап 2: Компоненты доски (3-4 дня)

1. BoardView с горизонтальным скроллом
2. ColumnItem с CRUD операциями
3. TaskCard с отображением данных
4. Интеграция VueDraggable для колонок

### Этап 3: Drag-and-Drop задач (2-3 дня)

1. Drag-and-drop задач внутри колонки
2. Перемещение задач между колонками
3. Анимации перемещения
4. Сохранение порядка в store

### Этап 4: Модалка и редактирование (2-3 дня)

1. TaskModal с формой редактирования
2. Выбор и создание тегов
3. Установка приоритета и дедлайна
4. Валидация формы

### Этап 5: Поиск и фильтрация (2 дня)

1. SearchBar с дебаунсингом
2. FilterDropdown для тегов
3. Фильтр по приоритету
4. Комбинирование фильтров

### Этап 6: Полировка (2-3 дня)

1. Тёмная тема
2. Адаптивный дизайн
3. Горячие клавиши
4. Тестирование и баг-фиксы

---

## 9. Зависимости (package.json)

```json
{
  "name": "task-flow",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "lint": "eslint . --ext .vue,.js,.jsx,.cjs,.mjs,.ts,.tsx,.cts,.mts"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "pinia": "^2.1.0",
    "vuedraggable": "^4.1.0",
    "@vueuse/core": "^10.7.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-vue": "^4.5.0",
    "vue-tsc": "^1.8.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "vitest": "^1.0.0",
    "@vue/test-utils": "^2.4.0",
    "eslint": "^8.55.0",
    "eslint-plugin-vue": "^9.19.0",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0"
  }
}
```

---

## 10. Конфигурация Tailwind

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        priority: {
          low: '#10b981',
          medium: '#f59e0b',
          high: '#ef4444',
        },
      },
      animation: {
        'slide-in': 'slideIn 0.2s ease-out',
        'fade-in': 'fadeIn 0.15s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

---

## 11. Ключевые особенности реализации

### Оптимистичные обновления

При drag-and-drop UI обновляется мгновенно, сохранение в storage происходит асинхронно.

### Виртуализация (опционально)

При большом количестве задач в колонке можно использовать `vue-virtual-scroller` для оптимизации рендеринга.

### Undo/Redo

Рекомендуется реализовать историю действий для отмены/повтора операций.

### Экспорт/Импорт

Возможность экспорта доски в JSON и импорта для переноса данных.

---

**Общая оценка времени: 14-18 рабочих дней**
