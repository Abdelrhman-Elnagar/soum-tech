import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

import type { AuctionRegistration } from "../types/registered-auctions.types";

// IDs match the website's auction.mock.ts
const register = (status: AuctionStatus, count: number): AuctionRegistration[] =>
  Array.from({ length: count }, (_, index) => ({
    auctionId: `auction-${status}-${String(index + 1).padStart(3, "0")}`,
    isHighestBidder: status !== "upcoming" && index % 2 === 1,
  }));

export const auctionRegistrationsMock: AuctionRegistration[] = [
  ...register("ongoing", 8),
  ...register("upcoming", 6),
  ...register("ended", 6),
];
