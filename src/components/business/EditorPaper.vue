<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useEditorStore } from '@/stores'

const editor = useEditorStore()
const ta = ref<HTMLTextAreaElement | null>(null)
const isComposing = ref(false)

function syncCursor() {
  if (ta.value) editor.setCursor(ta.value.selectionStart)
}

function onInput(e: Event) {
  const el = e.target as HTMLTextAreaElement
  editor.setText(el.value)
  if (!isComposing.value) editor.setCursor(el.selectionStart)
}

function onCompositionStart() {
  isComposing.value = true
}

function onCompositionEnd() {
  isComposing.value = false
  syncCursor()
}

// Only restore selection after programmatic insertions. Do not run this on
// normal user input: doing so breaks IME composition and causes typing jank.
watch(
  () => editor.insertVersion,
  async () => {
    await nextTick()
    const el = ta.value
    if (!el) return
    const pos = editor.cursor
    el.setSelectionRange(pos, pos)
    if (document.activeElement !== el) el.focus({ preventScroll: true })
  },
)
</script>

<template>
  <div class="paper">
    <textarea
      ref="ta"
      class="editor"
      spellcheck="false"
      aria-label="Markdown 草稿"
      placeholder="在这里开始写，或从左侧选一个组件，填表后会插入到光标处…"
      :value="editor.text"
      @input="onInput"
      @compositionstart="onCompositionStart"
      @compositionend="onCompositionEnd"
      @keyup="syncCursor"
      @click="syncCursor"
      @select="syncCursor"
    />
  </div>
</template>

<style scoped>
.paper {
  background: var(--surface-elevated);
  backdrop-filter: blur(var(--blur-soft));
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
  width: min(100%, 820px);
  margin: 0 auto;
  padding: var(--space-6) var(--space-7) var(--space-7);
  position: relative;
  min-height: 100%;
}
.editor {
  font-family: var(--font-mono);
  font-size: 13.5px;
  line-height: var(--lh-relaxed);
  color: var(--text-primary);
  background: transparent;
  border: 0;
  outline: 0;
  resize: none;
  width: 100%;
  min-height: 64vh;
  display: block;
  caret-color: var(--accent);
}
.editor::placeholder {
  color: var(--text-tertiary);
  font-style: italic;
  font-family: var(--font-text);
}
.editor::selection {
  background: var(--accent-soft);
}
</style>
