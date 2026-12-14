import assetImage from "@/assets/images/auctions/auction-1.png"; // مؤقت: بدّلها بصورة الأصل

import type { Auction } from "@/features/website/auction/types/auction.types";

import type { AuctionAsset } from "../types/auction-asset.types";

export function buildAuctionAssets(auction: Auction): AuctionAsset[] {
  return Array.from({ length: auction.assetsCount }, (_, index) => {
    const number = index + 1;

    return {
      id: `${auction.id}-asset-${String(number).padStart(3, "0")}`,
      auctionId: auction.id,
      name: `قطعة ارض رقم ${number}`,
      city: "حريملاء",
      thumbnail: assetImage,
      image: assetImage,
      area: 325.22,
      status: auction.status,
      startDate: auction.startDate,
      endDate: auction.endDate,
      currentPrice: 500000000,
      pricePerMeter: 20,
      entryDeposit: 2500,
      bidsCount: auction.status === "upcoming" ? 0 : 12,
    };
  });
}
