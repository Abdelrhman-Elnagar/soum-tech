import { AuctionCountdown } from "@/features/website/auction/components/auction-countdown";
import { AuctionSchedule } from "@/features/website/auction/components/auction-schedule";

import type { AuctionAsset } from "../types/auction-asset.types";

export function AssetStatus({ asset }: { asset: AuctionAsset }) {
  switch (asset.status) {
    case "ongoing":
      return <AuctionCountdown endDate={asset.endDate} variant="plain" />;

    case "upcoming":
      return <AuctionSchedule startDate={asset.startDate} />;

    default:
      return (
        <span className="flex h-8 w-full items-center justify-center rounded-full bg-[#E2531F] px-4 text-[11px] font-semibold text-white">
          مزاد منتهي
        </span>
      );
  }
}
