import partner1 from "@/assets/images/partners/partner-1.png";
import partner2 from "@/assets/images/partners/partner-2.png";
import partner3 from "@/assets/images/partners/partner-3.png";
import partner4 from "@/assets/images/partners/partner-4.png";
import partner5 from "@/assets/images/partners/partner-5.png";

import Image from "next/image";


const partners = [partner1, partner2, partner3, partner4, partner5];

export function AuctionCompanies() {
  return (
    <section className="py-7 sm:py-9">
      <h2 className="mb-6 text-center text-lg font-bold text-[#101D3A]">
        شركات المزادات
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-7 sm:gap-x-12 lg:justify-between lg:gap-x-5">
        {partners.map((logo, index) => (
            <Image
            key={index}
            src={logo}
            alt={`شريك ${index + 1}`}
            className="h-12 w-auto object-contain sm:h-14"
            />
        ))}
      </div>
    </section>
  );
}