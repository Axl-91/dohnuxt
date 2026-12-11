<script setup lang="ts">
import type { Episode } from "~/shared/types/character";

const route = useRoute();
const router = useRouter();

function readQueryValue(value: unknown) {
  if (Array.isArray(value)) {
    return typeof value[0] === "string" ? value[0] : "";
  }

  return typeof value === "string" ? value : "";
}

const selectedSeason = computed(() => {
  const parsed = Number.parseInt(readQueryValue(route.query.season), 10);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
});

const { data: seasons } = useAsyncData("episode-seasons", () =>
  $fetch<number[]>("/api/seasons"),
);

const {
  page,
  pageCount,
  total,
  items: episodes,
  status,
  refresh,
  setPage,
} = usePaginatedApi<Episode>("episodes", () => ({
  season: selectedSeason.value ?? undefined,
}));

function onSeasonChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;

  router.replace({
    query: {
      ...route.query,
      season: value || undefined,
      page: undefined,
    },
  });

  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function clearSeason() {
  router.replace({
    query: {
      ...route.query,
      season: undefined,
      page: undefined,
    },
  });
}

const cdnBase = "https://cdn.thesimpsonsapi.com/200";

function getImage(path: string) {
  if (!path) {
    return "";
  }

  return `${cdnBase}${path.startsWith("/") ? path : `/${path}`}`;
}

function formatDate(value: string) {
  if (!value) {
    return "Air date unknown";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Air date unknown";
  }

  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
}

const selectedEpisode = ref<Episode | null>(null);

function openEpisode(episode: Episode) {
  selectedEpisode.value = episode;
}

function closeEpisode() {
  selectedEpisode.value = null;
}

watch([page, selectedSeason], () => {
  closeEpisode();
});

useSeoMeta({
  title: "Episodes · D'ohNuxt",
  description:
    "Explore every Simpsons episode by season, air date and synopsis.",
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
    <PageHeader
      eyebrow="Episode guide"
      title="Episodes"
      subtitle="From 'Simpsons Roasting on an Open Fire' to the latest adventures in Springfield."
    >
      <template #actions>
        <span
          class="rounded-full border-2 border-sky-950/10 bg-white px-4 py-2 text-sm font-black text-sky-950 shadow-sm"
        >
          {{ formatNumber(total) }}
          {{ selectedSeason ? `in season ${selectedSeason}` : "episodes" }}
        </span>
      </template>
    </PageHeader>

    <div
      class="mt-8 flex flex-col gap-3 rounded-3xl border-4 border-white bg-white/80 p-4 shadow-lg ring-1 ring-sky-900/10 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-center gap-3">
        <span
          class="grid size-10 shrink-0 place-items-center rounded-full bg-sky-950 text-yellow-300"
          aria-hidden="true"
        >
          <svg class="size-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              d="M4 3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.5a.75.75 0 0 0-1.5 0V15a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5h3.5a.75.75 0 0 0 0-1.5H4Z"
            />
            <path
              d="M12.75 3a.75.75 0 0 0 0 1.5h1.69L9.22 9.72a.75.75 0 0 0 1.06 1.06l5.22-5.22v1.69a.75.75 0 0 0 1.5 0V3.75a.75.75 0 0 0-.75-.75h-3.5Z"
            />
          </svg>
        </span>
        <div>
          <label
            for="season-select"
            class="block text-sm font-black text-sky-950"
          >
            Choose a season
          </label>
          <p class="text-xs font-semibold text-sky-700">
            Filter the guide by season
          </p>
        </div>
      </div>

      <div class="relative">
        <select
          id="season-select"
          :value="selectedSeason ?? ''"
          class="h-12 w-full cursor-pointer appearance-none rounded-full border-2 border-sky-950/10 bg-sky-50/60 pl-5 pr-12 text-sm font-black text-sky-950 outline-none transition focus:border-sky-600 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:w-56"
          @change="onSeasonChange"
        >
          <option value="" :selected="selectedSeason === null">
            All seasons
          </option>
          <option
            v-for="season in seasons ?? []"
            :key="season"
            :value="String(season)"
            :selected="selectedSeason === season"
          >
            Season {{ season }}
          </option>
        </select>
        <svg
          class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-sky-700"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>

    <div
      v-if="status === 'error'"
      class="mt-10 flex flex-col items-center gap-4 rounded-3xl border-4 border-red-200 bg-red-50 p-8 text-center"
      role="alert"
    >
      <p class="text-lg font-bold text-red-800">
        D'oh! We couldn't load the episodes.
      </p>
      <p class="text-sm text-red-700">
        Please check your connection and try again.
      </p>
      <button
        type="button"
        class="rounded-full bg-sky-950 px-5 py-2 text-sm font-black text-yellow-300 transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        @click="refresh()"
      >
        Try again
      </button>
    </div>

    <ul
      v-else-if="status === 'pending'"
      class="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2"
      aria-hidden="true"
    >
      <li
        v-for="skeleton in 6"
        :key="skeleton"
        class="flex animate-pulse flex-col overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg sm:flex-row"
      >
        <div class="h-40 w-full bg-sky-200/70 sm:h-auto sm:w-52" />
        <div class="flex-1 space-y-3 p-5">
          <div class="h-5 w-1/3 rounded-full bg-sky-200/70" />
          <div class="h-5 w-3/4 rounded-full bg-sky-200/70" />
          <div class="h-4 w-1/2 rounded-full bg-sky-100" />
          <div class="h-12 rounded-2xl bg-sky-100" />
        </div>
      </li>
    </ul>

    <div
      v-else-if="episodes.length === 0"
      class="mt-10 rounded-3xl border-4 border-dashed border-sky-300 bg-white/70 p-10 text-center"
    >
      <template v-if="selectedSeason">
        <p class="text-lg font-bold text-sky-950">
          No episodes found for season {{ selectedSeason }}.
        </p>
        <p class="mt-2 text-sm text-sky-700">
          Try another season or show every episode.
        </p>
        <button
          type="button"
          class="mt-4 rounded-full bg-sky-950 px-5 py-2 text-sm font-black text-yellow-300 transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          @click="clearSeason"
        >
          Show all seasons
        </button>
      </template>
      <template v-else>
        <p class="text-lg font-bold text-sky-950">No episodes on this page.</p>
        <p class="mt-2 text-sm text-sky-700">
          Try going back to the first page.
        </p>
      </template>
    </div>

    <ul v-else class="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
      <li
        v-for="episode in episodes"
        :key="episode.id"
        class="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg ring-1 ring-sky-900/10 transition hover:-translate-y-1 hover:shadow-2xl sm:flex-row"
      >
        <div
          class="relative flex h-44 shrink-0 items-center justify-center bg-linear-to-br from-sky-200 via-sky-100 to-yellow-100 p-4 sm:h-auto sm:w-52"
        >
          <NuxtImg
            provider="none"
            :src="getImage(episode.image_path)"
            :alt="`Still from ${episode.name}`"
            width="320"
            height="180"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain drop-shadow-xl transition duration-300 group-hover:scale-105"
          />
        </div>

        <div class="flex flex-1 flex-col gap-3 p-5">
          <div class="flex flex-wrap items-center gap-2 text-xs font-black">
            <span
              class="rounded-full bg-sky-950 px-3 py-1 uppercase tracking-wide text-yellow-300"
            >
              Season {{ episode.season }}
            </span>
            <span
              class="rounded-full bg-yellow-300 px-3 py-1 uppercase tracking-wide text-sky-950"
            >
              Episode
              {{ episode.season_episode_number ?? episode.episode_number }}
            </span>
            <span
              v-if="episode.imdb_rating"
              class="inline-flex items-center gap-1 rounded-full bg-amber-300 px-3 py-1 uppercase tracking-wide text-amber-950"
              title="IMDb rating"
            >
              <svg
                class="size-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.784.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 0 0-.363-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674Z"
                />
              </svg>
              IMDb {{ episode.imdb_rating.toFixed(1) }}
            </span>
          </div>

          <h2 class="text-lg font-black leading-tight text-sky-950">
            {{ episode.name }}
          </h2>

          <p
            class="text-xs font-bold uppercase tracking-wide text-sky-600"
          >
            {{ formatDate(episode.airdate) }}
          </p>

          <p class="line-clamp-3 text-sm leading-relaxed text-slate-600">
            {{ episode.synopsis || "No synopsis available." }}
          </p>

          <div
            class="mt-auto flex items-center justify-between gap-2 pt-1 text-sm font-black text-sky-600"
          >
            <span>View episode details</span>
            <span aria-hidden="true">&rarr;</span>
          </div>
        </div>

        <button
          type="button"
          class="absolute inset-0 z-10 rounded-3xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-sky-700"
          :aria-label="`View details for ${episode.name}`"
          @click="openEpisode(episode)"
        />
      </li>
    </ul>

    <div class="mt-10">
      <AppPagination
        :page="page"
        :total-pages="pageCount"
        @update:page="setPage"
      />
    </div>

    <EpisodeModal :episode="selectedEpisode" @close="closeEpisode" />
  </div>
</template>
