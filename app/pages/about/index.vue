<script setup lang="ts">
const features = [
  "Browse a growing database of character profiles.",
  "Explore episodes with synopses and air dates.",
  "Discover the quotes that made Springfield famous.",
  "Responsive, accessible and built with Nuxt 4.",
] as const;

useSeoMeta({
  title: "About · D'ohNuxt",
  description:
    "Learn what D'ohNuxt is, where its data comes from and how it is built.",
});
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
    <PageHeader
      eyebrow="The story"
      title="About D'ohNuxt"
      subtitle="A small fan project celebrating the most famous family in Springfield."
    />

    <section
      class="mt-8 overflow-hidden rounded-[2rem] border-4 border-white bg-white/80 p-6 shadow-2xl ring-1 ring-sky-900/10 sm:p-10"
    >
      <div class="space-y-8">
        <div>
          <h2 class="text-2xl font-black text-sky-950">Our mission</h2>
          <p class="mt-3 leading-relaxed text-sky-900/80">
            At D'ohNuxt our mission is to celebrate the iconic world of The
            Simpsons by giving fans easy access to information about their
            favourite characters, episodes and quotes &mdash; in a fast, clean
            and enjoyable interface.
          </p>
        </div>

        <div>
          <h2 class="text-2xl font-black text-sky-950">Our vision</h2>
          <p class="mt-3 leading-relaxed text-sky-900/80">
            We want to be a friendly go-to resource for everything Simpsons: a
            place where fans can explore, learn and keep enjoying this beloved
            show.
          </p>
        </div>

        <div>
          <h2 class="text-2xl font-black text-sky-950">What you can do</h2>
          <ul class="mt-4 grid gap-3 sm:grid-cols-2">
            <li
              v-for="feature in features"
              :key="feature"
              class="flex items-start gap-3 rounded-2xl bg-sky-50 p-4 ring-1 ring-sky-600/10"
            >
              <span
                class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-yellow-300 text-xs font-black text-sky-950"
                aria-hidden="true"
              >
                ✓
              </span>
              <span class="text-sm font-medium text-sky-900">{{ feature }}</span>
            </li>
          </ul>
        </div>

        <div
          class="rounded-2xl border-2 border-yellow-300 bg-yellow-50 p-5 ring-1 ring-amber-500/10"
        >
          <h2 class="text-lg font-black text-amber-950">Data &amp; disclaimer</h2>
          <p class="mt-2 text-sm leading-relaxed text-amber-900/80">
            All character and episode data is provided by
            <a
              href="https://thesimpsonsapi.com"
              target="_blank"
              rel="noopener noreferrer"
              class="font-bold underline underline-offset-2 hover:text-amber-700"
            >
              The Simpsons API </a
            >. D'ohNuxt is an unofficial fan project and is not affiliated
            with, endorsed by or connected to FOX, Disney or the creators of The
            Simpsons.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
