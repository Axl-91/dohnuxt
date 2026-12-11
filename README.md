# D'ohNuxt

**D'ohNuxt** is a page that utilizes the Simpsons API, currently, it showcases characters from *The Simpsons* and their respective episodes

### Features

- **Character Listings:** Users can view a list of characters from *The Simpsons*.
- **Character Search:** Filter the cast by name, with the term kept in the URL (`?name=homer`).
- **Episode Information:** Access details about various episodes featuring these characters.
- **Season Filter:** Pick a season from a dropdown to narrow the episode guide (`?season=5`).
- **Detail Modals:** Click any character or episode card to open a larger panel with the full profile or synopsis.
- **Shareable Pagination:** Pages stay in the URL (`?page=2`), so links and refreshes keep your place.

This page uses the [Simpsons API](https://thesimpsonsapi.com) to fetch the information. Because the API only offers fixed pagination, the app keeps a cached copy of the catalogue in a Nuxt server route to support search and season filtering.

## Setup

Make sure to install dependencies:

```bash
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview production build:

```bash
npm run preview
```

Search and season filtering are powered by Nitro server routes (`/api/characters`, `/api/episodes`, `/api/seasons`). Deploy the Node server output, since a fully static export cannot run these routes.

## Quality checks

```bash
npm run lint
npm run typecheck
```
