
import Image from "next/image";
import Link from "next/link";

import type { Asset } from "../types/asset.types";

type AssetCardProps = {
  asset: Asset;
  auctionId: string;
};

export function AssetCard({ asset, auctionId }: AssetCardProps) {
  return (
    <Link
      href={`/auctions/${auctionId}/assets/${asset.id}`}
      className="block overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[16/10]">
        <Image
          src={asset.image}
          alt={asset.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="space-y-4 p-4">
        <h3 className="font-bold text-[#101D3A]">
          {asset.title}
        </h3>

        <p className="text-sm text-gray-500">{asset.location}</p>

        <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-500">المساحة</p>
            <p className="mt-1 text-sm font-semibold">{asset.area} م²</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">السعر الابتدائي</p>
            <p className="mt-1 text-sm font-semibold text-[#EEA820]">
              {asset.startingPrice.toLocaleString("ar-SA")} ر.س
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
