import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { parse } from '@slidev/parser'
import { parseHTML } from 'linkedom'
import MarkdownIt from 'markdown-it'
import qrcode from 'qrcode-generator'
import { renderGuion } from './guion.mjs'
import { readOriginal } from './source.mjs'

const source = await readOriginal()
const { slides } = await parse(await readFile('slides.md', 'utf8'))
const md = new MarkdownIt({ html: true })
const mapIndex = source.slides.findIndex(slide => slide.render().includes('data-slide-target='))

// Ignorar únicamente formato/espacios y glifos de viñeta, no palabras ni cifras.
const normalize = text => text.replace(/[\s•]/gu, '')
function visibleText(markup) {
  const { document } = parseHTML(`<html><body>${markup}</body></html>`)
  document.querySelectorAll('.credits, script, style').forEach(node => node.remove())
  return normalize(document.body.textContent)
}

test('mismo número y orden de diapositivas que el HTML actual', () => {
  assert.equal(slides.length, source.slides.length)
  for (const [i, slide] of slides.entries()) {
    if (i > 0) assert.equal(slide.frontmatter.title, source.slides[i].shortTitle)
  }
})

for (const [i, original] of source.slides.entries()) {
  test(`contenido íntegro: ${original.id}. ${original.shortTitle}`, () => {
    assert.ok(slides[i], 'Falta la diapositiva correspondiente')
    assert.equal(visibleText(md.render(slides[i].content)), visibleText(original.render()))
  })
  test(`guion íntegro: ${original.id}. ${original.shortTitle}`, () => {
    const note = normalize(slides[i]?.note || '')
    for (const value of [original.block, original.timing, ...Object.values(original.guide).flat()]) {
      assert.ok(note.includes(normalize(value)), `Falta texto del guion: ${value}`)
    }
  })
}

test('tabla con todos los destinos navegables y accesibles por teclado', () => {
  assert.ok(mapIndex >= 0, 'No se encuentra el mapa navegable en el HTML')
  const { document: before } = parseHTML(source.slides[mapIndex].render())
  const { document: after } = parseHTML(md.render(slides[mapIndex].content))
  const originalRows = [...before.querySelectorAll('[data-slide-target]')]
  const rows = [...after.querySelectorAll('tr[role="link"]')]
  assert.equal(rows.length, originalRows.length)
  rows.forEach((row, i) => {
    const action = `$slidev.nav.go(${originalRows[i].getAttribute('data-slide-target')})`
    for (const event of ['@click', '@keydown.enter.stop.prevent', '@keydown.space.stop.prevent']) {
      assert.equal(row.getAttribute(event), action)
    }
    assert.equal(row.getAttribute('tabindex'), '0')
  })
})

test('el atajo M vuelve a la posición actual del mapa', async () => {
  assert.ok(mapIndex >= 0, 'No se encuentra el mapa navegable en el HTML')
  const shortcuts = await readFile('setup/shortcuts.ts', 'utf8')
  assert.match(shortcuts, new RegExp(`key: 'm', fn: \\(\\) => nav\\.go\\(${mapIndex + 1}\\)`))
})

test('recursos, enlaces y QR apuntan a las mismas URLs', async () => {
  const content = slides.at(-1).content
  for (const [name, resource] of Object.entries(source.resources)) {
    assert.ok(content.includes(resource.url))
    assert.ok(content.includes(`/qr/${name}.svg`))
    const qr = qrcode(0, 'M')
    qr.addData(resource.url)
    qr.make()
    assert.equal(await readFile(`public/qr/${name}.svg`, 'utf8'), qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true }) + '\n')
  }
})

test('atribución conjunta en portada y README', async () => {
  const readme = await readFile('README.md', 'utf8')
  for (const name of ['CrisKrus', 'raulpadilladelgado', 'Marius9595']) {
    for (const text of [readme, slides[0].content]) assert.ok(text.includes(`https://github.com/${name}`))
  }
})

test('copia legible del guion actualizada desde las notas', async () => {
  assert.equal(await readFile('docs/guion.md', 'utf8'), await renderGuion())
})
