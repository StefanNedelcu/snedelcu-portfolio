import { expect, test } from '@playwright/test';

// The server applies the built staticwebapp.config.json headers, as Azure does. A script or style
// that the Content-Security-Policy blocks shows up here as a violation.
for (const path of ['/', '/ro/#teaching']) {
  test(`${path} runs under the Content-Security-Policy without violations`, async ({ page }) => {
    await page.addInitScript(() => {
      const violations: string[] = [];
      Object.assign(window, { violations });
      document.addEventListener('securitypolicyviolation', (event) =>
        violations.push(`${event.effectiveDirective} ${event.blockedURI} ${event.sample}`),
      );
    });

    const response = await page.goto(path);

    expect(response?.headers()['content-security-policy']).toContain("script-src 'self' 'sha256-");
    // The app has started: a click on a tab selects it.
    await page.locator('#tab-education').click();
    await expect(page.locator('#tab-education')).toHaveAttribute('aria-selected', 'true');
    expect(
      await page.evaluate(() => (window as unknown as { violations: string[] }).violations),
    ).toEqual([]);
  });
}
