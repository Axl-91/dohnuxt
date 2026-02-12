<script lang="ts" setup>
import type { Episode } from "~/shared/types/character";

type RespAPI = { results: Episode[] };

const pageNum = ref(1);

const { data } = await useFetch<RespAPI>(
  () => `https://thesimpsonsapi.com/api/episodes?page=${pageNum.value}`,
);

const simpsonsEpisodes = computed(() => data.value?.results ?? []);

const getImage = (characterUrl: string) => {
  return `https://cdn.thesimpsonsapi.com/200${characterUrl}`;
};
</script>

<template>
  <div class="min-h-screen p-10">
    <table class="min-w-full bg-white/30 border border-amber-500 shadow-lg">
      <thead class="bg-blue-900 text-white">
        <tr>
          <th class="py-3 px-4 border-b border-amber-500">Image</th>
          <th class="py-3 px-4 border-b border-amber-500">Season</th>
          <th class="py-3 px-4 border-b border-amber-500">Episode</th>
          <th class="py-3 px-4 border-b border-amber-500">Air Date</th>
          <th class="py-3 px-4 border-b border-amber-500">Name</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(episode, index) in simpsonsEpisodes"
          :key="index"
          class="text-center hover:bg-yellow-200 transition"
        >
          <td class="py-3 px-4 border-b border-r border-amber-500">
          <div class="flex justify-center">
            <img :src="getImage(episode.image_path)" />
            </div>
          </td>
          <td class="py-3 px-4 border-b border-r border-amber-500">{{ episode.season }}</td>
          <td class="py-3 px-4 border-b border-r border-amber-500">
            {{ episode.episode_number }}
          </td>
          <td class="py-3 px-4 border-b border-r border-amber-500">{{ episode.airdate || "??" }}</td>
          <td class="py-3 px-4 border-b border-r border-amber-500">{{ episode.name }}</td>
        </tr>
      </tbody>
    </table>
    <div class="flex justify-center mt-6 gap-4">
      <button
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        :disabled="pageNum === 1"
        @click="pageNum--"
      >
        Previous
      </button>
      <span class="text-lg font-semibold py-2 px-4">Page {{ pageNum }}</span>
      <button
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        :disabled="simpsonsEpisodes.length < 20"
        @click="pageNum++"
      >
        Next
      </button>
    </div>
  </div>
</template>
