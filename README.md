<div align="center">

<img src="docs/readme-banner.svg" alt="D'ohNuxt — The Simpsons fan explorer" width="100%" />

# D'ohNuxt

**A fan-made Simpsons explorer built with Nuxt 4.**

Browse 1,182 characters and 768 episodes from Springfield, open detailed profiles, search the cast by name and filter the episode guide by season.

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3-42B883?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Data: The Simpsons API](https://img.shields.io/badge/Data-thesimpsonsapi.com-FFD90F)](https://thesimpsonsapi.com)

</div>

---

## Features

- **Character directory** — responsive cards with portraits, status, age and occupation.
- **Search by name** — debounced, accent-insensitive search that stays in the URL (`?name=homer`).
- **Character profiles** — click any card to open a modal with birthdate, gender, occupation and every iconic quote.
- **Episode guide** — cards with a still, season, episode number, air date and synopsis.
- **Season filter** — choose any of the 35 seasons from a dropdown (`?season=5`).
- **Episode details** — the complete synopsis in a detail modal.
- **IMDb ratings** — score badges on episode cards plus the rating and an IMDb link in the detail modal (optional, powered by OMDb).
- **Shareable pagination** — page, search and season live in the URL (`?page=2`), so links and refreshes keep your place.
- **Accessible UI** — native `<dialog>` modals (Escape, backdrop and focus handling), keyboard-friendly cards and reduced-motion support.
- **Server-side rendering** — SEO metadata, a global error page and themed loading/error states.
- **Hardened config** — security headers and dependency overrides.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Nuxt 4 · Vue 3 |
| Language | TypeScript + `vue-tsc` |
| Styling | Tailwind CSS 4 |
| Images | `@nuxt/image` (plain `<img>` via the `none` provider) |
| Server | Nitro server routes with an in-memory cache |
| Data | [The Simpsons API](https://thesimpsonsapi.com) |
| Ratings | [OMDb API](https://www.omdbapi.com) (IMDb data, optional key) |

## Getting started

**Requirements:** Node.js `^22.22.3`, `^24.15.0` or `>=26` (as required by Nuxt 4.7).

```bash
# 1. Clone
git clone git@github.com:Axl-91/dohnuxt.git
cd dohnuxt

# 2. Install dependencies
npm install

# 3. (Optional) enable IMDb ratings
cp .env.example .env
# add your free OMDb key to NUXT_OMDB_API_KEY

# 4. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with HMR |
| `npm run build` | Build the production server |
| `npm run preview` | Preview the production build |
| `npm run generate` | Generate a static build (see the Deployment section) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `vue-tsc` type checking |

## URL parameters

| Parameter | Page | Example | Description |
| --- | --- | --- | --- |
| `page` | Characters, Episodes | `/characters?page=3` | Current results page |
| `name` | Characters | `/characters?name=homer` | Filter characters by name |
| `season` | Episodes | `/episodes?season=5` | Show a single season |

Filters and pagination can be combined, for example `/characters?name=bart&page=1`.

## IMDb ratings (optional)

Episode ratings come from [OMDb](https://www.omdbapi.com), which serves IMDb data.

1. Request a free key at <https://www.omdbapi.com/apikey.aspx>.
2. Copy `.env.example` to `.env` and set `NUXT_OMDB_API_KEY`.

```bash
cp .env.example .env
# .env
NUXT_OMDB_API_KEY=your_key_here
```

The key is read only by the Nitro server through private `runtimeConfig`, so it is never sent to the browser. Ratings are fetched one season at a time and cached in memory for 24 hours. The free tier allows 1,000 requests per day. Without a key — or if OMDb is unavailable — the app keeps working and simply hides the ratings; episodes without a score in OMDb hide the badge too.

OMDb content is licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), so this integration is intended for non-commercial use. Ratings are not affiliated with or endorsed by IMDb.

## Project structure

```text
.
├── app/
│   ├── assets/css/main.css      # Tailwind entry + global styles
│   ├── components/              # Navbar, header, pagination and modals
│   ├── composables/             # usePaginatedApi (URL-synced fetching)
│   ├── layouts/default.vue
│   ├── pages/                   # /, /characters, /episodes, /about
│   ├── shared/types/            # Character, Episode, PaginatedResponse
│   ├── utils/                   # formatNumber
│   └── error.vue                # Global error page
├── docs/readme-banner.svg
├── public/
├── server/
│   ├── api/                     # /api/characters, /api/episodes, /api/seasons
│   └── utils/                   # Catalogue loader + OMDb ratings cache
├── nuxt.config.ts
└── package.json
```

## Deployment

```bash
npm run build
npm run preview
```

Deploy the Node server output (`.output/server`). Search and season filtering are handled by Nitro routes, so a fully static export (`npm run generate`) will not include working `/api/*` endpoints. Set `NUXT_OMDB_API_KEY` in the runtime environment to enable IMDb ratings in production.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Disclaimer

D'ohNuxt is an unofficial, fan-made project. *The Simpsons* and all related characters are trademarks of their respective owners. This project is not affiliated with or endorsed by the rights holders. IMDb ratings are provided by OMDb and belong to their respective owners.
