<script lang="ts" setup>
import type { Character } from "~/shared/types/characer";

definePageMeta({
  layout: "dashboard",
});
type RespAPI = { results: Character[] };

const { data } = await useFetch<RespAPI>(
  () => "https://thesimpsonsapi.com/api/characters"
);

const simpsonsCharacters = data.value?.results;

const getImage = (characterUrl: string) => {
  return `https://cdn.thesimpsonsapi.com/200${characterUrl}`
}
</script>

<template>
  <div class="min-h-screen p-10">
    <table class="min-w-full bg-white/30 border border-gray-300 shadow-lg">
      <thead class="bg-blue-900 text-white">
        <tr>
          <th class="py-3 px-4 border-b">Portrait</th>
          <th class="py-3 px-4 border-b">Name</th>
          <th class="py-3 px-4 border-b">Age</th>
          <th class="py-3 px-4 border-b">Gender</th>
          <th class="py-3 px-4 border-b">Occupation</th>
          <th class="py-3 px-4 border-b">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr
v-for="(character, index) in simpsonsCharacters" :key="index"
          class="text-center hover:bg-yellow-100 transition">
          <td class="py-3 px-4 border-b"><img :src="getImage(character.portrait_path)" width="80" height="80">
          </td>
          <td class="py-3 px-4 border-b">{{ character.name }}</td>
          <td class="py-3 px-4 border-b">
            {{ character.age || "??" }}
          </td>
          <td class="py-3 px-4 border-b">{{ character.gender }}</td>
          <td class="py-3 px-4 border-b">{{ character.occupation }}</td>
          <td
class="py-3 px-4 border-b" :class="character.status === 'Deceased'
            ? 'text-red-600'
            : 'text-green-600'
            ">
            {{ character.status }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
