import { AuctionCountdown } from "@/features/website/auction/components/auction-countdown";
import { AuctionSchedule } from "@/features/website/auction/components/auction-schedule";

import type { AuctionAsset } from "../types/auction-asset.types";

export function AssetStatus({ asset }: { asset: AuctionAsset }) {
  switch (asset.status) {
    case "ongoing":
      return <AuctionCountdown endDate={asset.endDate} />;

    case "upcoming":
      return <AuctionSchedule startDate={asset.startDate} variant="joined" />;

    default:
      return (
        <span className="flex h-11 w-full items-center justify-center rounded-full bg-[#E2531F] px-4 text-xs font-semibold text-white">
          مزاد منتهي
        </span>
      );
  }
}
