"use client";

import Image from "next/image";

import partner1 from "@/assets/images/partners/partner-1.png";
import partner2 from "@/assets/images/partners/partner-2.png";
import partner3 from "@/assets/images/partners/partner-3.png";
import partner4 from "@/assets/images/partners/partner-4.png";
import partner5 from "@/assets/images/partners/partner-5.png";
import partner6 from "@/assets/images/partners/partner-6.png";
import partner7 from "@/assets/images/partners/partner-7.png";
import partner8 from "@/assets/images/partners/partner-8.png";
import partner9 from "@/assets/images/partners/partner-9.png";
import partner10 from "@/assets/images/partners/partner-10.png";

const partners = [partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner8, partner9, partner10];

type AuctionCompaniesProps = {
  /** Called when the visitor clicks "كن شريكنا الآن" (e.g. open the partnership modal) */
  onBecomePartner?: () => void;
};

export function AuctionCompanies({ onBecomePartner }: AuctionCompaniesProps) {
  // The list is doubled so the marquee loops without a visible jump
  const track = [...partners, ...partners];

  return (
    <section className="py-7 sm:py-9">
       <div className="flex flex-col items-center text-center">
  <h2 className="text-base font-bold text-[#101D3A] sm:text-lg">
    شركاء المزادات
  </h2>

  <p className="mb-6 mt-2 text-xs text-gray-600">
    ترغب في الانضمام إلينا؟{" "}
            <button
          type="button"
          onClick={onBecomePartner}
          className="text-[rgb(29,143,225)] underline underline-offset-2 hover:opacity-80"
        >
          كن شريكنا الآن
        </button>
  </p>
</div>

      {/* dir="ltr" keeps the animation direction the same regardless of page direction */}
      <div
        dir="ltr"
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
          {track.map((logo, index) => (
            <Image
              key={index}
              src={logo}
              alt={index < partners.length ? `شريك ${index + 1}` : ""}
              aria-hidden={index >= partners.length}
              className="mr-12 h-12 w-auto shrink-0 object-contain sm:h-14"
            />
          ))}
        </div>
      </div>
    </section>
  );
}