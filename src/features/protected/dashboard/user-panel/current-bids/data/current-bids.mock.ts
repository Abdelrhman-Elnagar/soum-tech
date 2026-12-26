import type { BidRecord } from "../types/current-bids.types";

const auctionId = (status: "ongoing" | "ended", n: number) =>
  `auction-${status}-${String(n).padStart(3, "0")}`;

// 22 bids, IDs match the website's auction.mock.ts
export const bidRecordsMock: BidRecord[] = Array.from({ length: 22 }, (_, index) => {
  const isClosed = index % 4 === 1 || index % 4 === 2;

  return {
    auctionId: auctionId(isClosed ? "ended" : "ongoing", index + 1),
    amount: 420_000_000,
    isRejected: index % 4 === 2,
  };
});
