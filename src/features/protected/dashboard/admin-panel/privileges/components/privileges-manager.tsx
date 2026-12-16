"use client";

import { useState, type ReactNode } from "react";

import { ConfirmDeleteModal } from "../../../shared/components/confirm-delete-modal";
import { LookupTable } from "../../../shared/components/lookup-table";
import { LookupToolbar } from "../../../shared/components/lookup-toolbar";
import {
  createPrivilege,
  deletePrivilege,
  exportPrivileges,
  updatePrivilege,
} from "../services/privileges-admin.service";

import { PrivilegeFormModal } from "./privilege-form-modal";

import type { Permission } from "../../permissions/types/permission.types";
import type { Privilege, PrivilegeFormValues } from "../types/privilege.types";

type PrivilegesManagerProps = {
  privileges: Privilege[];
  /** every permission, for the form's dropdown */
  permissions: Permission[];
  total: number;
  /** the server-rendered pagination */
  children: ReactNode;
};

/**
 * Owns the rows, the dropdown options and which modal is open. The parent
 * gives it a `key` (the page number), so local edits reset when the list changes.
 */
export function PrivilegesManager({
  privileges,
  permissions,
  total,
  children,
}: PrivilegesManagerProps) {
  const [rows, setRows] = useState(privileges);
  const [totalCount, setTotalCount] = useState(total);
  const [permissionOptions, setPermissionOptions] = useState(permissions);

  const [isAdding, setIsAdding] = useState(false);
  const [editing, setEditing] = useState<Privilege | null>(null);
  const [deleting, setDeleting] = useState<Privilege | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Runs a request with the shared loading flag and closes the modal on success.
  const submit = async (
    request: () => Promise<{ success: boolean }>,
    onSuccess: () => void,
  ) => {
    setIsSubmitting(true);
    try {
      const response = await request();
      if (response.success) onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  // A permission created from inside the form joins the dropdown options.
  const handlePermissionCreated = (permission: Permission) =>
    setPermissionOptions((prev) => [permission, ...prev]);

  const handleCreate = async (values: PrivilegeFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await createPrivilege(values);

      if (response.success) {
        // TODO: with the real API, refetch (router.refresh) instead of patching locally
        setRows((prev) => [response.privilege, ...prev]);
        setTotalCount((prev) => prev + 1);
        setIsAdding(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (values: PrivilegeFormValues) => {
    if (!editing) return;
    const { id } = editing;

    return submit(
      () => updatePrivilege(id, values),
      () => {
        setRows((prev) =>
          prev.map((row) => (row.id === id ? { ...row, ...values } : row)),
        );
        setEditing(null);
      },
    );
  };

  const handleDelete = () => {
    if (!deleting) return;
    const { id } = deleting;

    return submit(
      () => deletePrivilege(id),
      () => {
        setRows((prev) => prev.filter((row) => row.id !== id));
        setTotalCount((prev) => Math.max(0, prev - 1));
        setDeleting(null);
      },
    );
  };

  return (
    <>
      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <LookupToolbar
          title="الامتيازات"
          total={totalCount}
          addLabel="اضافة امتياز"
          onAdd={() => setIsAdding(true)}
          onExport={(format) => exportPrivileges(format)}
        />

        <LookupTable
          items={rows}
          idHeader="رقم الامتياز"
          emptyMessage="لا توجد امتيازات حاليًا"
          editLabel="تعديل"
          deleteLabel="حذف"
          onEdit={setEditing}
          onDelete={setDeleting}
        />

        {children}
      </section>

      {/* Rendered only while open, so each opening starts with a clean state */}
      {isAdding && (
        <PrivilegeFormModal
          permissions={permissionOptions}
          isLoading={isSubmitting}
          onConfirm={handleCreate}
          onPermissionCreated={handlePermissionCreated}
          onCancel={() => setIsAdding(false)}
        />
      )}

      {editing && (
        <PrivilegeFormModal
          key={editing.id}
          privilege={editing}
          permissions={permissionOptions}
          isLoading={isSubmitting}
          onConfirm={handleEdit}
          onPermissionCreated={handlePermissionCreated}
          onCancel={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDeleteModal
          key={deleting.id}
          title="حذف الامتياز"
          message="هل انت متاكد من حذف الامتياز ؟"
          isLoading={isSubmitting}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  );
}
