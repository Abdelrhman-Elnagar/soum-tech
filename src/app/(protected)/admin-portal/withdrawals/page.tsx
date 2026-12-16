import { WithdrawalsPage } from "@/features/protected/dashboard/admin-panel/withdrawals/components/withdrawals-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/withdrawals/utils/withdrawals-search-params";

type AdminWithdrawalsRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminWithdrawalsRoute({
  searchParams,
}: AdminWithdrawalsRouteProps) {
  return <WithdrawalsPage searchParams={await searchParams} />;
}