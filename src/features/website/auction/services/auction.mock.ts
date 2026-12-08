import auction1 from "@/assets/images/auctions/auction-1.png";
import companyLogo from "@/assets/images/partners/partner-1.png";

import type { Auction, AuctionStatus } from "../types/auction.types";

type AuctionBase = Omit<Auction, "id" | "status">;

function createAuctions(
  status: AuctionStatus,
  count: number,
  base: AuctionBase,
): Auction[] {
  return Array.from({ length: count }, (_, index) => ({
    ...base,
    id: `auction-${status}-${String(index + 1).padStart(3, "0")}`,
    status,
  }));
}

const ongoingBase: AuctionBase = {
  title: "فيلا الاخلاص - الدمام",
  image: auction1, // بدّلها بصورة القائمة
  companyLogo,
  location: "شارع الخلخال - الدمام",
  area: 325.22,
  startDate: "2026-12-01T10:00:00+03:00",
  endDate: "2026-12-20T18:00:00+03:00",
  startingPrice: 500000000,
  currentPrice: 500000000,
  assetsCount: 71,
};

const upcomingBase: AuctionBase = {
  title: "عمارة سكنية الاندلس",
  image: auction1, // بدّلها بصورة القادمة
  companyLogo,
  location: "شارع الخلخال - الدمام",
  area: 325.22,
  startDate: "2026-12-19T13:45:00+03:00",
  endDate: "2026-12-26T18:00:00+03:00",
  startingPrice: 500000000,
  currentPrice: 500000000,
  assetsCount: 71,
};

const endedBase: AuctionBase = {
  title: "مزاد الاسراء",
  image: auction1, // بدّلها بصورة المنتهي (اللي عليها الختم)
  companyLogo,
  location: "شارع الخلخال - الدمام",
  area: 325.22,
  startDate: "2026-11-01T10:00:00+03:00",
  endDate: "2026-11-10T18:00:00+03:00",
  startingPrice: 400000000,
  currentPrice: 500000000,
  pricePerMeter: 200,
  assetsCount: 71,
};

export const mockAuctions: Auction[] = [
  ...createAuctions("ongoing", 24, ongoingBase),
  ...createAuctions("upcoming", 24, upcomingBase),
  ...createAuctions("ended", 24, endedBase),
];