/** Replaced by `npm run build` (scripts/build.mjs). Empty in tests and in the dev server. */
declare const BUILD_COMMIT: string;
declare const BUILD_DATE: string;

/** The site's public source code. */
export const repository = 'https://github.com/StefanNedelcu/snedelcu-portfolio';

/** The commit the site was built from, and that commit's date as `YYYY-MM-DD`. */
export const build = { commit: BUILD_COMMIT, date: BUILD_DATE };

/**
 * "Today" for anything that depends on it, such as the length of the current role: the build's
 * date, so the prerendered page and the page in the browser agree. Falls back to the clock.
 */
export function buildDay(): Date {
  return build.date ? new Date(`${build.date}T00:00:00Z`) : new Date();
}
