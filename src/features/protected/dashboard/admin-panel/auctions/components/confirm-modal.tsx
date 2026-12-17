"use client";

import {
  DashboardModal,
  DashboardModalActions,
} from "@/features/protected/dashboard/admin-panel/auctions/shared/components/dashboard-modal";

type ConfirmModalProps = {
  title: string;
  message: string;
  confirmLabel: string;
  loadingLabel: string;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Title + one big navy sentence + confirm / cancel (delete, cancel Infath ...). */
export function ConfirmModal({
  title,
  message,
  confirmLabel,
  loadingLabel,
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <DashboardModal
      titleId="confirm-modal-title"
      title={title}
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <p className="mt-14 text-center text-2xl font-bold leading-snug text-brand-navy">
        {message}
      </p>

      <DashboardModalActions
        confirmLabel={confirmLabel}
        loadingLabel={loadingLabel}
        isLoading={isLoading}
        onConfirm={onConfirm}
        onCancel={onCancel}
        className="mt-14"
      />
    </DashboardModal>
  );
}
