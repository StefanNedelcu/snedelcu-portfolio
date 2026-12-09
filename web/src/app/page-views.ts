/**
 * Page views for Azure Application Insights: one small request per page instead of Microsoft's
 * 74 KB script, in the ingestion format that Microsoft documents for testing (`v2/track`). The
 * request carries the page's address and the site that linked to it. Azure finds the country and
 * city from the IP address, then discards the address. No cookies, no browser storage, and no
 * identifier that links one visit to another.
 */

/** Only the live site counts: not pull request previews, and not local builds. */
const liveOrigin = 'https://black-ocean-0bdd15410.8.azurestaticapps.net';

/**
 * From the resource's connection string. If it changes, update `connect-src` in
 * public/staticwebapp.config.json too. The key is not a secret: Microsoft documents it as an
 * identifier, and every page that counts visits shows it.
 */
const ingestion = {
  url: 'https://centralus-2.in.applicationinsights.azure.com/v2/track',
  instrumentationKey: 'e0087fca-5b40-4556-9249-bc5f054992bb',
};

/** The request body for this page view, or null when the page must not be counted. */
export function pageView(window: Window, now = new Date()): string | null {
  const { location, navigator, document } = window;
  const privacyControl = (navigator as Navigator & { globalPrivacyControl?: boolean })
    .globalPrivacyControl;
  if (location.origin !== liveOrigin || privacyControl) {
    return null;
  }
  const properties: Record<string, string> = {};
  const referrer = document.referrer ? new URL(document.referrer).origin : '';
  if (referrer && referrer !== location.origin) {
    properties['referrer'] = referrer;
  }
  return JSON.stringify([
    {
      name: 'Microsoft.ApplicationInsights.Pageview',
      time: now.toISOString(),
      iKey: ingestion.instrumentationKey,
      tags: { 'ai.operation.name': location.pathname },
      data: {
        baseType: 'PageviewData',
        baseData: {
          ver: 2,
          name: location.pathname,
          url: location.origin + location.pathname,
          properties,
        },
      },
    },
  ]);
}

/** Counts this page view, if it counts. */
export function countPageView(window: Window): void {
  const body = pageView(window);
  if (body) {
    window.navigator.sendBeacon(ingestion.url, body);
  }
}
