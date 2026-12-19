
import { Suspense } from "react";
import Image from "next/image";
import { Gavel } from "lucide-react";

import infathLogo from "@/assets/logos/infath-logo-invert.svg";
import regaLogo from "@/assets/logos/rega-logo-invert.png";

import { getAuctionsPage } from "@/features/website/auction/services/auction.service";
import {
  parseAuctionPage,
  parseAuctionTab,
} from "@/features/website/auction/utils/auction-search-params";
import { AuctionGrid } from "@/features/website/auction/components/auction-grid";
import { AuctionStatusTabs } from "@/features/website/auction/components/auction-status-tabs";
import { AuctionsPagination } from "@/features/website/auction/components/auctions-pagination";
import { WebsiteBreadcrumb } from "@/features/website/shared/website-breadcrumb";
import type { AuctionStatus } from "@/features/website/auction/types/auction.types";

export type AuctionsSearchParams = Promise<{
  tab?: string | string[];
  page?: string | string[];
}>;

const countLabels: Record<AuctionStatus, string> = {
  ongoing: "عدد المزادات القائمة",
  upcoming: "عدد المزادات القادمة",
  ended: "عدد المزادات المنتهية",
};

function AuctionsSkeleton() {
  return (
    <>
      <div className="mx-auto mb-8 h-[52px] w-full max-w-[520px] animate-pulse rounded-full bg-gray-100" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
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
  searchParams: AuctionsSearchParams;
}) {
  const { tab, page } = await searchParams;
  const activeTab = parseAuctionTab(tab);
  const result = await getAuctionsPage(activeTab, parseAuctionPage(page), 8);

  return (
    <>
      {/* Sub header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between bg-blue-300/5 rounded-xl border border-gray-200 px-6 py-8">
        <div>
          <h2 className="text-lg font-bold text-[#101D3A]">كل المزادات</h2>

          <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
            <Gavel size={14} className="text-[#EEA820]" />
            {countLabels[activeTab]}
            <span className="font-bold tabular-nums text-[#EEA820]">
              ({result.total})
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Image
            src={infathLogo}
            alt="إنفاذ"
            className="h-10 w-auto object-contain"
          />
          <Image
            src={regaLogo}
            alt="الهيئة العامة للعقار"
            className="h-10 w-auto object-contain"
          />
        </div>
      </div>

      <AuctionStatusTabs activeTab={activeTab} basePath="/auctions" />

      <AuctionGrid auctions={result.items} />

      <AuctionsPagination
        currentPage={result.currentPage}
        totalPages={result.totalPages}
        tab={activeTab}
      />
    </>
  );
}

export function AuctionsPage({
  searchParams,
}: {
  searchParams: AuctionsSearchParams;
}) {
  return (
    <>
      <WebsiteBreadcrumb items={[{ label: "المزادات" }]} />

      <section className="mx-auto max-w-[1440px] px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#101D3A]">المزادات</h1>
          <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
        </div>

        <Suspense fallback={<AuctionsSkeleton />}>
          <AuctionsContent searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}
