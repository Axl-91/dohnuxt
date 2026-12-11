<script setup lang="ts">
defineProps<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
}>();
</script>

<template>
  <header class="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
    <p
      v-if="eyebrow"
      class="text-xs font-black uppercase tracking-[0.2em] text-sky-700"
    >
      {{ eyebrow }}
    </p>
    <div
      class="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <h1
          class="text-4xl font-black tracking-tight text-sky-950 sm:text-5xl"
        >
          {{ title }}
        </h1>
        <p
          v-if="subtitle"
          class="mt-3 max-w-2xl text-base leading-relaxed text-sky-900/80 sm:text-lg"
        >
          {{ subtitle }}
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-3">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>
