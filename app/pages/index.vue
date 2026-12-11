<script setup lang="ts">
const family = [
  { id: 1, name: "Homer Simpson" },
  { id: 2, name: "Marge Simpson" },
  { id: 3, name: "Bart Simpson" },
  { id: 4, name: "Lisa Simpson" },
  { id: 5, name: "Maggie Simpson" },
] as const;

function getPortrait(id: number) {
  return `https://cdn.thesimpsonsapi.com/200/character/${id}.webp`;
}

const sections = [
  {
    to: "/characters",
    emoji: "🧑‍🦲",
    title: "Characters",
    description: "Ages, jobs, status and iconic quotes from every Springfield resident.",
  },
  {
    to: "/episodes",
    emoji: "📺",
    title: "Episodes",
    description: "Browse the whole episode guide season by season, with synopses.",
  },
  {
    to: "/about",
    emoji: "🍩",
    title: "About",
    description: "What D'ohNuxt is, where the data comes from and how it is built.",
  },
] as const;

useSeoMeta({
  title: "D'ohNuxt · The Simpsons fan explorer",
  description:
    "A fan-made Simpsons explorer with characters, episodes, quotes and more.",
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
    <section
      class="relative mt-10 overflow-hidden rounded-[2rem] border-4 border-white bg-white/80 p-6 shadow-2xl ring-1 ring-sky-900/10 sm:p-10"
    >
      <div
        class="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-yellow-300/50 blur-2xl"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-sky-300/40 blur-2xl"
        aria-hidden="true"
      />

      <div class="relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p
            class="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-sky-950"
          >
            <span aria-hidden="true">✨</span>
            Springfield's finest fan site
          </p>

          <h1
            class="mt-5 text-4xl font-black leading-tight tracking-tight text-sky-950 sm:text-5xl xl:text-6xl"
          >
            Welcome to <span class="text-sky-600">D'ohNuxt</span>
          </h1>

          <p
            class="mt-5 max-w-xl text-lg leading-relaxed text-sky-900/80 sm:text-xl"
          >
            Your ultimate destination for everything Simpsons. Explore
            characters, revisit classic episodes and discover the quotes that
            made Springfield famous.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/characters"
              class="rounded-full border-2 border-sky-950/10 bg-yellow-300 px-6 py-3 text-sm font-black text-sky-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Browse characters
            </NuxtLink>
            <NuxtLink
              to="/episodes"
              class="rounded-full border-2 border-sky-950 bg-sky-950 px-6 py-3 text-sm font-black text-yellow-300 shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Explore episodes
            </NuxtLink>
          </div>
        </div>

        <div class="relative">
          <div class="flex flex-wrap items-end justify-center gap-3">
            <figure
              v-for="(member, index) in family"
              :key="member.id"
              class="w-24 rounded-3xl border-4 border-white bg-linear-to-b from-sky-200 to-yellow-100 p-2 shadow-xl transition duration-300 hover:-translate-y-2 hover:rotate-0 sm:w-28"
              :class="
                index % 2 === 0
                  ? '-rotate-3'
                  : 'rotate-3 translate-y-3'
              "
            >
              <NuxtImg
                provider="none"
                :src="getPortrait(member.id)"
                :alt="member.name"
                width="180"
                height="180"
                loading="lazy"
                decoding="async"
                class="h-24 w-full object-contain drop-shadow-lg sm:h-28"
              />
              <figcaption
                class="truncate pt-1 text-center text-[0.65rem] font-black uppercase tracking-wide text-sky-900"
              >
                {{ member.name.split(" ")[0] }}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-10" aria-labelledby="explore-heading">
      <h2
        id="explore-heading"
        class="text-xs font-black uppercase tracking-[0.2em] text-sky-700"
      >
        Explore
      </h2>
      <ul class="mt-4 grid gap-5 sm:grid-cols-3">
        <li v-for="section in sections" :key="section.to">
          <NuxtLink
            :to="section.to"
            class="group flex h-full flex-col rounded-3xl border-4 border-white bg-white/80 p-6 shadow-lg ring-1 ring-sky-900/10 transition hover:-translate-y-1 hover:bg-white hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <span class="text-3xl" aria-hidden="true">{{ section.emoji }}</span>
            <h3 class="mt-3 text-xl font-black text-sky-950">
              {{ section.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-sky-800/80">
              {{ section.description }}
            </p>
            <span
              class="mt-4 inline-flex items-center gap-1 text-sm font-black text-sky-600 transition group-hover:gap-2"
            >
              Explore
              <span aria-hidden="true">&rarr;</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
