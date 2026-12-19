import type { MyAuction, MyAuctionAction, MyAuctionStatus } from "../types/my-auctions.types";

export const myAuctionStatusConfig: Record<
  MyAuctionStatus,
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

/**
 * The row icons for each status, first item = rightmost icon (RTL), same as the Figma.
 * NOTE: the meaning of the ended-state icons (✓ / ✗) is an assumption: the owner
 * accepts or rejects the auction result. Change it here if the product says otherwise.
 */
export function getMyAuctionActions(auction: Pick<MyAuction, "status">): MyAuctionAction[] {
  switch (auction.status) {
    case "ended":
      return ["accept-result", "reject-result"];
    case "rejected":
      return ["re-auction", "view-rejection"];
    case "awaiting-documentation":
      return ["document", "edit"];
    case "awaiting-approval":
      return ["edit"];
    case "approved":
      return [];
  }
}

/** "00:00:00:00" stays as is, null means the auction has not started. */
export const formatRemainingTime = (value: string | null) => value ?? "لم يبدأ";
