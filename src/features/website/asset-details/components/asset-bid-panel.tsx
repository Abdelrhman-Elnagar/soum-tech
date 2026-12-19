"use client";

import { useState } from "react";
import { Gavel, Minus, Plus } from "lucide-react";

import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

import { useRemainingSeconds } from "../hooks/use-remaining-seconds";
import { placeBid } from "../services/asset-details.service";
import { formatBidAmount } from "../utils/asset-details-format";
import type { PriceBreakdownItem } from "../types/asset-details.types";
import { BidConfirmModal } from "./bid-confirm-modal";

type AssetBidPanelProps = {
  assetId: string;
  status: AuctionStatus;
  endDate: string;
  currentPrice: number;
  bidStep: number;
  /** shown in the confirmation dialog */
  breakdown: PriceBreakdownItem[];
};

type SubmitState = "idle" | "loading" | "success" | "error";

const stepperButton =
  "flex size-10 items-center justify-center rounded-full text-[#101D3A] transition-colors hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent";

export function AssetBidPanel({
  assetId,
  status,
  endDate,
  currentPrice,
  bidStep,
  breakdown,
}: AssetBidPanelProps) {
  const minimumBid = currentPrice + bidStep;

  const [amount, setAmount] = useState(minimumBid);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [isConfirming, setIsConfirming] = useState(false);
  const seconds = useRemainingSeconds(status === "ongoing" ? endDate : null);

  // Only a running auction takes bids (also hides itself the moment it ends).
  if (status !== "ongoing" || seconds === 0) return null;

  const openConfirmation = () => {
    setSubmitState("idle");
    setIsConfirming(true);
  };

  const closeConfirmation = () => setIsConfirming(false);

  const handleConfirm = async () => {
    setSubmitState("loading");

    try {
      const response = await placeBid(assetId, amount);

      if (response.success) {
        setSubmitState("success");
        setIsConfirming(false);
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <div className="rounded-xl bg-gray-50 p-4 xl:p-5">
      <div className="flex flex-col items-stretch gap-4 sm:flex-row xl:gap-5">
        {/* Stepper: + on the right, − on the left */}
        <div className="flex h-16 flex-1 items-center justify-between rounded-lg bg-white px-4 shadow-sm xl:h-20 xl:px-5">
          <button
            type="button"
            aria-label="زيادة مبلغ السوم"
            onClick={() => setAmount((value) => value + bidStep)}
            className={stepperButton}
          >
            <Plus size={22} />
          </button>

          <output
            aria-live="polite"
            className="text-xl font-bold tabular-nums text-[#EEA820] xl:text-2xl"
          >
            {formatBidAmount(amount)}
          </output>

          <button
            type="button"
            aria-label="تقليل مبلغ السوم"
            disabled={amount - bidStep < minimumBid}
            onClick={() => setAmount((value) => value - bidStep)}
            className={stepperButton}
          >
            <Minus size={22} />
          </button>
        </div>

        <button
          type="button"
          onClick={openConfirmation}
          className="flex h-16 flex-1 items-center justify-center gap-3 rounded-lg bg-[#101D3A] text-base xl:h-20 xl:text-lg font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Gavel size={24} aria-hidden="true" />
          اضف سومتك
        </button>
      </div>

      <ul className="mt-5 list-disc space-y-1.5 border-t border-dashed border-gray-300 pt-4 ps-5 text-xs text-[#101D3A]">
        <li>بالضغط على زر أضف سومتك, فانك توافق على الشروط وأحكام المزاد .</li>
        <li>السعر الإجمالي لا يشمل ضريبة التصرفات العقارية ويتحملها المشتري .</li>
      </ul>

      <p role="status" className="mt-3 text-xs font-semibold text-[#34A853]">
        {submitState === "success" && "تمت إضافة سومتك بنجاح"}
      </p>

      {isConfirming && (
        <BidConfirmModal
          amount={amount}
          breakdown={breakdown}
          isLoading={submitState === "loading"}
          hasError={submitState === "error"}
          onConfirm={handleConfirm}
          onCancel={closeConfirmation}
        />
      )}
    </div>
  );
}
