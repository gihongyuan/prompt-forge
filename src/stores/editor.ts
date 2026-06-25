import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { insertAt } from '@/composables/useCursorInsert'

/**
 * Editor text state. By design NOT persisted (refresh = clean slate).
 * Cursor position is tracked here so a modal can capture "where to insert"
 * before the textarea loses focus.
 */
export const useEditorStore = defineStore('editor', () => {
  const text = ref('')
  const cursor = ref(0)
  /** Incremented only when text is changed programmatically by insert(). */
  const insertVersion = ref(0)

  const charCount = computed(() => text.value.replace(/\s/g, '').length)
  const lineCount = computed(() => (text.value ? text.value.split('\n').length : 1))
  const hasContent = computed(() => text.value.length > 0)

  function setText(v: string) {
    text.value = v
  }

  function setCursor(p: number) {
    cursor.value = p
  }

  /** Insert at the last-known cursor position. Returns the new cursor index
   *  so the caller can restore the selection on the textarea. */
  function insert(snippet: string): number {
    const { value, cursor: next } = insertAt(text.value, cursor.value, snippet)
    text.value = value
    cursor.value = next
    insertVersion.value += 1
    return next
  }

  function clear() {
    text.value = ''
    cursor.value = 0
  }

  return {
    text,
    cursor,
    insertVersion,
    charCount,
    lineCount,
    hasContent,
    setText,
    setCursor,
    insert,
    clear,
  }
})
