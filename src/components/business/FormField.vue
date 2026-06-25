<script setup lang="ts">
import type { Field } from '@/types'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseTextarea from '@/components/base/BaseTextarea.vue'
import BaseRadioGroup from '@/components/base/BaseRadioGroup.vue'
import BaseCheckboxGroup from '@/components/base/BaseCheckboxGroup.vue'
import BaseDatePicker from '@/components/base/BaseDatePicker.vue'

const props = defineProps<{
  field: Field
  /** Single-value for input/textarea/radio/date; string[] for checkbox */
  modelValue: string | string[]
  invalid?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: string | string[]): void
}>()

function update(v: string | string[]) {
  emit('update:modelValue', v)
}

// Local typed accessors keep the template free of casts.
function asString(v: string | string[]): string {
  return Array.isArray(v) ? v.join('') : v
}
function asArray(v: string | string[]): string[] {
  return Array.isArray(v) ? v : v ? [v] : []
}
</script>

<template>
  <div class="field" :class="{ 'is-error': invalid }">
    <div class="head">
      <label class="name">
        {{ field.label }}
        <span v-if="field.required" class="req" aria-label="必填">*</span>
      </label>
      <code class="key">{{ field.key }}</code>
    </div>
    <p v-if="field.description" class="desc">{{ field.description }}</p>

    <BaseInput
      v-if="field.type === 'input'"
      :model-value="asString(modelValue)"
      :placeholder="field.placeholder"
      :invalid="invalid"
      @update:model-value="update($event)"
    />

    <BaseTextarea
      v-else-if="field.type === 'textarea'"
      :model-value="asString(modelValue)"
      :placeholder="field.placeholder"
      :rows="field.rows ?? 3"
      :invalid="invalid"
      @update:model-value="update($event)"
    />

    <BaseRadioGroup
      v-else-if="field.type === 'radio'"
      :model-value="asString(modelValue)"
      :options="field.options ?? []"
      :name="`r_${field.key}`"
      :invalid="invalid"
      @update:model-value="update($event)"
    />

    <BaseCheckboxGroup
      v-else-if="field.type === 'checkbox'"
      :model-value="asArray(modelValue)"
      :options="field.options ?? []"
      :invalid="invalid"
      @update:model-value="update($event)"
    />

    <BaseDatePicker
      v-else-if="field.type === 'date'"
      :model-value="asString(modelValue)"
      :invalid="invalid"
      @update:model-value="update($event)"
    />

    <div v-if="invalid" class="err">此字段为必填。</div>
  </div>
</template>

<style scoped>
.field {
  margin-bottom: var(--space-4);
}
.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: 6px;
}
.name {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-primary);
}
.req {
  color: var(--danger);
  margin-left: 4px;
}
.key {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--text-tertiary);
  background: var(--surface-sunken);
  border-radius: 4px;
  padding: 2px 6px;
}
.desc {
  font-size: var(--fs-sm);
  color: var(--text-tertiary);
  margin: 0 0 8px;
  line-height: 1.5;
}
.err {
  font-size: 11.5px;
  color: var(--danger);
  margin-top: 6px;
}
</style>
