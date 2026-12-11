export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const parsedPage = Number.parseInt(String(query.page ?? "1"), 10);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const name =
    typeof query.name === "string" ? query.name.slice(0, 100) : undefined;

  return getCharactersPage({ page, name });
});
