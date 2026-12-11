<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{
  error: NuxtError;
}>();

function goHome() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <NuxtLayout>
    <div class="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
      <p class="text-7xl font-black text-sky-950/20">
        {{ error.statusCode || "Oops" }}
      </p>
      <h1 class="mt-4 text-4xl font-black text-sky-950">
        {{
          error.statusCode === 404
            ? "D'oh! This page doesn't exist."
            : "Something went wrong."
        }}
      </h1>
      <p class="mt-3 max-w-lg text-sky-900/80">
        {{
          error.statusCode === 404
            ? "The page you are looking for may have moved or never existed."
            : "An unexpected error occurred. Please try again in a moment."
        }}
      </p>
      <button
        type="button"
        class="mt-8 rounded-full border-2 border-sky-950/10 bg-yellow-300 px-6 py-3 text-sm font-black text-sky-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        @click="goHome"
      >
        Back to home
      </button>
    </div>
  </NuxtLayout>
</template>
