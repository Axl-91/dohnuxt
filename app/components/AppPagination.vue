<script setup lang="ts">
const props = defineProps<{
  page: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  "update:page": [page: number];
}>();

const pageItems = computed<(number | "gap")[]>(() => {
  const total = Math.max(1, props.totalPages);

  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const current = Math.min(Math.max(props.page, 1), total);
  let start = Math.max(2, current - 2);
  let end = Math.min(total - 1, current + 2);

  if (current <= 3) {
    start = 2;
    end = Math.min(total - 1, 5);
  } else if (current >= total - 2) {
    start = Math.max(2, total - 4);
    end = total - 1;
  }

  const items: (number | "gap")[] = [1];

  if (start > 2) {
    items.push("gap");
  }

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (end < total - 1) {
    items.push("gap");
  }

  items.push(total);

  return items;
});

const isFirstPage = computed(() => props.page <= 1);
const isLastPage = computed(() => props.page >= props.totalPages);

function goTo(target: number) {
  if (target < 1 || target > props.totalPages || target === props.page) {
    return;
  }

  emit("update:page", target);
}
</script>

<template>
  <nav
    v-if="totalPages > 1"
    class="flex flex-col items-center gap-3"
    aria-label="Pagination"
  >
    <div class="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        class="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border-2 border-sky-950/15 bg-white px-4 text-sm font-black text-sky-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-white"
        :disabled="isFirstPage"
        aria-label="Previous page"
        @click="goTo(page - 1)"
      >
        <svg
          class="size-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M12.79 5.23a.75.75 0 0 1-.02 1.06L8.832 10l3.938 3.71a.75.75 0 1 1-1.04 1.08l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 0 1 1.06.02Z"
            clip-rule="evenodd"
          />
        </svg>
        Prev
      </button>

      <template v-for="(item, index) in pageItems" :key="`${item}-${index}`">
        <span
          v-if="item === 'gap'"
          class="inline-flex size-10 items-center justify-center text-lg font-black text-sky-900/60"
          aria-hidden="true"
        >
          &hellip;
        </span>
        <button
          v-else
          type="button"
          class="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border-2 text-sm font-black shadow-sm transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          :class="
            item === page
              ? 'border-sky-950 bg-sky-950 text-yellow-300 shadow-inner'
              : 'border-sky-950/15 bg-white text-sky-950 hover:bg-yellow-200'
          "
          :aria-current="item === page ? 'page' : undefined"
          :aria-label="`Page ${item}`"
          @click="goTo(item)"
        >
          {{ item }}
        </button>
      </template>

      <button
        type="button"
        class="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border-2 border-sky-950/15 bg-white px-4 text-sm font-black text-sky-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-white"
        :disabled="isLastPage"
        aria-label="Next page"
        @click="goTo(page + 1)"
      >
        Next
        <svg
          class="size-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M7.21 14.77a.75.75 0 0 1.02-1.06L11.168 10 8.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>

    <p class="text-sm font-semibold text-sky-900/70">
      Page {{ page }} of {{ totalPages }}
    </p>
  </nav>
</template>
