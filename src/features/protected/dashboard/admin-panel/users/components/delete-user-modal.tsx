"use client";

import { getUserDisplayName } from "../utils/user-format";

import { UserModalActions, UserModalShell } from "./user-modal-shell";

import type { User } from "../types/users.types";

type DeleteUserModalProps = {
  user: User;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function DeleteUserModal({
  user,
  isLoading,
  onConfirm,
  onCancel,
}: DeleteUserModalProps) {
  return (
    <UserModalShell
      titleId="delete-user-title"
      title="تأكيد حذف المستخدم"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <p className="mt-8 text-center text-sm text-gray-500">
        هل تريد حذف المستخدم نهائيًا؟
      </p>

      <p className="mt-4 text-center text-2xl font-bold leading-snug text-brand-navy">
        {getUserDisplayName(user)}
      </p>

      <UserModalActions
        confirmLabel="تأكيد الحذف"
        loadingLabel="جاري الحذف..."
        isLoading={isLoading}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </UserModalShell>
  );
}