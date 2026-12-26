"use client";

import {
  DashboardModal,
  DashboardModalActions,
} from "../../../shared/components/dashboard-modal";

export function DeleteConfirmModal({
  title,
  message,
  isLoading,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <DashboardModal titleId="company-delete-title" title={title} isLoading={isLoading} onCancel={onCancel}>
      <p className="mt-10 text-center text-lg font-bold leading-8 text-brand-navy">{message}</p>
      <DashboardModalActions confirmLabel="حذف" loadingLabel="جاري الحذف..." isLoading={isLoading}
        onConfirm={onConfirm} onCancel={onCancel} className="mt-10" />
    </DashboardModal>
  );
}
