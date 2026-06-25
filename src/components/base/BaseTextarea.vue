<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    rows?: number
    invalid?: boolean
    /** Use monospace font — used by the main editor textarea. */
    mono?: boolean
  }>(),
  { rows: 3, invalid: false, mono: false },
)

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <textarea
    class="textarea"
    :class="{ 'textarea-invalid': invalid, 'textarea-mono': mono }"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  color: var(--text-primary);
  font-family: var(--font-text);
  font-size: var(--fs-md);
  line-height: var(--lh-normal);
  resize: vertical;
  min-height: 88px;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out);
}
.textarea-mono {
  font-family: var(--font-mono);
  font-size: 13.5px;
  line-height: var(--lh-relaxed);
}
.textarea::placeholder {
  color: var(--text-tertiary);
}
.textarea:hover {
  border-color: var(--border-strong);
}
.textarea:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface-elevated-solid);
  box-shadow: 0 0 0 3px var(--accent-ring);
}
.textarea-invalid {
  border-color: var(--danger);
}
.textarea-invalid:focus {
  box-shadow: 0 0 0 3px var(--danger-soft);
}
</style>
