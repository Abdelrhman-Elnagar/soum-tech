export type Bid = {
  id: string;
  /** اسم المزايد */
  bidderName: string;
  /** اسم المزاد المجمع */
  groupAuctionName: string;
  /** العقار */
  propertyName: string;
  /** قيمة السومة */
  amount: number;
};