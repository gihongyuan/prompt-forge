<script setup lang="ts">
import type { FieldOption } from '@/types'

defineProps<{
  modelValue: string
  options: FieldOption[]
  name: string
  invalid?: boolean
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <div class="opt-group" role="radiogroup" :class="{ 'opt-invalid': invalid }">
    <label
      v-for="o in options"
      :key="o.value"
      class="opt"
      :class="{ 'opt-on': modelValue === o.value }"
    >
      <input
        type="radio"
        :name="name"
        :value="o.value"
        :checked="modelValue === o.value"
        @change="$emit('update:modelValue', o.value)"
      />
      <span class="dot" />
      <span>{{ o.label }}</span>
    </label>
  </div>
</template>

<style scoped>
.opt-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.opt-invalid {
  outline: 1px dashed var(--danger);
  outline-offset: 4px;
  border-radius: var(--radius-sm);
}

.opt {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 7px 12px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  color: var(--text-secondary);
  font-size: var(--fs-md);
  cursor: pointer;
  user-select: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}
.opt:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}
.opt input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--surface-elevated-solid);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.opt-on {
  color: var(--text-primary);
  border-color: var(--accent);
  background: var(--accent-soft);
}
.opt-on .dot {
  background: var(--accent);
  border-color: var(--accent);
}
.opt-on .dot::after {
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-on-accent);
}
.opt:focus-within {
  outline: 2px solid var(--accent-ring);
  outline-offset: 2px;
}
</style>
