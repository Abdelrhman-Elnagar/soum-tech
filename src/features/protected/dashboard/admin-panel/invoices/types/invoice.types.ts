export type InvoiceStatus = "paid" | "pending" | "cancelled";

export type Invoice = {
  id: string;
  /** e.g. 312-3423-3 */
  number: string;
  name: string;
  /** ISO datetime (UTC) */
  date: string;
  amount: number;
  /** ISO datetime (UTC) */
  paymentDate: string | null;
  status: InvoiceStatus;
  /** used in the confirm modal: "تأكيد دفع فاتورة {typeLabel} ؟" */
  typeLabel: string;
};

export type InvoiceExportFormat = "pdf" | "xls";