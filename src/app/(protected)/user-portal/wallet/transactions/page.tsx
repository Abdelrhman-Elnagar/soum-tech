import { TransactionsPage } from "@/app/(protected)/user-portal/user-panel/wallet/components/transactions-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <TransactionsPage page={Number((await searchParams).page) || 1} />;
}
