<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import type { Component, Field, FieldValues } from '@/types'
import { renderOutput } from '@/api'
import { useComponentStore, useEditorStore, useUiStore } from '@/stores'
import { useHotkeys } from '@/composables/useHotkeys'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import FormField from './FormField.vue'

const componentStore = useComponentStore()
const ui = useUiStore()
const editor = useEditorStore()

const open = computed(() => ui.openComponentKey != null)
const current = computed<Component | undefined>(() => {
  return ui.openComponentKey ? componentStore.findByKey(ui.openComponentKey) : undefined
})

/** Form state — recreated each time a different component is opened. */
const values = reactive<Record<string, string | string[]>>({})
const errors = reactive<Record<string, boolean>>({})
const bodyEl = ref<HTMLElement | null>(null)

watch(
  () => ui.openComponentKey,
  (key) => {
    // Reset everything on each open.
    for (const k of Object.keys(values)) delete values[k]
    for (const k of Object.keys(errors)) delete errors[k]
    if (!key) return
    const c = componentStore.findByKey(key)
    if (!c) return
    for (const f of c.fields) {
      values[f.key] = initialFor(f)
    }
    // BaseModal handles initial focus via initial-focus-selector.
  },
)

function initialFor(f: Field): string | string[] {
  if (f.type === 'checkbox') {
    return Array.isArray(f.default) ? f.default : []
  }
  return typeof f.default === 'string' ? f.default : ''
}

function close() {
  ui.closeComponent()
}

/** Convert a field's collected value into its human-readable form for {{key}} */
function toRenderedValue(f: Field, v: string | string[]): string {
  if (f.type === 'checkbox') {
    const selected = Array.isArray(v) ? v : []
    const labels = selected
      .map((val) => f.options?.find((o) => o.value === val)?.label ?? '')
      .filter(Boolean)
    return labels.join(f.separator ?? '、')
  }
  if (f.type === 'radio') {
    const val = Array.isArray(v) ? v[0] : v
    if (!val) return ''
    return f.options?.find((o) => o.value === val)?.label ?? ''
  }
  return Array.isArray(v) ? v.join('') : v.trim()
}

function onFieldChange(key: string, value: string | string[]) {
  values[key] = value
  if (errors[key]) errors[key] = false
}

function submit() {
  const c = current.value
  if (!c) return

  let ok = true
  const rendered: FieldValues = {}
  for (const f of c.fields) {
    const raw = values[f.key]
    const display = toRenderedValue(f, raw)
    rendered[f.key] = display
    if (f.required && !display) {
      errors[f.key] = true
      ok = false
    } else {
      errors[f.key] = false
    }
  }

  if (!ok) {
    nextTick(() => {
      const el = bodyEl.value?.querySelector<HTMLElement>('.is-error input, .is-error textarea')
      el?.focus()
    })
    return
  }

  const md = renderOutput(c.output, rendered)
  editor.insert(md)
  ui.markActive(c.key)
  ui.setLastAction(`插入 ${c.category} · ${c.title} · ${formatNow()}`)
  close()
}

useHotkeys([
  {
    combo: 'mod+enter',
    handler: (e) => {
      if (!open.value) return
      e.preventDefault()
      submit()
    },
  },
])

function formatNow() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
}
</script>

<template>
  <BaseModal
    :open="open"
    :title-id="'cf-title'"
    initial-focus-selector="input:not([type=radio]):not([type=checkbox]), textarea, [type=date], input[type=radio], input[type=checkbox]"
    @close="close"
  >
    <form v-if="current" class="form" @submit.prevent="submit">
      <header class="head">
        <div class="head-text">
          <div class="eyebrow">
            <span class="cat">{{ current.category }}</span>
            · {{ current.fields.length }} 个字段
          </div>
          <h2 id="cf-title" class="title">{{ current.title }}</h2>
          <p v-if="current.description" class="desc">{{ current.description }}</p>
        </div>
        <BaseButton variant="subtle" size="sm" icon-only aria-label="关闭" @click="close">
          <BaseIcon name="tabler:x" />
        </BaseButton>
      </header>

      <div ref="bodyEl" class="body">
        <FormField
          v-for="f in current.fields"
          :key="f.key"
          :field="f"
          :model-value="values[f.key] ?? (f.type === 'checkbox' ? [] : '')"
          :invalid="errors[f.key]"
          @update:model-value="onFieldChange(f.key, $event)"
        />
      </div>

      <footer class="foot">
        <BaseButton variant="ghost" size="md" type="button" @click="close">取消</BaseButton>
        <BaseButton variant="primary" size="md" type="submit">
          插入到编辑器
          <BaseIcon name="tabler:arrow-right" size="16" />
        </BaseButton>
      </footer>
    </form>
  </BaseModal>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - var(--space-7) * 2);
}
.head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-5) var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
}
.head-text {
  flex: 1;
  min-width: 0;
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--text-tertiary);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.cat {
  color: var(--accent);
}
.title {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-2xl);
  letter-spacing: -0.012em;
  line-height: 1.15;
  color: var(--text-primary);
}
.desc {
  color: var(--text-secondary);
  font-size: var(--fs-sm);
  margin: 6px 0 0;
  line-height: 1.55;
}
.body {
  padding: var(--space-4) var(--space-5);
  overflow-y: auto;
  min-height: 0;
}
.foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-5);
  border-top: 1px solid var(--border-subtle);
  background: var(--surface-sunken);
}
</style>
