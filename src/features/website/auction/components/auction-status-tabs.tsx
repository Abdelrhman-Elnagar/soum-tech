import Link from "next/link";

import type { AuctionStatus } from "../types/auction.types";

type AuctionStatusTabsProps = {
  activeTab: AuctionStatus;
  basePath?: string;
};

const tabs: { label: string; value: AuctionStatus }[] = [
  { label: "القائمة", value: "ongoing" },
  { label: "القادمة", value: "upcoming" },
  { label: "المنتهي", value: "ended" },
];

export function AuctionStatusTabs({
  activeTab,
  basePath = "/",
}: AuctionStatusTabsProps) {
  return (
    <nav
      aria-label="تصفية المزادات حسب الحالة"
      className="mx-auto mb-8 flex w-full max-w-[520px] items-center rounded-full bg-white p-1.5 shadow-[0_4px_20px_rgba(16,29,58,0.1)]"
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;

        return (
          <Link
            key={tab.value}
            href={`${basePath}?tab=${tab.value}`}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={`flex-1 rounded-full px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
              isActive
                ? "bg-[#E2531F] text-white"
                : "text-[#101D3A] hover:text-[#E2531F]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}