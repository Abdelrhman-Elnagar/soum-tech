"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportUserFinancials } from "../services/financial-data-admin.service";
import { formatAmount } from "../utils/financial-format";

import type { UserFinancials } from "../types/financial-data.types";

type UsersFinancialTableProps = {
  users: UserFinancials[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function UsersFinancialTable({ users }: UsersFinancialTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>اسم الحساب</th>
            <th className={th}>الرصيد</th>
            <th className={th}>المبالغ المعلقة</th>
            <th className={th}>المبالغ المسحوبة</th>
            <th className={`${th} pe-6`}>تصدير</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan={5} className="py-12 text-center text-sm text-gray-400">
                لا توجد نتائج مطابقة للبحث
              </td>
            </tr>
          )}

          {users.map((user) => (
            <tr key={user.id} className="border-b border-gray-100 last:border-b-0">
              <td className={`${td} ps-6`}>{user.accountName}</td>
              <td className={td}>
                <span dir="ltr">{formatAmount(user.balance)}</span>
              </td>
              <td className={td}>
                <span dir="ltr">{formatAmount(user.pendingAmount)}</span>
              </td>
              <td className={td}>
                <span dir="ltr">{formatAmount(user.withdrawnAmount)}</span>
              </td>
              <td className={`${td} pe-6`}>
                <ExportButtons
                  size="sm"
                  onExport={(format) => exportUserFinancials(user.id, format)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}