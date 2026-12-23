import Link from "next/link";

import type { AuctionAsset } from "../types/auction-asset.types";
import { formatArea, formatPrice } from "../utils/asset-format";
import { AssetStatus } from "./asset-status";

export function AssetsTable({ assets }: { assets: AuctionAsset[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[750px] text-right text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            {["العقار", "المدينة", "المساحة", "السوم الحالي", "عدد السومات", "الحالة"].map((heading) => (
              <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id} className="border-b border-gray-100 last:border-0">
              <td className="px-4 py-4 font-semibold text-[#101D3A]">
                <Link href={`/auctions/${asset.auctionId}/assets/${asset.id}`}>{asset.name}</Link>
              </td>
              <td className="px-4 py-4">{asset.city}</td>
              <td className="px-4 py-4">{formatArea(asset.area)} م²</td>
              <td className="px-4 py-4">{formatPrice(asset.currentPrice)} ر.س</td>
              <td className="px-4 py-4">{asset.bidsCount}</td>
              <td className="px-4 py-4"><AssetStatus asset={asset} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}