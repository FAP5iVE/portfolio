// Serves dist/ for local preview. Run: node tools/serve.js [port]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

export function serve(dir = 'dist', port = 8787) {
  const server = createServer(async (req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const path = normalize(url).replace(/^(\.\.[/\\])+/, '');
    for (const candidate of [path, join(path, 'index.html')]) {
      try {
        const body = await readFile(join(dir, candidate));
        res.writeHead(200, { 'content-type': TYPES[extname(candidate)] || 'application/octet-stream' });
        return res.end(body);
      } catch { /* try the next candidate */ }
    }
    const body = await readFile(join(dir, '404.html')).catch(() => 'Not found');
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(body);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.argv[2]) || 8787;
  await serve('dist', port);
  console.log(`Preview: http://localhost:${port}  (Ctrl+C to stop)`);
}
