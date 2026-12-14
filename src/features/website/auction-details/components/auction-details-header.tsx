import Image from "next/image";
import { Building2 } from "lucide-react";

import infathLogo from "@/assets/logos/infath-logo.svg";
import type { Auction } from "@/features/website/auction/types/auction.types";

export function AuctionDetailsHeader({ auction }: { auction: Auction }) {
  return (
    <section className="bg-[#F6F6F8]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold text-[#101D3A]">
            {auction.title}
          </h2>

          <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <Building2
              size={16}
              aria-hidden="true"
              className="shrink-0 text-[#EEA820]"
            />
            عدد الأصول
            <span className="font-bold tabular-nums text-[#E2531F]">
              ({auction.assetsCount})
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-5">
          {auction.companyLogo && (
            <Image
              src={auction.companyLogo}
              alt="شعار الشركة"
              className="h-14 w-auto rounded-lg object-contain"
            />
          )}

          <Image
            src={infathLogo}
            alt="إنفاذ"
            className="h-10 w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
