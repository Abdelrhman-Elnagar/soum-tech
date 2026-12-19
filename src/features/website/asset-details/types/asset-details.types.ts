import type { StaticImageData } from "next/image";

import type { AuctionAsset } from "@/features/website/auction-details/types/auction-asset.types";
import type { Auction } from "@/features/website/auction/types/auction.types";

export type PriceBreakdownItem = {
  key: "pricePerMeter" | "total" | "brokerageTax" | "brokerageFee";
  label: string;
  amount: number;
};

export type AssetSpec = {
  label: string;
  value: string;
};

export type TopBidder = {
  id: string;
  name: string;
  bidderNumber: string;
  amount: number;
  /** ISO date of the bid */
  placedAt: string;
};

export type Registrant = {
  id: string;
  name: string;
  bidderNumber: string;
  nationalId: string;
  phone: string;
  hasBalance: boolean;
};

export type AssetDetails = {
  auction: Auction;
  asset: AuctionAsset;
  contactPhone: string;
  images: Array<StaticImageData | string>;
  priceBreakdown: PriceBreakdownItem[];
  /** minimum raise between two bids (فرق السوم) */
  bidStep: number;
  falLicenseNumber: string;
  auctionApprovalNumber: string;
  description: string;
  specs: AssetSpec[];
  topBidders: TopBidder[];
  registrants: Registrant[];
  locationUrl: string;
  profileUrl: string;
};

export type AssetExportSection = "top-bidders" | "registrants";
