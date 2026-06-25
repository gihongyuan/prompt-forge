<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from '@/types'

const props = defineProps<{
  component: Component
  active?: boolean
}>()

defineEmits<{
  (e: 'open'): void
}>()

const requiredCount = computed(() => props.component.fields.filter((f) => f.required).length)
</script>

<template>
  <button type="button" class="card" :class="{ 'is-active': active }" @click="$emit('open')">
    <div class="cat">{{ component.category }}</div>
    <div class="row">
      <span class="title">{{ component.title }}</span>
      <span class="meta">
        {{ component.fields.length }} 字段
        <template v-if="requiredCount">
          ·
          <span class="req">{{ requiredCount }} 必填</span>
        </template>
      </span>
    </div>
    <div class="desc">{{ component.description }}</div>
    <div class="chips">
      <span
        v-for="f in component.fields"
        :key="f.key"
        class="chip"
        :class="{ 'chip-req': f.required }"
      >
        {{ f.key }}
      </span>
    </div>
  </button>
</template>

<style scoped>
.card {
  position: relative;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: 14px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--surface-elevated);
  backdrop-filter: blur(var(--blur-soft));
  cursor: pointer;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background var(--duration-fast) var(--ease-out),
    transform 100ms var(--ease-out);
}
.card:hover {
  border-color: var(--border-strong);
  background: var(--surface-elevated-solid);
  transform: translateY(-1px);
}
.is-active {
  border-color: var(--accent);
}
.is-active::before {
  content: '';
  position: absolute;
  left: -1px;
  top: 14px;
  bottom: 14px;
  width: 2px;
  background: var(--accent);
  border-radius: 2px;
}

.cat {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-tertiary);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}
.title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 17px;
  color: var(--text-primary);
  letter-spacing: -0.005em;
}
.meta {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--text-tertiary);
  white-space: nowrap;
}
.req {
  color: var(--accent);
}
.desc {
  font-size: var(--fs-sm);
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding-top: 6px;
  border-top: 1px dashed var(--border-subtle);
  margin-top: 2px;
}
.chip {
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1;
  padding: 4px 6px;
  border-radius: 4px;
  background: var(--surface-sunken);
  color: var(--text-tertiary);
  border: 1px solid var(--border-subtle);
}
.chip-req {
  color: var(--accent);
  border-color: var(--accent-soft);
  background: var(--accent-soft);
}
</style>
