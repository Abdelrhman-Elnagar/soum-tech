/** جاري، تم انتهاء المزاد، مرفوض */
export type CurrentBidStatus = "ongoing" | "ended" | "rejected";

/** The user's bid as stored; the rest comes from the auction. */
export type BidRecord = {
  auctionId: string;
  amount: number;
  isRejected: boolean;
};

export type CurrentBid = {
  auctionId: string;
  auctionName: string;
  myBid: number;
  highestBid: number;
  /** ISO date */
  endDate: string;
  status: CurrentBidStatus;
};
