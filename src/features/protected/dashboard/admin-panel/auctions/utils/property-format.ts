import type { PropertyBidStatus } from "../types/auction-details.types";

export const propertyBidStatusConfig: Record<
  PropertyBidStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  live: {
    label: "جارية",
    badgeClass: "bg-[#E8F8EF] text-[#12A150]",
    dotClass: "bg-[#12B76A]",
  },
  upcoming: {
    label: "القادم",
    badgeClass: "bg-[#EAF2FF] text-[#1F5BE0]",
    dotClass: "bg-[#1F5BE0]",
  },
  ended: {
    label: "منتهي",
    badgeClass: "bg-gray-100 text-gray-600",
    dotClass: "bg-gray-500",
  },
};

/** 12212.22 -> 12,212.22 */
export function formatPropertyPrice(value: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
