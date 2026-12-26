export const CURRENT_BIDS_PATH = "/user-portal/current-bids";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseCurrentBidsSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export const buildCurrentBidsHref = (page = 1) =>
  page > 1 ? `${CURRENT_BIDS_PATH}?page=${page}` : CURRENT_BIDS_PATH;
