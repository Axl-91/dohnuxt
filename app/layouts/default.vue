<script setup lang="ts">
import NavBar from "~/components/NavBar.vue";
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-linear-to-b from-sky-200 via-sky-100 to-yellow-100 text-slate-900"
  >
    <a
      href="#main-content"
      class="sr-only left-4 top-4 z-[100] rounded-full bg-sky-950 px-4 py-2 font-bold text-yellow-300 focus:not-sr-only focus:fixed"
    >
      Skip to content
    </a>

    <NavBar />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <footer class="border-t-4 border-sky-950/10 bg-sky-900 text-sky-100">
      <div
        class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-sm sm:flex-row sm:px-6 sm:text-left lg:px-8"
      >
        <p>D'ohNuxt &mdash; a fan-made Simpsons explorer.</p>
        <p class="text-xs text-sky-300">
          Data from
          <a
            href="https://thesimpsonsapi.com"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-yellow-300 underline-offset-2 hover:underline"
          >
            The Simpsons API </a
          >. Not affiliated with FOX.
        </p>
      </div>
    </footer>
  </div>
</template>
