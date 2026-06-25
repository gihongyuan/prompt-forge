<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'accent' | 'danger'
    /** Show as a clickable "tab" — toggles a stronger hover affordance. */
    interactive?: boolean
    /** Active state — used by category filter chips */
    active?: boolean
  }>(),
  { variant: 'default', interactive: false, active: false },
)
</script>

<template>
  <component
    :is="interactive ? 'button' : 'span'"
    :type="interactive ? 'button' : undefined"
    class="chip"
    :class="[`chip-${variant}`, { 'chip-interactive': interactive, 'chip-active': active }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  line-height: 1;
  border: 1px solid var(--border-subtle);
  background: var(--surface-sunken);
  color: var(--text-tertiary);
  white-space: nowrap;
  transition:
    color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}
.chip-default {
  /* default styling above */
}
.chip-accent {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: var(--accent-soft);
}
.chip-danger {
  color: var(--danger);
  background: var(--danger-soft);
  border-color: var(--danger-soft);
}
.chip-interactive {
  cursor: pointer;
  font-family: var(--font-text);
  font-size: var(--fs-sm);
  padding: 6px 12px;
}
.chip-interactive:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--surface-hover);
}
.chip-active {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: var(--accent-soft);
}
</style>
