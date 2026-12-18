import Image from "next/image";
import Link from "next/link";
import { Gavel, MapPin, Ruler } from "lucide-react";

import infathLogo from "@/assets/logos/infath-logo-invert.svg";

import type { AuctionAsset } from "../types/auction-asset.types";
import { formatArea, formatPrice } from "../utils/asset-format";
import { AssetStatus } from "./asset-status";

function AssetCard({ asset }: { asset: AuctionAsset }) {
  const href = `/auctions/${asset.auctionId}/assets/${asset.id}`;
  // Upcoming auctions have no bids yet, so the design shows only the button.
  const showBids = asset.status !== "upcoming";

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-2.5 shadow-[0_2px_14px_rgba(16,29,58,0.08)] sm:flex-row">
      {/* Image */}
      <Link
        href={href}
        aria-label={`عرض ${asset.name}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 sm:aspect-auto sm:min-h-[190px] sm:w-[30%] sm:shrink-0"
      >
        <Image
          src={asset.image}
          alt={asset.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 25vw, 12vw"
          className="object-cover"
        />

        <span className="absolute left-2 top-2 rounded-md bg-white/90 p-1">
          <Image src={infathLogo} alt="" className="h-4 w-auto" />
        </span>

        <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-black/45 px-2 py-1 text-[10px] text-white">
          <MapPin size={11} aria-hidden="true" className="shrink-0" />
          <span className="truncate">{asset.city}</span>
        </span>
      </Link>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 py-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-xs font-bold text-[#101D3A]">
              {asset.name}
            </h3>

            <p
              dir="ltr"
              className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-gray-500"
            >
              {formatArea(asset.area)}م²
              <Ruler size={12} aria-hidden="true" className="text-[#EEA820]" />
            </p>
          </div>

          <div className="shrink-0">
            <p className="text-[10px] font-bold text-[#101D3A]">
              سعر السوم الحالي
            </p>
            <p className="mt-0.5 text-xs font-bold tabular-nums text-[#EEA820]">
              {formatPrice(asset.currentPrice)}{" "}
              <span className="font-medium text-gray-500">ر.س</span>
            </p>
            <p className="text-[10px] text-gray-400">
              ({formatPrice(asset.pricePerMeter)} ر.س للمتر)
            </p>
          </div>
        </div>

        <AssetStatus asset={asset} />

        <div className="mt-auto flex items-center justify-between gap-2">
          {showBids && (
            <p className="min-w-0 text-[10px] font-bold text-[#101D3A]">
              <span className="flex items-center gap-1">
                <Gavel size={12} aria-hidden="true" />
                عدد السومات
              </span>
              <span className="block font-bold tabular-nums text-[#EEA820]">
                {asset.bidsCount} مزايد
              </span>
            </p>
          )}

          <Link
            href={href}
            className="ms-auto flex h-12 w-3/5 shrink-0 items-center justify-center rounded-md bg-[#EEA820] text-[11px] font-semibold text-white transition-colors hover:bg-[#d9930c]"
          >
            تفاصيل المزاد
          </Link>
        </div>
      </div>
    </article>
  );
}

export function AssetCards({ assets }: { assets: AuctionAsset[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {assets.map((asset) => (
        <AssetCard key={asset.id} asset={asset} />
      ))}
    </div>
  );
}
