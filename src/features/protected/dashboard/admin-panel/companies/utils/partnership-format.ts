import type { PartnershipRequestStatus } from "../types/partnership-request.types";

export const requestStatusConfig: Record<
  PartnershipRequestStatus,
  { label: string; textClass: string; dotClass: string }
> = {
  new: { label: "جديد", textClass: "text-[#1D8FE1]", dotClass: "bg-[#1D8FE1]" },
  accepted: {
    label: "مقبول",
    textClass: "text-[#22A447]",
    dotClass: "bg-[#22A447]",
  },
  rejected: {
    label: "ملغي",
    textClass: "text-[#F04438]",
    dotClass: "bg-[#F04438]",
  },
};

/** 2024-11-13 -> 13/11/2024 (UTC so server and client always agree) */
export function formatRequestDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-GB", { timeZone: "UTC" });
}