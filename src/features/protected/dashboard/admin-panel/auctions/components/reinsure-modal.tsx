"use client";

import {
  DashboardModal,
  DashboardModalActions,
} from "@/features/protected/dashboard/admin-panel/auctions/shared/components/dashboard-modal";

import { formatAuctionNumber } from "../utils/auction-format";

import { Field, inputClass } from "./form-fields";

import type { Auction } from "../types/auction.types";

type ReinsureModalProps = {
  auction: Auction;
  isLoading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** إعادة التأمين: shows who gets the deposit back and how much. */
export function ReinsureModal({
  auction,
  isLoading,
  onConfirm,
  onCancel,
}: ReinsureModalProps) {
  const amount = `${formatAuctionNumber(auction.depositAmount)} ر.س`;

  return (
    <DashboardModal
      titleId="reinsure-title"
      title="إعادة التأمين"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <div className="mt-10 grid grid-cols-2 gap-4">
        <Field id="reinsure-name" label="الاسم">
          <input
            id="reinsure-name"
            readOnly
            value={auction.bidderName}
            className={inputClass}
          />
        </Field>

        <Field id="reinsure-deposit" label="العربون">
          <input
            id="reinsure-deposit"
            readOnly
            dir="rtl"
            value={amount}
            className={inputClass}
          />
        </Field>
      </div>

      <p
        aria-label="المبلغ المراد إعادته"
        className="mt-8 rounded-lg border border-[#EEA820] bg-amber-50/40 py-5 text-center text-2xl font-bold text-[#101D3A]"
      >
        {amount}
      </p>

      <DashboardModalActions
        confirmLabel="إعادة"
        loadingLabel="جاري الإعادة..."
        isLoading={isLoading}
        onConfirm={onConfirm}
        onCancel={onCancel}
        className="mt-10"
      />
    </DashboardModal>
  );
}
