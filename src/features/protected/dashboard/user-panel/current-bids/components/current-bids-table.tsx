import Link from "next/link";
import { Eye } from "lucide-react";

import { cn } from "@/lib/utils";

import { RemainingTime } from "./remaining-time";

import type { CurrentBid, CurrentBidStatus } from "../types/current-bids.types";

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

const statusConfig: Record<
  CurrentBidStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  ongoing: { label: "جاري", badgeClass: "bg-green-50 text-green-700", dotClass: "bg-green-500" },
  ended: { label: "تم انتهاء المزاد", badgeClass: "bg-gray-100 text-gray-700", dotClass: "bg-gray-600" },
  rejected: { label: "مرفوض", badgeClass: "bg-red-50 text-red-700", dotClass: "bg-red-500" },
};

const money = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function CurrentBidsTable({ bids }: { bids: CurrentBid[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>اسم الصفقة</th>
            <th className={th}>سومتك</th>
            <th className={th}>أعلى سومة</th>
            <th className={th}>الوقت المتبقي</th>
            <th className={th}>الحالة</th>
            <th className={`${th} pe-6`}>
              <span className="sr-only">العمليات</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {bids.length === 0 && (
            <tr>
              <td colSpan={6} className="py-12 text-center text-sm text-gray-500">
                لم تقدّم أي سومة بعد. اكتشف المزادات وابدأ المزايدة.
              </td>
            </tr>
          )}

          {bids.map((bid) => {
            const status = statusConfig[bid.status];

            return (
              <tr key={bid.auctionId} className="border-b border-gray-100 last:border-b-0">
                <td className={`${td} ps-6`}>{bid.auctionName}</td>
                <td className={`${td} tabular-nums`}>{money.format(bid.myBid)}</td>
                <td className={`${td} tabular-nums`}>{money.format(bid.highestBid)}</td>
                <td className={td}>
                  {bid.status === "ongoing" ? (
                    <RemainingTime endDate={bid.endDate} />
                  ) : (
                    <span dir="ltr">00:00:00:00</span>
                  )}
                </td>
                <td className={td}>
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium",
                      status.badgeClass,
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", status.dotClass)} />
                    {status.label}
                  </span>
                </td>
                <td className={`${td} pe-6`}>
                  <Link
                    href={`/auctions/${bid.auctionId}/assets`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`عرض ${bid.auctionName} (يفتح في تاب جديدة)`}
                    title="عرض التفاصيل في تاب جديدة"
                    className="inline-flex size-9 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    <Eye size={20} />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
