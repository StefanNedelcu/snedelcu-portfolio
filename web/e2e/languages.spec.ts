import { expect, test, type Page } from '@playwright/test';

const site = 'https://black-ocean-0bdd15410.8.azurestaticapps.net';

/**
 * The selected tab, and the panels that are on screen. After a click on the language link, poll
 * it with `expect.poll`: the address changes before the new page has loaded.
 */
function shownTab(page: Page) {
  return page.evaluate(() => ({
    tab: document.querySelector('[role="tab"][aria-selected="true"]')?.id,
    panels: [...document.querySelectorAll('[role="tabpanel"]:not([hidden])')].map(
      (panel) => panel.id,
    ),
  }));
}

test('each page is in its own language, and lists both languages', async ({ page }) => {
  const pages = [
    { path: '/', lang: 'en', otherLanguage: 'RO, Română' },
    { path: '/ro/', lang: 'ro', otherLanguage: 'EN, English' },
  ];
  for (const { path, lang, otherLanguage } of pages) {
    await page.goto(path);

    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('link', { name: otherLanguage, exact: true })).toBeVisible();
    const alternates = await page
      .locator('link[rel="alternate"]')
      .evaluateAll((links) =>
        links.map((link) => `${link.getAttribute('hreflang')} ${link.getAttribute('href')}`),
      );
    expect(alternates).toEqual([`en ${site}/`, `ro ${site}/ro/`, `x-default ${site}/`]);
  }
});

test('switching language from the Work tab opens the other page at the top', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'RO, Română', exact: true }).click();

  await expect(page).toHaveURL('/ro/');
  await expect.poll(() => shownTab(page)).toEqual({ tab: 'tab-work', panels: ['work'] });
});

for (const tab of ['education', 'teaching']) {
  test(`switching language keeps the ${tab} tab, both ways`, async ({ page }) => {
    await page.goto('/');
    await page.locator(`#tab-${tab}`).click();
    const toRomanian = page.getByRole('link', { name: 'RO, Română', exact: true });
    await expect(toRomanian).toHaveAttribute('href', `/ro/#${tab}`);

    await toRomanian.click();

    await expect(page).toHaveURL(`/ro/#${tab}`);
    await expect.poll(() => shownTab(page)).toEqual({ tab: `tab-${tab}`, panels: [tab] });

    const toEnglish = page.getByRole('link', { name: 'EN, English', exact: true });
    await expect(toEnglish).toHaveAttribute('href', `/#${tab}`);
    await toEnglish.click();

    await expect(page).toHaveURL(`/#${tab}`);
    await expect.poll(() => shownTab(page)).toEqual({ tab: `tab-${tab}`, panels: [tab] });
  });
}

test('a tab in the URL is shown before the app starts', async ({ page }) => {
  // With the app's scripts blocked, only the inline script in index.html can show the tab.
  await page.route('**/*.js', (route) => route.abort());

  await page.goto('/ro/#teaching');

  expect(await shownTab(page)).toEqual({ tab: 'tab-teaching', panels: ['teaching'] });
});
