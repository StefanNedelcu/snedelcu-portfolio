# snedelcu-portfolio

The personal site of Ștefan Nedelcu, in English and Romanian: a CV told as a scroll story. It is
built with Angular and Tailwind CSS using GitHub Copilot, and hosted on Azure Static Web Apps.

## Repository layout

| Path | Contents |
| --- | --- |
| [web/](web) | Angular 22 app, prerendered to static HTML |
| [infra/](infra) | Bicep for the Azure resources |
| [.github/workflows/](.github/workflows) | Build, test, and deployment workflow |
| [.agents/skills/](.agents/skills) | Agent skills, including the site's [design rules](.agents/skills/portfolio-design/SKILL.md) |

## Run locally

Requires Node.js 26 LTS.

```powershell
cd web
npm ci
npm start                    # dev server at http://localhost:4200
npm run start:ro             # the same, with the Romanian page
npm test -- --watch=false    # unit tests with Vitest
npm run build                # static site in web/dist/portfolio/browser
npm run e2e                  # browser and accessibility tests against the build
npm run lighthouse           # Lighthouse scores against the build
```

The site is in English at `/` and in Romanian at `/ro/`. The build contains both languages; the
dev server shows one at a time. The browser tests and Lighthouse use the installed Google Chrome.

`npm run build` runs [web/scripts/build.mjs](web/scripts/build.mjs), which stamps the site with
the commit it comes from and that commit's date; the footer shows both. Then
[web/scripts/postbuild.mjs](web/scripts/postbuild.mjs) adds preload links for the fonts and
lists the pages' inline scripts in the Content-Security-Policy.

[web/package.json](web/package.json) pins the Vite version that Vitest uses to 8.3.8, the
version Angular's build uses. Newer Vite releases bring an unsigned Rolldown binary that Windows
Smart App Control blocks until the file gains reputation. Remove the override when Angular
moves to a newer Vite.

## Azure resources

[infra/main.bicep](infra/main.bicep) creates the resource group `rg-snedelcu-portfolio`
in Central US, with:

| Resource | Purpose |
| --- | --- |
| Static web app, Free plan | Hosts the site. Its files are served from a global network; the region only places the optional API. |
| Application Insights | Counts page views on the live site, without cookies: see [Page views](#page-views) |
| Log Analytics workspace | Stores the page views, capped at 0.1 GB a day |

Static Web Apps is offered in Central US, East US 2, West US 2, West Europe, and East Asia.
West Europe does not accept new resources from this subscription type.

To create or update the resources:

```powershell
az deployment sub create --location centralus --template-file infra/main.bicep
```

## Deployment

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs on every push and pull
request:

- The build job installs dependencies, runs the unit tests, builds the site, and runs the
  browser and accessibility tests and Lighthouse against the build. It has no access to
  secrets.
- `main` accepts changes only through pull requests, and only after the Build and test
  check passes. Merging deploys to production.
- Each pull request gets a preview address, posted as a comment on the pull request. The
  preview is removed when the pull request closes.

Lighthouse runs with its mobile settings, three times per page. Accessibility, best practices,
and SEO must score 95 or more. Performance must score 80 or more: its score depends on the speed
of the machine that runs Lighthouse, so this bar catches large regressions without failing at
random.

The deploy jobs use the static web app's deployment token, stored in the
`AZURE_STATIC_WEB_APPS_API_TOKEN` repository secret. To rotate the token:

```powershell
az staticwebapp secrets reset-api-key --name stapp-snedelcu-portfolio --resource-group rg-snedelcu-portfolio
az staticwebapp secrets list --name stapp-snedelcu-portfolio --resource-group rg-snedelcu-portfolio --query properties.apiKey -o tsv | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN
```

## Security headers

[web/public/staticwebapp.config.json](web/public/staticwebapp.config.json) sets the headers for
every response. The Content-Security-Policy lets the pages run only the site's own scripts, load
only its own files, and send data only to Application Insights. Inline scripts run only if their
SHA-256 hashes are listed; the build adds them. The browser tests serve the site with the same
headers, so a blocked script fails them.

## Page views

[web/src/app/page-views.ts](web/src/app/page-views.ts) sends one small request per page to
Application Insights, in the format that Microsoft documents for sending telemetry directly. It
carries the page's address and the site that linked to it. Application Insights uses the IP
address to find the country and city, then discards it. There are no cookies, nothing is stored
in the browser, and no identifier links one visit to another. Only the live site sends page
views, and not when the browser sends Global Privacy Control.

The request carries the instrumentation key from the resource's connection string. Microsoft
documents it as an identifier, not a secret: every page that sends browser telemetry shows it.
Anyone could send fake page views with it; the workspace's daily cap limits the cost.
