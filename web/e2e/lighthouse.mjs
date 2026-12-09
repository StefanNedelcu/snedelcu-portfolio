// Lighthouse with its default mobile settings, for each page of the built site, served the way
// Azure serves it (e2e/serve.mjs). Each page runs three times, and the median score of each
// category counts. Accessibility, best practices, and SEO must reach 95. Performance only has to
// reach 80: its score depends on how fast the machine running Lighthouse is, so this bar catches
// large regressions without failing at random. Reports for the last run of each page go to
// lighthouse-reports/. Run `npm run build` first.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const lighthouse = join(root, 'node_modules', 'lighthouse', 'cli', 'index.js');
const reports = join(root, 'lighthouse-reports');
const origin = 'http://localhost:4300';
const pages = ['/', '/ro/'];
const runs = 3;
const minimums = { performance: 80, accessibility: 95, 'best-practices': 95, seo: 95 };

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      if ((await fetch(`${origin}/`)).ok) {
        return;
      }
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`No server at ${origin}`);
}

/** One Lighthouse run. Retries a few times: recording the trace occasionally fails. */
function audit(url, output) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const { status } = spawnSync(
      process.execPath,
      [
        lighthouse,
        url,
        '--quiet',
        '--chrome-flags=--headless=new',
        '--output=json',
        '--output=html',
        `--output-path=${output}`,
      ],
      { stdio: 'inherit' },
    );
    const report = status === 0 ? JSON.parse(readFileSync(`${output}.report.json`, 'utf8')) : null;
    if (report && !report.runtimeError) {
      return report;
    }
    console.warn(`Lighthouse run failed on ${url} (${report?.runtimeError?.code ?? status}).`);
  }
  throw new Error(`Lighthouse failed three times on ${url}`);
}

function median(values) {
  return [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
}

rmSync(reports, { recursive: true, force: true });
mkdirSync(reports);
const server = spawn(process.execPath, [join(import.meta.dirname, 'serve.mjs')], {
  stdio: 'ignore',
});
let failed = false;
try {
  await waitForServer();
  for (const page of pages) {
    const name = page === '/' ? 'en' : page.replaceAll('/', '');
    const scores = Object.fromEntries(Object.keys(minimums).map((category) => [category, []]));
    for (let run = 1; run <= runs; run++) {
      const report = audit(origin + page, join(reports, name));
      for (const category of Object.keys(minimums)) {
        scores[category].push(Math.round(report.categories[category].score * 100));
      }
    }
    const results = Object.entries(minimums).map(([category, minimum]) => {
      const score = median(scores[category]);
      failed ||= score < minimum;
      return `${category} ${score}${score < minimum ? ` (under ${minimum})` : ''}`;
    });
    console.log(`${page}: ${results.join(', ')}`);
  }
} finally {
  server.kill();
}
if (failed) {
  console.error(`Lighthouse scores are under the minimum. Reports: ${reports}`);
  process.exit(1);
}
