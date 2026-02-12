<script setup lang="ts">
const route = useRoute();
</script>

<template>
  <nav
    class="sticky top-0 z-50 backdrop-blur-sm bg-yellow-400/20 shadow shadow-gray-400"
  >
    <div
      class="flex flex-wrap items-center justify-center md:justify-between h-15 md:flex-nowrap p-5"
    >
      <h1 class="text-2xl font-extrabold underline">D'ohNuxt</h1>
      <div class="text-blue-400 text-shadow-black font-black w-full md:w-auto">
        <ul class="flex text-lg font-semibold justify-around">
          <li
            :class="[
              'px-2 py-2',
              route.path === '/'
                ? 'text-yellow-800'
                : 'text-blue-700 hover:text-blue-400',
            ]"
          >
            <NuxtLink to="/">Home</NuxtLink>
          </li>

          <li
            :class="[
              'px-2 py-2',
              route.path === '/characters'
                ? 'text-yellow-800'
                : 'text-blue-700 hover:text-blue-400',
            ]"
          >
            <NuxtLink to="/characters">Characters</NuxtLink>
          </li>

          <li
            :class="[
              'px-2 py-2',
              route.path === '/episodes'
                ? 'text-yellow-800'
                : 'text-blue-700 hover:text-blue-400',
            ]"
          >
            <NuxtLink to="/episodes">Episodes</NuxtLink>
          </li>

          <li
            :class="[
              'px-2 py-2',
              route.path === '/about'
                ? 'text-yellow-800'
                : 'text-blue-700 hover:text-blue-400',
            ]"
          >
            <NuxtLink to="/about">About</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
