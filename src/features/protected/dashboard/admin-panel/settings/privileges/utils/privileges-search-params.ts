export const PRIVILEGES_BASE_PATH = "/admin-portal/settings/privileges";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parsePrivilegesSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildPrivilegesHref(page = 1) {
  return page > 1
    ? `${PRIVILEGES_BASE_PATH}?page=${page}`
    : PRIVILEGES_BASE_PATH;
}
