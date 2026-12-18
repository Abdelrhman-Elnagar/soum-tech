import Image from "next/image";
import { Building2 } from "lucide-react";

import infathLogo from "@/assets/logos/infath-logo-invert.svg";
import auctionPic from "@/assets/images/auctions/auction-1.png";
import type { Auction } from "@/features/website/auction/types/auction.types";

export function AuctionDetailsHeader({ auction }: { auction: Auction }) {
  return (
    <section className="bg-[#F6F6F8]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold text-[#101D3A] sm:text-2xl">
            {auction.title}
          </h2>

          <p className="mt-3 flex items-center gap-2 text-base text-[#101D3A]">
            <Building2
              size={18}
              aria-hidden="true"
              className="shrink-0 text-[#EEA820]"
            />
            عدد الأصول
            <span className="tabular-nums text-[#E2531F]">
              ({auction.assetsCount})
            </span>
          </p>
        </div>

        {/* إنفاذ first = right side in RTL, the company logo sits to its left */}
        <div className="flex shrink-0 items-center gap-8">
          <Image
            src={infathLogo}
            alt="إنفاذ"
            className="h-15 w-auto object-contain"
          />

          
            <Image
              src={auctionPic}
              alt="شعار الشركة"
              className="hidden h-25 w-auto rounded-lg object-cover sm:block"
            />
{/*         
          {auction.companyLogo && (
            <Image
              src={auction.companyLogo}
              alt="شعار الشركة"
              className="hidden h-[108px] w-40 rounded-lg object-cover sm:block"
            />
          )} */}
        </div>
      </div>
    </section>
  );
}
