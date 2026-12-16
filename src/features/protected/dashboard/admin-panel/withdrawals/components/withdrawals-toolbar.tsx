"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportWithdrawals } from "../services/withdrawals-admin.service";

export function WithdrawalsToolbar() {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <h2 className="text-lg font-bold text-[#101D3A]">تفاصيل السحب</h2>

      <ExportButtons onExport={(format) => exportWithdrawals(format)} />
    </div>
  );
}