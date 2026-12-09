---
name: portfolio-design
description: Project design rules for this portfolio site (the "Down the stack" direction). Use for any UI, styling, copy, motion, theming, or Romanian translation work in this repository, including colours, typography, layout, the scroll story, tabs, and dark mode.
---

# Portfolio design: "Down the stack"

These rules are specific to this repository and take precedence over general design
guidance, including the frontend-design skill. The approved visual reference is
[references/sketch-a.html](references/sketch-a.html); open it in a browser and scroll.
Screenshots: [light](references/sketch-a-light.png), [dark](references/sketch-a-dark.png).
When this file and the sketch disagree, this file wins. The sketch loads Mona Sans from
Google Fonts for convenience, while the site self-hosts it. The sketch also predates the
Themes and Motion rules below.

## Concept

The Work tab reads as a descent through layers of abstraction, oldest first:

| Layer | Years | Role |
| --- | --- | --- |
| Browser | 2020–2022 | Equilobe Software, intern then junior software engineer |
| Full stack | 2022–2023 | NICE Systems, Alkmaar |
| Services | 2023–2025 | Equilobe Software, core banking |
| Platform | 2025–now | Microsoft, Azure Storage API |

Each layer is darker than the one above it, and its heading is narrower. Education and
Teaching and volunteering are separate tabs. The page ends in the footer, "Bottom of the
stack".

## Colour tokens

The tokens live in `@theme` in [web/src/styles.css](../../../web/src/styles.css), each
colour as `light-dark(light, dark)`. Tailwind's default palette is removed, so only these
colours exist. Do not hard-code hex values in components.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `surface` | `#EEF2F6` | `#111C28` | Page background |
| `ink` | `#16222F` | `#E6EEF6` | Text, borders, selected tab |
| `ink-soft` | `#4B5B6C` | `#A9BCD0` | Secondary text |
| `l1` | `#E2E9F0` | `#2A3C52` | Browser layer |
| `l2` | `#A9BCCF` | `#213248` | Full stack layer |
| `l3` | `#42648A` | `#19283D` | Services layer |
| `l4` | `#1B3654` | `#101D30` | Platform layer |
| `deep` | `#0E2138` | `#070F1A` | Footer |
| `on-dark` | `#EAF1F7` | `#EAF1F7` | Text on dark backgrounds |
| `on-dark-soft` | `#B9CADB` | `#B9CADB` | Secondary text in the footer |
| `marker` | `#F2A93B` | `#F2A93B` | Current layer, scroll progress, inner ring of the keyboard focus indicator. Nothing else. |

Text pairs per layer. Each pair reaches WCAG AA (4.5:1 or more):

| Layer | Light theme: text, secondary | Dark theme: text, secondary |
| --- | --- | --- |
| `l1` | `ink`, `ink-soft` | `ink`, `ink-soft` |
| `l2` | `ink`, `#33475B` | `ink`, `ink-soft` |
| `l3` | `on-dark`, `#D6E1EC` | `ink`, `ink-soft` |
| `l4` | `on-dark`, `on-dark-soft` | `ink`, `ink-soft` |
| `deep` | `on-dark`, `on-dark-soft` | `on-dark`, `on-dark-soft` |

Check any new pair before using it: 4.5:1 for text, 3:1 for large text and UI parts.

In `styles.css` the pairs are `l1-fg` and `l1-soft` through `l4-fg` and `l4-soft`. A layer
section sets `--soft` to its secondary colour, and the entries inside it use that variable.

## Themes

Follow the Modern Web Guidance `dark-mode` and `dark-mode-toggle` guides.

- The system setting is the default, handled in CSS alone, so it works even without
  JavaScript: `<meta name="color-scheme" content="light dark">` in `<head>`,
  `color-scheme: light dark` on `:root`, and `light-dark()` colour tokens.
- The theme control is a slider that shows only the theme it switches to: a track filled with
  `ink`, with a knob and an icon in `surface`. While the light theme is on screen, the knob is
  on the left and a moon on the right; while the dark theme is, the knob is on the right and a
  sun on the left. It is a `<button>` named by visually hidden text, "Switch to dark mode" or
  "Switch to light mode"; the knob and the icon are decorative. The icons are CSS masks drawn
  for this site (Modern Web Guidance `icons` guide). Both names are in the markup, and CSS on
  the meta tag and the system setting in `styles.css` hides the other with `display: none` and
  sets `--knob` and `--theme-icon`. So the icon, the knob, and the name are right before
  scripts run. The track and the knob are the `.slider` class in `styles.css`, which the
  language slider shares.
- The button shows the opposite of what is on screen. If the new theme matches the system
  setting, the stored choice is removed. Otherwise `light` or `dark` is stored in
  `localStorage` under `color-scheme`. Never remove a stored choice just because the system
  setting later changes to match it.
- A small inline script directly after the meta tag copies a stored choice into the tag's
  `content` before first paint. CSS maps the tag to the page:
  `:root:has(> head > meta[name="color-scheme"][content="dark"]) { color-scheme: dark; }`,
  and the same for `light`.
- Do not use Tailwind's `dark:` variant: it follows only the system setting and ignores the
  button. Colours need no variant, because `light-dark()` follows `color-scheme`.

## Typography

- One family: Mona Sans, variable (weight 200–900, width 75–125%), self-hosted with
  `@fontsource-variable/mona-sans` (its `wdth.css` has both axes). No second family and no
  monospace.
- `font-size-adjust: 0.517` on `:root`. That is Mona Sans's x-height, so fallback fonts take
  the same space while it loads.
- Body: 1.125rem, line height 1.6, text column about 38rem (under 80 characters).
  `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Hero name: `clamp(3.25rem, 1.5rem + 5vw, 6rem)`, weight 800, width 125%, letter spacing
  -0.015em. When it wraps to two lines, line height must be at least 1.15, so the comma
  of "Ș" never touches the "N" below it. The site uses 1.18.
- Layer headings: `clamp(3rem, 1.25rem + 5vw, 5.75rem)`, weight 800, line height 1. Width
  narrows with depth: Browser 125%, Full stack 108%, Services 92%, Platform 75%. The footer
  heading uses 75%.
- Thesis line under a layer heading: 1.4rem, line height 1.45.
- Entry title: 1.45rem, weight 700. Dates, places, and tools: 1rem in the secondary colour.
- Do not enable `tabular-nums`: Mona Sans tabular digits look like monospace.

## Layout

- Left-aligned everywhere. Content width up to 80rem, side padding 2rem (1.25rem below a
  40rem viewport).
- Hero, top to bottom: the portrait (5.5rem circle) with the language control and the theme
  slider on its right, centred with it; name, role, two-sentence story, LinkedIn and GitHub
  links, the "Built with GitHub Copilot, hosted on Azure." note with the link "How this site
  is built". The cross-section sits to the right on desktop and below on mobile.
- Cross-section: the four layers as stacked bands, each a link to its section. Band height
  is `calc(2rem + years * 1.25rem)`.
- Tabs directly under the hero: Work, Education, Teaching and volunteering. All three panels
  are in the prerendered HTML. Angular Aria provides the tab list (`ngTabs`, `ngTabList`,
  `ngTab`). The panels are plain elements with `role="tabpanel"` and `hidden="until-found"`
  when not selected, as in the Modern Web Guidance `tabs` guide, and a `beforematch` event
  selects the revealed panel's tab. Do not use `ngTabPanel` or `ngTabContent`: the content
  renders only in the browser, and hidden panels become `inert`, which blocks find-in-page.
  Angular Aria warns in development that the tabs have no `ngTabPanel`; that is expected.
- Panel IDs are `work`, `education`, and `teaching`; tab IDs add a `tab-` prefix.
- The tab row stays on one line. When the tabs do not fit, it scrolls sideways with a hidden
  scrollbar, and each edge with more tabs beyond it fades out, as in the Modern Web Guidance
  `tabs` guide: a mask driven by the row's own scroll position, with an IntersectionObserver
  fallback that sets `more-start` and `more-end`. Selecting a tab scrolls only the row, never the
  page, so that the whole tab is clear of the fades.
- Work tab on desktop (64rem and wider): a sticky layer gauge, 11rem wide, 2rem below the top of
  the viewport, on the right, below the hero's cross-section. Layer content keeps the page's
  left edge, like the hero, the tabs, and the footer. The gauge sits in a layer that spans the
  Work panel, so it stops at the panel's end and never covers the footer. Only the gauge box
  takes pointer events, so the text beside it stays selectable. Below 64rem the gauge is
  hidden.
- Radii: 0.375rem for buttons, tabs, and the sliders, 0.25rem for the sliders' knobs, 0.5rem
  for the cross-section and gauge, 50% for the portrait. No other radii, no shadows, no
  gradients, no blur.
- Footer: "Bottom of the stack", its line, and the LinkedIn and GitHub links, then small print
  in `on-dark-soft` with links in `on-dark`: the hero's "Built with GitHub Copilot, hosted on
  Azure." note and its link, the version ("Version" and the short commit, linked to the commit
  on GitHub, then the commit's date), and the privacy note. Builds without a commit, such as
  tests and the dev server, leave out the version.

## Motion

- One scroll-driven animation that moves: a 4px amber bar at the top of the viewport fills with
  page scroll. Build it in CSS with `animation-timeline: scroll(root)` inside
  `@media screen and (prefers-reduced-motion: no-preference)` and
  `@supports (animation-timeline: scroll())`; `screen` keeps it off printouts. It is decorative:
  `aria-hidden="true"` and no JavaScript fallback.
- Declare `animation-timeline` after the `animation` shorthand, and give the animation a
  non-zero duration such as `1ms`; Firefox requires it.
- The tab row's edge fades also follow a scroll timeline, but they are a scroll hint, not
  motion, so they stay on with reduced motion.
- The layer gauge is a scrollspy, not an animation: it marks the layer that crosses the
  middle of the viewport. Build it with the Modern Web Guidance `scrollspy` guide:
  `scroll-target-group: auto` and `:target-current` where supported, an
  IntersectionObserver fallback (`rootMargin: '-50% 0px -50% 0px'`) elsewhere, and
  `aria-current="true"` on the current link. It stays on with reduced motion, because it
  changes state, not position. The reference sketch uses view timelines for the gauge;
  follow this rule instead.
- With `:target-current`, copy the current link to `aria-current` after `scrollend`, one
  rendering step later: after an instant jump, Chrome fires `scrollend` before it updates
  `:target-current`.
- A tab chosen in the tab list cross-fades with a root View Transition of 180ms. Links,
  find-in-page, and the URL hash switch tabs at once, so that the browser can scroll to the
  target.
- Do not add fade-in or slide-up entrances, card hover effects, parallax, or `scroll` event
  listeners.
- With `prefers-reduced-motion: reduce`: no progress bar, no View Transitions, and
  `scroll-behavior: auto`.

## Copy

- All page text and CV data are in `web/src/app/cv/cv.en.ts` and `cv.ro.ts`, typed by
  `cv.ts`. Dates are stored as `YYYY-MM` or `YYYY` and formatted by `cv/period.ts`.
- First person, plain words, active voice, sentence case. Oldest first in every tab.
- This is not a job-search page. Do not write "hire me", "open to work", "get in touch",
  or similar. Contact is LinkedIn and GitHub only. Never publish an email address, phone
  number, or street address, including in metadata and structured data.
- Dates: "Jul 2020 – Jul 2022" for months (spaced en dash), "2020–2022" for years
  (unspaced en dash), "now" for the current role. A single day, such as the version's date:
  "Dec 9, 2026".
- Company and product names as text only; no Microsoft, Azure, or GitHub logos.
- Avoid: all-caps labels, small labels above headings, middle-dot separators, arrows in
  link or button text, numbered markers, skill bars, badge walls, counters, and emoji.
- The privacy note in the footer describes exactly what `page-views.ts` sends. Change them
  together.

## Languages

- English is served at the home address (`/`) and Romanian under `/ro/`. Angular's built-in
  i18n builds both from the same code: `i18n` in `angular.json` gives English
  `"subPath": ""` and Romanian `ro`, and production builds both. The `CV` token picks
  `cv.en.ts` or `cv.ro.ts` by `LOCALE_ID`. Each language is its own prerendered page, with
  `lang="en"` or `lang="ro"`. `npm run start:ro` serves the Romanian page on its own.
- Angular copies every file into `ro/`. The build removes the copy of
  `staticwebapp.config.json` there, because Static Web Apps needs one, at the site root.
- The language control is a slider like the theme slider, next to it. It shows the other
  language's code: "RO" on the English page and "EN" on the Romanian page. The knob marks the
  page on screen: on the left on the English page, on the right on the Romanian page. It is a
  link to the other page, with `lang` and `hreflang` set to its language, and an
  `aria-label` with the code and the language name, such as "RO, Română". Visually hidden text
  beside the code would add a stray space to the name in Chrome. No flags: they stand for
  countries, not languages. No `<button>`, checkbox, `aria-pressed`, or `aria-checked`.
- Switching keeps the Education or Teaching tab: the link carries it as the URL hash, such as
  `/ro/#teaching`, and the inline script after `<app-root>` in `index.html` shows that tab
  before first paint. From the Work tab the link opens the other page at the top: it sits at
  the top of the page, so a visitor who reaches it is there anyway. Element IDs are the same
  in both languages, so links to a layer, such as `/ro/#services`, work on both pages.
- No automatic redirects: not by browser language, location, or a saved choice. The
  language choice is not stored.
- Every page lists both languages in `<head>`, with fully qualified URLs:
  `hreflang="en"` and `hreflang="x-default"` point to the English page, and
  `hreflang="ro"` points to the Romanian page. The links are in `index.html`, which both
  pages share.

## Romanian

- Use comma-below letters: ș (U+0219), ț (U+021B), Ș (U+0218), Ț (U+021A). Never the
  cedilla forms ş, ţ, Ş, Ţ.
- Keep the same voice: first person and plain. Translate meaning, not word order.
- Layer names: Browser, Full stack, Servicii, Platformă. "Browser" and "full stack" are
  used as they are in Romanian.
- Dates: lowercase full month names, "septembrie 2023 – martie 2025" (spaced en dash);
  years as "2023–2025"; "prezent" for the current role ("2025–prezent").
- Ștefan approves all Romanian copy before it ships, and edits `cv.ro.ts` himself. His
  wording is final: keep his English terms, such as "Software Engineer", "stakeholderi",
  "request", and "stack" ("La baza stack-ului"), and the informal "tu".
- Keep the latin-ext subset of Mona Sans; it contains the Romanian letters.

## Accessibility

- Visible focus on every interactive element, as a two-tone ring that works on every
  layer: `box-shadow: 0 0 0 2px var(--color-marker); outline: 2px solid var(--color-ink);
  outline-offset: 2px;` (set globally in `styles.css`). Amber alone has only 1.8:1 contrast
  on the light surface.
- Tabs draw the same two colours inside the tab, with `outline-offset: -2px` and
  `box-shadow: inset 0 0 0 4px var(--color-marker)`, because the scrolling tab row clips
  anything outside it.
- The current tab and layer are also shown by weight and the `ink` colour, not by amber
  alone.
- The cross-section is a list of links. The gauge is a `nav` labelled "Layers".
- Layer sections have `tabindex="-1"`, so focus moves to the section when a gauge or
  cross-section link is followed.
- Every image has meaningful alternative text; the portrait's describes the person.
- The portrait is AVIF at 1x, 2x, and 3x (88, 176, and 264 px) in `web/public/images`, with no
  metadata other than the sRGB colour profile.

## Page views and privacy

- `web/src/app/page-views.ts` counts page views: one request per page to Azure Application
  Insights (`v2/track`), sent with `navigator.sendBeacon` after the first render. Do not add
  Microsoft's Application Insights script or any other analytics: that script alone is 74 KB,
  about as much as the site's own code.
- The request carries only the page's path and address, without query or hash, and the
  referring site's origin when it is another site. No cookies, no browser storage, and no user
  or session identifiers.
- Only the live origin sends page views: not previews, and not local builds. A browser that
  sends Global Privacy Control sends nothing.
- The ingestion origin is in `page-views.ts` and in `connect-src` of the
  Content-Security-Policy. Change both together.

## Security

- `web/public/staticwebapp.config.json` sets a Content-Security-Policy for every response:
  scripts, fonts, and images only from the site itself (images also as `data:` URLs, for the
  icon masks), requests only to the site and Application Insights, and no framing.
- Inline scripts run only by their SHA-256 hashes, which `web/scripts/postbuild.mjs` adds to
  `script-src` after every build. Do not use inline event handlers such as `onclick` or
  `onload`: hashes do not cover them. Styles may be inline, because Angular writes style
  attributes.
- Load nothing from other sites: no font services, CDNs, or embeds. Anything new from another
  origin needs a change to the policy.
- The browser tests serve the site with the same headers and fail on any policy violation.

## Performance

- Fonts are preloaded: `web/scripts/postbuild.mjs` adds `<link rel="preload">` for the Latin
  and Latin Extended subsets of Mona Sans, so the page is laid out once, in Mona Sans.
- Angular's critical CSS inlining is off (`inlineCritical: false`). The stylesheet is about
  5 KB compressed; inlining part of it made the browser restyle the whole page a second time.
- Static content is never hydrated: the layer text, the Education and Teaching entries, and the
  footer are in `@defer (on immediate; hydrate never)` blocks, so the browser keeps the
  prerendered HTML and never loads their code. Anything interactive must stay outside these
  blocks. The layer gauge hydrates on viewport, so on phones, where it is hidden, it never
  starts.
- `npm run lighthouse` runs Lighthouse with its mobile settings, three times per page.
  Accessibility, best practices, and SEO must reach 95; performance must reach 80, because its
  score depends on the speed of the machine running it. Do not chase a perfect score at the
  cost of the design.

## Before finishing UI work

- Screenshots at 1440px and 390px wide, in light and dark themes, with and without
  reduced motion.
- The Romanian page renders the comma-below letters.
- `npm run e2e` passes after `npm run build`. It checks that switching language from each tab
  lands on the same tab, runs axe on both pages, in both themes, on every tab, and checks the
  Content-Security-Policy. CI runs it too.
- `npm run lighthouse` passes. CI runs it too.
