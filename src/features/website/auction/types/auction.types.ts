
export type AuctionStatus = "upcoming" | "ongoing" | "ended";

export type Auction = {
  id: string;
  title: string;
  image: string;
  location: string;
  status: AuctionStatus;
  startDate: string;
  endDate: string;
  startingPrice: number;
  currentPrice: number;
  assetsCount: number;
};
