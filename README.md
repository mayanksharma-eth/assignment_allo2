# BNC Analytics

Production-ready Next.js clone of https://bncshares.com/ focused on a public, read-only shareholder registry viewer and transfer instructions.

## Tech Stack

- Next.js (App Router) + TypeScript
- TailwindCSS
- shadcn-style UI components
- Playwright (minimal E2E coverage)

## Local Setup

1. Install dependencies:

```bash
pnpm i
```

2. Start development server:

```bash
pnpm dev
```

3. Open:

- http://localhost:3000 (Shareholder Registry)
- http://localhost:3000/transfer (Shareholders Transfer Instructions)

## Data Location

- Shareholders data file: `data/shareholders.json`
- Transfer instructions markdown: `content/transfer-instructions.md`

## Shareholder Data Schema

`data/shareholders.json` follows:

```json
{
  "asOfDate": "2025-09-19",
  "sourceLabel": "SEC S-3 Filing",
  "sourceUrl": "http://pdf.secdatabase.com/141/0001493152-25-014357.pdf",
  "agmNote": "BNC annual general meeting expected before April 2026",
  "items": [
    {
      "name": "YZi Labs Management Ltd.",
      "shares": 23366341,
      "percent": 21.94,
      "infoUrl": null,
      "notes": null,
      "details": null,
      "address": null
    }
  ]
}
```

## Totals Logic

Derived metrics are computed in `src/lib/shareholder-utils.ts`:

- `totalShares`: sum of `shares` where `shares !== null` (zero values are included)
- `totalPercent`: sum of all `percent` values
- `shownCount`: count after search filter
- `totalCount`: full item count

Formatting helpers are in `src/lib/formatters.ts`.

## Sorting and Filtering

Implemented in `src/lib/shareholder-utils.ts`:

- Stable sort by `shares` or `%` (`asc`/`desc`)
- Name filter (case-insensitive)
- Null shares are safely handled and rendered as `-`

## Search Feature Flag

Search is enabled by default and can be turned off:

```bash
NEXT_PUBLIC_ENABLE_SHAREHOLDER_SEARCH=false
```

## Transfer Instructions Markdown

The `/transfer` route renders `content/transfer-instructions.md`.

- Keep standard markdown headings/steps.
- Key fields written like `- **Field:** \`Value\`` are auto-detected for copy buttons.

## Tests

Run E2E tests:

```bash
pnpm test:e2e
```

Covered flows:

- Home loads with header + summary line
- Sorting by shares changes first row
- Search filters results
- `/transfer` renders markdown content

Note: the Playwright `webServer` uses `next dev --webpack` (see `playwright.config.ts`) to avoid a Turbopack workspace-root conflict in environments with lockfiles above the repo directory.

## Deploy (Vercel)

1. Push repo to GitHub.
2. Import project in Vercel.
3. Build command: `pnpm build`
4. Output: default Next.js output
5. Deploy.

Optional env var:

- `NEXT_PUBLIC_ENABLE_SHAREHOLDER_SEARCH` (`true`/`false`)

## Assumptions

- Shareholder and transfer copy were extracted from live `bncshares.com` payloads at build time for this implementation.
- The extraction source was captured on **February 11, 2026** from the live homepage payload, including 150 shareholders and transfer instruction records.
- Transfer instructions are shipped as editable markdown in-repo (no backend/API required).
- Totals are intentionally computed from `items` per requested rules, even if they differ from values shown on the original site.
