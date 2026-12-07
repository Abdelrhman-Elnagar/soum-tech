import { Suspense } from "react";
import Link from "next/link";

import type { AuctionStatus } from "@/features/website/auction/types/auction.types";
import { getAuctionsByStatus } from "@/features/website/auction/services/auction.service";
import { AuctionCard } from "@/features/website/auction/components/auction-card";
import { AuctionStatusTabs } from "@/features/website/auction/components/auction-status-tabs";

export type HomeSearchParams = Promise<{ tab?: string | string[] }>;

const validTabs: AuctionStatus[] = ["ongoing", "upcoming", "ended"];

function parseTab(value?: string | string[]): AuctionStatus {
  const tab = Array.isArray(value) ? value[0] : value;

  return validTabs.includes(tab as AuctionStatus)
    ? (tab as AuctionStatus)
    : "ongoing";
}

function AuctionsSkeleton() {
  return (
    <>
      <div className="mx-auto mb-8 h-[52px] w-full max-w-[520px] animate-pulse rounded-full bg-gray-100" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[340px] animate-pulse rounded-2xl bg-gray-100"
          />
        ))}
      </div>
    </>
  );
}

async function AuctionsContent({
  searchParams,
}: {
  searchParams: HomeSearchParams;
}) {
  const { tab } = await searchParams;
  const activeTab = parseTab(tab);
  const auctions = await getAuctionsByStatus(activeTab, 8);

  return (
    <>
      <AuctionStatusTabs activeTab={activeTab} />

      {auctions.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {auctions.map((auction) => (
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

      <div className="mt-8 flex justify-center">
        <Link
          href={`/auctions?tab=${activeTab}`}
          className="rounded-full border border-[#EEA820] px-8 py-2.5 text-sm font-semibold text-[#EEA820] transition-colors hover:bg-[#EEA820] hover:text-white"
        >
          كل المزادات
        </Link>
      </div>
    </>
  );
}

export function HomeAuctions({
  searchParams,
}: {
  searchParams: HomeSearchParams;
}) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#101D3A]">المزادات</h2>
        <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
      </div>

      <Suspense fallback={<AuctionsSkeleton />}>
        <AuctionsContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}