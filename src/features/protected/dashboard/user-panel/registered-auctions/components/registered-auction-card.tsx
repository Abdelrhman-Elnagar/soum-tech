import { ExternalLink, MapPin, Ruler } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import infathLogo from "@/assets/logos/infath-logo-invert.svg";
import regaLogo from "@/assets/logos/rega-logo-invert.png";
import { AuctionCountdown } from "@/features/website/auction/components/auction-countdown";
import { cn } from "@/lib/utils";

import { formatDate, formatNumber, formatTime } from "../utils/registered-auctions-format";

import type { RegisteredAuction } from "../types/registered-auctions.types";

function Badge({ className, children }: { className: string; children: string }) {
  return (
    <span
      className={cn(
        "flex min-h-10 flex-1 items-center justify-center rounded-full px-2 py-1 text-center text-xs font-semibold text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function RegisteredAuctionCard({ auction }: { auction: RegisteredAuction }) {
  const isEnded = auction.status === "ended";

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_2px_14px_rgba(16,29,58,0.08)] sm:flex-row">
      {/* First child = right side in RTL */}
      <div className="relative h-48 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-auto sm:w-[38%]">
        <Image
          src={auction.image}
          alt={auction.title}
          fill
          sizes="(max-width: 640px) 100vw, 220px"
          className="object-cover"
        />

        {isEnded && <div aria-hidden="true" className="absolute inset-0 bg-black/55" />}

        <div className="absolute start-3 top-3 flex gap-1.5">
          {[
            { src: infathLogo, alt: "إنفاذ" },
            { src: regaLogo, alt: "الهيئة العامة للعقار" },
          ].map(({ src, alt }) => (
            <span key={alt} className="flex h-6 w-12 items-center justify-center rounded-full bg-white px-1.5">
              <Image src={src} alt={alt} className="max-h-4 w-auto object-contain" />
            </span>
          ))}
        </div>

        <p className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/25 px-2 py-2 text-[11px] text-white backdrop-blur-sm">
          <MapPin size={12} className="shrink-0" />
          <span className="truncate">{auction.location}</span>
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-[#101D3A]">{auction.title}</h3>
            <p className="mt-2 text-sm font-bold text-[#101D3A]">المساحة</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-[#101D3A]">
              <Ruler size={14} className="shrink-0 text-[#EEA820]" />
              {formatNumber(auction.area)} م²
            </p>
          </div>

          {auction.status !== "upcoming" && (
            <div className="shrink-0 text-end">
              <p className="text-sm font-bold text-[#101D3A]">
                {isEnded ? "السعر النهائي" : "سعر السوم الحالي"}
              </p>
              <p className="mt-2 text-sm font-bold tabular-nums text-[#EEA820]">
                {formatNumber(auction.currentPrice)} <span className="font-normal">ر.س</span>
              </p>
              {auction.pricePerMeter !== undefined && (
                <p className="mt-1 text-[11px] text-gray-500">
                  ({formatNumber(auction.pricePerMeter)} ر.س للمتر)
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-auto flex gap-1.5">
          <Badge className="bg-[#1D65F0]">
            {isEnded && auction.isHighestBidder ? "مسجل في المزاد" : "أنت مسجل في المزاد"}
          </Badge>
          {auction.isHighestBidder && auction.status !== "upcoming" && (
            <Badge className="bg-[#57C53B]">أنت أعلى مزايد</Badge>
          )}
          {isEnded && <Badge className="bg-[#DC5126]">مزاد منتهي</Badge>}
        </div>

        {auction.status === "ongoing" && <AuctionCountdown endDate={auction.endDate} />}

        {auction.status === "upcoming" && (
          <dl className="grid grid-cols-2 divide-x divide-x-reverse divide-gray-200 rounded-lg border border-gray-200 py-1.5 text-center">
            <div>
              <dt className="text-[10px] text-gray-500">تاريخ فتح المزاد</dt>
              <dd className="text-xs font-bold text-[#101D3A]">{formatDate(auction.startDate)}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-gray-500">وقت فتح المزاد</dt>
              <dd dir="ltr" className="text-xs font-bold text-[#101D3A]">
                {formatTime(auction.startDate)}
              </dd>
            </div>
          </dl>
        )}

      <Link
        href={`/auctions/${auction.id}/assets`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#EEA820] text-xs font-semibold text-white transition-colors hover:bg-[#d9930c]"
      >
        تفاصيل المزاد
        <ExternalLink size={14} aria-hidden="true" />
        <span className="sr-only">(يفتح في تاب جديدة)</span>
      </Link>
      </div>
    </article>
  );
}
