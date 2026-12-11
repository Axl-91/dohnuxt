import type {
  Character,
  Episode,
  PaginatedResponse,
} from "~/shared/types/character";
import { enrichEpisodesWithRatings } from "./imdbRatings";

const ITEMS_PER_PAGE = 20;
const CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_CONCURRENCY = 6;

type CacheEntry<T> = {
  data: T[] | null;
  promise: Promise<T[]> | null;
  expiresAt: number;
};

const characterCache = createCache<Character>();
const episodeCache = createCache<Episode>();

function createCache<T>(): CacheEntry<T> {
  return { data: null, promise: null, expiresAt: 0 };
}

function getApiBase() {
  return useRuntimeConfig().public.apiBase as string;
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

async function fetchPage<T>(resource: string, page: number) {
  return await $fetch<PaginatedResponse<T>>(`${getApiBase()}/${resource}`, {
    query: { page },
    timeout: 20000,
    retry: 2,
    retryDelay: 250,
  });
}

async function mapWithConcurrency<T>(
  items: number[],
  limit: number,
  worker: (item: number) => Promise<T>,
): Promise<T[]> {
  const results: T[] = [];
  let nextIndex = 0;

  async function run() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await worker(items[index]!);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => run()),
  );

  return results;
}

async function loadAll<T>(resource: string, cache: CacheEntry<T>) {
  if (cache.data && Date.now() < cache.expiresAt) {
    return cache.data;
  }

  if (cache.promise) {
    return cache.promise;
  }

  cache.promise = (async () => {
    const firstPage = await fetchPage<T>(resource, 1);
    const pageCount = Math.max(1, firstPage.pages ?? 1);
    const remainingPages = Array.from(
      { length: pageCount - 1 },
      (_, index) => index + 2,
    );

    const rest = await mapWithConcurrency(
      remainingPages,
      MAX_CONCURRENCY,
      (page) => fetchPage<T>(resource, page),
    );

    const data = [firstPage, ...rest].flatMap((page) => page.results);
    cache.data = data;
    cache.expiresAt = Date.now() + CACHE_TTL_MS;

    return data;
  })();

  try {
    return await cache.promise;
  } finally {
    cache.promise = null;
  }
}

function paginate<T>(
  items: T[],
  page: number,
  perPage = ITEMS_PER_PAGE,
): PaginatedResponse<T> {
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(Math.max(1, Math.trunc(page) || 1), pages);
  const start = (safePage - 1) * perPage;

  return {
    count: items.length,
    pages,
    next: safePage < pages ? String(safePage + 1) : null,
    prev: safePage > 1 ? String(safePage - 1) : null,
    results: items.slice(start, start + perPage),
  };
}

function getEpisodeKey(episode: Episode) {
  return `${episode.season}:${episode.episode_number}`;
}

/**
 * The Simpsons API stores a global episode number (season 2 starts at 14), so
 * derive the position within each season by ordering the catalogue.
 */
function getSeasonEpisodeNumbers(episodes: Episode[]) {
  const bySeason = new Map<number, Episode[]>();

  for (const episode of episodes) {
    const list = bySeason.get(episode.season);

    if (list) {
      list.push(episode);
    } else {
      bySeason.set(episode.season, [episode]);
    }
  }

  const numbers = new Map<string, number>();

  for (const list of bySeason.values()) {
    list
      .sort((a, b) => a.episode_number - b.episode_number)
      .forEach((episode, index) => {
        numbers.set(getEpisodeKey(episode), index + 1);
      });
  }

  return numbers;
}

export async function getCharactersPage(options: {
  page: number;
  name?: string;
}) {
  const all = await loadAll<Character>("characters", characterCache);
  const term = options.name?.trim();

  const filtered = term
    ? all.filter((character) =>
        normalize(character.name).includes(normalize(term)),
      )
    : all;

  return paginate(filtered, options.page);
}

export async function getEpisodesPage(options: {
  page: number;
  season?: number;
}) {
  const all = await loadAll<Episode>("episodes", episodeCache);

  const filtered =
    options.season === undefined
      ? all
      : all.filter((episode) => episode.season === options.season);

  const page = paginate(filtered, options.page);
  const seasonEpisodeNumbers = getSeasonEpisodeNumbers(all);
  const getSeasonEpisodeNumber = (episode: Episode) =>
    seasonEpisodeNumbers.get(getEpisodeKey(episode));

  const results = page.results.map((episode) => {
    const seasonEpisodeNumber = getSeasonEpisodeNumber(episode);

    return seasonEpisodeNumber === undefined
      ? episode
      : { ...episode, season_episode_number: seasonEpisodeNumber };
  });

  return {
    ...page,
    results: await enrichEpisodesWithRatings(results, getSeasonEpisodeNumber),
  };
}

export async function getSeasons() {
  const episodes = await loadAll<Episode>("episodes", episodeCache);
  return [...new Set(episodes.map((episode) => episode.season))].sort(
    (a, b) => a - b,
  );
}
