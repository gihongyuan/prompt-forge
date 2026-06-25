/**
 * Domain types — mirror the yml schema, plus a normalized in-memory shape.
 *
 * The yml file shape (input):
 *   key: string
 *   category: string         (optional — defaults to first path segment)
 *   title: string
 *   description?: string
 *   fields: Field[]
 *   output: string           (mustache subset)
 *
 * The in-memory shape (`Component`) is the same after loader normalization.
 */

export type FieldType = 'input' | 'textarea' | 'radio' | 'checkbox' | 'date'

export interface FieldOption {
  value: string
  label: string
}

export interface Field {
  key: string
  label: string
  type: FieldType
  required?: boolean
  description?: string
  placeholder?: string
  default?: string | string[]
  /** textarea only */
  rows?: number
  /** radio | checkbox only */
  options?: FieldOption[]
  /** checkbox only — join string for multi-value substitution */
  separator?: string
}

export interface Component {
  key: string
  category: string
  title: string
  description: string
  fields: Field[]
  output: string
  /** Source file path, for debugging only */
  sourcePath?: string
}

/** Values collected from a rendered form, keyed by field.key. */
export type FieldValues = Record<string, string>
