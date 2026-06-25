/**
 * Insert `text` into a textarea at the given cursor offset, padding with blank
 * lines so the inserted block always has breathing room. Returns the resulting
 * value + the cursor position after insertion.
 *
 * Kept as a pure function (no DOM access) so it's trivial to unit-test.
 */
export interface InsertResult {
  value: string
  cursor: number
}

export function insertAt(value: string, cursor: number, text: string): InsertResult {
  const pos = Math.min(Math.max(cursor, 0), value.length)
  const before = value.slice(0, pos)
  const after = value.slice(pos)

  const lead = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : ''
  const tail = after && !after.startsWith('\n') ? '\n' : ''
  const insertion = lead + text + tail

  return {
    value: before + insertion + after,
    cursor: before.length + insertion.length,
  }
}
