// Cloudflare Pages serves tienda.html at /tienda without a trailing slash.
import { copyFile } from 'node:fs/promises'

await copyFile('dist/index.html', 'dist/tienda.html')
