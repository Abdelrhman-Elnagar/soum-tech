import type { Auction, AuctionStatus } from "@/features/website/auction/types/auction.types";

export type RegisteredAuctionStatus = AuctionStatus;

/** What the user's registration adds on top of the auction itself. */
export type AuctionRegistration = {
  auctionId: string;
  isHighestBidder: boolean;
};

export type RegisteredAuction = Auction & Pick<AuctionRegistration, "isHighestBidder">;
