import type { Privilege } from "../types/privilege.types";

const baseNames: Array<[string, string]> = [
  ["اضافة مزاد", "Add Auction"],
  ["تعديل مزاد", "Edit Auction"],
  ["حذف مزاد", "Delete Auction"],
  ["عرض المستخدمين", "View Users"],
  ["ادارة الفواتير", "Manage Invoices"],
  ["اعتماد السحب", "Approve Withdrawals"],
  ["عرض البيانات المالية", "View Financial Data"],
];

export const privilegesMock: Privilege[] = Array.from(
  { length: 23 },
  (_, index) => {
    const [nameAr, nameEn] = baseNames[index % baseNames.length];
    const cycle = Math.floor(index / baseNames.length);
    const suffix = cycle > 0 ? ` ${cycle + 1}` : "";

    return {
      id: index + 1,
      nameAr: `${nameAr}${suffix}`,
      nameEn: `${nameEn}${suffix}`,
      // Points at the first 8 permissions of permissions.mock.ts
      permissionId: (index % 8) + 1,
    };
  },
);
