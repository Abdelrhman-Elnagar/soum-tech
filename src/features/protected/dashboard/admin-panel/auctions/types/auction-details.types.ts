export type AuctionStats = {
  /** إجمالي قيمة المبيعات */
  totalSales: number;
  /** عدد المزايدين */
  bidders: number;
  /** عدد العقارات التي تم فتح السوم عليها */
  openedAssets: number;
  /** شحن المحفظة (شحن عربون الدخول) */
  entryDepositCharges: number;
  /** المسجلين */
  registered: number;
  /** شحن المحفظة */
  walletCharges: number;
};

export type AuctionDetails = {
  id: string;
  /** "مزاد الصفا والمروة" */
  title: string;
  /** "شركة الصفا والمروة" */
  companyName: string;
  followsInfath: boolean;
  stats: AuctionStats;
};

/** live = جارية, upcoming = القادم, ended = منتهي */
export type PropertyBidStatus = "live" | "upcoming" | "ended";

export type AuctionProperty = {
  id: string;
  name: string;
  /** م² */
  area: number;
  /** رقم الطلب */
  requestNumber: string;
  /** سعر السوم */
  currentPrice: number;
  /** "HH:MM:SS" */
  remainingTime: string;
  bidStatus: PropertyBidStatus;
};
