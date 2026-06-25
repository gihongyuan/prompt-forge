<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    invalid?: boolean
    type?: 'text' | 'search'
  }>(),
  { invalid: false, type: 'text' },
)

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <input
    :type="type"
    class="input"
    :class="{ 'input-invalid': invalid }"
    :value="modelValue"
    :placeholder="placeholder"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
.input {
  width: 100%;
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  color: var(--text-primary);
  font-family: var(--font-text);
  font-size: var(--fs-md);
  line-height: var(--lh-normal);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out);
}
.input::placeholder {
  color: var(--text-tertiary);
}
.input:hover {
  border-color: var(--border-strong);
}
.input:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface-elevated-solid);
  box-shadow: 0 0 0 3px var(--accent-ring);
}
.input-invalid {
  border-color: var(--danger);
}
.input-invalid:focus {
  box-shadow: 0 0 0 3px var(--danger-soft);
}
</style>
