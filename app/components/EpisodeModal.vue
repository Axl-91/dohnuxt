<script setup lang="ts">
import type { Episode } from "~/shared/types/character";

const props = defineProps<{
  episode: Episode | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const isOpen = computed(() => props.episode !== null);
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

  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(date);
}
</script>

<template>
  <AppModal :open="isOpen" label="Episode details" @close="emit('close')">
    <div v-if="episode">
      <p class="text-xs font-black uppercase tracking-[0.2em] text-sky-700">
        Episode guide
      </p>

      <div class="mt-4 grid gap-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div
          class="flex items-center justify-center rounded-3xl bg-linear-to-br from-sky-200 via-sky-100 to-yellow-100 p-4"
        >
          <NuxtImg
            provider="none"
            :src="getImage(episode.image_path)"
            :alt="`Still from ${episode.name}`"
            width="400"
            height="225"
            class="w-full object-contain drop-shadow-2xl"
          />
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2 pr-10">
            <span
              class="rounded-full bg-sky-950 px-3 py-1 text-xs font-black uppercase tracking-wide text-yellow-300"
            >
              Season {{ episode.season }}
            </span>
            <span
              class="rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-wide text-sky-950"
            >
              Episode
              {{ episode.season_episode_number ?? episode.episode_number }}
            </span>
            <a
              v-if="episode.imdb_id"
              :href="`https://www.imdb.com/title/${episode.imdb_id}/`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-full bg-amber-300 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              :aria-label="`View ${episode.name} on IMDb`"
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
              <span v-if="episode.imdb_rating">
                {{ episode.imdb_rating.toFixed(1) }}
              </span>
              IMDb
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <h2
            class="mt-3 text-2xl font-black leading-tight text-sky-950 sm:text-3xl"
          >
            {{ episode.name }}
          </h2>

          <dl class="mt-4 grid gap-3 text-sm">
            <div>
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Original air date
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                {{ formatDate(episode.airdate) }}
              </dd>
            </div>
            <div v-if="episode.imdb_rating || episode.imdb_id">
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                IMDb rating
              </dt>
              <dd
                class="mt-1 flex flex-wrap items-center gap-x-2 font-bold text-sky-950"
              >
                <span
                  v-if="episode.imdb_rating"
                  class="inline-flex items-center gap-1"
                >
                  <svg
                    class="size-4 text-amber-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.784.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 0 0-.363-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674Z"
                    />
                  </svg>
                  {{ episode.imdb_rating.toFixed(1) }}
                  <span class="text-xs font-semibold text-sky-600">/ 10</span>
                </span>
                <span v-else class="text-sky-600">Not rated yet</span>
              </dd>
            </div>
            <div>
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Season / episode
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                Season {{ episode.season }}, episode
                {{ episode.season_episode_number ?? episode.episode_number }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section class="mt-8">
        <h3 class="text-lg font-black text-sky-950">Synopsis</h3>
        <p class="mt-2 leading-relaxed text-sky-900/80">
          {{ episode.synopsis || "No synopsis available for this episode." }}
        </p>
      </section>
    </div>
  </AppModal>
</template>
