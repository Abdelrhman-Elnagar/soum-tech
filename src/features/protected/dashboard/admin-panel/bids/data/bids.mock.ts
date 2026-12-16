import type { Bid } from "../types/bid.types";

const TOTAL_ROWS = 100; // 10 pages x 10 rows, like the Figma pagination

export const bidsMock: Bid[] = Array.from({ length: TOTAL_ROWS }, (_, i) => ({
  id: String(i + 1),
  bidderName: "محمد خالد",
  groupAuctionName: "الصفا والمروة",
  propertyName: "عمارة تجارية",
  amount: 240712.34,
}));