import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises'

const { version } = JSON.parse(await readFile('dist/version.json', 'utf8'))

async function injectUpdateChecker(directory) {
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const path = `${directory}/${entry.name}`

    if (entry.isDirectory()) {
      await injectUpdateChecker(path)
      continue
    }

    if (!entry.isFile() || !entry.name.endsWith('.html')) continue

    let html = await readFile(path, 'utf8')
    if (!html.includes('name="site-version"')) {
      html = html.replace(
        /<\/head>/i,
        `    <meta name="site-version" content="${version}" />\n    <script src="/update-check.js" defer></script>\n  </head>`
      )
      await writeFile(path, html)
    }
  }
}

await injectUpdateChecker('dist')
await copyFile('dist/index.html', 'dist/404.html')
