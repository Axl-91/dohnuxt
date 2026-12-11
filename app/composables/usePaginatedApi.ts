import type { PaginatedResponse } from "~/shared/types/character";

type Resource = "characters" | "episodes";

/**
 * Fetches a paginated resource and keeps the current page in sync with the
 * `?page=` query parameter, so navigation, refreshes and sharing links work.
 */
export function usePaginatedApi<T>(resource: Resource) {
  const route = useRoute();
  const router = useRouter();
  const config = useRuntimeConfig();

  const page = computed(() => {
    const raw = Array.isArray(route.query.page)
      ? route.query.page[0]
      : route.query.page;
    const parsed = Number.parseInt(raw ?? "", 10);

    return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  });

  const { data, status, error, refresh } = useAsyncData(
    () => `${resource}-page-${page.value}`,
    () =>
      $fetch<PaginatedResponse<T>>(`${config.public.apiBase}/${resource}`, {
        query: { page: page.value },
      }),
    { watch: [page] },
  );

  const pageCount = computed(() => Math.max(1, data.value?.pages ?? 1));
  const total = computed(() => data.value?.count ?? 0);
  const items = computed<T[]>(() => data.value?.results ?? []);

  function setPage(target: number) {
    const nextPage = Math.min(Math.max(1, Math.trunc(target)), pageCount.value);

    if (nextPage === page.value) {
      return;
    }

    router.push({
      query: {
        ...route.query,
        page: nextPage === 1 ? undefined : String(nextPage),
      },
    });

    if (import.meta.client) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // If someone lands on a page higher than the available range, move them
  // back to the last valid page instead of showing an empty list.
  if (import.meta.client) {
    watch(
      () => data.value?.pages,
      (pages) => {
        if (pages && page.value > pages) {
          setPage(pages);
        }
      },
      { immediate: true },
    );
  }

  return {
    page,
    pageCount,
    total,
    items,
    status,
    error,
    refresh,
    setPage,
  };
}
