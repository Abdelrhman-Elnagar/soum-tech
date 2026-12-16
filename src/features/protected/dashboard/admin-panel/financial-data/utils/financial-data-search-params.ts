import type { FinancialFilters } from "../types/financial-data.types";

export const FINANCIAL_DATA_BASE_PATH = "/admin-portal/financial-data";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type FinancialDataQuery = {
  page: number;
  filters: FinancialFilters;
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const isIsoDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

export function parseFinancialDataSearchParams(
  raw: RawSearchParams,
): FinancialDataQuery {
  const page = Number.parseInt(first(raw.page) ?? "1", 10);
  const from = (first(raw.from) ?? "").trim();
  const to = (first(raw.to) ?? "").trim();

  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    filters: {
      name: (first(raw.name) ?? "").trim(),
      email: (first(raw.email) ?? "").trim(),
      phone: (first(raw.phone) ?? "").trim(),
      from: isIsoDate(from) ? from : "",
      to: isIsoDate(to) ? to : "",
    },
  };
}

export function buildFinancialDataHref({
  page = 1,
  filters,
}: {
  page?: number;
  filters?: Partial<FinancialFilters>;
} = {}) {
  const params = new URLSearchParams();

  if (page > 1) params.set("page", String(page));

  (["name", "email", "phone", "from", "to"] as const).forEach((key) => {
    const value = filters?.[key];
    if (value) params.set(key, value);
  });

  const search = params.toString();
  return search
    ? `${FINANCIAL_DATA_BASE_PATH}?${search}`
    : FINANCIAL_DATA_BASE_PATH;
}