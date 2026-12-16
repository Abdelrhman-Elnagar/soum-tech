import { privilegesMock } from "../data/privileges.mock";

import type { ExportFormat } from "../../../../shared/types/export.types";
import type { PaginatedResult } from "../../../../shared/types/pagination.types";
import type { Privilege, PrivilegeFormValues } from "../types/privilege.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };
type CreatePrivilegeResponse =
  | { success: true; privilege: Privilege }
  | { success: false };

// Mock only: the real API returns the id of the created row.
let nextMockId = privilegesMock.length + 1;

/* ---------- Reads ---------- */

export async function getPrivileges({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<Privilege>> {
  const pageCount = Math.max(1, Math.ceil(privilegesMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: privilegesMock.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: privilegesMock.length,
  };
}

/* ---------- Writes ---------- */

export async function createPrivilege(
  values: PrivilegeFormValues,
): Promise<CreatePrivilegeResponse> {
  console.log("Create privilege:", values);
  return { success: true, privilege: { id: nextMockId++, ...values } };
}

export async function updatePrivilege(
  id: number,
  values: PrivilegeFormValues,
): Promise<MutationResponse> {
  console.log("Update privilege:", { id, values });
  return { success: true };
}

export async function deletePrivilege(id: number): Promise<MutationResponse> {
  console.log("Delete privilege:", { id });
  return { success: true };
}

/* ---------- Exports ---------- */

export async function exportPrivileges(format: ExportFormat): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export privileges:", { format });
}
