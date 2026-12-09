// Runs after `npm run build`.
// 1. Angular copies every public file into each language's folder, but Static Web Apps reads its
//    configuration only at the site root, so the copy in ro/ is removed.
// 2. Every page starts loading the Mona Sans files it needs at once, with preload links, instead of
//    after the stylesheet: the page is then laid out once, in Mona Sans, instead of twice.
// 3. The Content-Security-Policy in staticwebapp.config.json runs only the site's own scripts.
//    Inline scripts, ours and Angular's, run only if their SHA-256 hashes are listed in
//    `script-src`. The hashes are computed here from the built pages, so they match what deploys.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = join(import.meta.dirname, '..', 'dist', 'portfolio', 'browser');
rmSync(join(site, 'ro', 'staticwebapp.config.json'), { force: true });
const pages = readdirSync(site, { recursive: true }).filter((file) => file.endsWith('.html'));

// The Latin subsets cover English and Romanian, including the Ș in the name on both pages.
const stylesheet = readdirSync(site).find((file) => /^styles-\w+\.css$/.test(file));
const css = readFileSync(join(site, stylesheet), 'utf8');
const fonts = css.matchAll(/url\("?\.\/(media\/mona-sans-latin(?:-ext)?-wdth-normal-\w+\.woff2)/g);
const preloads = [...fonts]
  .map(([, href]) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`)
  .join('');
for (const page of pages) {
  const file = join(site, page);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('rel="preload" href="media/')) {
    writeFileSync(
      file,
      html.replace('<link rel="stylesheet"', `${preloads}<link rel="stylesheet"`),
    );
  }
}

const hashes = new Set();
for (const page of pages) {
  const html = readFileSync(join(site, page), 'utf8');
  for (const [, attributes, text] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const type = /\btype="([^"]*)"/.exec(attributes)?.[1] ?? '';
    const runs = ['', 'text/javascript', 'module'].includes(type);
    if (/\bsrc=/.test(attributes) || !runs) {
      continue;
    }
    // Browsers hash the script as parsed, and HTML parsing turns every line break into \n.
    const parsed = text.replace(/\r\n?/g, '\n');
    hashes.add(`'sha256-${createHash('sha256').update(parsed, 'utf8').digest('base64')}'`);
  }
}

const configFile = join(site, 'staticwebapp.config.json');
const config = JSON.parse(readFileSync(configFile, 'utf8'));
const headers = config.globalHeaders;
headers['Content-Security-Policy'] = headers['Content-Security-Policy']
  .split(';')
  .map((directive) => directive.trim())
  .map((directive) =>
    directive.startsWith('script-src ') ? [directive, ...[...hashes].sort()].join(' ') : directive,
  )
  .join('; ');
writeFileSync(configFile, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Content-Security-Policy: ${hashes.size} inline scripts allowed by hash.`);
