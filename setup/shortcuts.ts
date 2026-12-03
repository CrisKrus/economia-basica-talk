import { defineShortcutsSetup } from '@slidev/types'

// M vuelve al mapa de activos (diapositiva 3).
export default defineShortcutsSetup((nav, base) => [
  ...base,
  { key: 'm', fn: () => nav.go(3) },
])
