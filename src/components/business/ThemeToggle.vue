<script setup lang="ts">
import { useTheme, type ThemeMode } from '@/composables/useTheme'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'

const { mode, cycle } = useTheme()

const ICON: Record<ThemeMode, string> = {
  light: 'tabler:sun',
  dark: 'tabler:moon',
  system: 'tabler:device-laptop',
}

const LABEL: Record<ThemeMode, string> = {
  light: '亮色',
  dark: '暗色',
  system: '跟随系统',
}
</script>

<template>
  <BaseButton
    variant="subtle"
    size="sm"
    icon-only
    :aria-label="`切换主题（当前：${LABEL[mode]}）`"
    :title="`主题：${LABEL[mode]}`"
    @click="cycle"
  >
    <BaseIcon :name="ICON[mode]" />
  </BaseButton>
</template>
