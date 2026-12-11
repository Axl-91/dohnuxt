export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const parsedPage = Number.parseInt(String(query.page ?? "1"), 10);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const parsedSeason = Number.parseInt(String(query.season ?? ""), 10);
  const season =
    Number.isInteger(parsedSeason) && parsedSeason > 0
      ? parsedSeason
      : undefined;

  return getEpisodesPage({ page, season });
});
