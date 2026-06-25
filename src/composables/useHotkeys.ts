import { onBeforeUnmount, onMounted } from 'vue'

export interface HotkeyBinding {
  /** e.g. "mod+k", "esc", "mod+enter". `mod` matches Cmd on macOS, Ctrl elsewhere. */
  combo: string
  handler: (e: KeyboardEvent) => void
  /** Skip when an input/textarea/contenteditable has focus. Default false. */
  ignoreInputs?: boolean
}

/**
 * Tiny key-combo registry. Avoids pulling in a full library for the ~3 shortcuts
 * we use (⌘K focus search, Esc close modal, ⌘↩ submit modal).
 */
export function useHotkeys(bindings: HotkeyBinding[]) {
  function onKey(e: KeyboardEvent) {
    for (const b of bindings) {
      if (b.ignoreInputs && isEditableTarget(e.target)) continue
      if (matchCombo(e, b.combo)) {
        b.handler(e)
      }
    }
  }
  onMounted(() => document.addEventListener('keydown', onKey))
  onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
}

function matchCombo(e: KeyboardEvent, combo: string): boolean {
  const parts = combo
    .toLowerCase()
    .split('+')
    .map((s) => s.trim())
  const wantMod = parts.includes('mod')
  const wantShift = parts.includes('shift')
  const wantAlt = parts.includes('alt')
  const key = parts.filter((p) => !['mod', 'shift', 'alt'].includes(p)).pop() ?? ''

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform)
  const modPressed = isMac ? e.metaKey : e.ctrlKey
  if (wantMod !== modPressed) return false
  if (wantShift !== e.shiftKey) return false
  if (wantAlt !== e.altKey) return false

  const target = mapKey(e.key.toLowerCase())
  return target === key
}

function mapKey(k: string): string {
  if (k === 'enter') return 'enter'
  if (k === 'escape') return 'esc'
  if (k === ' ') return 'space'
  return k
}

function isEditableTarget(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false
  if (t.isContentEditable) return true
  const tag = t.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}
