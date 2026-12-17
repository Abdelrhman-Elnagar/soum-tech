import type { Auction, AuctionStatus } from "../types/auction.types";

export const auctionStatusConfig: Record<
  AuctionStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  ended: {
    label: "تم انتهاء المزاد",
    badgeClass: "bg-gray-100 text-gray-600",
    dotClass: "bg-gray-500",
  },
  rejected: {
    label: "مرفوض",
    badgeClass: "bg-[#FEF0EF] text-[#E5372E]",
    dotClass: "bg-[#F04438]",
  },
  "awaiting-documentation": {
    label: "بانتظار التوثيق",
    badgeClass: "bg-[#EEF0FF] text-[#4F35D2]",
    dotClass: "bg-[#5B3FE0]",
  },
  "awaiting-approval": {
    label: "تم التوثيق بانتظار الموافقة",
    badgeClass: "bg-[#EAF2FF] text-[#1F5BE0]",
    dotClass: "bg-[#1F5BE0]",
  },
  approved: {
    label: "تم الموافقة",
    badgeClass: "bg-[#E8F8EF] text-[#12A150]",
    dotClass: "bg-[#12B76A]",
  },
};

export type AuctionAction =
  | "delete"
  | "reinsure"
  | "export-report"
  | "edit-data"
  | "edit-infath"
  | "edit-map";

/**
 * The popover items for each row, in the same order as the Figma.
 * Ended / rejected / awaiting documentation: delete, reinsure, report, edit data.
 * Awaiting approval + follows Infath: delete, edit Infath, edit data.
 * Awaiting approval + does not follow: delete, edit map.
 * NOTE: "approved" is treated like "awaiting approval" - change it here if the
 * product wants a different menu for it.
 */
export function getAuctionActions(
  auction: Pick<Auction, "status" | "followsInfath">,
): AuctionAction[] {
  switch (auction.status) {
    case "ended":
    case "rejected":
    case "awaiting-documentation":
      return ["delete", "reinsure", "export-report", "edit-data"];
    default:
      return auction.followsInfath
        ? ["delete", "edit-infath", "edit-data"]
        : ["delete", "edit-map"];
  }
}

/** 53400 -> 53,400 */
export function formatAuctionNumber(value: number) {
  return value.toLocaleString("en-US");
}
