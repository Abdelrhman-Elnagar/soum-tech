import { WithdrawalsPage } from "@/features/protected/dashboard/user-panel/wallet/components/withdrawals-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <WithdrawalsPage page={Number((await searchParams).page) || 1} />;
}
