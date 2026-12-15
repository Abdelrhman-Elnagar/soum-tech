import { InvoicesPage } from "@/features/protected/dashboard/admin-panel/invoices/components/invoices-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/invoices/utils/invoices-search-params";

type AdminInvoicesRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminInvoicesRoute({
  searchParams,
}: AdminInvoicesRouteProps) {
  return <InvoicesPage searchParams={await searchParams} />;
}