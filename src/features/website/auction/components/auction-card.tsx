import Image from "next/image";
import Link from "next/link";
import { MapPin, Ruler } from "lucide-react";

import type { Auction } from "../types/auction.types";
import { AuctionCountdown } from "./auction-countdown";
import { AuctionPrice } from "./auction-price";
import { AuctionSchedule } from "./auction-schedule";

type AuctionCardProps = {
  auction: Auction;
};

const areaFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function AuctionCard({ auction }: AuctionCardProps) {
  const href = `/auctions/${auction.id}/assets`;
  const isEnded = auction.status === "ended";

  return (
    <article className="flex flex-col rounded-2xl border border-gray-100 bg-white p-2.5 shadow-[0_2px_14px_rgba(16,29,58,0.08)]">
      {/* Image */}
      <Link
        href={href}
        aria-label={`عرض ${auction.title}`}
        className="group relative block aspect-[5/4] overflow-hidden rounded-xl bg-gray-100"
      >
        <Image
          src={auction.image}
          alt={auction.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
        {/* <div className="opacity-0 group-hover:opacity-100 transform transition-opacity duration-300 absolute inset-0 bg-black/20" > */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" >
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-[#0B2F3A]/70 px-3 py-1.5 text-[11px] text-white backdrop-blur-sm rounded-b-xl">
          <MapPin size={12} className="shrink-0" />
          <span className="truncate">{auction.location}</span>
        </div>
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-[#101D3A]">
              {auction.title}
            </h3>

            <p className="mt-1 flex items-center gap-1 text-[11px] text-gray-500">
              <Ruler size={13} className="shrink-0 text-[#EEA820]" />
              <span dir="ltr">{areaFormatter.format(auction.area)}م²</span>
            </p>
          </div>

          {auction.companyLogo && (
            <Image
              src={auction.companyLogo}
              alt=""
              aria-hidden="true"
              className="h-7 w-auto shrink-0 object-contain"
            />
          )}
        </div>

        {/* Status section */}
        {auction.status === "ongoing" && (
          <AuctionCountdown endDate={auction.endDate} />
        )}

        {auction.status === "upcoming" && (
          <AuctionSchedule startDate={auction.startDate} />
        )}

        {isEnded && (
          <div className="flex h-9 items-center justify-center rounded-md bg-[#E2531F] text-xs font-semibold text-white">
            تم إغلاق المزاد
          </div>
        )}

        {/* Bottom row */}
        <div className="mt-auto flex items-end justify-between gap-3">
          {isEnded ? (
            <AuctionPrice
              price={auction.currentPrice}
              pricePerMeter={auction.pricePerMeter}
            />
          ) : (
            <div>
              <p className="text-xs font-bold text-[#101D3A]">عدد الأصول</p>
              <p className="text-sm font-bold tabular-nums text-[#EEA820]">
                {auction.assetsCount}
              </p>
            </div>
          )}

          <Link
            href={href}
            className="shrink-0 rounded-md bg-[#EEA820] px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#d9930c]"
          >
            تفاصيل المزاد
          </Link>
        </div>
      </div>
    </article>
  );
}