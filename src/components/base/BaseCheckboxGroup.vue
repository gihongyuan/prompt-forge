<script setup lang="ts">
import type { FieldOption } from '@/types'

const props = defineProps<{
  modelValue: string[]
  options: FieldOption[]
  invalid?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[]): void
}>()

function toggle(v: string) {
  const next = new Set(props.modelValue)
  if (next.has(v)) next.delete(v)
  else next.add(v)
  // Preserve original option order, not click order.
  emit(
    'update:modelValue',
    props.options.map((o) => o.value).filter((val) => next.has(val)),
  )
}

function isOn(v: string) {
  return props.modelValue.includes(v)
}
</script>

<template>
  <div class="opt-group" :class="{ 'opt-invalid': invalid }">
    <label v-for="o in options" :key="o.value" class="opt" :class="{ 'opt-on': isOn(o.value) }">
      <input type="checkbox" :checked="isOn(o.value)" @change="toggle(o.value)" />
      <span class="box">
        <svg v-if="isOn(o.value)" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          <path
            d="M2 6.5 5 9.5l5-7"
            stroke="currentColor"
            stroke-width="1.8"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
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
.box {
  width: 14px;
  height: 14px;
  border: 1px solid var(--border-strong);
  border-radius: 3px;
  background: var(--surface-elevated-solid);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-on-accent);
}
.opt-on {
  color: var(--text-primary);
  border-color: var(--accent);
  background: var(--accent-soft);
}
.opt-on .box {
  background: var(--accent);
  border-color: var(--accent);
}
.opt:focus-within {
  outline: 2px solid var(--accent-ring);
  outline-offset: 2px;
}
</style>
