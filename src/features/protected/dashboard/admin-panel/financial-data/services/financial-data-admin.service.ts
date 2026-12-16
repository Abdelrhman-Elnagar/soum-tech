import {
  financialSummaryMock,
  userFinancialsMock,
} from "../data/financial-data.mock";

import type { ExportFormat } from "../../../shared/types/export.types";
import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type {
  FinancialFilters,
  FinancialSummary,
  UserFinancials,
} from "../types/financial-data.types";
import type { FinancialDataQuery } from "../utils/financial-data-search-params";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

/* ---------- Reads ---------- */

export async function getFinancialSummary(): Promise<FinancialSummary> {
  return financialSummaryMock;
}

export async function getUsersFinancials({
  page,
  filters,
}: FinancialDataQuery): Promise<PaginatedResult<UserFinancials>> {
  const matches = (value: string, term: string) =>
    !term || value.toLowerCase().includes(term.toLowerCase());

  // NOTE: the period (filters.from / filters.to) is not applied by the mock -
  // the real API should limit the amounts to that period.
  const filtered = userFinancialsMock.filter(
    (user) =>
      matches(user.accountName, filters.name) &&
      matches(user.email, filters.email) &&
      matches(user.phone, filters.phone),
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: filtered.length,
  };
}

/* ---------- Exports ---------- */

export async function exportFinancialData(
  format: ExportFormat,
  filters: FinancialFilters,
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export financial data:", { format, filters });
}

export async function exportUserFinancials(
  userId: string,
  format: ExportFormat,
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export user financials:", { userId, format });
}