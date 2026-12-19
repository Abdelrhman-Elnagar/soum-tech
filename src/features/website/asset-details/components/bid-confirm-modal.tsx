"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

import { formatBidAmount, formatPlain } from "../utils/asset-details-format";

import type { PriceBreakdownItem } from "../types/asset-details.types";

type BidConfirmModalProps = {
  amount: number;
  breakdown: PriceBreakdownItem[];
  isLoading: boolean;
  hasError: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

// The dialog lists the rows in a different order than the page.
const ROW_ORDER: PriceBreakdownItem["key"][] = [
  "pricePerMeter",
  "brokerageFee",
  "brokerageTax",
  "total",
];

export function BidConfirmModal({
  amount,
  breakdown,
  isLoading,
  hasError,
  onConfirm,
  onCancel,
}: BidConfirmModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) onCancel();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isLoading, onCancel]);

  const rows = ROW_ORDER.map((key) => breakdown.find((item) => item.key === key)).filter(
    (item): item is PriceBreakdownItem => Boolean(item),
  );

  // Only rendered after a click, so `document` always exists here.
  return createPortal(
    <div
      dir="rtl"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onClick={() => !isLoading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bid-confirm-title"
        className="my-auto w-full max-w-[420px] rounded-2xl bg-white p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="bid-confirm-title" className="text-center text-sm font-bold text-black">
          أضف سومتك
        </h2>

        <p className="mt-8 text-center text-xl font-bold leading-relaxed text-brand-navy">
          هل ترغب في السوم بمبلغ {formatBidAmount(amount)} ريال ؟
        </p>

        <h3 className="mt-8 text-center text-base text-gray-500">تفاصيل المزايدة</h3>

        <dl className="mt-5 space-y-3">
          {rows.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-4 text-sm">
              <dt className="text-gray-500">{row.label}</dt>
              <dd className="font-bold tabular-nums text-brand-navy">
                {formatPlain(row.amount)} ريال
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 list-disc space-y-1.5 ps-4 text-[11px] text-brand-navy">
          <li>بالضغط علي زر أضف سومتك ،فانك توافق علي الشروط وأحكام المزاد</li>
          <li>السعر الاجمالي لا يشمل ضريبة التصرفات العقارية ويتحملها المشتري</li>
        </ul>

        <p role="alert" className="mt-4 min-h-4 text-center text-xs font-semibold text-[#E02424]">
          {hasError && "تعذّر إضافة السوم، حاول مرة أخرى"}
        </p>

        <div className="mt-2 flex items-center gap-4">
          <button
            type="button"
            autoFocus
            onClick={onConfirm}
            disabled={isLoading}
            className="h-12 flex-[2] rounded-lg bg-[#EEA820] text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isLoading ? "جاري الإضافة..." : "تأكيد"}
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
    </div>,
    document.body,
  );
}
