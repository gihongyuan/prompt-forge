import {
  defineConfig,
  presetUno,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

/**
 * UnoCSS — atomic class generation that maps onto CSS variables in tokens.css.
 * Keep the theme map thin: tokens own the values, Uno just gives them class names.
 */
export default defineConfig({
  presets: [
    presetUno(),
    presetIcons({
      scale: 1.1,
      collections: {
        tabler: () => import('@iconify-json/tabler/icons.json').then((m) => m.default),
      },
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      canvas: 'var(--surface-canvas)',
      elevated: 'var(--surface-elevated)',
      elevatedSolid: 'var(--surface-elevated-solid)',
      overlay: 'var(--surface-overlay)',
      sunken: 'var(--surface-sunken)',
      'text-primary': 'var(--text-primary)',
      'text-secondary': 'var(--text-secondary)',
      'text-tertiary': 'var(--text-tertiary)',
      'text-disabled': 'var(--text-disabled)',
      'border-subtle': 'var(--border-subtle)',
      'border-strong': 'var(--border-strong)',
      accent: 'var(--accent)',
      'accent-soft': 'var(--accent-soft)',
      danger: 'var(--danger)',
      'danger-soft': 'var(--danger-soft)',
    },
    fontFamily: {
      display: 'var(--font-display)',
      text: 'var(--font-text)',
      mono: 'var(--font-mono)',
    },
    borderRadius: {
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      pill: 'var(--radius-pill)',
    },
    boxShadow: {
      glass: 'var(--shadow-glass)',
      overlay: 'var(--shadow-overlay)',
    },
  },
  shortcuts: {
    /* glass panel — used for left rail, cards, status bar */
    glass: 'bg-elevated backdrop-blur-[var(--blur-soft)] border border-border-subtle shadow-glass',
    /* glass overlay — used for modals */
    'glass-overlay':
      'bg-overlay backdrop-blur-[var(--blur-strong)] border border-border-subtle shadow-overlay',
  },
})
