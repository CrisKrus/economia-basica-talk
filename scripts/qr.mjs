import { mkdir, writeFile } from 'node:fs/promises'
import qrcode from 'qrcode-generator'
import { readOriginal } from './source.mjs'

const { resources } = await readOriginal()
await mkdir('public/qr', { recursive: true })
for (const [name, resource] of Object.entries(resources)) {
  const qr = qrcode(0, 'M')
  qr.addData(resource.url)
  qr.make()
  await writeFile(`public/qr/${name}.svg`, qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true }) + '\n')
}
console.log('QR actualizados desde las URLs del HTML original')
