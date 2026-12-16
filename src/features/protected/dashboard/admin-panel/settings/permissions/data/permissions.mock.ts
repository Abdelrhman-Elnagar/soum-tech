import type { Permission } from "../types/permission.types";

const baseNames: Array<[string, string]> = [
  ["مدير شركة", "Company Manager"],
  ["مشرف مزادات", "Auctions Supervisor"],
  ["محاسب", "Accountant"],
  ["مدخل بيانات", "Data Entry"],
  ["مراجع", "Reviewer"],
  ["خدمة عملاء", "Customer Support"],
  ["مدير نظام", "System Admin"],
  ["مسؤول مالي", "Finance Officer"],
];

export const permissionsMock: Permission[] = Array.from(
  { length: 38 },
  (_, index) => {
    const [nameAr, nameEn] = baseNames[index % baseNames.length];
    const cycle = Math.floor(index / baseNames.length);
    const suffix = cycle > 0 ? ` ${cycle + 1}` : "";

    return { id: index + 1, nameAr: `${nameAr}${suffix}`, nameEn: `${nameEn}${suffix}` };
  },
);
