# The Tree of Jesse · Iisain puu

Daily Tree of Jesse readings for the Orthodox Nativity Fast (15 November – 24 December) and the
Twelve Days of Christmas (25 December – 5 January), in English and Finnish.

Live site: https://santerijps.github.io/tree-of-jesse/

The full plan is in [docs/PLAN.md](docs/PLAN.md).

## Development

Requires [Bun](https://bun.sh) (package manager and script runner) and Node.js 22.23 or newer
(Astro and Playwright run on Node).

```sh
bun install
bun run dev        # http://localhost:4321/tree-of-jesse/
bun run check      # type checks
bun run build      # static site into dist/
bunx playwright install chromium   # once
bun run test       # accessibility (axe, WCAG 2.2 AA) and behaviour tests, against dist/
```

## Structure

- `src/pages/en/…`, `src/pages/fi/…`: thin route files, one tree per language (Finnish URLs use
  Finnish slugs)
- `src/views/`: the page templates shared by both languages
- `src/i18n/`: routes and UI strings
- `src/lib/season.ts`: the calendar logic (which day of the fast it is today)
- `src/styles/`: design tokens (light and candlelit dark theme) and base styles
- `tests/`: Playwright tests: axe on every page template in both themes, the "today" logic,
  language switching

## Deployment

`.github/workflows/deploy.yml` builds, tests and deploys to GitHub Pages on every push to `main`.
In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Licences

- Code: MIT (see `LICENSE`).
- Symbols, commentaries and page texts: CC BY-SA 4.0 (see `LICENSE-content`).
- Bible texts: public domain (World English Bible Updated, Pyhä Raamattu 1933/38, Biblia 1776).

## Credits

- Reading plan: "Advent Reading for the Jesse Tree", Antiochian Orthodox Christian Archdiocese of
  North America.
- Fonts: EB Garamond and Cinzel (SIL Open Font License), self-hosted.
