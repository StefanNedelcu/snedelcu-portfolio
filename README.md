# snedelcu-portfolio

The personal site of Ștefan Nedelcu: a CV told as a scroll story. It is built with Angular
and Tailwind CSS using GitHub Copilot, and hosted on Azure Static Web Apps.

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
npm test -- --watch=false    # unit tests with Vitest
npm run build                # static site in web/dist/portfolio/browser
```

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
| Application Insights | Anonymous page-view analytics without cookies (not connected yet) |
| Log Analytics workspace | Stores the analytics, capped at 0.1 GB a day |

Static Web Apps is offered in Central US, East US 2, West US 2, West Europe, and East Asia.
West Europe does not accept new resources from this subscription type.

To create or update the resources:

```powershell
az deployment sub create --location centralus --template-file infra/main.bicep
```

## Deployment

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs on every push and pull
request:

- The build job installs dependencies, runs the unit tests, and builds the site. It has no
  access to secrets.
- `main` accepts changes only through pull requests, and only after the Build and test
  check passes. Merging deploys to production.
- Each pull request gets a preview address, posted as a comment on the pull request. The
  preview is removed when the pull request closes.

The deploy jobs use the static web app's deployment token, stored in the
`AZURE_STATIC_WEB_APPS_API_TOKEN` repository secret. To rotate the token:

```powershell
az staticwebapp secrets reset-api-key --name stapp-snedelcu-portfolio --resource-group rg-snedelcu-portfolio
az staticwebapp secrets list --name stapp-snedelcu-portfolio --resource-group rg-snedelcu-portfolio --query properties.apiKey -o tsv | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN
```
