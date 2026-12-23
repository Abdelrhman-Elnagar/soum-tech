import { TransactionsPage } from "@/features/protected/dashboard/user-panel/wallet/components/transactions-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <TransactionsPage page={Number((await searchParams).page) || 1} />;
}
