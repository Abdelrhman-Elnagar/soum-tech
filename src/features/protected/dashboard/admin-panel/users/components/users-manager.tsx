"use client";

import { useState, type ReactNode } from "react";

import {
  deleteUser,
  sendMessage,
  updateUser,
  withdrawUserBalance,
} from "../services/users-admin.service";

import { BulkMessageActions } from "./bulk-message-actions";
import { DeleteUserModal } from "./delete-user-modal";
import { EditUserModal } from "./edit-user-modal";
import { MessageModal } from "./message-modal";
import { UsersTable } from "./users-table";
import { UsersToolbar } from "./users-toolbar";
import { WithdrawBalanceModal } from "./withdraw-balance-modal";

import type {
  MessageChannel,
  User,
  UserFormValues,
  UsersFilters,
  WithdrawBalanceInput,
} from "../types/users.types";

type UsersManagerProps = {
  users: User[];
  total: number;
  filters: UsersFilters;
  /** the server-rendered pagination */
  children: ReactNode;
};

/**
 * Owns what the page needs to share between the buttons, the table and the
 * modals: the selected rows and which modal is open. The parent gives it a
 * `key` (page + filters), so all of this resets when the list changes.
 */
export function UsersManager({
  users,
  total,
  filters,
  children,
}: UsersManagerProps) {
  const [rows, setRows] = useState(users);
  const [totalCount, setTotalCount] = useState(total);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set());

  const [messageChannel, setMessageChannel] = useState<MessageChannel | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [withdrawingUser, setWithdrawingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ---------- Selection ---------- */

  const toggleOne = (id: string) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const toggleAll = () =>
    setSelectedIds((prev) =>
      rows.every((row) => prev.has(row.id))
        ? new Set()
        : new Set(rows.map((row) => row.id)),
    );

  /* ---------- Mutations ---------- */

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

  const handleSendMessage = (values: { subject?: string; message: string }) => {
    if (!messageChannel) return;

    return submit(
      () =>
        sendMessage({
          channel: messageChannel,
          userIds: [...selectedIds],
          ...values,
        }),
      () => setMessageChannel(null),
    );
  };

  const handleEdit = (values: UserFormValues) => {
    if (!editingUser) return;
    const { id } = editingUser;

    return submit(
      () => updateUser(id, values),
      () => {
        setRows((prev) =>
          prev.map((row) => (row.id === id ? { ...row, ...values } : row)),
        );
        setEditingUser(null);
      },
    );
  };

  const handleWithdraw = (input: Omit<WithdrawBalanceInput, "userId">) => {
    if (!withdrawingUser) return;
    const { id } = withdrawingUser;

    return submit(
      () => withdrawUserBalance({ userId: id, ...input }),
      () => {
        setRows((prev) =>
          prev.map((row) =>
            row.id === id
              ? { ...row, balance: Math.max(0, row.balance - input.amount) }
              : row,
          ),
        );
        setWithdrawingUser(null);
      },
    );
  };

  const handleDelete = () => {
    if (!deletingUser) return;
    const { id } = deletingUser;

    return submit(
      () => deleteUser(id),
      () => {
        setRows((prev) => prev.filter((row) => row.id !== id));
        setTotalCount((prev) => Math.max(0, prev - 1));
        setSelectedIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        setDeletingUser(null);
      },
    );
  };

  return (
    <div className="space-y-6">
      <BulkMessageActions
        selectedCount={selectedIds.size}
        onSelect={setMessageChannel}
      />

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <UsersToolbar total={totalCount} filters={filters} />

        <UsersTable
          users={rows}
          selectedIds={selectedIds}
          onToggle={toggleOne}
          onToggleAll={toggleAll}
          onEdit={setEditingUser}
          onWithdraw={setWithdrawingUser}
          onDelete={setDeletingUser}
        />

        {children}
      </section>

      {/* Rendered only while open, so each opening starts with a clean state */}
      {messageChannel && (
        <MessageModal
          key={messageChannel}
          channel={messageChannel}
          recipientsCount={selectedIds.size}
          isLoading={isSubmitting}
          onConfirm={handleSendMessage}
          onCancel={() => setMessageChannel(null)}
        />
      )}

      {editingUser && (
        <EditUserModal
          key={editingUser.id}
          user={editingUser}
          isLoading={isSubmitting}
          onConfirm={handleEdit}
          onCancel={() => setEditingUser(null)}
        />
      )}

      {withdrawingUser && (
        <WithdrawBalanceModal
          key={withdrawingUser.id}
          user={withdrawingUser}
          isLoading={isSubmitting}
          onConfirm={handleWithdraw}
          onCancel={() => setWithdrawingUser(null)}
        />
      )}

      {deletingUser && (
        <DeleteUserModal
          key={deletingUser.id}
          user={deletingUser}
          isLoading={isSubmitting}
          onConfirm={handleDelete}
          onCancel={() => setDeletingUser(null)}
        />
      )}
    </div>
  );
}