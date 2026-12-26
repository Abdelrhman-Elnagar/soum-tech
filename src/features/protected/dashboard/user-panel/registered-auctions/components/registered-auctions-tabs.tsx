import Link from "next/link";

import { cn } from "@/lib/utils";

import { buildRegisteredAuctionsHref } from "../utils/registered-auctions-search-params";

import type { RegisteredAuctionStatus } from "../types/registered-auctions.types";

// First item sits on the right in RTL, same as the Figma.
const tabs: Array<{ key: RegisteredAuctionStatus; label: string }> = [
  { key: "ongoing", label: "القائمة" },
  { key: "upcoming", label: "القادمة" },
  { key: "ended", label: "المنتهية" },
];

export function RegisteredAuctionsTabs({
  activeStatus,
}: {
  activeStatus: RegisteredAuctionStatus;
}) {
  return (
    <nav
      aria-label="أقسام المزادات المسجلة"
      className="mx-auto flex w-full max-w-xl items-center gap-1 rounded-full bg-gray-100/70 p-1.5"
    >
      {tabs.map(({ key, label }) => {
        const isActive = key === activeStatus;

        return (
          <Link
            key={key}
            href={buildRegisteredAuctionsHref({ status: key })}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-12 flex-1 items-center justify-center rounded-full text-sm font-medium transition-colors",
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
