import yaml from 'js-yaml'
import type { Component, Field } from '@/types'

/**
 * Load all components from src/mock/templates/**.yml at build time.
 *
 * Files are imported as raw strings via `import.meta.glob` with `eager: true`,
 * so there is no async fetch and no need for an HTTP server — the yml content
 * is baked into the bundle. Same UX as the original single-file prototype:
 * double-click index.html to run.
 *
 * The category for a component is inferred from the first folder segment,
 * unless the yml explicitly sets `category:`.
 */
export function loadComponents(): Component[] {
  const modules = import.meta.glob('@/mock/templates/**/*.yml', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>

  const components: Component[] = []

  for (const [path, raw] of Object.entries(modules)) {
    try {
      const parsed = yaml.load(raw) as Partial<Component> | null
      if (!parsed || typeof parsed !== 'object') {
        console.warn(`[loader] ${path} did not parse to an object — skipped`)
        continue
      }
      const normalized = normalize(parsed, path)
      if (normalized) components.push(normalized)
    } catch (err) {
      console.error(`[loader] failed to parse ${path}`, err)
    }
  }

  // Stable order: by category, then by title.
  components.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title))

  return components
}

/** Validate + fill defaults. Returns null when required fields are missing. */
function normalize(raw: Partial<Component>, path: string): Component | null {
  // Category from yml, else from path: src/mock/templates/<CATEGORY>/<file>.yml
  const segments = path.split('/')
  const inferredCategory = segments[segments.length - 2] ?? 'Misc'

  const category = raw.category?.toString().trim() || inferredCategory
  const key = raw.key?.toString().trim()
  const title = raw.title?.toString().trim()
  const output = raw.output?.toString() ?? ''
  const fields = Array.isArray(raw.fields) ? raw.fields.filter(isValidField) : []

  if (!key || !title) {
    console.warn(`[loader] ${path} missing required key/title — skipped`)
    return null
  }

  return {
    key,
    category,
    title,
    description: raw.description?.toString() ?? '',
    fields,
    output,
    sourcePath: path,
  }
}

function isValidField(f: unknown): f is Field {
  if (!f || typeof f !== 'object') return false
  const field = f as Partial<Field>
  return (
    typeof field.key === 'string' &&
    typeof field.label === 'string' &&
    typeof field.type === 'string' &&
    ['input', 'textarea', 'radio', 'checkbox', 'date'].includes(field.type)
  )
}
