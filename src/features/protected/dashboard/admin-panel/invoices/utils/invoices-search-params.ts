export const INVOICES_BASE_PATH = "/admin-portal/invoices";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type InvoicesQuery = {
  page: number;
  /** invoice number search term */
  q: string;
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseInvoicesSearchParams(raw: RawSearchParams): InvoicesQuery {
  const page = Number.parseInt(first(raw.page) ?? "1", 10);

  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    q: (first(raw.q) ?? "").trim(),
  };
}

export function buildInvoicesHref({
  page = 1,
  q = "",
}: Partial<InvoicesQuery> = {}) {
  const params = new URLSearchParams();

  if (page > 1) params.set("page", String(page));
  if (q) params.set("q", q);

  const search = params.toString();
  return search ? `${INVOICES_BASE_PATH}?${search}` : INVOICES_BASE_PATH;
}