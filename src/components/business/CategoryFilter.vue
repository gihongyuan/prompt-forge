<script setup lang="ts">
import { computed } from 'vue'
import { useComponentStore, useUiStore } from '@/stores'
import BaseChip from '@/components/base/BaseChip.vue'

const componentStore = useComponentStore()
const ui = useUiStore()

const items = computed(() => [
  { key: null, label: '全部', n: componentStore.countByCategory(null) },
  ...componentStore.categories.map((c) => ({
    key: c as string | null,
    label: c,
    n: componentStore.countByCategory(c),
  })),
])
</script>

<template>
  <div class="filter" role="tablist" aria-label="按分类筛选">
    <BaseChip
      v-for="item in items"
      :key="item.label"
      interactive
      :active="ui.activeCategory === item.key"
      role="tab"
      :aria-selected="ui.activeCategory === item.key"
      @click="ui.setCategory(item.key)"
    >
      {{ item.label }}
      <span class="n">{{ item.n }}</span>
    </BaseChip>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.n {
  font-variant-numeric: tabular-nums;
  opacity: 0.7;
  font-size: 11px;
}
</style>
