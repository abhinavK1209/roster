# NBA Roster Hub

A clean, responsive NBA roster dashboard built with Next.js App Router, TypeScript, and Tailwind CSS. It shows all 30 teams, team roster tables, league-wide player search, and team/position/conference filters.

Roster data is generated locally from public ESPN team roster pages through a small Scrapling-backed fetch bridge. There is no paid API, API key, database, server-side data store, cron job, authentication, or required environment variable.

## Install and run

```bash
npm install
python3 -m pip install -r requirements.txt
npm run update:rosters
npm run dev
```

Open `http://localhost:3000`.

## Refresh roster data

Run:

```bash
npm run update:rosters
```

The script:

- uses a clear user agent and waits between requests;
- fetches pages through `scripts/scrapling-fetch.py`, using Scrapling's HTTP fetcher first and browser fetcher fallback when available;
- caches raw HTML in `.cache/rosters/` for development;
- parses HTML with Cheerio through a replaceable source adapter;
- validates that all 30 teams are present;
- deduplicates players and creates stable IDs;
- warns about empty rosters or missing data;
- writes temporary files first, preserving the previous JSON if the update fails.

Generated data lives in `src/data/nba-rosters.json`; refresh metadata lives in `src/data/metadata.json`.

To force fresh downloads while debugging, delete `.cache/rosters/` and run the update command again.

Set `SCRAPLING_FETCH_MODE=static` to use only Scrapling's HTTP fetcher, or `SCRAPLING_FETCH_MODE=browser` to force the browser fetcher. Browser mode requires Playwright's system dependencies on the machine running the refresh.

## Change the roster source

The source contract is in `src/lib/roster-sources/source-adapter.ts`. Implement `RosterSourceAdapter`, then instantiate the new adapter in `scripts/scrape-rosters.ts`. The UI consumes only the normalized JSON structure, so it does not need to change.

## Checks

```bash
npm run typecheck
npm run build
```

## Deploy

1. Refresh and commit the generated JSON.
2. Import the repository into Vercel, Netlify, or another Next.js-compatible host.
3. Use `npm run build` as the build command.

The deployed site remains static with respect to roster updates. Refresh locally and redeploy whenever the source data should change.

## Why updates are manual

The MVP deliberately avoids operational complexity and cost. It needs no secrets or always-on infrastructure. If automatic refreshes are needed later, run the same script on a scheduled GitHub Action, server cron job, or background worker and publish the updated JSON after validation.

Respect the source site’s terms and robots guidance when changing the scraper or refresh frequency.
