// Serves the built site for the browser tests and Lighthouse the way Azure Static Web Apps does:
// - the headers and MIME types from the built staticwebapp.config.json, including the
//   Content-Security-Policy, so the tests fail if it blocks anything the pages need;
// - a folder without a trailing slash redirects to one, and a folder serves its index.html;
// - text is compressed with Brotli or gzip, and anything missing is a 404.
import { createReadStream, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { createBrotliCompress, createGzip } from 'node:zlib';

const root = join(import.meta.dirname, '..', 'dist', 'portfolio', 'browser');
const port = 4300;
const config = JSON.parse(readFileSync(join(root, 'staticwebapp.config.json'), 'utf8'));
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  ...config.mimeTypes,
};
const compressible = /^(text\/|application\/(json|xml)|image\/svg)/;

createServer((request, response) => {
  for (const [name, value] of Object.entries(config.globalHeaders ?? {})) {
    response.setHeader(name, value);
  }
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  let file = join(root, normalize(decodeURIComponent(pathname)));
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }
  let stats = statSync(file, { throwIfNoEntry: false });
  if (stats?.isDirectory()) {
    if (!pathname.endsWith('/')) {
      response.writeHead(301, { location: `${pathname}/` }).end();
      return;
    }
    file = join(file, 'index.html');
    stats = statSync(file, { throwIfNoEntry: false });
  }
  if (!stats?.isFile()) {
    response.writeHead(404).end();
    return;
  }
  const type = types[extname(file)] ?? 'application/octet-stream';
  const accepted = request.headers['accept-encoding'] ?? '';
  const encoding = !compressible.test(type)
    ? null
    : /\bbr\b/.test(accepted)
      ? 'br'
      : /\bgzip\b/.test(accepted)
        ? 'gzip'
        : null;
  response.writeHead(200, {
    'content-type': type,
    vary: 'accept-encoding',
    ...(encoding && { 'content-encoding': encoding }),
  });
  const stream = createReadStream(file);
  if (encoding === 'br') {
    stream.pipe(createBrotliCompress()).pipe(response);
  } else if (encoding === 'gzip') {
    stream.pipe(createGzip()).pipe(response);
  } else {
    stream.pipe(response);
  }
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port}/`));
