import { formatMoney, formatTimeAgo } from "../utils/asset-details-format";
import { AssetExportButtons } from "./asset-export-buttons";
import { SectionTitle } from "./section-title";

import type { TopBidder } from "../types/asset-details.types";

type TopBiddersTableProps = {
  assetId: string;
  bidders: TopBidder[];
};

const grid = "grid grid-cols-[1fr_1.3fr_0.8fr] items-center gap-2 px-4";

export function TopBiddersTable({ assetId, bidders }: TopBiddersTableProps) {
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>اعلي المزايدين</SectionTitle>
        <AssetExportButtons assetId={assetId} section="top-bidders" formats={["xls", "pdf"]} />
      </div>

      <div className={`${grid} h-10 rounded-lg bg-gray-100 text-xs text-gray-500`}>
        <span>الاسم</span>
        <span>سعر السوم</span>
        <span>الوقت</span>
      </div>

      {bidders.length === 0 ? (
        <p className="rounded-lg bg-gray-50 py-8 text-center text-sm text-gray-400">
          لا توجد مزايدات حتى الآن
        </p>
      ) : (
        <ul className="space-y-3">
          {bidders.map((bidder, index) => (
            <li
              key={bidder.id}
              className={`${grid} h-[70px] rounded-lg ${
                // the highest bid gets the highlighted gradient
                index === 0
                  ? "bg-gradient-to-r from-[#F8C03A] to-[#FFE27A]"
                  : "bg-gray-100"
              }`}
            >
              <span className="text-sm font-bold text-[#101D3A]">
                {bidder.name} - {bidder.bidderNumber}
              </span>

              <span className="text-sm font-bold tabular-nums text-[#101D3A]">
                {formatMoney(bidder.amount)} ريال
              </span>

              <span className="text-xs text-gray-500">{formatTimeAgo(bidder.placedAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
