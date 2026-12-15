import { DashboardPagination } from "../../../shared/components/dashboard-pagination";
import { getInvoices } from "../services/invoices-admin.service";
import {
  buildInvoicesHref,
  parseInvoicesSearchParams,
  type RawSearchParams,
} from "../utils/invoices-search-params";

import { InvoicesTable } from "./invoices-table";
import { InvoicesToolbar } from "./invoices-toolbar";

type InvoicesPageProps = {
  searchParams: RawSearchParams;
};

export async function InvoicesPage({ searchParams }: InvoicesPageProps) {
  const query = parseInvoicesSearchParams(searchParams);
  const result = await getInvoices(query);

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <InvoicesToolbar query={query.q} />

      {/* key remounts the table when the page / search changes so its local state resets */}
      <InvoicesTable key={`${result.page}-${query.q}`} invoices={result.items} />

      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={(page) => buildInvoicesHref({ page, q: query.q })}
        className="border-t border-gray-200 px-6 py-4"
      />
    </section>
  );
}