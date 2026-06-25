<script setup lang="ts">
/**
 * BaseIcon — thin wrapper around Iconify presetIcons.
 * Usage: <BaseIcon name="tabler:search" />
 */
defineProps<{
  name: string
  size?: number | string
}>()
</script>

<template>
  <span
    :class="`i-${name}`"
    :style="{ fontSize: typeof size === 'number' ? `${size}px` : size }"
    aria-hidden="true"
  />
</template>
