<script setup lang="ts">
import ThemeToggle from './ThemeToggle.vue'
</script>

<template>
  <header class="brand">
    <div class="mark">
      <span class="word">prompt</span>
      <span class="word accent">forge</span>
    </div>
    <ThemeToggle />
  </header>
</template>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-5) var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
}
.mark {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-family: var(--font-display);
  font-size: var(--fs-xl);
  font-weight: 600;
  letter-spacing: -0.01em;
}
.word {
  color: var(--text-primary);
}
.word.accent {
  color: var(--accent);
  font-style: italic;
}
</style>
