import { usersMock } from "../data/users.mock";

import type { ExportFormat } from "../../../shared/types/export.types";
import type { PaginatedResult } from "../../../shared/types/pagination.types";
import type {
  SendMessageInput,
  User,
  UserFormValues,
  UsersFilters,
  WithdrawBalanceInput,
} from "../types/users.types";
import type { UsersQuery } from "../utils/users-search-params";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };

/* ---------- Reads ---------- */

export async function getUsers({
  page,
  filters,
}: UsersQuery): Promise<PaginatedResult<User>> {
  // The period filters by registration date (ISO dates compare as strings).
  const filtered = usersMock.filter(
    (user) =>
      (!filters.from || user.registeredAt >= filters.from) &&
      (!filters.to || user.registeredAt <= filters.to),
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

/* ---------- Writes ---------- */

export async function updateUser(
  id: string,
  values: UserFormValues,
): Promise<MutationResponse> {
  console.log("Update user:", { id, values });
  return { success: true };
}

export async function deleteUser(id: string): Promise<MutationResponse> {
  console.log("Delete user:", { id });
  return { success: true };
}

export async function withdrawUserBalance(
  input: WithdrawBalanceInput,
): Promise<MutationResponse> {
  // TODO: send as multipart/form-data to the real endpoint
  console.log("Withdraw balance:", {
    ...input,
    ibanFile: input.ibanFile.name,
  });
  return { success: true };
}

export async function sendMessage(
  input: SendMessageInput,
): Promise<MutationResponse> {
  // One endpoint per channel on the real API (sms / email / notification).
  console.log("Send message:", input);
  return { success: true };
}

/* ---------- Exports ---------- */

export async function exportUsers(
  format: ExportFormat,
  filters: UsersFilters,
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export users:", { format, filters });
}