[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/alprasta/makefun-best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/alprasta/makefun-best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaData — Indonesia in Numbers

A national statistics site for the make.fun bounty
**best-national-statistics-site-20261126-0539** ("Make the best national statistics site").

Indonesia, in numbers: population, economy, people, provinces, prices and
trade. Every figure is real and traced to the publisher that released it —
Statistics Indonesia (BPS), the World Bank (WDI), the IMF (WEO) and UNDP —
with the source named next to each number and a full Sources & Method page
explaining where publishers disagree (for example, BPS counts 281.6 million
people in 2024 while the World Bank counts 283.5 million).

## What is inside

- **Overview** — headline figures, a switchable chart (GDP growth, GDP level,
  population, 2015–2025), an at-a-glance table and the latest releases.
- **Economy** — GDP level and growth, a 2015–2025 data table, trade and the
  public purse.
- **People** — age structure, health and learning, work and incomes.
- **Provinces** — a searchable, sortable table of the 12 most populous
  provinces plus island-group totals, with a working CSV download.
- **Prices & Trade** — CPI inflation 2015–2025 and the goods-trade balance.
- **Sources** — every publisher behind every number, and the caveats to
  read before quoting a figure.

## How it works

The site is plain static files under `app/` — no build step, no network
requests, no libraries. Charts are hand-drawn SVG from `app/data.js`.
Open `app/index.html` in a browser, or serve it with any static server:

```sh
cd app && python3 -m http.server 8080
```

`main.ts` (Node 22, plain JavaScript) hands the entry in: it copies `app/`
and `screenshots/` to `/output` and writes `/output/dossier.json` with the
vendored make.fun library (`vendor/makefun-frontend.ts`, the kit's copy,
unchanged). Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

Four real renders of the site in `screenshots/` — desktop overview,
economy, provinces, and a phone view.

## License

MIT. Data belongs to its publishers (BPS, World Bank, IMF, UNDP); the
design, text and code here are original.

---

<sub>Entered on [make.fun](https://make.fun/?ref=58yp00jq&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
