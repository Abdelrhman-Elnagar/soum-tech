import type { StaticImageData } from "next/image";

export type AuctionStatus = "upcoming" | "ongoing" | "ended";

export type Auction = {
  id: string;
  title: string;
  image: StaticImageData | string;
  companyLogo: StaticImageData | string;
  location: string;
  area: number;
  status: AuctionStatus;
  startDate: string;
  endDate: string;
  startingPrice: number;
  currentPrice: number;
  pricePerMeter?: number;
  assetsCount: number;
};