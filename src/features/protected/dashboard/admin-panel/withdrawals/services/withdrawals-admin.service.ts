import { withdrawalsMock } from "../data/withdrawals.mock";

import type { ExportFormat } from "../../../shared/types/export.types";
import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type { Withdrawal } from "../types/withdrawal.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };

/* ---------- Reads ---------- */

export async function getWithdrawals({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<Withdrawal>> {
  const pageCount = Math.max(1, Math.ceil(withdrawalsMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: withdrawalsMock.slice(
      (current - 1) * PAGE_SIZE,
      current * PAGE_SIZE,
    ),
    page: current,
    pageCount,
    total: withdrawalsMock.length,
  };
}

/* ---------- Writes ---------- */

export async function approveWithdrawal(
  id: string,
  transferReceipt: File,
): Promise<MutationResponse> {
  // TODO: send as multipart/form-data to the real endpoint
  console.log("Approve withdrawal:", { id, receipt: transferReceipt.name });
  return { success: true };
}

export async function rejectWithdrawal(id: string): Promise<MutationResponse> {
  console.log("Reject withdrawal:", { id });
  return { success: true };
}

export async function exportWithdrawals(format: ExportFormat): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export withdrawals:", { format });
}