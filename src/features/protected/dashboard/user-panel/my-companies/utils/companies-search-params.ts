export const COMPANIES_PATH = "/user-portal/my-companies";

export type RawSearchParams = Record<string, string | string[] | undefined>;

const toPage = (value: string | string[] | undefined) => {
  const page = Number.parseInt((Array.isArray(value) ? value[0] : value) ?? "1", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
};

export function parseCompanySearchParams(raw: RawSearchParams) {
  return { membersPage: toPage(raw.membersPage), propertiesPage: toPage(raw.propertiesPage) };
}

export const buildCompanyHref = (id: string) => `${COMPANIES_PATH}/${id}`;

/** Each table keeps its own page, so paging one does not reset the other. */
export function buildCompanyPageHref(
  id: string,
  { membersPage, propertiesPage }: { membersPage: number; propertiesPage: number },
) {
  const params = new URLSearchParams();
  if (membersPage > 1) params.set("membersPage", String(membersPage));
  if (propertiesPage > 1) params.set("propertiesPage", String(propertiesPage));

  const query = params.toString();
  return query ? `${buildCompanyHref(id)}?${query}` : buildCompanyHref(id);
}
