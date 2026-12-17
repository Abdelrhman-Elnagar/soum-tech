import type { Auction, AuctionStatus } from "../types/auction.types";

const TOTAL_AUCTIONS = 53; // same count as the Figma "اجمالي عدد العقارات (53)"

/** The 8 rows of the Figma table, repeated. */
const rowsPattern: Array<{
  name: string;
  status: AuctionStatus;
  followsInfath: boolean;
  remainingTime: string | null;
}> = [
  { name: "عقار انفاذ", status: "ended", followsInfath: true, remainingTime: "00:00:00:00" },
  { name: "الاخلاص", status: "rejected", followsInfath: true, remainingTime: "00:00:00:00" },
  { name: "العجوزة", status: "awaiting-documentation", followsInfath: true, remainingTime: null },
  { name: "العجوزة", status: "awaiting-approval", followsInfath: true, remainingTime: null },
  { name: "العجوزة", status: "ended", followsInfath: false, remainingTime: "00:00:00:00" },
  { name: "العجوزة", status: "ended", followsInfath: false, remainingTime: "00:00:00:00" },
  { name: "عقار انفاذ", status: "awaiting-approval", followsInfath: false, remainingTime: "00:00:00:00" },
  { name: "عقار انفاذ", status: "approved", followsInfath: true, remainingTime: "00:00:00:00" },
];

const bidders = ["محمد خالد", "سارة العتيبي", "فهد القحطاني"];

export const auctionsMock: Auction[] = Array.from(
  { length: TOTAL_AUCTIONS },
  (_, i) => ({
    id: String(i + 1),
    dealNumber: String(2423 + i),
    owner: "شركة",
    currentBid: 53400,
    assetsCount: 12,
    bidderName: bidders[i % bidders.length],
    depositAmount: 2480,
    ...rowsPattern[i % rowsPattern.length],
  }),
);
