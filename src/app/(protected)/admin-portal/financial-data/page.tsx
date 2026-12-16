import { FinancialDataPage } from "@/features/protected/dashboard/admin-panel/financial-data/components/financial-data-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/financial-data/utils/financial-data-search-params";

type AdminFinancialDataRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminFinancialDataRoute({
  searchParams,
}: AdminFinancialDataRouteProps) {
  return <FinancialDataPage searchParams={await searchParams} />;
}