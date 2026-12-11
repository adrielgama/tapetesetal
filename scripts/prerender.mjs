import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const temporaryDirectory = path.resolve('.prerender')
try {
  await build({
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: temporaryDirectory,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  })
  const { render } = await import(
    pathToFileURL(path.join(temporaryDirectory, 'entry-server.mjs')).href
  )
  const html = await readFile('dist/index.html', 'utf8')
  if (!html.includes('<div id="root"></div>'))
    throw new Error('Root element for prerendering was not found.')
  await writeFile(
    'dist/index.html',
    html.replace(
      '<div id="root"></div>',
      () => `<div id="root">${render()}</div>`
    )
  )
  console.log('Home page prerendered: content is available without JavaScript.')
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true })
}
