"use client";

import { useEffect, useRef } from "react";

import { getUserDisplayName } from "../utils/user-format";

import { UserActionsMenu } from "./user-actions-menu";

import type { User } from "../types/users.types";

type UsersTableProps = {
  users: User[];
  selectedIds: ReadonlySet<string>;
  onToggle: (id: string) => void;
  onToggleAll: () => void;
  onEdit: (user: User) => void;
  onWithdraw: (user: User) => void;
  onDelete: (user: User) => void;
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";
const checkbox =
  "size-5 cursor-pointer rounded border-gray-300 accent-[#EEA820]";

export function UsersTable({
  users,
  selectedIds,
  onToggle,
  onToggleAll,
  onEdit,
  onWithdraw,
  onDelete,
}: UsersTableProps) {
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  const selectedCount = users.filter((user) => selectedIds.has(user.id)).length;
  const allSelected = users.length > 0 && selectedCount === users.length;

  // "indeterminate" can only be set from JS.
  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate =
        selectedCount > 0 && !allSelected;
    }
  }, [selectedCount, allSelected]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleAll}
                  aria-label="تحديد كل مستخدمي الصفحة"
                  className={checkbox}
                />
                {selectedCount > 0 && <span>اختر الصفحة</span>}
              </label>
            </th>
            <th className={th}>اسم المستخدم</th>
            <th className={th}>رقم الجوال</th>
            <th className={th}>الايميل</th>
            <th className={th}>تاريخ التسجيل</th>
            <th className={`${th} pe-6`}>التحكم</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan={6} className="py-12 text-center text-sm text-gray-400">
                لا يوجد مستخدمون في هذه الفترة
              </td>
            </tr>
          )}

          {users.map((user) => {
            const isSelected = selectedIds.has(user.id);
            const name = getUserDisplayName(user);

            return (
              <tr
                key={user.id}
                className={`border-b border-gray-100 last:border-b-0 ${
                  isSelected ? "bg-amber-50/40" : ""
                }`}
              >
                <td className={`${td} ps-6`}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggle(user.id)}
                    aria-label={`تحديد ${name}`}
                    className={checkbox}
                  />
                </td>
                <td className={td}>{name}</td>
                <td className={td}>
                  <span dir="ltr">{user.phone}</span>
                </td>
                <td className={td}>
                  <span dir="ltr">{user.email}</span>
                </td>
                <td className={td}>
                  <span dir="ltr">{user.registeredAt}</span>
                </td>
                <td className={`${td} pe-6`}>
                  <UserActionsMenu
                    onEdit={() => onEdit(user)}
                    onWithdraw={() => onWithdraw(user)}
                    onDelete={() => onDelete(user)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}