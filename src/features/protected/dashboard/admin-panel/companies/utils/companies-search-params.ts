import type { CompaniesFilters } from "../types/company.types";

export const COMPANIES_BASE_PATH = "/admin-portal/companies";

export type CompaniesTab = "companies" | "requests";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type CompaniesQuery = {
  tab: CompaniesTab;
  page: number;
  filters: CompaniesFilters;
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseCompaniesSearchParams(
  raw: RawSearchParams,
): CompaniesQuery {
  const page = Number.parseInt(first(raw.page) ?? "1", 10);

  return {
    tab: first(raw.tab) === "requests" ? "requests" : "companies",
    page: Number.isFinite(page) && page > 0 ? page : 1,
    filters: {
      name: (first(raw.name) ?? "").trim(),
      phone: (first(raw.phone) ?? "").trim(),
      email: (first(raw.email) ?? "").trim(),
      commercialRegister: (first(raw.cr) ?? "").trim(),
    },
  };
}

type HrefInput = {
  tab?: CompaniesTab;
  page?: number;
  filters?: Partial<CompaniesFilters>;
};

export function buildCompaniesHref({
  tab = "companies",
  page = 1,
  filters = {},
}: HrefInput = {}) {
  const params = new URLSearchParams({ tab });

  if (page > 1) params.set("page", String(page));
  if (filters.name) params.set("name", filters.name);
  if (filters.phone) params.set("phone", filters.phone);
  if (filters.email) params.set("email", filters.email);
  if (filters.commercialRegister) params.set("cr", filters.commercialRegister);

  return `${COMPANIES_BASE_PATH}?${params.toString()}`;
}

export function partnershipRequestHref(id: string) {
  return `${COMPANIES_BASE_PATH}/requests/${id}`;
}