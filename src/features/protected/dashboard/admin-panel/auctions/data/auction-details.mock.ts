import type {
  AuctionProperty,
  AuctionStats,
  PropertyBidStatus,
} from "../types/auction-details.types";

export const PROPERTIES_COUNT = 50; // 10 pages x 5 rows, like the Figma pagination

export const auctionStatsMock: AuctionStats = {
  totalSales: 120000,
  bidders: 120,
  openedAssets: 120,
  entryDepositCharges: 30,
  registered: 20,
  walletCharges: 10,
};

/** The 5 rows of the Figma table, repeated. */
const rowsPattern: Array<{
  name: string;
  price: number;
  remainingTime: string;
  bidStatus: PropertyBidStatus;
}> = [
  { name: "عمارة جديدة", price: 12212.22, remainingTime: "00:12:00:00", bidStatus: "live" },
  { name: "فيلا قيد الانشاء", price: 34315.68, remainingTime: "00:12:00:00", bidStatus: "live" },
  { name: "فيلا قيد الانشاء", price: 12212.22, remainingTime: "00:00:00:00", bidStatus: "upcoming" },
  { name: "عمارة جديدة", price: 12212.22, remainingTime: "00:12:00:00", bidStatus: "live" },
  { name: "فيلا قيد الانشاء", price: 12212.22, remainingTime: "00:00:00:00", bidStatus: "ended" },
];

export const propertiesMock: AuctionProperty[] = Array.from(
  { length: PROPERTIES_COUNT },
  (_, i) => {
    const row = rowsPattern[i % rowsPattern.length];

    return {
      id: String(i + 1),
      name: row.name,
      area: 325.22,
      requestNumber: `#${30944266 + i}`,
      currentPrice: row.price,
      remainingTime: row.remainingTime,
      bidStatus: row.bidStatus,
    };
  },
);
