"use client";

import { useState } from "react";

import {
  DashboardModal,
  DashboardModalActions,
} from "@/features/protected/dashboard/admin-panel/auctions/shared/components/dashboard-modal";

import { TextField } from "../form-fields";

type EditAuctionNameModalProps = {
  initialName: string;
  isLoading: boolean;
  onConfirm: (name: string) => void;
  onCancel: () => void;
};

/** Mount it only while open so the field starts from the current name. */
export function EditAuctionNameModal({
  initialName,
  isLoading,
  onConfirm,
  onCancel,
}: EditAuctionNameModalProps) {
  const [name, setName] = useState(initialName);
  const trimmed = name.trim();

  return (
    <DashboardModal
      titleId="edit-auction-name-title"
      title="تعديل اسم المزاد"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <div className="mt-8">
        <TextField
          id="auction-name"
          label="اسم المزاد"
          value={name}
          onChange={setName}
          placeholder="ادخل اسم المزاد"
        />
      </div>

      <DashboardModalActions
        confirmLabel="حفظ"
        loadingLabel="جاري الحفظ..."
        isLoading={isLoading}
        confirmDisabled={trimmed === "" || trimmed === initialName}
        onConfirm={() => onConfirm(trimmed)}
        onCancel={onCancel}
        className="mt-10"
      />
    </DashboardModal>
  );
}
