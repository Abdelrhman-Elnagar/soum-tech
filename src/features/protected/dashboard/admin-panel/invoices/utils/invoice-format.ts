import type { InvoiceStatus } from "../types/invoice.types";

export const invoiceStatusConfig: Record<
  InvoiceStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  paid: {
    label: "تم الدفع",
    badgeClass: "bg-[#E8F8EF] text-[#12A150]",
    dotClass: "bg-[#12B76A]",
  },
  pending: {
    label: "بانتظار الدفع",
    badgeClass: "bg-[#EEF0FF] text-[#4F35D2]",
    dotClass: "bg-[#5B3FE0]",
  },
  cancelled: {
    label: "ملغي",
    badgeClass: "bg-[#F2F4F7] text-[#344054]",
    dotClass: "bg-[#1D2939]",
  },
};

/** 2024-02-12T09:30:00Z -> 12-2-2024 9:30 AM (UTC so server and client agree) */
export function formatInvoiceDateTime(iso: string) {
  const date = new Date(iso);
  const hours24 = date.getUTCHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const meridiem = hours24 < 12 ? "AM" : "PM";

  return `${date.getUTCDate()}-${date.getUTCMonth() + 1}-${date.getUTCFullYear()} ${hours12}:${minutes} ${meridiem}`;
}

/** 200 -> 200.00 */
export function formatInvoiceAmount(amount: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}