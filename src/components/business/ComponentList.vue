<script setup lang="ts">
import { computed } from 'vue'
import { useComponentStore, useUiStore } from '@/stores'
import ComponentCard from './ComponentCard.vue'

const componentStore = useComponentStore()
const ui = useUiStore()

const visible = computed(() => componentStore.filter(ui.activeCategory, ui.searchKeyword))

const headline = computed(() => {
  const total = componentStore.all.length
  const n = visible.value.length
  if (n === total) return `${total}`
  return `${n} / ${total}`
})
</script>

<template>
  <section class="list-region">
    <header class="head">
      <h2>组件</h2>
      <span class="count">{{ headline }}</span>
    </header>
    <div class="list">
      <ComponentCard
        v-for="c in visible"
        :key="c.key"
        :component="c"
        :active="ui.activeComponentKey === c.key"
        @open="ui.openComponent(c.key)"
      />
      <div v-if="!visible.length" class="empty">
        <template v-if="ui.searchKeyword">没有匹配「{{ ui.searchKeyword }}」的组件</template>
        <template v-else>此分类下暂无组件</template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.list-region {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: var(--space-3) var(--space-5) var(--space-2);
}
h2 {
  margin: 0;
  font-family: var(--font-text);
  font-size: var(--fs-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--text-tertiary);
}
.count {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  color: var(--text-tertiary);
}
.list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px var(--space-4) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.empty {
  color: var(--text-tertiary);
  font-style: italic;
  font-family: var(--font-display);
  text-align: center;
  padding: var(--space-7) var(--space-4);
}
</style>
