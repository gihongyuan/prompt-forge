import { computed, watchEffect } from 'vue'
import { useStorage, usePreferredDark } from '@vueuse/core'

export type ThemeMode = 'light' | 'dark' | 'system'

/**
 * Three-state theme: light / dark / system (the last follows OS preference).
 * Mode is persisted to localStorage; effective theme is applied to <html data-theme>.
 */
export function useTheme() {
  const mode = useStorage<ThemeMode>('prompt-forge:theme', 'system')
  const preferDark = usePreferredDark()

  const effective = computed<'light' | 'dark'>(() => {
    if (mode.value === 'system') return preferDark.value ? 'dark' : 'light'
    return mode.value
  })

  watchEffect(() => {
    document.documentElement.setAttribute('data-theme', effective.value)
  })

  function cycle() {
    mode.value = mode.value === 'light' ? 'dark' : mode.value === 'dark' ? 'system' : 'light'
  }

  return { mode, effective, cycle }
}
