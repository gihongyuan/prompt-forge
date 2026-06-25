<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    invalid?: boolean
  }>(),
  { invalid: false },
)

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <input
    type="date"
    class="date"
    :class="{ 'date-invalid': invalid }"
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
.date {
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  color: var(--text-primary);
  font-family: var(--font-text);
  font-size: var(--fs-md);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out);
  min-width: 180px;
}
.date:hover {
  border-color: var(--border-strong);
}
.date:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface-elevated-solid);
  box-shadow: 0 0 0 3px var(--accent-ring);
}
.date-invalid {
  border-color: var(--danger);
}
/* Dark-mode: invert the native picker icon for visibility */
:global([data-theme='dark']) .date::-webkit-calendar-picker-indicator {
  filter: invert(0.85);
}
</style>
