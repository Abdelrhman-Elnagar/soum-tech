"use client";

import { useState } from "react";

import {
  approveWithdrawal,
  rejectWithdrawal,
} from "../services/withdrawals-admin.service";
import {
  formatWithdrawalAmount,
  withdrawalStatusConfig,
} from "../utils/withdrawal-format";

import { WithdrawalActionsMenu } from "./withdrawal-actions-menu";
import {
  ApproveWithdrawalModal,
  RejectWithdrawalModal,
} from "./withdrawal-modals";

import type { Withdrawal, WithdrawalStatus } from "../types/withdrawal.types";

type WithdrawalsTableProps = {
  withdrawals: Withdrawal[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function WithdrawalsTable({ withdrawals }: WithdrawalsTableProps) {
  const [rows, setRows] = useState(withdrawals);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const patchStatus = (id: string, status: WithdrawalStatus) =>
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );

  const handleApprove = async (receipt: File) => {
    if (!approvingId) return;

    setIsSubmitting(true);
    try {
      const response = await approveWithdrawal(approvingId, receipt);

      if (response.success) {
        patchStatus(approvingId, "completed");
        setApprovingId(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!rejectingId) return;

    setIsSubmitting(true);
    try {
      const response = await rejectWithdrawal(rejectingId);

      if (response.success) {
        patchStatus(rejectingId, "rejected");
        setRejectingId(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>اسم الحساب</th>
              <th className={th}>اسم البنك</th>
              <th className={th}>الايبان</th>
              <th className={th}>المبلغ</th>
              <th className={th}>الحالة</th>
              <th className={`${th} pe-6`}>
                <span className="sr-only">العمليات</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-gray-400">
                  لا توجد طلبات سحب حاليًا
                </td>
              </tr>
            )}

            {rows.map((row) => {
              const status = withdrawalStatusConfig[row.status];

              return (
                <tr key={row.id} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${td} ps-6`}>{row.accountName}</td>
                  <td className={td}>{row.bankName}</td>
                  <td className={td}>
                    <span dir="ltr">{row.iban}</span>
                  </td>
                  <td className={td}>
                    <span dir="ltr">{formatWithdrawalAmount(row.amount)}</span>
                  </td>
                  <td className={td}>
                    <span
                      className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium ${status.badgeClass}`}
                    >
                      <span className={`size-1.5 rounded-full ${status.dotClass}`} />
                      {status.label}
                    </span>
                  </td>
                  <td className={`${td} pe-6`}>
                    {row.status === "pending" && (
                      <WithdrawalActionsMenu
                        iban={row.iban}
                        onApprove={() => setApprovingId(row.id)}
                        onReject={() => setRejectingId(row.id)}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Rendered only while open, so each opening starts with a clean state */}
      {approvingId && (
        <ApproveWithdrawalModal
          key={approvingId}
          isLoading={isSubmitting}
          onConfirm={handleApprove}
          onCancel={() => setApprovingId(null)}
        />
      )}

      {rejectingId && (
        <RejectWithdrawalModal
          key={rejectingId}
          isLoading={isSubmitting}
          onConfirm={handleReject}
          onCancel={() => setRejectingId(null)}
        />
      )}
    </>
  );
}