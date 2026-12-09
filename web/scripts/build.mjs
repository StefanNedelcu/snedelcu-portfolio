// Builds the site with the commit it comes from. The footer shows the commit and its date, and
// the cross-section sizes the current layer up to that date, so the prerendered page and the page
// in the browser always agree. Without git, both values are empty.
import { execFileSync, spawnSync } from 'node:child_process';
import { join } from 'node:path';

function git(...args) {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const commit = git('rev-parse', 'HEAD');
// The committer date, as YYYY-MM-DD. A rebase merge sets it to the time of the merge.
const date = git('log', '-1', '--format=%cs');
const ng = join(import.meta.dirname, '..', 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
const args = [
  ng,
  'build',
  '--define',
  `BUILD_COMMIT=${JSON.stringify(commit)}`,
  '--define',
  `BUILD_DATE=${JSON.stringify(date)}`,
  ...process.argv.slice(2),
];
const { status } = spawnSync(process.execPath, args, { stdio: 'inherit' });
process.exit(status ?? 1);
