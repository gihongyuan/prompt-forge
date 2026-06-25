<script setup lang="ts">
type Variant = 'primary' | 'ghost' | 'subtle' | 'danger'
type Size = 'sm' | 'md'

withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    iconOnly?: boolean
  }>(),
  { variant: 'ghost', size: 'md', type: 'button', disabled: false, iconOnly: false },
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="btn"
    :class="[`btn-${variant}`, `btn-${size}`, { 'btn-icon': iconOnly }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-text);
  font-weight: 500;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition:
    background var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    transform 80ms var(--ease-out);
  user-select: none;
}
.btn:active:not(:disabled) {
  transform: translateY(1px);
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Size */
.btn-sm {
  font-size: var(--fs-sm);
  padding: 6px 12px;
  min-height: 28px;
}
.btn-md {
  font-size: var(--fs-md);
  padding: 8px 16px;
  min-height: 34px;
}
.btn-icon {
  padding: 0;
  width: 34px;
}
.btn-icon.btn-sm {
  width: 28px;
}

/* Variants */
.btn-primary {
  background: var(--accent);
  color: var(--text-on-accent);
}
.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
}
.btn-ghost:hover:not(:disabled) {
  color: var(--text-primary);
  background: var(--surface-hover);
  border-color: var(--border-strong);
}

.btn-subtle {
  background: transparent;
  color: var(--text-secondary);
}
.btn-subtle:hover:not(:disabled) {
  color: var(--text-primary);
  background: var(--surface-hover);
}

.btn-danger {
  background: var(--danger-soft);
  color: var(--danger);
}
.btn-danger:hover:not(:disabled) {
  background: var(--danger);
  color: var(--text-on-accent);
}
</style>
