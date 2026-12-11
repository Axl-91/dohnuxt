<script setup lang="ts">
import type { Character } from "~/shared/types/character";

const {
  page,
  pageCount,
  total,
  items: characters,
  status,
  refresh,
  setPage,
} = usePaginatedApi<Character>("characters");

const cdnBase = "https://cdn.thesimpsonsapi.com/200";

function getPortrait(path: string) {
  if (!path) {
    return "";
  }

  return `${cdnBase}${path.startsWith("/") ? path : `/${path}`}`;
}

function getStatusClass(status: string) {
  return status?.toLowerCase() === "deceased"
    ? "bg-red-100 text-red-800 ring-red-600/20"
    : "bg-green-100 text-green-800 ring-green-600/20";
}

const selectedCharacter = ref<Character | null>(null);

function openCharacter(character: Character) {
  selectedCharacter.value = character;
}

function closeCharacter() {
  selectedCharacter.value = null;
}

watch(page, () => {
  closeCharacter();
});

useSeoMeta({
  title: "Characters · D'ohNuxt",
  description:
    "Browse every citizen of Springfield: ages, occupations, status and their most memorable quotes.",
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
    <PageHeader
      eyebrow="Springfield directory"
      title="Characters"
      subtitle="Meet every resident of Springfield, from the nuclear plant to the Kwik-E-Mart."
    >
      <template #actions>
        <span
          class="rounded-full border-2 border-sky-950/10 bg-white px-4 py-2 text-sm font-black text-sky-950 shadow-sm"
        >
          {{ total.toLocaleString() }} characters
        </span>
      </template>
    </PageHeader>

    <div
      v-if="status === 'error'"
      class="mt-10 flex flex-col items-center gap-4 rounded-3xl border-4 border-red-200 bg-red-50 p-8 text-center"
      role="alert"
    >
      <p class="text-lg font-bold text-red-800">
        D'oh! We couldn't load the characters.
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
      class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-hidden="true"
    >
      <li
        v-for="skeleton in 8"
        :key="skeleton"
        class="animate-pulse overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg"
      >
        <div class="h-44 bg-sky-200/70" />
        <div class="space-y-3 p-5">
          <div class="h-5 w-2/3 rounded-full bg-sky-200/70" />
          <div class="h-4 w-1/2 rounded-full bg-sky-100" />
          <div class="h-16 rounded-2xl bg-yellow-100" />
        </div>
      </li>
    </ul>

    <div
      v-else-if="characters.length === 0"
      class="mt-10 rounded-3xl border-4 border-dashed border-sky-300 bg-white/70 p-10 text-center"
    >
      <p class="text-lg font-bold text-sky-950">No characters on this page.</p>
      <p class="mt-2 text-sm text-sky-700">
        Try going back to the first page.
      </p>
    </div>

    <ul
      v-else
      class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <li
        v-for="character in characters"
        :key="character.id"
        class="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg ring-1 ring-sky-900/10 transition hover:-translate-y-1 hover:shadow-2xl"
      >
        <div
          class="relative flex h-44 items-center justify-center bg-linear-to-b from-sky-200 to-yellow-100 p-4"
        >
          <NuxtImg
            provider="none"
            :src="getPortrait(character.portrait_path)"
            :alt="`Portrait of ${character.name}`"
            width="160"
            height="160"
            loading="lazy"
            decoding="async"
            class="h-full w-auto object-contain drop-shadow-xl transition duration-300 group-hover:scale-105"
          />
          <span
            class="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-black ring-1"
            :class="getStatusClass(character.status)"
          >
            {{ character.status || "Unknown" }}
          </span>
        </div>

        <div class="flex flex-1 flex-col gap-3 p-5">
          <div>
            <h2 class="text-xl font-black leading-tight text-sky-950">
              {{ character.name }}
            </h2>
            <p class="mt-1 text-sm font-medium text-sky-700">
              {{ character.occupation || "Occupation unknown" }}
            </p>
          </div>

          <div class="flex flex-wrap gap-2 text-xs font-bold">
            <span
              class="rounded-full bg-sky-100 px-3 py-1 text-sky-800 ring-1 ring-sky-600/10"
            >
              Age {{ character.age ?? "??" }}
            </span>
            <span
              class="rounded-full bg-sky-100 px-3 py-1 text-sky-800 ring-1 ring-sky-600/10"
            >
              {{ character.gender || "Unknown" }}
            </span>
          </div>

          <div
            class="mt-auto flex items-center justify-between gap-2 pt-1 text-sm font-black text-sky-600"
          >
            <span>View full profile</span>
            <span aria-hidden="true">&rarr;</span>
          </div>
        </div>

        <button
          type="button"
          class="absolute inset-0 z-10 rounded-3xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-sky-700"
          :aria-label="`View full profile for ${character.name}`"
          @click="openCharacter(character)"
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

    <CharacterModal
      :character="selectedCharacter"
      @close="closeCharacter"
    />
  </div>
</template>
