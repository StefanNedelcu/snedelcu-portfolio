# Frontend agent setup

Follow the Angular portfolio direction in [vision.md](../vision.md) and the project design
rules in the [Portfolio Design](../.agents/skills/portfolio-design/SKILL.md) skill.

## Toolchain

Use Node.js 26 LTS. Angular CLI 22 supports Node `^22.22.3`, `^24.15`, and `>=26`.

## Repository layout

- [web/](../web): the Angular 22 app. Run npm and `ng` commands from this folder.
- [infra/](../infra): Bicep for the Azure resources.
- [.github/workflows/deploy.yml](workflows/deploy.yml): builds, tests, and deploys the site.
  Deployment is described in the [README](../README.md#deployment).

Commands, run from `web/`:

| Command | Purpose |
| --- | --- |
| `npm start` | Dev server at http://localhost:4200 |
| `npm test -- --watch=false` | Unit tests with Vitest, once |
| `npm run build` | Prerendered static site in `web/dist/portfolio/browser` |

## Installed skills

Copilot discovers the workspace skills in [.agents/skills](../.agents/skills):

- [Portfolio Design](../.agents/skills/portfolio-design/SKILL.md): this site's colours,
  typography, layout, motion, copy, and Romanian rules. They take precedence over the
  general design guidance.
- [Frontend Design](../.agents/skills/frontend-design/SKILL.md): visual direction,
  typography, layout, and intentional motion.
- [Angular Developer](../.agents/skills/angular-developer/SKILL.md): Angular
  implementation, styling, accessibility, and tests.
- [Angular New App](../.agents/skills/angular-new-app/SKILL.md): scaffolding a new
  Angular application.
- [Modern Web Guidance](../.agents/skills/modern-web-guidance/SKILL.md): current HTML,
  CSS, and browser API patterns, such as scroll-driven animations, View Transitions, and
  dark mode.
- [Playwright CLI](../.agents/skills/playwright-cli/SKILL.md): browser inspection
  and interaction testing.
- [Chrome DevTools](../.agents/skills/chrome-devtools/SKILL.md),
  [A11y Debugging](../.agents/skills/a11y-debugging/SKILL.md),
  [Debug and Optimize LCP](../.agents/skills/debug-optimize-lcp/SKILL.md),
  [Cookie Debugging](../.agents/skills/cookie-debugging/SKILL.md), and
  [Troubleshooting](../.agents/skills/troubleshooting/SKILL.md): performance,
  accessibility, and cookie checks through the Chrome DevTools MCP server.

The Portfolio Design skill belongs to this repository. The other skills are vendored with
their reference files and licenses:

| Skills | Source | Version | License |
| --- | --- | --- | --- |
| Frontend Design | [anthropics/skills](https://github.com/anthropics/skills) | Commit `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f` | [LICENSE.txt](../.agents/skills/frontend-design/LICENSE.txt) |
| Angular Developer, Angular New App | [angular/skills](https://github.com/angular/skills) | Commit `784b990b038ce0a6bb3ca6630bfe09f605c007f7` | [LICENSE.angular.txt](../.agents/skills/LICENSE.angular.txt) |
| Modern Web Guidance | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Tag `v1.0.4` | [LICENSE.txt](../.agents/skills/modern-web-guidance/LICENSE.txt) |
| Playwright CLI | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | `@playwright/cli` `0.1.25`, installed with `install --skills=agents` | [LICENSE.txt](../.agents/skills/playwright-cli/LICENSE.txt) |
| Chrome DevTools, A11y Debugging, Debug and Optimize LCP, Cookie Debugging, Troubleshooting | [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Tag `chrome-devtools-mcp-v1.15.0` | [LICENSE.chrome-devtools.txt](../.agents/skills/LICENSE.chrome-devtools.txt) |

To update a vendored skill, replace its folder with the upstream files at the new version
and update this table.

Modern Web Guidance runs its CLI through `npx` and sends anonymous usage data by default.
[.mwgrc](../.mwgrc) turns that off for this repository.

Azure Skills are not vendored. In VS Code they come from the companion extension that the
Azure MCP extension installs; it needs Git.

## MCP servers

All workspace MCP servers are in the root [.mcp.json](../.mcp.json). Do not add servers to
`.vscode/mcp.json`.

| Server | Purpose | Notes |
| --- | --- | --- |
| `figma` | Read Figma designs | Remote. Complete the OAuth sign-in when prompted. |
| `angular-cli` | Start the dev server, read build errors, run build and test targets, Angular best practices and documentation | Runs `npx @angular/cli mcp`; tools limited to an allowlist |
| `microsoft-learn` | Current Microsoft documentation for Azure and .NET | Remote; no sign-in |
| `chrome-devtools` | Performance traces, Lighthouse audits, network, console, and emulation | Pinned to `1.15.0`; temporary browser profile; usage statistics and CrUX lookups turned off |

Use **MCP: List Servers** in VS Code to start or restart a server. Never put access tokens
or account credentials in workspace files.

## Running Playwright on Windows

Run from the workspace root. Where the Playwright skill uses `playwright-cli`,
use `npx.cmd --yes @playwright/cli@0.1.25` instead. This pins the CLI version
without requiring a global installation.

```powershell
npx.cmd --yes @playwright/cli@0.1.25 -s=portfolio open http://localhost:4200
npx.cmd --yes @playwright/cli@0.1.25 -s=portfolio snapshot
npx.cmd --yes @playwright/cli@0.1.25 -s=portfolio close
```

Start the app first with `npm start` in `web/`. The
[browser configuration](../.playwright/cli.config.json) uses the installed
Google Chrome browser.

Use a unique session name when other agents may be running, and close only the
session you opened. Do not use `close-all` or `kill-all`. Keep screenshots,
traces, and saved browser state in the ignored `.playwright-cli` directory;
browser state can contain credentials.

After changing these files, reload the VS Code window or start a new Copilot chat if the
skills or servers are not yet listed.
