import type { UsersFilters } from "../types/users.types";

export const USERS_BASE_PATH = "/admin-portal/users";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type UsersQuery = {
  page: number;
  filters: UsersFilters;
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const isIsoDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

export function parseUsersSearchParams(raw: RawSearchParams): UsersQuery {
  const page = Number.parseInt(first(raw.page) ?? "1", 10);
  const from = (first(raw.from) ?? "").trim();
  const to = (first(raw.to) ?? "").trim();

  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    filters: {
      from: isIsoDate(from) ? from : "",
      to: isIsoDate(to) ? to : "",
    },
  };
}

export function buildUsersHref({
  page = 1,
  filters,
}: {
  page?: number;
  filters?: Partial<UsersFilters>;
} = {}) {
  const params = new URLSearchParams();

  if (page > 1) params.set("page", String(page));

  (["from", "to"] as const).forEach((key) => {
    const value = filters?.[key];
    if (value) params.set(key, value);
  });

  const search = params.toString();
  return search ? `${USERS_BASE_PATH}?${search}` : USERS_BASE_PATH;
}