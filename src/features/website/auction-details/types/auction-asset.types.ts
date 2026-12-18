import type { StaticImageData } from "next/image";

import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

export type AuctionAsset = {
  id: string;
  auctionId: string;
  name: string;
  city: string;
  thumbnail: StaticImageData | string;
  image: StaticImageData | string;
  area: number;
  status: AuctionStatus;
  startDate: string;
  endDate: string;
  currentPrice: number;
  pricePerMeter: number;
  entryDeposit: number;
  bidsCount: number;
};

export type AuctionAssetsPage = {
  items: AuctionAsset[];
  total: number;
  totalPages: number;
  currentPage: number;
};

export type AssetsView = "list" | "cards";

export type AssetsExportFormat = "pdf" | "xls";
