import type { Episode } from "~/shared/types/character";

const OMDB_API_URL = "https://www.omdbapi.com/";
const SERIES_TITLE = "The Simpsons";
const RATINGS_TTL_MS = 24 * 60 * 60 * 1000;
const FAILURE_TTL_MS = 5 * 60 * 1000;

type OmdbEpisode = {
  Episode?: string;
  Released?: string;
  Title?: string;
  imdbID?: string;
  imdbRating?: string;
};

type OmdbSeasonResponse = {
  Response?: string;
  Error?: string;
  Episodes?: OmdbEpisode[];
};

type EpisodeRating = {
  rating: number | null;
  imdbId: string | null;
};

type SeasonRatings = {
  byTitle: Map<string, EpisodeRating | null>;
  byDate: Map<string, EpisodeRating | null>;
  byOrdinal: Map<number, EpisodeRating>;
};

type CacheEntry = {
  data: SeasonRatings | null;
  promise: Promise<SeasonRatings> | null;
  expiresAt: number;
};

const seasonCache = new Map<number, CacheEntry>();

function getApiKey() {
  const key = useRuntimeConfig().omdbApiKey;
  return typeof key === "string" ? key.trim() : "";
}

function parseRating(value: string | undefined) {
  if (!value || value === "N/A") {
    return null;
  }

  const rating = Number.parseFloat(value);
  return Number.isFinite(rating) && rating > 0 ? rating : null;
}

function decodeEntities(value: string) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number(code)),
    );
}

// OMDb titles sometimes contain HTML entities and punctuation that differ from
// the Simpsons API, so compare a stripped, accent-insensitive version.
function normalizeTitle(value: string) {
  return decodeEntities(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function addUnique<K>(
  map: Map<K, EpisodeRating | null>,
  key: K,
  value: EpisodeRating,
) {
  map.set(key, map.has(key) ? null : value);
}

function createSeasonRatings(): SeasonRatings {
  return {
    byTitle: new Map(),
    byDate: new Map(),
    byOrdinal: new Map(),
  };
}

async function fetchSeasonRatings(
  season: number,
  apiKey: string,
): Promise<SeasonRatings> {
  const response = await $fetch<OmdbSeasonResponse>(OMDB_API_URL, {
    query: { apikey: apiKey, t: SERIES_TITLE, Season: season },
    timeout: 15000,
    retry: 1,
    retryDelay: 500,
  });

  if (response.Response === "False") {
    throw new Error(response.Error ?? "OMDb request failed");
  }

  if (!Array.isArray(response.Episodes)) {
    return createSeasonRatings();
  }

  const ratings = createSeasonRatings();

  for (const episode of response.Episodes) {
    const rating: EpisodeRating = {
      rating: parseRating(episode.imdbRating),
      imdbId:
        episode.imdbID?.startsWith("tt") === true ? episode.imdbID : null,
    };

    if (episode.Title) {
      addUnique(ratings.byTitle, normalizeTitle(episode.Title), rating);
    }

    if (episode.Released) {
      addUnique(ratings.byDate, episode.Released, rating);
    }

    const ordinal = Number.parseInt(episode.Episode ?? "", 10);

    if (Number.isInteger(ordinal) && ordinal > 0) {
      ratings.byOrdinal.set(ordinal, rating);
    }
  }

  return ratings;
}

async function getSeasonRatings(
  season: number,
  apiKey: string,
): Promise<SeasonRatings> {
  const cached = seasonCache.get(season);

  if (cached?.data && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  if (cached?.promise) {
    return cached.promise;
  }

  const entry: CacheEntry = cached ?? {
    data: null,
    promise: null,
    expiresAt: 0,
  };

  entry.promise = (async () => {
    try {
      const ratings = await fetchSeasonRatings(season, apiKey);
      entry.data = ratings;
      entry.expiresAt = Date.now() + RATINGS_TTL_MS;
      return ratings;
    } catch {
      // Ratings are an enhancement: never break the episode list because OMDb
      // is unavailable or the key is invalid. Cache the miss briefly so a bad
      // configuration does not hit the rate limit on every request. Avoid
      // logging the error object because its URL contains the API key.
      console.warn(
        `[omdb] Could not load IMDb ratings for season ${season}; continuing without them.`,
      );
      const empty = createSeasonRatings();
      entry.data = empty;
      entry.expiresAt = Date.now() + FAILURE_TTL_MS;
      return empty;
    } finally {
      entry.promise = null;
    }
  })();

  seasonCache.set(season, entry);

  return entry.promise;
}

function findRating(
  seasonRatings: SeasonRatings | undefined,
  episode: Episode,
  seasonEpisodeNumber: number | undefined,
) {
  if (!seasonRatings) {
    return null;
  }

  // Titles are the most reliable key: the Simpsons API stores a global episode
  // number, while OMDb numbers episodes within each season.
  const title = normalizeTitle(episode.name);
  const byTitle = title ? seasonRatings.byTitle.get(title) : undefined;

  if (byTitle) {
    return byTitle;
  }

  // Air dates usually match, but skip them when two episodes share a date.
  const byDate = episode.airdate
    ? seasonRatings.byDate.get(episode.airdate)
    : undefined;

  if (byDate) {
    return byDate;
  }

  if (seasonEpisodeNumber !== undefined) {
    return seasonRatings.byOrdinal.get(seasonEpisodeNumber) ?? null;
  }

  return null;
}

/**
 * Adds IMDb ratings to a page of episodes by fetching each season from OMDb.
 * Only the seasons present on the current page are requested, and responses
 * are cached in memory. Returns the episodes untouched when no key is set.
 *
 * `getSeasonEpisodeNumber` supplies the position of an episode within its
 * season (the Simpsons API only exposes a global episode number) and is used as
 * a last-resort match before giving up.
 */
export async function enrichEpisodesWithRatings(
  episodes: Episode[],
  getSeasonEpisodeNumber?: (episode: Episode) => number | undefined,
): Promise<Episode[]> {
  const apiKey = getApiKey();

  if (!apiKey || episodes.length === 0) {
    return episodes;
  }

  const seasons = [
    ...new Set(
      episodes
        .map((episode) => episode.season)
        .filter((season) => Number.isInteger(season) && season > 0),
    ),
  ];

  const ratingsBySeason = new Map<number, SeasonRatings>();

  for (const season of seasons) {
    ratingsBySeason.set(season, await getSeasonRatings(season, apiKey));
  }

  return episodes.map((episode) => {
    const rating = findRating(
      ratingsBySeason.get(episode.season),
      episode,
      getSeasonEpisodeNumber?.(episode),
    );

    if (!rating) {
      return episode;
    }

    return {
      ...episode,
      imdb_rating: rating.rating,
      imdb_id: rating.imdbId,
    };
  });
}
