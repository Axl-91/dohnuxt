<script setup lang="ts">
import NavBar from "~/components/NavBar.vue";
</script>

<template>
  <div
    class="flex flex-col min-h-screen bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-600"
  >
    <main class="flex-1">
      <NavBar />
      <slot />
    </main>
    <footer class="flex justify-center bg-amber-600 text-white border-2 border-amber-700">
      All rights reserved © 2025
    </footer>
  </div>
</template>

