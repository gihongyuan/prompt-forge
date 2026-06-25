<script setup lang="ts">
import { useUiStore } from '@/stores'
import AppBrand from '@/components/business/AppBrand.vue'
import SearchInput from '@/components/business/SearchInput.vue'
import CategoryFilter from '@/components/business/CategoryFilter.vue'
import ComponentList from '@/components/business/ComponentList.vue'

const ui = useUiStore()
</script>

<template>
  <aside class="rail glass">
    <AppBrand />
    <section class="controls">
      <SearchInput :model-value="ui.searchKeyword" @update:model-value="ui.setSearch($event)" />
      <CategoryFilter />
    </section>
    <ComponentList />
  </aside>
</template>

<style scoped>
.rail {
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-right: 1px solid var(--border-subtle);
  border-radius: 0;
}
.controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5) var(--space-2);
  border-bottom: 1px solid var(--border-subtle);
}
</style>
