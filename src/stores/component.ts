import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { loadComponents } from '@/api'
import type { Component } from '@/types'

/**
 * Component catalog — loaded once at startup from `import.meta.glob`d yml files,
 * exposed with derived filtering (by category + keyword search over title/description/key).
 */
export const useComponentStore = defineStore('component', () => {
  const all = ref<Component[]>(loadComponents())

  const categories = computed(() => {
    const set = new Set<string>()
    for (const c of all.value) set.add(c.category)
    return Array.from(set).sort()
  })

  function countByCategory(cat: string | null): number {
    if (cat == null) return all.value.length
    return all.value.filter((c) => c.category === cat).length
  }

  function filter(category: string | null, keyword: string): Component[] {
    const k = keyword.trim().toLowerCase()
    return all.value.filter((c) => {
      if (category != null && c.category !== category) return false
      if (!k) return true
      return (
        c.title.toLowerCase().includes(k) ||
        c.description.toLowerCase().includes(k) ||
        c.key.toLowerCase().includes(k) ||
        c.category.toLowerCase().includes(k)
      )
    })
  }

  function findByKey(key: string): Component | undefined {
    return all.value.find((c) => c.key === key)
  }

  return { all, categories, countByCategory, filter, findByKey }
})
