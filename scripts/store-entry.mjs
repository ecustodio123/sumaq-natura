// Serve direct visits on static hosts without SPA rewrites.
import { copyFile, mkdir } from 'node:fs/promises'

await mkdir('dist/tienda', { recursive: true })
await copyFile('dist/index.html', 'dist/tienda/index.html')
