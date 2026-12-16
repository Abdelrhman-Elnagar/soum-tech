import { formatBidAmount } from "../utils/bid-format";

import type { Bid } from "../types/bid.types";

type BidsTableProps = {
  bids: Bid[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function BidsTable({ bids }: BidsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            <th className={`${th} ps-6`}>اسم المزايد</th>
            <th className={th}>اسم المزاد المجمع</th>
            <th className={th}>العقار</th>
            <th className={`${th} pe-6`}>قيمة السومة</th>
          </tr>
        </thead>

        <tbody>
          {bids.length === 0 && (
            <tr>
              <td colSpan={4} className="py-12 text-center text-sm text-gray-400">
                لا توجد مزايدات حاليًا
              </td>
            </tr>
          )}

          {bids.map((bid) => (
            <tr key={bid.id} className="border-b border-gray-100 last:border-b-0">
              <td className={`${td} ps-6`}>{bid.bidderName}</td>
              <td className={td}>{bid.groupAuctionName}</td>
              <td className={td}>{bid.propertyName}</td>
              <td className={`${td} pe-6`}>
                <span dir="ltr">{formatBidAmount(bid.amount)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}