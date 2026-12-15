"use client";

import { useEffect } from "react";

import { formatInvoiceAmount } from "../utils/invoice-format";

import type { Invoice } from "../types/invoice.types";

type PayInvoiceModalProps = {
  /** null = closed */
  invoice: Invoice | null;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function PayInvoiceModal({
  invoice,
  isLoading,
  onConfirm,
  onCancel,
}: PayInvoiceModalProps) {
  useEffect(() => {
    if (!invoice) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) onCancel();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [invoice, isLoading, onCancel]);

  if (!invoice) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      dir="rtl"
      onClick={() => !isLoading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pay-invoice-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="pay-invoice-title" className="text-xl font-bold text-[#101D3A]">
          تأكيد الدفع
        </h2>

        <p className="mt-4 text-sm text-gray-500">
          تأكيد دفع فاتورة {invoice.typeLabel} ؟
        </p>

        <p className="mt-8 flex items-baseline justify-center gap-2 text-brand-navy">
          <span dir="ltr" className="text-4xl font-bold">
            {formatInvoiceAmount(invoice.amount)}
          </span>
          <span className="text-2xl font-bold">ر.س</span>
        </p>

        {/* موافق first = right side in RTL, same as the Figma */}
        <div className="mt-10 flex items-center gap-5">
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="h-12 flex-[1.8] rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isLoading ? "جاري الدفع..." : "موافق"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="h-12 flex-1 rounded-lg border border-gray-300 bg-white text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-60"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}