import type { WithdrawalStatus } from "../types/withdrawal.types";

export const withdrawalStatusConfig: Record<
  WithdrawalStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    label: "تم السحب",
    badgeClass: "bg-[#E8F8EF] text-[#12A150]",
    dotClass: "bg-[#12B76A]",
  },
  pending: {
    label: "بانتظار التحويل",
    badgeClass: "bg-[#EEF0FF] text-[#4F35D2]",
    dotClass: "bg-[#5B3FE0]",
  },
  rejected: {
    label: "مرفوض",
    badgeClass: "bg-[#FEF0EF] text-[#E5372E]",
    dotClass: "bg-[#F04438]",
  },
};

/** 200 -> 200.00 */
export function formatWithdrawalAmount(amount: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}