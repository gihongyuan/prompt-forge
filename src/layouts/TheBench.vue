<script setup lang="ts">
import EditorPaper from '@/components/business/EditorPaper.vue'
import StatusBar from '@/components/business/StatusBar.vue'
</script>

<template>
  <main class="bench">
    <div class="canvas">
      <EditorPaper />
    </div>
    <StatusBar />
  </main>
</template>

<style scoped>
.bench {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--surface-canvas);
  background-image: radial-gradient(
    ellipse 60% 40% at 50% 0%,
    var(--accent-soft) 0%,
    transparent 65%
  );
}
.canvas {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-6) var(--space-6) var(--space-5);
}
</style>
