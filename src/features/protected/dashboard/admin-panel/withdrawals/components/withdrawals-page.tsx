import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getWithdrawals } from "../services/withdrawals-admin.service";
import {
  buildWithdrawalsHref,
  parseWithdrawalsSearchParams,
  type RawSearchParams,
} from "../utils/withdrawals-search-params";

import { WithdrawalsTable } from "./withdrawals-table";
import { WithdrawalsToolbar } from "./withdrawals-toolbar";

type WithdrawalsPageProps = {
  searchParams: RawSearchParams;
};

export async function WithdrawalsPage({ searchParams }: WithdrawalsPageProps) {
  const { page } = parseWithdrawalsSearchParams(searchParams);
  const result = await getWithdrawals({ page });

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <WithdrawalsToolbar />

      {/* key remounts the table on page change so its local state resets */}
      <WithdrawalsTable key={result.page} withdrawals={result.items} />

      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={buildWithdrawalsHref}
        className="border-t border-gray-200 px-6 py-4"
      />
    </section>
  );
}