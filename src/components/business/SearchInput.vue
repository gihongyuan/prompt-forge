<script setup lang="ts">
import { ref } from 'vue'
import { useHotkeys } from '@/composables/useHotkeys'
import { useUiStore } from '@/stores'
import BaseIcon from '@/components/base/BaseIcon.vue'

defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: string): void
}>()

const ui = useUiStore()
const inputEl = ref<HTMLInputElement | null>(null)

useHotkeys([
  {
    combo: 'mod+k',
    handler: (e) => {
      if (ui.openComponentKey) return
      e.preventDefault()
      inputEl.value?.focus()
      inputEl.value?.select()
    },
  },
])

function onClear() {
  emit('update:modelValue', '')
  inputEl.value?.focus()
}
</script>

<template>
  <div class="wrap">
    <BaseIcon name="tabler:search" class="leading" />
    <input
      ref="inputEl"
      type="search"
      class="input"
      aria-label="搜索组件"
      :value="modelValue"
      placeholder="搜索组件…"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button v-if="modelValue" type="button" class="clear" aria-label="清除搜索" @click="onClear">
      <BaseIcon name="tabler:x" size="14" />
    </button>
  </div>
</template>

<style scoped>
.wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.leading {
  position: absolute;
  left: 12px;
  color: var(--text-tertiary);
  pointer-events: none;
  font-size: 16px;
}
.input {
  width: 100%;
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 8px 12px 8px 36px;
  color: var(--text-primary);
  font-family: var(--font-text);
  font-size: var(--fs-md);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out);
}
.input::placeholder {
  color: var(--text-tertiary);
}
.input::-webkit-search-cancel-button {
  display: none;
}
.input:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface-elevated-solid);
  box-shadow: 0 0 0 3px var(--accent-ring);
}
.clear {
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  color: var(--text-tertiary);
  background: var(--surface-hover);
}
.clear:hover {
  color: var(--text-primary);
  background: var(--border-subtle);
}
</style>
