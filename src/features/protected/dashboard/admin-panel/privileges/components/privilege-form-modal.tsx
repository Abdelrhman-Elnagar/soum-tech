"use client";

import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  DashboardModalActions,
  DashboardModalShell,
  fieldInputClass,
  fieldLabelClass,
} from "../../../shared/components/dashboard-modal";
import { LookupNameFields } from "../../../shared/components/lookup-name-fields";
import { PermissionFormModal } from "../../permissions/components/permission-form-modal";
import { createPermission } from "../../permissions/services/permissions-admin.service";

import type {
  Permission,
  PermissionFormValues,
} from "../../permissions/types/permission.types";
import type { Privilege, PrivilegeFormValues } from "../types/privilege.types";

type PrivilegeFormModalProps = {
  /** Pass it to edit; leave it out to add a new privilege. */
  privilege?: Privilege;
  permissions: Permission[];
  isLoading: boolean;
  onConfirm: (values: PrivilegeFormValues) => void;
  /** lets the page add the new permission to its dropdown options */
  onPermissionCreated: (permission: Permission) => void;
  onCancel: () => void;
};

/**
 * Add / edit form. Mount it only while open (keyed by the privilege id) so
 * every opening starts from the saved values.
 */
export function PrivilegeFormModal({
  privilege,
  permissions,
  isLoading,
  onConfirm,
  onPermissionCreated,
  onCancel,
}: PrivilegeFormModalProps) {
  const isEdit = Boolean(privilege);

  const [names, setNames] = useState({
    nameAr: privilege?.nameAr ?? "",
    nameEn: privilege?.nameEn ?? "",
  });
  // The select works with strings; "" = nothing picked yet.
  const [permissionId, setPermissionId] = useState(
    privilege ? String(privilege.permissionId) : "",
  );

  const [isAddingPermission, setIsAddingPermission] = useState(false);
  const [isCreatingPermission, setIsCreatingPermission] = useState(false);

  const isValid =
    names.nameAr.trim() !== "" &&
    names.nameEn.trim() !== "" &&
    permissionId !== "";

  const handleCreatePermission = async (values: PermissionFormValues) => {
    setIsCreatingPermission(true);
    try {
      const response = await createPermission(values);

      if (response.success) {
        onPermissionCreated(response.permission);
        // the new permission is picked right away
        setPermissionId(String(response.permission.id));
        setIsAddingPermission(false);
      }
    } finally {
      setIsCreatingPermission(false);
    }
  };

  return (
    <>
      <DashboardModalShell
        titleId="privilege-form-title"
        title={isEdit ? "تعديل الامتياز" : "اضافة امتياز"}
        isLoading={isLoading}
        // Escape closes only the permission modal while it is open on top
        closeOnEscape={!isAddingPermission}
        onCancel={onCancel}
      >
        <div className="mt-10 space-y-6">
          <LookupNameFields
            idPrefix="privilege-form"
            nameAr={names.nameAr}
            nameEn={names.nameEn}
            onChange={(field, value) =>
              setNames((prev) => ({ ...prev, [field]: value }))
            }
          />

          <div>
            <label htmlFor="privilege-form-permission" className={fieldLabelClass}>
              الصلاحيات
            </label>

            <div className="relative mt-2">
              <select
                id="privilege-form-permission"
                value={permissionId}
                onChange={(event) => setPermissionId(event.target.value)}
                className={cn(
                  fieldInputClass,
                  "mt-0 appearance-none pe-12",
                  permissionId === "" && "text-gray-400",
                )}
              >
                <option value="" disabled>
                  اختر الصلاحية
                </option>

                {permissions.map((permission) => (
                  <option key={permission.id} value={permission.id}>
                    {permission.nameAr}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={20}
                aria-hidden="true"
                className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsAddingPermission(true)}
              className="mt-4 inline-flex h-12 items-center gap-2 rounded-lg border border-dashed border-[#EEA820] px-5 text-xs font-medium text-[#EEA820] transition-colors hover:bg-amber-50"
            >
              اضافة صلاحية جديدة
              <Plus size={16} />
            </button>
          </div>
        </div>

        <DashboardModalActions
          confirmLabel={isEdit ? "تعديل" : "اضافة"}
          loadingLabel="جاري الحفظ..."
          isLoading={isLoading}
          confirmDisabled={!isValid}
          onConfirm={() =>
            onConfirm({
              nameAr: names.nameAr.trim(),
              nameEn: names.nameEn.trim(),
              permissionId: Number(permissionId),
            })
          }
          onCancel={onCancel}
          className="mt-16"
        />
      </DashboardModalShell>

      {/* Sibling after the privilege modal, so it paints on top of it */}
      {isAddingPermission && (
        <PermissionFormModal
          isLoading={isCreatingPermission}
          onConfirm={handleCreatePermission}
          onCancel={() => setIsAddingPermission(false)}
        />
      )}
    </>
  );
}
