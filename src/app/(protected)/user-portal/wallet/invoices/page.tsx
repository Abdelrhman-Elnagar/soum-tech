import { InvoicesPage } from "@/app/(protected)/user-portal/user-panel/wallet/components/invoices-page";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  const { page, q = "" } = await searchParams;
  return <InvoicesPage page={Number(page) || 1} query={q} />;
}
