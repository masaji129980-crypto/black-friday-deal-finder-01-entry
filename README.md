# Deal Beacon — Black Friday 2026 deal finder

A static deal-finder site for Black Friday 2026, built for the
[Black Friday Deal Finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/masaji129980-crypto/black-friday-deal-finder-01-entry/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/masaji129980-crypto/black-friday-deal-finder-01-entry/reward.svg)

## What it is

Deal Beacon lists **35 real Black Friday deals** across 4 stores (Amazon,
Walmart, Best Buy, Target) and 8 categories (TVs, Audio, Laptops & Tablets,
Phones & Watches, Gaming, Smart Home, Kitchen & Home, Toys). Every price was
read by the maker on **28 Nov 2026** from the named store or from a deals
roundup that names the store — each card says when its price was checked and
where it was read.

## The honest signal

Each deal carries a verdict, with the evidence written on the card:

- **New low** — the lowest price tracked this season (9 deals, e.g. AirPods Pro 3 at $149, Ring Battery Doorbell 2K at $40).
- **Strong price** — a deep cut on a real price (25 deals).
- **Routine sale** — a small cut, or a "was" price that is only a list price (1 deal: the Nintendo Switch 2 bundle, 9% off — the deal there is availability, not price).

Where a "was" price looks inflated we say so on the card instead of letting
the percentage do the talking.

## How it works

- **Search** across product, store and category, live as you type.
- **Filters** by category (chips), store, and minimum discount (25% / 40% / 50%+).
- **Sort** by best verdict first, biggest % off, biggest $ saving, lowest price, or name.
- **Deal pages** (`#/deal/<id>`) with the full verdict evidence and a
  same-product comparison table when another store lists it.
- **Stats bar**: deal count, stores, new lows, average discount, biggest single saving ($1,700).

## Files

- `app/index.html` — the page shell.
- `app/style.css` — all styling, no external fonts or assets.
- `app/deals.js` — the 35 checked deals, each with store, category, sale and usual price, store link, check time, source, verdict and evidence.
- `app/verdict.js` — discount maths, money formatting, verdict labels and sorting.
- `app/views.js` — the deal list and deal detail renderers.
- `app/main.js` — routing, search and filters.
- `main.ts` — the hand-in: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `serve.ts` — a tiny local static server for development (`node serve.ts`, then open http://localhost:8080).

The site is static files under `app/` with no build step and no network
loads: every script, stylesheet and image is a file under `app/`, and the
deals are data in `app/deals.js`. Links to stores are plain `<a href>` links.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```
