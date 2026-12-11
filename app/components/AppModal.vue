<script setup lang="ts">
const props = defineProps<{
  open: boolean;
  label: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const dialog = ref<HTMLDialogElement | null>(null);
let previousBodyOverflow = "";

function lockScroll() {
  if (!import.meta.client) {
    return;
  }

  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
}

function unlockScroll() {
  if (!import.meta.client) {
    return;
  }

  document.body.style.overflow = previousBodyOverflow;
}

function close() {
  emit("close");
}

function onBackdropClick(event: MouseEvent) {
  const element = dialog.value;

  if (!element) {
    return;
  }

  const rect = element.getBoundingClientRect();
  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedOutside) {
    close();
  }
}

function onDialogClose() {
  unlockScroll();

  if (props.open) {
    close();
  }
}

watch(
  () => props.open,
  (open) => {
    const element = dialog.value;

    if (!element) {
      return;
    }

    if (open && !element.open) {
      element.showModal();
      lockScroll();
    } else if (!open && element.open) {
      element.close();
    }
  },
  { flush: "post" },
);

onMounted(() => {
  if (props.open && dialog.value && !dialog.value.open) {
    dialog.value.showModal();
    lockScroll();
  }
});

onBeforeUnmount(() => {
  if (dialog.value?.open) {
    dialog.value.close();
  }

  unlockScroll();
});
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="app-modal m-auto max-h-[90vh] w-[min(94vw,60rem)] overflow-y-auto overscroll-contain rounded-[2rem] border-4 border-white bg-white p-0 text-slate-900 shadow-2xl"
      :aria-label="label"
      @click="onBackdropClick"
      @close="onDialogClose"
    >
      <div class="relative p-6 sm:p-8">
        <button
          type="button"
          class="absolute right-4 top-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full border-2 border-sky-950/10 bg-white text-sky-950 shadow-sm transition hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          aria-label="Close dialog"
          autofocus
          @click="close"
        >
          <svg
            class="size-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
            />
          </svg>
        </button>

        <slot />
      </div>
    </dialog>
  </Teleport>
</template>
