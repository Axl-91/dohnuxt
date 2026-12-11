import type { PaginatedResponse } from "~/shared/types/character";

type Resource = "characters" | "episodes";

export type ApiFilterValue = string | number | null | undefined;
export type ApiFilters = Record<string, ApiFilterValue>;

/**
 * Fetches a paginated resource from the app's own cached API routes and keeps
 * the current page and filters in sync with the URL query string.
 *
 * The `filters` getter is reactive: when the values it reads from the route
 * change, the data is fetched again automatically.
 */
export function usePaginatedApi<T>(
  resource: Resource,
  filters: () => ApiFilters = () => ({}),
) {
  const route = useRoute();
  const router = useRouter();

  const page = computed(() => {
    const raw = Array.isArray(route.query.page)
      ? route.query.page[0]
      : route.query.page;
    const parsed = Number.parseInt(raw ?? "", 10);

    return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  });

  const activeFilters = computed<ApiFilters>(() => {
    const result: ApiFilters = {};

    for (const [key, value] of Object.entries(filters())) {
      if (value !== null && value !== undefined && value !== "") {
        result[key] = value;
      }
    }

    return result;
  });

  const requestQuery = computed(() => ({
    ...activeFilters.value,
    page: page.value,
  }));

  const { data, status, error, refresh } = useAsyncData(
    () => `${resource}-${JSON.stringify(requestQuery.value)}`,
    () =>
      $fetch<PaginatedResponse<T>>(`/api/${resource}`, {
        query: requestQuery.value,
      }),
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

  // If a filter leaves fewer pages than the current one, move back to the last
  // valid page instead of showing an empty list.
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
