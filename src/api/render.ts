import type { FieldValues } from '@/types'

/**
 * Minimal Mustache subset used by output templates:
 *   {{key}}            → substitute values[key] (empty string if missing)
 *   {{#key}}…{{/key}}  → keep block only when values[key] is truthy/non-empty
 *
 * Also normalizes whitespace:
 *   - collapses 3+ consecutive newlines into 2
 *   - trims leading/trailing whitespace
 *   - ensures a single trailing newline
 *
 * radio/checkbox/date values are expected to arrive as their human-readable
 * representation already (label, joined labels, formatted date) — see the
 * editor store for the conversion.
 */
export function renderOutput(template: string, values: FieldValues): string {
  if (!template) return ''

  const blockExpanded = template.replace(
    /\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g,
    (_, key: string, body: string) => {
      const v = values[key]
      const empty = v == null || v === ''
      return empty ? '' : body
    },
  )

  const substituted = blockExpanded.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    return values[key] ?? ''
  })

  return collapseWhitespace(substituted)
}

function collapseWhitespace(text: string): string {
  return text.replace(/\n{3,}/g, '\n\n').replace(/^\s+|\s+$/g, '') + '\n'
}
