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
              Episode {{ episode.episode_number }}
            </span>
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
            <div>
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Season / episode
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                Season {{ episode.season }}, episode
                {{ episode.episode_number }}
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
