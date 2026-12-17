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

type CustomCheckboxProps = {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
  ariaLabel: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
};

function CustomCheckbox({
  checked,
  indeterminate = false,
  onChange,
  ariaLabel,
  inputRef,
}: CustomCheckboxProps) {
  const isActive = checked || indeterminate;

  return (
    <label className="relative inline-flex size-5 cursor-pointer items-center justify-center align-middle">
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex size-5 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#EEA820]/50 ${
          isActive
            ? "border-[#EEA820] bg-[#EEA820] text-white"
            : "border-gray-300 bg-white hover:border-[#EEA820]/70"
        }`}
      >
        {indeterminate ? (
          <svg
            viewBox="0 0 12 12"
            className="size-3 stroke-current stroke-[2.2]"
            fill="none"
          >
            <path d="M2.5 6h7" strokeLinecap="round" />
          </svg>
        ) : checked ? (
          <svg
            viewBox="0 0 12 12"
            className="size-3 stroke-current stroke-[2.2]"
            fill="none"
          >
            <path
              d="M2.5 6.2L4.8 8.5L9.5 3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
    </label>
  );
}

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
  const isIndeterminate = selectedCount > 0 && !allSelected;

  // "indeterminate" can only be set from JS.
  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>
              <div className="flex items-center gap-3">
                <CustomCheckbox
                  inputRef={headerCheckboxRef}
                  checked={allSelected}
                  indeterminate={isIndeterminate}
                  onChange={onToggleAll}
                  ariaLabel="تحديد كل مستخدمي الصفحة"
                />
                {selectedCount > 0 && (
                  <span
                    onClick={onToggleAll}
                    className="cursor-pointer select-none"
                  >
                    اختر الصفحة
                  </span>
                )}
              </div>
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
                  <CustomCheckbox
                    checked={isSelected}
                    onChange={() => onToggle(user.id)}
                    ariaLabel={`تحديد ${name}`}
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