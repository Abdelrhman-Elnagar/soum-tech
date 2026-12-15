import { CompaniesPage } from "@/features/protected/dashboard/admin-panel/companies/components/companies-list/companies-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/companies/utils/companies-search-params";

type AdminCompaniesRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminCompaniesRoute({
  searchParams,
}: AdminCompaniesRouteProps) {
  return <CompaniesPage searchParams={await searchParams} />;
}