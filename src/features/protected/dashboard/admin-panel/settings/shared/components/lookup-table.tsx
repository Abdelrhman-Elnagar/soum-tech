"use client";

import { PencilLine, Trash2 } from "lucide-react";

import type { LookupItem } from "../types/lookup.types";

type LookupTableProps<T extends LookupItem> = {
  items: T[];
  /** header of the first column, e.g. "رقم الامتياز" */
  idHeader: string;
  emptyMessage: string;
  /** used for the icon buttons' aria-label, e.g. "تعديل" / "حذف" */
  editLabel: string;
  deleteLabel: string;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A] break-words";
const iconButton =
  "rounded-lg p-1.5 text-gray-600 transition-colors hover:bg-gray-100";

export function LookupTable<T extends LookupItem>({
  items,
  idHeader,
  emptyMessage,
  editLabel,
  deleteLabel,
  onEdit,
  onDelete,
}: LookupTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] table-fixed border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>{idHeader}</th>
            <th className={th}>الاسم العربي</th>
            <th className={th}>الاسم الانجليزي</th>
            <th className={`${th} pe-6`}>
              <span className="sr-only">التحكم</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={4} className="py-12 text-center text-sm text-gray-400">
                {emptyMessage}
              </td>
            </tr>
          )}

          {items.map((item) => (
            <tr key={item.id} className="border-b border-gray-100 last:border-b-0">
              <td className={`${td} ps-6`}>{item.id}</td>
              <td className={td}>{item.nameAr}</td>
              <td className={td}>{item.nameEn}</td>
              <td className={`${td} pe-6`}>
                {/* Edit first = right side in RTL, trash on its left (Figma). */}
                <div className="flex items-center justify-end gap-4">
                  <button
                    type="button"
                    aria-label={`${editLabel} ${item.nameAr}`}
                    onClick={() => onEdit(item)}
                    className={iconButton}
                  >
                    <PencilLine size={20} />
                  </button>

                  <button
                    type="button"
                    aria-label={`${deleteLabel} ${item.nameAr}`}
                    onClick={() => onDelete(item)}
                    className={iconButton}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
