import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of ['/', '/ro/']) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} in the ${colorScheme} theme has no accessibility violations`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);

      // Each tab in turn, since axe checks only what is on screen.
      for (const tab of ['work', 'education', 'teaching']) {
        await page.locator(`#tab-${tab}`).click();
        await expect(page.locator(`#${tab}`)).not.toHaveAttribute('hidden');
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => `${tab}: ${id} (${nodes.length})`)).toEqual([]);
      }
    });
  }
}
