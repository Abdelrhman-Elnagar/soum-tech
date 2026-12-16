import { bidsMock } from "../data/bids.mock";

import type { ExportFormat } from "../../../shared/types/export.types";
import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type { Bid } from "../types/bid.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

export async function getBids({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<Bid>> {
  const pageCount = Math.max(1, Math.ceil(bidsMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: bidsMock.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: bidsMock.length,
  };
}

export async function exportBids(format: ExportFormat): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export bids:", { format });
}