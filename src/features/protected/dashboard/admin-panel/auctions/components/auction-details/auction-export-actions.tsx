"use client";

import { Download } from "lucide-react";

import { exportAuctionReport } from "../../services/auctions-admin.service";
import { exportRegistrants } from "../../services/auction-details-admin.service";

type AuctionExportActionsProps = {
  auctionId: string;
};

const buttonClass =
  "inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#E5482D] px-7 text-sm font-medium text-white transition-opacity hover:opacity-90";

export function AuctionExportActions({ auctionId }: AuctionExportActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => exportAuctionReport(auctionId)}
        className={buttonClass}
      >
        تصدير تقرير المزاد
        <Download size={20} />
      </button>

      <button
        type="button"
        onClick={() => exportRegistrants(auctionId)}
        className={buttonClass}
      >
        تصدير قائمة المسجلين
        <Download size={20} />
      </button>
    </div>
  );
}
