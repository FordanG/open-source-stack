# Vendrato Open Source Stack directory

[Open the directory](https://stack.vendrato.com/)

People can look up a task, open a tool and follow its website or documentation without a GitHub account. The search field and categories come first. Short descriptions help readers compare products, while the details panel keeps technical information available on demand. The Vendrato wordmark, Manrope type, warm background and orange stack illustration connect the directory to the main site.

## Data and updates

The root README is the catalog. Keep the category table and sections in the same order. Each project needs a unique heading, GitHub repository, license, description and date added. The discovery process edits the README. Cards for new entries use its description and a monogram by default.

The site loads the catalog built at deployment and checks the public README on GitHub when opened. It parses the Markdown in the browser. If the feed is unavailable, invalid or older, the site keeps its bundled copy and labels it with the date of the last addition. GitHub caches may delay updates. Star counts are snapshots.

Optional summaries, website links and logo mappings live in `public/plain.js`, `public/sites.js` and `public/logos.js`. Changes to these files, the layout or the bundled fallback require a new deployment. Saved tools and the selected view stay in browser storage. Shared links include only the tool identifier.

## Preview

Use a current version of Node.js and Python 3. No package installation or secrets are needed.

```sh
npm test
npm run build
npm start
```

Open [the local directory](http://127.0.0.1:4278/). The preview reads the public feed on load too. To check an unpublished catalog edit alone, block the raw GitHub request in the browser while previewing.

Netlify publishes only `public/`. The build generates `public/catalog.json`. Git ignores that file and local Netlify state. The initial release uses a manual production deployment.

## Assets

- Vendrato supplies its wordmark and favicon. The stack illustration is an original SVG.
- The self-hosted Manrope font comes from [Fontsource](https://fontsource.org/fonts/manrope) under the SIL Open Font License.
- The interface uses [Lucide](https://lucide.dev/) icons. Project logos come from [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons/tree/a3b1928ca23eb004d33577c7473474aeb0d58bef) under Apache 2.0. Each brand belongs to its owner.
- License texts ship in [the assets directory](../public/assets/).

## Launch review on December 13, 2026

The directory has one page with browse, saved, about and project views. Reviewed the page through its footer in Chrome at widths of 320, 390, 600, 768, 1024, 1280 and 1440 pixels. Checked all 110 cards, their detail panels and all 21 category filters at 320, 390 and 1440 pixels.

Exercised search, sorting, both layouts, pagination, bookmarks after reload, direct links, history, keyboard controls and outbound navigation. Checked empty results, unknown tools, unavailable clipboard, catalog retry, unavailable and malformed feeds, a corrected entry and a new entry. Fixed stale same-size updates, removed search context from copied links, followed moved GitHub repositories and flagged archived entries.

Repeated the primary browser journeys and the 110 panel checks on the public HTTPS site at 390 and 1440 pixels. Confirmed the deployed catalog matched the build and the Netlify badge was off in the project settings and absent on the page.

The browser review used responsive viewports. It did not cover every device, a fresh scheduled publication or installing the software listed in the directory.
