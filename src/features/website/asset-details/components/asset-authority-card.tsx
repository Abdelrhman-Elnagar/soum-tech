import Image from "next/image";

import infathLogo from "@/assets/logos/infath-logo-invert.svg";
import regaLogo from "@/assets/logos/rega-logo-invert.png";
import type { Auction } from "@/features/website/auction/types/auction.types";

type AssetAuthorityCardProps = {
  auction: Auction;
  falLicenseNumber: string;
  auctionApprovalNumber: string;
};

function LicenseLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-[#101D3A]">{label}</p>
      <p className="mt-0.5 text-[11px] tabular-nums text-[#E2531F]">{value}</p>
    </div>
  );
}

export function AssetAuthorityCard({
  auction,
  falLicenseNumber,
  auctionApprovalNumber,
}: AssetAuthorityCardProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 bg-gray-100 p-4">
      <div className="space-y-3">
        <Image
          src={regaLogo}
          alt="الهيئة العامة للعقار"
          className="h-14 w-auto object-contain"
        />

        <LicenseLine label="رقم رخصة فال للمزادات" value={falLicenseNumber} />
        <LicenseLine label="رقم الموافقة لإقامة المزاد" value={auctionApprovalNumber} />
      </div>

      {/* إنفاذ first = right side, the auction company's logo on its left */}
      <div className="flex items-center gap-4">
        <Image src={infathLogo} alt="إنفاذ" className="h-10 w-auto object-contain" />

        {auction.companyLogo && (
          <Image
            src={auction.companyLogo}
            alt="شعار الشركة"
            className="h-10 w-auto object-contain"
          />
        )}
      </div>
    </div>
  );
}
