export const PERMISSIONS_BASE_PATH = "/admin-portal/settings/permissions";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parsePermissionsSearchParams(raw: RawSearchParams) {
  const value = Array.isArray(raw.page) ? raw.page[0] : raw.page;
  const page = Number.parseInt(value ?? "1", 10);

  return { page: Number.isFinite(page) && page > 0 ? page : 1 };
}

export function buildPermissionsHref(page = 1) {
  return page > 1
    ? `${PERMISSIONS_BASE_PATH}?page=${page}`
    : PERMISSIONS_BASE_PATH;
}
