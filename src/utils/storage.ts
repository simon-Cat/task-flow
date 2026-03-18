/**
 * Storage utility for LocalStorage/IndexedDB abstraction
 */

export function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Error saving to storage: ${key}`, error)
  }
}

export function getItem<T>(key: string, defaultValue?: T): T | null {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : (defaultValue ?? null)
  } catch (error) {
    console.error(`Error reading from storage: ${key}`, error)
    return defaultValue ?? null
  }
}

export function removeItem(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing from storage: ${key}`, error)
  }
}

export function clear(): void {
  try {
    localStorage.clear()
  } catch (error) {
    console.error('Error clearing storage', error)
  }
}
