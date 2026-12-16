/** Totals shown in the dark banner at the top of the page. */
export type FinancialSummary = {
  /** المبالغ في محافظ العملاء */
  walletsTotal: number;
  /** المبالغ المعلقة في المزادات */
  pendingInAuctionsTotal: number;
  /** طلبات السحب الغير معالجة */
  unprocessedWithdrawalsTotal: number;
};

/** A row in the "المستخدمين" table. */
export type UserFinancials = {
  id: string;
  accountName: string;
  email: string;
  phone: string;
  /** الرصيد */
  balance: number;
  /** المبالغ المعلقة */
  pendingAmount: number;
  /** المبالغ المسحوبة */
  withdrawnAmount: number;
};

export type FinancialFilters = {
  name: string;
  email: string;
  phone: string;
  /** YYYY-MM-DD, empty = no lower bound */
  from: string;
  /** YYYY-MM-DD, empty = no upper bound */
  to: string;
};