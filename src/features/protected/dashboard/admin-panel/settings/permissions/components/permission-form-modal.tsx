"use client";

import { useState } from "react";

import {
  DashboardModalActions,
  DashboardModalShell,
} from "../../shared/components/dashboard-modal";
import { LookupNameFields } from "../../shared/components/lookup-name-fields";

import type { Permission, PermissionFormValues } from "../types/permission.types";

type PermissionFormModalProps = {
  /** Pass it to edit; leave it out to add a new permission. */
  permission?: Permission;
  isLoading: boolean;
  /** false while a modal opened on top of this one is showing */
  closeOnEscape?: boolean;
  onConfirm: (values: PermissionFormValues) => void;
  onCancel: () => void;
};

/**
 * Add / edit form. Mount it only while open (keyed by the permission id) so
 * every opening starts from the saved values. The privilege form reuses it
 * for "اضافة صلاحية جديدة".
 */
export function PermissionFormModal({
  permission,
  isLoading,
  closeOnEscape,
  onConfirm,
  onCancel,
}: PermissionFormModalProps) {
  const isEdit = Boolean(permission);

  const [values, setValues] = useState<PermissionFormValues>({
    nameAr: permission?.nameAr ?? "",
    nameEn: permission?.nameEn ?? "",
  });

  const isValid = values.nameAr.trim() !== "" && values.nameEn.trim() !== "";

  return (
    <DashboardModalShell
      titleId="permission-form-title"
      title={isEdit ? "تعديل الصلاحية" : "اضافة صلاحية"}
      isLoading={isLoading}
      closeOnEscape={closeOnEscape}
      onCancel={onCancel}
    >
      <div className="mt-10 space-y-6">
        <LookupNameFields
          idPrefix="permission-form"
          nameAr={values.nameAr}
          nameEn={values.nameEn}
          onChange={(field, value) => {
          setValues((prev: PermissionFormValues) => ({
            ...prev,
            [field]: value,
          }));
        }}
        />
      </div>

      <DashboardModalActions
        confirmLabel={isEdit ? "تعديل" : "اضافة"}
        loadingLabel="جاري الحفظ..."
        isLoading={isLoading}
        confirmDisabled={!isValid}
        onConfirm={() =>
          onConfirm({
            nameAr: values.nameAr.trim(),
            nameEn: values.nameEn.trim(),
          })
        }
        onCancel={onCancel}
        className="mt-16"
      />
    </DashboardModalShell>
  );
}
