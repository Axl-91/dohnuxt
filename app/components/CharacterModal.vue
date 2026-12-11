<script setup lang="ts">
import type { Character } from "~/shared/types/character";

const props = defineProps<{
  character: Character | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const isOpen = computed(() => props.character !== null);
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

function formatBirthdate(value: string) {
  if (!value) {
    return "Unknown";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(date);
}
</script>

<template>
  <AppModal
    :open="isOpen"
    label="Character details"
    @close="emit('close')"
  >
    <div v-if="character">
      <p class="text-xs font-black uppercase tracking-[0.2em] text-sky-700">
        Character profile
      </p>

      <div class="mt-4 grid gap-6 md:grid-cols-[15rem_minmax(0,1fr)]">
        <div
          class="flex h-64 items-center justify-center rounded-3xl bg-linear-to-b from-sky-200 to-yellow-100 p-4"
        >
          <NuxtImg
            provider="none"
            :src="getPortrait(character.portrait_path)"
            :alt="`Portrait of ${character.name}`"
            width="240"
            height="240"
            class="h-full w-auto object-contain drop-shadow-2xl"
          />
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-start gap-3 pr-10">
            <h2
              class="text-3xl font-black leading-tight text-sky-950 sm:text-4xl"
            >
              {{ character.name }}
            </h2>
            <span
              class="rounded-full px-3 py-1 text-xs font-black ring-1"
              :class="getStatusClass(character.status)"
            >
              {{ character.status || "Unknown" }}
            </span>
          </div>

          <p class="mt-2 text-base font-semibold text-sky-700">
            {{ character.occupation || "Occupation unknown" }}
          </p>

          <dl class="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div
              class="rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-600/10"
            >
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Age
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                {{ character.age ?? "Unknown" }}
              </dd>
            </div>
            <div
              class="rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-600/10"
            >
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Gender
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                {{ character.gender || "Unknown" }}
              </dd>
            </div>
            <div
              class="rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-600/10"
            >
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Status
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                {{ character.status || "Unknown" }}
              </dd>
            </div>
            <div
              class="rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-600/10"
            >
              <dt
                class="text-xs font-black uppercase tracking-wide text-sky-600"
              >
                Birthdate
              </dt>
              <dd class="mt-1 font-bold text-sky-950">
                {{ formatBirthdate(character.birthdate) }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section v-if="character.phrases?.length" class="mt-8">
        <h3 class="text-lg font-black text-sky-950">Iconic quotes</h3>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
          <li
            v-for="(phrase, index) in character.phrases"
            :key="index"
            class="rounded-2xl bg-yellow-50 p-3 text-sm italic text-amber-900 ring-1 ring-amber-200"
          >
            &ldquo;{{ phrase }}&rdquo;
          </li>
        </ul>
      </section>
    </div>
  </AppModal>
</template>
