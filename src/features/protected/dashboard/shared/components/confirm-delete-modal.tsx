"use client";

import { DashboardModalActions, DashboardModalShell } from "./dashboard-modal";

type ConfirmDeleteModalProps = {
  title: string;
  message: string;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** "Are you sure?" dialog used before deleting a row. */
export function ConfirmDeleteModal({
  title,
  message,
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  return (
    <DashboardModalShell
      titleId="confirm-delete-title"
      title={title}
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <p className="mt-14 text-center text-2xl font-bold leading-snug text-brand-navy">
        {message}
      </p>

      <DashboardModalActions
        confirmLabel="حذف"
        loadingLabel="جاري الحذف..."
        isLoading={isLoading}
        onConfirm={onConfirm}
        onCancel={onCancel}
        className="mt-14"
      />
    </DashboardModalShell>
  );
}
