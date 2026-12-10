
import Image from "next/image";
import Link from "next/link";

import type { Asset } from "../types/asset.types";

type AssetTableRowProps = {
  asset: Asset;
  auctionId: string;
};

export function AssetTableRow({
  asset,
  auctionId,
}: AssetTableRowProps) {
  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="px-4 py-4">
        <Link
          href={`/auctions/${auctionId}/assets/${asset.id}`}
          className="flex items-center gap-3 hover:opacity-80"
        >
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
            <Image
              src={asset.image}
              alt={asset.title}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <span className="font-semibold text-[#101D3A]">
            {asset.title}
          </span>
        </Link>
      </td>

      <td className="px-4 py-4 text-sm text-gray-600">
        {asset.location}
      </td>

      <td className="px-4 py-4 text-sm text-gray-600">
        {asset.area.toLocaleString("ar-SA")} م²
      </td>

      <td className="px-4 py-4 text-sm font-semibold">
        {asset.startingPrice.toLocaleString("ar-SA")} ر.س
      </td>

      <td className="px-4 py-4 text-sm text-gray-600">
        {asset.marketPrice.toLocaleString("ar-SA")} ر.س
      </td>
    </tr>
  );
}
