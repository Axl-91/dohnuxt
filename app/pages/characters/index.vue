<script setup lang="ts">
import type { Character } from "~/shared/types/character";

const route = useRoute();
const router = useRouter();

function readQueryValue(value: unknown) {
  if (Array.isArray(value)) {
    return typeof value[0] === "string" ? value[0] : "";
  }

  return typeof value === "string" ? value : "";
}

const searchInput = ref(readQueryValue(route.query.name));
const activeSearch = computed(() => readQueryValue(route.query.name).trim());

const {
  page,
  pageCount,
  total,
  items: characters,
  status,
  refresh,
  setPage,
} = usePaginatedApi<Character>("characters", () => ({
  name: activeSearch.value || undefined,
}));

let searchTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => readQueryValue(route.query.name),
  (value) => {
    if (value.trim() !== searchInput.value.trim()) {
      searchInput.value = value;
    }
  },
);

function commitSearch() {
  if (searchTimer) {
    clearTimeout(searchTimer);
    searchTimer = undefined;
  }

  const value = searchInput.value.trim();

  if (value === activeSearch.value) {
    return;
  }

  router.replace({
    query: {
      ...route.query,
      name: value || undefined,
      page: undefined,
    },
  });
}

function scheduleSearch() {
  if (searchTimer) {
    clearTimeout(searchTimer);
  }

  searchTimer = setTimeout(commitSearch, 250);
}

function clearSearch() {
  searchInput.value = "";
  commitSearch();
}

onBeforeUnmount(() => {
  if (searchTimer) {
    clearTimeout(searchTimer);
  }
});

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

watch([page, activeSearch], () => {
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
          {{ formatNumber(total) }}
          {{ activeSearch ? "matches" : "characters" }}
        </span>
      </template>
    </PageHeader>

    <form
      class="mt-8 flex flex-col gap-3 rounded-3xl border-4 border-white bg-white/80 p-4 shadow-lg ring-1 ring-sky-900/10 sm:flex-row sm:items-center"
      role="search"
      @submit.prevent="commitSearch"
    >
      <div class="relative flex-1">
        <svg
          class="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sky-500"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
            clip-rule="evenodd"
          />
        </svg>
        <label for="character-search" class="sr-only">
          Search characters by name
        </label>
        <input
          id="character-search"
          v-model="searchInput"
          type="search"
          name="name"
          autocomplete="off"
          placeholder="Search by name…"
          class="h-12 w-full rounded-full border-2 border-sky-950/10 bg-sky-50/60 pl-12 pr-12 text-sm font-semibold text-sky-950 outline-none transition placeholder:text-sky-900/40 focus:border-sky-600 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 [&::-webkit-search-cancel-button]:hidden"
          @input="scheduleSearch"
        >
        <button
          v-if="searchInput"
          type="button"
          class="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-sky-700 transition hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          aria-label="Clear search"
          @click="clearSearch"
        >
          <svg
            class="size-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
            />
          </svg>
        </button>
      </div>

      <button
        type="submit"
        class="inline-flex h-12 items-center justify-center rounded-full bg-sky-950 px-6 text-sm font-black text-yellow-300 shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
      >
        Search
      </button>
    </form>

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
      <template v-if="activeSearch">
        <p class="text-lg font-bold text-sky-950">
          No characters match &ldquo;{{ activeSearch }}&rdquo;.
        </p>
        <p class="mt-2 text-sm text-sky-700">
          Try a different name or clear the search.
        </p>
        <button
          type="button"
          class="mt-4 rounded-full bg-sky-950 px-5 py-2 text-sm font-black text-yellow-300 transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          @click="clearSearch"
        >
          Clear search
        </button>
      </template>
      <template v-else>
        <p class="text-lg font-bold text-sky-950">No characters on this page.</p>
        <p class="mt-2 text-sm text-sky-700">
          Try going back to the first page.
        </p>
      </template>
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
