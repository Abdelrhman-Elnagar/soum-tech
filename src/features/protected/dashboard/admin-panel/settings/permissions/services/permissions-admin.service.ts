import { permissionsMock } from "../data/permissions.mock";

import type { ExportFormat } from "../../../../shared/types/export.types";
import type { PaginatedResult } from "../../../../shared/types/pagination.types";
import type {
  Permission,
  PermissionFormValues,
} from "../types/permission.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 10;

type MutationResponse = { success: boolean };
type CreatePermissionResponse =
  | { success: true; permission: Permission }
  | { success: false };

// Mock only: the real API returns the id of the created row.
let nextMockId = permissionsMock.length + 1;

/* ---------- Reads ---------- */

export async function getPermissions({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<Permission>> {
  const pageCount = Math.max(1, Math.ceil(permissionsMock.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: permissionsMock.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: permissionsMock.length,
  };
}

/** Every permission, unpaginated - feeds the dropdown of the privilege form. */
export async function getAllPermissions(): Promise<Permission[]> {
  return permissionsMock;
}

/* ---------- Writes ---------- */

export async function createPermission(
  values: PermissionFormValues,
): Promise<CreatePermissionResponse> {
  console.log("Create permission:", values);
  return { success: true, permission: { id: nextMockId++, ...values } };
}

export async function updatePermission(
  id: number,
  values: PermissionFormValues,
): Promise<MutationResponse> {
  console.log("Update permission:", { id, values });
  return { success: true };
}

export async function deletePermission(id: number): Promise<MutationResponse> {
  console.log("Delete permission:", { id });
  return { success: true };
}

/* ---------- Exports ---------- */

export async function exportPermissions(format: ExportFormat): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export permissions:", { format });
}
