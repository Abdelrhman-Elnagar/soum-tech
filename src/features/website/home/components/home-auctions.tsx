
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import type {
  Auction,
  AuctionStatus,
} from "@/features/website/auction/types/auction.types";

import { getAuctions } from "@/features/website/auction/services/auction.service";
import { AuctionCard } from "@/features/website/auction/components/auction-card";

const auctionTabs: {
  label: string;
  value: AuctionStatus | "all";
}[] = [
  { label: "الكل", value: "all" },
  { label: "جارية", value: "ongoing" },
  { label: "قادمة", value: "upcoming" },
  { label: "منتهية", value: "ended" },
];

export function HomeAuctions() {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [activeTab, setActiveTab] = useState<AuctionStatus | "all">("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadAuctions() {
      try {
        const data = await getAuctions();
        setAuctions(data);
      } finally {
        setIsLoading(false);
      }
    }

    loadAuctions();
  }, []);

  const filteredAuctions =
    activeTab === "all"
      ? auctions
      : auctions.filter((auction) => auction.status === activeTab);

  return (
    <section className="py-10 sm:py-14">
      {/* Section Header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#101D3A]">
          المزادات العقارية
        </h2>
        <div className="mt-2 h-[4px] w-15 rounded-full bg-[#EEA820]" />
        </div>

        <Link
          href="/auctions"
          className="w-fit text-sm font-semibold text-[#EEA820] transition-colors hover:text-[#d9930c]"
        >
          عرض جميع المزادات ←
        </Link>
      </div>

      {/* Status Tabs */}
      <div
        className="mb-8 flex flex-wrap items-center gap-2 justify-center"
        role="tablist"
        aria-label="تصفية المزادات حسب الحالة"
      >
        {auctionTabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === tab.value
                ? "bg-[#101D3A] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Auctions Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[380px] animate-pulse rounded-xl bg-gray-100"
            />
          ))}
        </div>
      ) : filteredAuctions.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredAuctions.slice(0, 4).map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
          <p className="text-sm text-gray-500">
            لا توجد مزادات في هذه الفئة حاليًا.
          </p>
        </div>
      )}
    </section>
  );
}
