import { defineShortcutsSetup } from '@slidev/types'

// El guion original usa M para volver al mapa de activos (diapositiva 4).
export default defineShortcutsSetup((nav, base) => [
  ...base,
  { key: 'm', fn: () => nav.go(4) },
])
