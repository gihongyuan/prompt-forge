import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * UI-only state — filters, active component highlight, last action message.
 * Theme lives in its own composable since it has its own persistence + watcher.
 */
export const useUiStore = defineStore('ui', () => {
  /** null = "All categories" */
  const activeCategory = ref<string | null>(null)
  const searchKeyword = ref('')

  /** Which component card shows the active accent stripe */
  const activeComponentKey = ref<string | null>(null)

  /** Latest user action, rendered in the status bar */
  const lastAction = ref('—')

  /** Currently opened component in the form modal (null = closed) */
  const openComponentKey = ref<string | null>(null)

  function setCategory(c: string | null) {
    activeCategory.value = c
  }
  function setSearch(q: string) {
    searchKeyword.value = q
  }
  function openComponent(key: string) {
    openComponentKey.value = key
  }
  function closeComponent() {
    openComponentKey.value = null
  }
  function markActive(key: string) {
    activeComponentKey.value = key
  }
  function clearActive() {
    activeComponentKey.value = null
  }
  function setLastAction(msg: string) {
    lastAction.value = msg
  }

  return {
    activeCategory,
    searchKeyword,
    activeComponentKey,
    lastAction,
    openComponentKey,
    setCategory,
    setSearch,
    openComponent,
    closeComponent,
    markActive,
    clearActive,
    setLastAction,
  }
})
