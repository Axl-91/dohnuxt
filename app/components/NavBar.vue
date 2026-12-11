<script setup lang="ts">
const route = useRoute();

const links = [
  { to: "/", label: "Home" },
  { to: "/characters", label: "Characters" },
  { to: "/episodes", label: "Episodes" },
  { to: "/about", label: "About" },
] as const;

function isActive(to: string) {
  return to === "/"
    ? route.path === "/"
    : route.path === to || route.path.startsWith(`${to}/`);
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b-4 border-sky-950/20 bg-sky-500/95 shadow-lg backdrop-blur"
  >
    <nav
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:px-6 lg:px-8"
      aria-label="Main navigation"
    >
      <NuxtLink
        to="/"
        class="group flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300"
      >
        <span
          class="grid size-11 place-items-center rounded-full border-2 border-yellow-500/60 bg-yellow-300 text-2xl shadow-inner transition group-hover:-rotate-6"
          aria-hidden="true"
        >
          🍩
        </span>
        <span
          class="text-2xl font-black tracking-tight text-yellow-300 drop-shadow-[0_2px_0_rgba(8,47,73,0.9)]"
        >
          D'ohNuxt
        </span>
      </NuxtLink>

      <ul class="flex flex-wrap items-center justify-center gap-1">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="block rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            :class="
              isActive(link.to)
                ? 'bg-yellow-300 text-sky-950 shadow-inner'
                : 'text-white/90 hover:bg-white/15 hover:text-white'
            "
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
