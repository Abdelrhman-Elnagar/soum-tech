export const BIDS_BASE_PATH = "/admin-portal/bids";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseBidsSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildBidsHref(page = 1) {
  return page > 1 ? `${BIDS_BASE_PATH}?page=${page}` : BIDS_BASE_PATH;
}