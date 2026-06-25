<script setup lang="ts">
import TheRail from './TheRail.vue'
import TheBench from './TheBench.vue'
import ComponentFormModal from '@/components/business/ComponentFormModal.vue'
</script>

<template>
  <div class="shell">
    <TheRail />
    <TheBench />
    <ComponentFormModal />
  </div>
</template>

<style scoped>
.shell {
  display: grid;
  grid-template-columns: 340px 1fr;
  height: 100vh;
  width: 100vw;
}
</style>
