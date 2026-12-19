import type { FileItem, ImageItem } from "../../../shared/types/form.types";

/**
 * ended = تم انتهاء المزاد, rejected = مرفوض, awaiting-documentation = بانتظار التوثيق,
 * awaiting-approval = تم التوثيق بانتظار الموافقة, approved = تم الموافقة
 */
export type MyAuctionStatus =
  | "ended"
  | "rejected"
  | "awaiting-documentation"
  | "awaiting-approval"
  | "approved";

/** عقاراتي = the user's own auctions, عقارات الشركات = the ones of his companies. */
export type MyAuctionsTab = "mine" | "companies";

export type MyAuction = {
  id: string;
  /** رقم المزاد */
  number: string;
  /** اسم المزاد */
  name: string;
  /** عدد الاصول */
  assetsCount: number;
  /** "DD:HH:MM:SS", null = لم يبدأ */
  remainingTime: string | null;
  status: MyAuctionStatus;
  /** shown when the auction is rejected */
  rejectionReason?: string;
};

/** The icons shown in the الحالة column's neighbour, depending on the status. */
export type MyAuctionAction =
  | "accept-result"
  | "reject-result"
  | "view-rejection"
  | "re-auction"
  | "edit"
  | "document";

/* ---------- إضافة مزاد modal ---------- */

export type AddAuctionMode = "single" | "multiple";

export type AddAuctionSelection = {
  /** طرح الاسم - the auction the asset is added to */
  auctionName: string;
  /** هل العقار تابع لمركز الإسناد والتصفية إنفاذ */
  followsInfath: boolean;
};

/* ---------- 3-step property form ---------- */

export type YesNo = "yes" | "no";

export type ContractValues = {
  /** local id, only used as a React key */
  id: string;
  contractType: string;
  unitNumber: string;
  contractStatus: string;
  startDate: string;
  endDate: string;
  annualRent: string;
  duration: string;
  paidRentPeriod: string;
  nextDue: string;
};

export type MyPropertyFormValues = {
  /* Step 1 - نوع العقار */
  assetName: string;
  city: string;
  district: string;
  auctionType: string;
  propertyType: string;
  streetName: string;
  mainImage: ImageItem | null;
  gallery: ImageItem[];
  description: string;
  youtubeUrl: string;
  location: string;

  /* Step 2 - تفاصيل العقار */
  north: string;
  south: string;
  east: string;
  west: string;
  area: string;
  landNumber: string;
  planNumber: string;
  streetsCount: string;
  deedNumber: string;
  notes: string;
  hasDisputes: YesNo | "";
  isLeased: YesNo | "";
  contracts: ContractValues[];

  /* Step 3 - تفاصيل المزاد */
  startDate: string;
  endDate: string;
  openingPrice: string;
  bidStep: string;
  /** optional: a cap to close the auction */
  closingPrice: string;
  deposit: string;
  attachment: FileItem | null;
};

/** Error per top-level field, and per contract (by contract id) for the nested ones. */
export type MyPropertyFormErrors = Partial<
  Record<Exclude<keyof MyPropertyFormValues, "contracts">, string>
> & {
  contracts?: Record<string, Partial<Record<keyof ContractValues, string>>>;
};

export type StringFieldKey = {
  [K in keyof MyPropertyFormValues]: MyPropertyFormValues[K] extends string ? K : never;
}[keyof MyPropertyFormValues];

export type UpdateField = <K extends keyof MyPropertyFormValues>(
  key: K,
  value: MyPropertyFormValues[K],
) => void;

/** "add" = new auction (from the modal), "edit" = the pencil icon in the list. */
export type MyPropertyFormMode = "add" | "edit";
