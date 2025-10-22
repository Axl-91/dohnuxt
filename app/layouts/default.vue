<script setup lang="ts">
import NavBar from "~/components/NavBar.vue";
</script>

<template>
  <div
    class="flex flex-col h-full bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-600 border-2 border-b-amber-700"
  >
    <main class="flex-1">
      <NavBar />
      <slot />
    </main>
    <footer class="flex justify-center bg-yellow-600 shadow-xl text-white p-2">
      All rights reserved © 2025
    </footer>
  </div>
</template>
