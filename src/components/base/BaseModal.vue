<script setup lang="ts">
import { nextTick, ref, watch, onBeforeUnmount } from 'vue'
import { onClickOutside } from '@vueuse/core'

const props = defineProps<{
  open: boolean
  /** ARIA labelledby — id of the title element. */
  titleId?: string
  /** Selector to focus when the modal opens. Falls back to first focusable. */
  initialFocusSelector?: string
  /** Disable closing via scrim click / Esc — useful for required confirmations. */
  persistent?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const dialog = ref<HTMLElement | null>(null)
let previousFocus: HTMLElement | null = null

onClickOutside(dialog, () => {
  if (props.open && !props.persistent) emit('close')
})

function closeFromKeyboard() {
  if (props.open && !props.persistent) emit('close')
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.preventDefault()
    closeFromKeyboard()
    return
  }
  if (e.key === 'Tab') trapFocus(e)
}

function trapFocus(e: KeyboardEvent) {
  const root = dialog.value
  if (!root) return
  const focusables = getFocusable(root)
  if (!focusables.length) {
    e.preventDefault()
    root.focus()
    return
  }

  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement

  if (e.shiftKey && active === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && active === last) {
    e.preventDefault()
    first.focus()
  } else if (!root.contains(active)) {
    e.preventDefault()
    first.focus()
  }
}

function getFocusable(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
}

watch(
  () => props.open,
  async (v) => {
    if (v) {
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', onDocumentKeydown)
      await nextTick()
      const preferred = props.initialFocusSelector
        ? dialog.value?.querySelector<HTMLElement>(props.initialFocusSelector)
        : null
      const first = dialog.value ? getFocusable(dialog.value)[0] : null
      ;(preferred ?? first ?? dialog.value)?.focus()
    } else {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onDocumentKeydown)
      previousFocus?.focus?.({ preventScroll: true })
      previousFocus = null
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="scrim">
        <div
          ref="dialog"
          class="dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.scrim {
  position: fixed;
  inset: 0;
  background: var(--surface-scrim);
  z-index: 100;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: var(--space-7) var(--space-5);
  overflow-y: auto;
}
.dialog {
  width: 100%;
  max-width: 600px;
  border-radius: var(--radius-lg);
  outline: none;
  overflow: hidden;
  background: var(--surface-elevated-solid);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-overlay);
}

.modal-enter-active,
.modal-leave-active {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}
.modal-enter-active .dialog,
.modal-leave-active .dialog {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .dialog,
.modal-leave-to .dialog {
  opacity: 0;
  transform: translateY(var(--space-2)) scale(0.98);
}
</style>
