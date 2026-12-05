
import Image from "next/image";
import Link from "next/link";
import { MapPin, Building2, CalendarDays } from "lucide-react";

import type { Auction } from "../types/auction.types";
import { AuctionStatusBadge } from "./auction-status-badge";
import { AuctionCountdown } from "./auction-countdown";

type AuctionCardProps = {
  auction: Auction;
};

const currencyFormatter = new Intl.NumberFormat("ar-SA", {
  style: "currency",
  currency: "SAR",
  maximumFractionDigits: 0,
});

export function AuctionCard({ auction }: AuctionCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Auction Image */}
      <Link
        href={`/auctions/${auction.id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
        aria-label={`عرض ${auction.title}`}
      >
        <Image
          src={auction.image}
          alt={auction.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />

        <div className="absolute right-3 top-3">
          <AuctionStatusBadge status={auction.status} />
        </div>
      </Link>

      {/* Auction Information */}
      <div className="space-y-4 p-4">
        <h3 className="line-clamp-1 text-base font-bold text-[#101D3A]">
          {auction.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={16} className="shrink-0" />
          <span className="truncate">{auction.location}</span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Building2 size={16} />
            <span>{auction.assetsCount} عقار</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            <span>
              {new Intl.DateTimeFormat("ar-SA", {
                day: "numeric",
                month: "short",
              }).format(new Date(auction.endDate))}
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <p className="mb-1 text-xs text-gray-500">
            {auction.status === "upcoming"
              ? "سعر البداية"
              : "السعر الحالي"}
          </p>

          <p className="text-lg font-bold text-[#101D3A]">
            {currencyFormatter.format(
              auction.status === "upcoming"
                ? auction.startingPrice
                : auction.currentPrice,
            )}
          </p>
        </div>

        {auction.status === "ongoing" && (
          <div className="border-t border-gray-100 pt-3">
            <p className="mb-3 text-center text-xs text-gray-500">
              الوقت المتبقي
            </p>

            <AuctionCountdown endDate={auction.endDate} />
          </div>
        )}

        <Link
          href={`/auctions/${auction.id}`}
          className="flex w-full items-center justify-center rounded-lg bg-[#101D3A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1b315b]"
        >
          عرض تفاصيل المزاد
        </Link>
      </div>
    </article>
  );
}
