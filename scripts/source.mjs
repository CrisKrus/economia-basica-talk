import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

export async function readOriginal() {
  const html = await readFile('econom_a_b_sica_parte_2_presentaci_n_y_guion.html', 'utf8')
  const start = html.indexOf('    const RESOURCES =')
  const end = html.indexOf('    // ESTADO DE LA APLICACIÓN')
  assert.ok(start >= 0 && end > start, 'No se encuentra el bloque de datos del HTML; revisar scripts/source.mjs')
  const context = {}
  // Solo el bloque de datos del HTML local de confianza, nunca la aplicación.
  vm.runInNewContext(html.slice(start, end) + '\nthis.source = { slides: SLIDES, resources: RESOURCES }', context, { timeout: 1000 })
  return context.source
}
