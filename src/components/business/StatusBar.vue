<script setup lang="ts">
import { useEditorStore, useUiStore } from '@/stores'

const editor = useEditorStore()
const ui = useUiStore()

async function copyAll() {
  if (!editor.hasContent) return
  try {
    await navigator.clipboard.writeText(editor.text)
  } catch {
    // Fallback for older browsers / insecure contexts.
    const ta = document.createElement('textarea')
    ta.value = editor.text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  ui.setLastAction(`已复制 · ${nowHHmm()}`)
}

function clearAll() {
  if (!editor.hasContent) return
  if (confirm('清空当前编辑器？')) {
    editor.clear()
    ui.setLastAction('已清空')
    ui.clearActive()
  }
}

function nowHHmm() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
}
</script>

<template>
  <footer class="status">
    <span class="state">
      <span class="dot" />
      就绪
    </span>
    <span>{{ editor.charCount }} 字</span>
    <span>{{ editor.lineCount }} 行</span>
    <button class="btn" :disabled="!editor.hasContent" @click="copyAll">复制全文</button>
    <button class="btn" :disabled="!editor.hasContent" @click="clearAll">清空</button>
    <span class="last">{{ ui.lastAction }}</span>
  </footer>
</template>

<style scoped>
.status {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-2) var(--space-5);
  border-top: 1px solid var(--border-subtle);
  background: var(--surface-elevated);
  backdrop-filter: blur(var(--blur-soft));
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  color: var(--text-tertiary);
}
.state {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(52, 199, 89, 0.18);
}
.btn {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  color: var(--text-tertiary);
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid transparent;
  transition:
    color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}
.btn:hover:not(:disabled) {
  color: var(--text-primary);
  background: var(--surface-hover);
  border-color: var(--border-subtle);
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.last {
  margin-left: auto;
  max-width: 38ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-tertiary);
}
</style>
