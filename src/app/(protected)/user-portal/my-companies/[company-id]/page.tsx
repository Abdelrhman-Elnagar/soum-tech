import { CompanyDetailsPage } from "@/features/protected/dashboard/user-panel/my-companies/components/company-details-page";

import type { RawSearchParams } from "@/features/protected/dashboard/user-panel/my-companies/utils/companies-search-params";

export default async function CompanyDetailsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ "company-id": string }>;
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <CompanyDetailsPage companyId={(await params)["company-id"]} searchParams={await searchParams} />
  );
}
