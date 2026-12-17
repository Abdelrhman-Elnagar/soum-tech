export const AUCTIONS_BASE_PATH = "/admin-portal/auctions";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseAuctionsSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildAuctionsHref(page = 1) {
  return page > 1 ? `${AUCTIONS_BASE_PATH}?page=${page}` : AUCTIONS_BASE_PATH;
}
