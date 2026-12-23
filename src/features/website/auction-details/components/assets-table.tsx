import Image from "next/image";
import Link from "next/link";

import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

import { formatArea, formatPrice } from "../utils/asset-format";
import { AssetStatus } from "./asset-status";
import { JoinAuctionButton } from "./join-auction-button";

import type { AuctionAsset } from "../types/auction-asset.types";

type AssetsTableProps = {
  assets: AuctionAsset[];
  /** the auction's status: the "انضم للمزاد" column is hidden once it ended */
  status: AuctionStatus;
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-500";
const td = "px-4 py-3 align-middle text-sm text-[#101D3A]";

export function AssetsTable({ assets, status }: AssetsTableProps) {
  const canJoin = status !== "ended";

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] border-collapse">
        <thead className="bg-gray-100/70">
          <tr>
            {canJoin && <th className={th}>انضم للمزاد</th>}
            <th className={th}>اسم العقار</th>
            <th className={th}>سعر السوم الحالي</th>
            <th className={th}>مساحة</th>
            <th className={th}>عربون الدخول</th>
            <th className={th}>عدد السومات</th>
            <th className={th}>المؤقت</th>
            <th className={th}>تفاصيل المزاد</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => {
            const href = `/auctions/${asset.auctionId}/assets/${asset.id}`;

            return (
              <tr
                key={asset.id}
                className="border-b border-gray-100 last:border-b-0"
              >
                {canJoin && (
                  <td className={td}>
                    <JoinAuctionButton assetId={asset.id} assetName={asset.name} />
                  </td>
                )}

                <td className={td}>
                  <Link href={href} className="flex items-center gap-3 hover:opacity-80">
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-gray-100">
                      <Image
                        src={asset.thumbnail}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>

                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {asset.name}
                      </span>
                      <span className="block text-[11px] text-gray-500">
                        {asset.city}
                      </span>
                    </span>
                  </Link>
                </td>

                <td className={td}>
                  <p className="text-sm font-bold tabular-nums text-[#E2531F]">
                    {formatPrice(asset.currentPrice)} ر.س
                  </p>
                  <p className="text-[11px] text-gray-500">
                    ({formatPrice(asset.pricePerMeter)} ر.س للمتر)
                  </p>
                </td>

                <td className={td}>
                  <span dir="ltr" className="tabular-nums">
                    {formatArea(asset.area)}م²
                  </span>
                </td>

                <td className={`${td} tabular-nums`}>
                  {formatPrice(asset.entryDeposit)} ر.س
                </td>

                <td className={td}>
                  <span className="font-semibold tabular-nums">
                    ({asset.bidsCount})
                  </span>{" "}
                  مزايد
                </td>

                <td className={`${td} w-[270px]`}>
                  <AssetStatus asset={asset} />
                </td>

                <td className={td}>
                  <Link
                    href={href}
                    className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md bg-[#EEA820] px-6 text-[11px] font-semibold text-white transition-colors hover:bg-[#d9930c]"
                  >
                    تفاصيل المزاد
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
