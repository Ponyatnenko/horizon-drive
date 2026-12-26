import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'

// The standalone copy has no module imports or file:// texture requests.
const { output } = await build({
  configFile: false,
  base: './',
  logLevel: 'error',
  build: {
    write: false,
    assetsInlineLimit: 2_000_000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const entry = output.find((f) => f.type === 'chunk' && f.isEntry)
const style = output.find((f) => f.fileName.endsWith('.css'))
const html = output
  .find((f) => f.fileName === 'index.html')
  .source.replace(/<script [^>]+><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + style.source + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + entry.code.replace(/<\/script/gi, '<\\/script') + '</script></body>',
  )
if (/(?:src|href)="\.\/assets\//.test(html)) throw Error('External asset in standalone page')
const licenses =
  (await readFile('public/THIRD_PARTY_LICENSES.txt', 'utf8')) +
  '\n' +
  (await readFile('ASSET_LICENSES.md', 'utf8'))
await writeFile('Горизонт.html', html + '\n<!--\n' + licenses + '\n-->')
console.log('Горизонт.html — ' + (Buffer.byteLength(html) / 1e6).toFixed(2) + ' MB')
