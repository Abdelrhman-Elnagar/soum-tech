import type { Auction } from "../types/auction.types";
import { AuctionCard } from "./auction-card";

export function AuctionGrid({ auctions }: { auctions: Auction[] }) {
  if (auctions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
        <p className="text-sm text-gray-500">
          لا توجد مزادات في هذه الفئة حاليًا.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {auctions.map((auction) => (
        <AuctionCard key={auction.id} auction={auction} />
      ))}
    </div>
  );
}