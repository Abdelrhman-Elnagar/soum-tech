import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import {
  getFinancialSummary,
  getUsersFinancials,
} from "../services/financial-data-admin.service";
import {
  buildFinancialDataHref,
  parseFinancialDataSearchParams,
  type RawSearchParams,
} from "../utils/financial-data-search-params";

import { FinancialFilters } from "./financial-filters";
import { FinancialSummary } from "./financial-summary";
import { UsersFinancialTable } from "./users-financial-table";
import { UsersFinancialToolbar } from "./users-financial-toolbar";

type FinancialDataPageProps = {
  searchParams: RawSearchParams;
};

export async function FinancialDataPage({
  searchParams,
}: FinancialDataPageProps) {
  const query = parseFinancialDataSearchParams(searchParams);

  const [summary, users] = await Promise.all([
    getFinancialSummary(),
    getUsersFinancials(query),
  ]);

  return (
    <div className="space-y-6">
      {/* Banner + filters card (the card overlaps the bottom of the banner) */}
      <div>
        <FinancialSummary summary={summary} />
        <FinancialFilters filters={query.filters} />
      </div>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <UsersFinancialToolbar total={users.total} filters={query.filters} />

        <UsersFinancialTable users={users.items} />

        <DashboardPagination
          page={users.page}
          pageCount={users.pageCount}
          buildHref={(page) =>
            buildFinancialDataHref({ page, filters: query.filters })
          }
          className="border-t border-gray-200 px-6 py-4"
        />
      </section>
    </div>
  );
}