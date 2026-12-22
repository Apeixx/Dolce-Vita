import { build } from 'esbuild'
import { readFile, mkdir, writeFile } from 'node:fs/promises'

const data = async (path, mime) =>
  'data:' + mime + ';base64,' + (await readFile(path)).toString('base64')
const { outputFiles } = await build({
  entryPoints: ['src/ui/main.js', 'src/ui/style.css'],
  bundle: true,
  minify: true,
  outdir: 'dist',
  write: false,
  target: ['chrome109'],
  loader: { '.jpg': 'dataurl', '.webp': 'dataurl', '.woff2': 'dataurl' },
})
const js = outputFiles.find((f) => f.path.endsWith('.js')).text
const css = outputFiles.find((f) => f.path.endsWith('.css')).text
const icon = await data('assets/sun.svg', 'image/svg+xml')
const licenses = await Promise.all(
  ['lucide', '@fontsource-variable/open-sans', '@fontsource-variable/stix-two-text'].map(
    async (name) => name + '\n' + (await readFile('node_modules/' + name + '/LICENSE', 'utf8'))
  )
)
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'">
<title>Dolce Vita</title><link rel="icon" href="${icon}"><style>${css}</style></head>
<body><div id="game"></div><dialog aria-labelledby="settings-title"></dialog><input type="file" accept=".json" hidden>
<script>${js.replaceAll(/<\/script/gi, '<\\/script')}</script>
<!-- ${licenses.join('\n').replaceAll('--', '—')} --></body></html>`
await mkdir('dist', { recursive: true })
await writeFile('dist/Dolce Vita.html', html)
