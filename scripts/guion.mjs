import { readFile, writeFile } from 'node:fs/promises'
import { parse } from '@slidev/parser'

export async function renderGuion() {
  const { slides } = await parse(await readFile('slides.md', 'utf8'))
  return '# Guion de Economía Básica · Parte 2\n\n'
    + 'Generado desde las notas de [slides.md](../slides.md). Para actualizarlo: `pnpm guion`.\n\n'
    + slides.map((slide, i) => `## ${i + 1}. ${slide.frontmatter.title}\n\n${slide.note}\n`).join('\n')
}

if (process.argv[1]?.endsWith('/guion.mjs')) {
  await writeFile('docs/guion.md', await renderGuion())
  console.log('Guion actualizado en docs/guion.md')
}
