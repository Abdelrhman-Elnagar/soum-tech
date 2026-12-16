export const WITHDRAWALS_BASE_PATH = "/admin-portal/withdrawals";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseWithdrawalsSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildWithdrawalsHref(page = 1) {
  return page > 1
    ? `${WITHDRAWALS_BASE_PATH}?page=${page}`
    : WITHDRAWALS_BASE_PATH;
}