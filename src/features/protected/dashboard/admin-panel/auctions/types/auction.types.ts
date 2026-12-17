/**
 * ended = تم انتهاء المزاد, rejected = مرفوض, awaiting-documentation = بانتظار التوثيق,
 * awaiting-approval = تم التوثيق بانتظار الموافقة, approved = تم الموافقة
 */
export type AuctionStatus =
  | "ended"
  | "rejected"
  | "awaiting-documentation"
  | "awaiting-approval"
  | "approved";

export type Auction = {
  id: string;
  /** رقم الصفقة */
  dealNumber: string;
  name: string;
  /** المالك */
  owner: string;
  /** سعر السوم الحالي */
  currentBid: number;
  /** عدد الاصول */
  assetsCount: number;
  /** "DD:HH:MM:SS", null = لم يبدأ */
  remainingTime: string | null;
  /** تابع لإنفاذ */
  followsInfath: boolean;
  status: AuctionStatus;
  /** the bidder whose deposit "إعادة التأمين" returns */
  bidderName: string;
  /** العربون */
  depositAmount: number;
};

/** "تعديل خريطة المزاد" - a null file means "keep the current one". */
export type AuctionMapInput = {
  logo: File | null;
  geoJson: File | null;
  styleUrl: string;
  latitude: string;
  longitude: string;
};
