"use client";

import { useState, type ReactNode } from "react";

import { ConfirmDeleteModal } from "../../../shared/components/confirm-delete-modal";
import { LookupTable } from "../../../shared/components/lookup-table";
import { LookupToolbar } from "../../../shared/components/lookup-toolbar";
import {
  createPermission,
  deletePermission,
  exportPermissions,
  updatePermission,
} from "../services/permissions-admin.service";

import { PermissionFormModal } from "./permission-form-modal";

import type { Permission, PermissionFormValues } from "../types/permission.types";

type PermissionsManagerProps = {
  permissions: Permission[];
  total: number;
  /** the server-rendered pagination */
  children: ReactNode;
};

/**
 * Owns the rows and which modal is open. The parent gives it a `key` (the
 * page number), so the local edits reset when the list changes.
 */
export function PermissionsManager({
  permissions,
  total,
  children,
}: PermissionsManagerProps) {
  const [rows, setRows] = useState(permissions);
  const [totalCount, setTotalCount] = useState(total);

  const [isAdding, setIsAdding] = useState(false);
  const [editing, setEditing] = useState<Permission | null>(null);
  const [deleting, setDeleting] = useState<Permission | null>(null);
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

  const handleCreate = async (values: PermissionFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await createPermission(values);

      if (response.success) {
        // TODO: with the real API, refetch (router.refresh) instead of patching locally
        setRows((prev) => [response.permission, ...prev]);
        setTotalCount((prev) => prev + 1);
        setIsAdding(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (values: PermissionFormValues) => {
    if (!editing) return;
    const { id } = editing;

    return submit(
      () => updatePermission(id, values),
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
      () => deletePermission(id),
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
          title="الصلاحيات"
          total={totalCount}
          addLabel="اضافة صلاحية"
          onAdd={() => setIsAdding(true)}
          onExport={(format) => exportPermissions(format)}
        />

        <LookupTable
          items={rows}
          idHeader="رقم الصلاحية"
          emptyMessage="لا توجد صلاحيات حاليًا"
          editLabel="تعديل"
          deleteLabel="حذف"
          onEdit={setEditing}
          onDelete={setDeleting}
        />

        {children}
      </section>

      {/* Rendered only while open, so each opening starts with a clean state */}
      {isAdding && (
        <PermissionFormModal
          isLoading={isSubmitting}
          onConfirm={handleCreate}
          onCancel={() => setIsAdding(false)}
        />
      )}

      {editing && (
        <PermissionFormModal
          key={editing.id}
          permission={editing}
          isLoading={isSubmitting}
          onConfirm={handleEdit}
          onCancel={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDeleteModal
          key={deleting.id}
          title="حذف الصلاحية"
          message="هل انت متاكد من حذف الصلاحية ؟"
          isLoading={isSubmitting}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  );
}
