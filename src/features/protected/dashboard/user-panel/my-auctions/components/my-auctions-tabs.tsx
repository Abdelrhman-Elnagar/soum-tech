import Link from "next/link";

import { cn } from "@/lib/utils";

import { buildMyAuctionsHref } from "../utils/my-auctions-search-params";

import type { MyAuctionsTab } from "../types/my-auctions.types";

// First item sits on the right in RTL, same as the Figma.
const tabs: Array<{ key: MyAuctionsTab; label: string }> = [
  { key: "mine", label: "عقاراتي" },
  { key: "companies", label: "عقارات الشركات" },
];

/** The rounded pill switcher above the table. */
export function MyAuctionsTabs({ activeTab }: { activeTab: MyAuctionsTab }) {
  return (
    <nav
      aria-label="أقسام المزادات"
      className="mx-auto flex w-fit items-center gap-1 rounded-full bg-gray-100/70 p-1.5"
    >
      {tabs.map(({ key, label }) => {
        const isActive = key === activeTab;

        return (
          <Link
            key={key}
            href={buildMyAuctionsHref({ tab: key })}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-12 min-w-56 items-center justify-center rounded-full px-8 text-sm font-medium transition-colors",
              isActive
                ? "bg-[#E5482D] text-white shadow-[0_6px_16px_rgba(229,72,45,0.3)]"
                : "text-[#101D3A] hover:bg-white/70",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
