export const overviewMock = {
  // الصورة الأولى: ملخص حساب المستخدم
  stats: { available: 120000, held: 120, soldProperties: 20, bids: 120, currentBids: 10, wonBids: 30 },
  totals: { salesValue: 450000, coveredProperties: 85, registered: 1240, walletTopUps: 96000 },
  revenue: [
    ["Jan", 17, 38], ["Feb", 11, 50], ["Mar", 21, 43], ["Apr", 13, 43], ["May", 24, 40], ["Jun", 12, 43],
  ].map(([month, value, total]) => ({ month, value: Number(value), rest: Number(total) - Number(value) })),
  growth: { "2022": { percent: 50, amount: 23000 }, "2021": { percent: 35, amount: 18000 } },
  companies: [
    { name: "شركة الاخلاص", change: 80, share: 14, color: "#DD5123" },
    { name: "شركة الصفا", change: 25, share: 18, color: "#EEA820" },
    { name: "شركة الانتصار", change: 37, share: 14, color: "#181D5A" },
    { name: "شركة الحمد", change: -20, share: 54, color: "#E5E7EB" },
  ],
  revenueTotal: 20456,
  subscribers: "100k",
  units: { sold: 80, unsold: 20 },
  averageSales: { value: 30000, points: [12, 27, 18, 24, 41, 38, 26].map((value, index) => ({ index, value })) },
};

export type Overview = typeof overviewMock;
