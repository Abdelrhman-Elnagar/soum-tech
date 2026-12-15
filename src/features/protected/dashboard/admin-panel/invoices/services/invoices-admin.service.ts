import { invoicesMock } from "../data/invoices.mock";

import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type { Invoice, InvoiceExportFormat } from "../types/invoice.types";
import type { InvoicesQuery } from "../utils/invoices-search-params";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

/* ---------- Reads ---------- */

export async function getInvoices({
  page,
  q,
}: InvoicesQuery): Promise<PaginatedResult<Invoice>> {
  const term = q.trim().toLowerCase();

  const filtered = term
    ? invoicesMock.filter((invoice) =>
        invoice.number.toLowerCase().includes(term),
      )
    : invoicesMock;

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: filtered.length,
  };
}

/* ---------- Writes ---------- */

export async function payInvoice(
  id: string,
): Promise<{ success: boolean; paidAt: string }> {
  console.log("Pay invoice:", { id });
  return { success: true, paidAt: new Date().toISOString() };
}

export async function exportInvoices(
  format: InvoiceExportFormat,
  filters: { q: string },
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export invoices:", { format, filters });
}